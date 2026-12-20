import * as browserStorage from 'electron-browser-storage';
import { ipcMain } from 'electron-better-ipc';
import { app, dialog, net, shell } from 'electron';

const { localStorage } = browserStorage;

const REPO = 'kimodelle/otter-notes';
const RELEASE_API = `https://api.github.com/repos/${REPO}/releases/latest`;
const RELEASES_PAGE = `https://github.com/${REPO}/releases/latest`;
const CHECK_INTERVAL_MS = 24 * 60 * 60 * 1000;

/**
 * Why updates can be off. Distro maintainers set the env var so that users only
 * update through the distribution repository. Flatpak builds update through
 * `flatpak update`, so they are off by default.
 * @returns {null|'env'|'flatpak'} null when updates are allowed
 */
function updatesDisabledReason() {
  if (process.env.OTTER_NOTES_DISABLE_UPDATES === '1') return 'env';
  if (process.env.FLATPAK_ID) return 'flatpak';
  return null;
}

/** Compare "1.2.3" or "v1.2.3" strings. Pre-release tags count as older. */
function isNewerVersion(remote, local) {
  const parse = (value) =>
    String(value)
      .replace(/^v/i, '')
      .split('-')[0]
      .split('.')
      .map((part) => parseInt(part, 10) || 0);

  const a = parse(remote);
  const b = parse(local);

  for (let i = 0; i < Math.max(a.length, b.length, 3); i += 1) {
    if ((a[i] || 0) > (b[i] || 0)) return true;
    if ((a[i] || 0) < (b[i] || 0)) return false;
  }

  return false;
}

/** Test hook. Release builds always use the real app version. */
function getLocalVersion() {
  const override =
    import.meta.env.MODE !== 'production'
      ? process.env.OTTER_NOTES_VERSION_OVERRIDE
      : null;
  return override || app.getVersion();
}

function fetchLatestRelease() {
  return new Promise((resolve, reject) => {
    const request = net.request({ url: RELEASE_API, method: 'GET' });
    request.setHeader('Accept', 'application/vnd.github+json');
    request.setHeader('User-Agent', `Otter-Notes/${app.getVersion()}`);
    request.setHeader('Cache-Control', 'no-cache');

    let body = '';
    const timer = setTimeout(() => {
      request.abort();
      reject(new Error('Update check timed out'));
    }, 15000);

    request.on('response', (response) => {
      if (response.statusCode !== 200) {
        response.on('data', () => {});
        response.on('end', () => {
          clearTimeout(timer);
          reject(new Error(`GitHub returned ${response.statusCode}`));
        });
        return;
      }

      response.on('data', (chunk) => {
        body += chunk.toString();
      });
      response.on('end', () => {
        clearTimeout(timer);
        try {
          resolve(JSON.parse(body));
        } catch (error) {
          reject(error);
        }
      });
    });

    request.on('error', (error) => {
      clearTimeout(timer);
      reject(error);
    });

    request.end();
  });
}

export class AutoUpdater {
  constructor() {
    this.autoUpdateEnabled = true;
    this.updatesDisabledReason = updatesDisabledReason();
    this.isChecking = false;
    this.currentVersion = app.getVersion();
    this.releaseUrl = null;
    this.status = null;
    this.checkTimer = null;
    this.promptedVersion = null;
  }

  get updatesDisabled() {
    return Boolean(this.updatesDisabledReason);
  }

  async initialize(windowManager) {
    this.windowManager = windowManager;
    this.registerIPCHandlers();

    if (import.meta.env.MODE === 'development') return;

    if (this.updatesDisabled) {
      this.autoUpdateEnabled = false;
      console.log(
        `[Updater] Updates are off (${this.updatesDisabledReason}). The package manager owns updates.`
      );
      return;
    }

    try {
      const stored = await localStorage.getItem('autoUpdateEnabled');
      this.autoUpdateEnabled = stored !== null ? JSON.parse(stored) : true;
    } catch (error) {
      console.error('Error loading auto-update preference:', error);
    }

    if (this.autoUpdateEnabled) {
      this.checkTimer = setInterval(
        () => this.checkForUpdates({ silent: true }),
        CHECK_INTERVAL_MS
      );
    }
  }

  registerIPCHandlers() {
    ipcMain.answerRenderer('check-for-updates', () => this.checkForUpdates());

    ipcMain.answerRenderer('open-update-page', () => this.openReleasePage());

    ipcMain.answerRenderer('toggle-auto-update', async (enabled) => {
      if (this.updatesDisabled) {
        return { success: false, error: 'Updates are disabled in this build' };
      }

      this.autoUpdateEnabled = Boolean(enabled);

      if (this.checkTimer) clearInterval(this.checkTimer);
      this.checkTimer = null;
      if (this.autoUpdateEnabled) {
        this.checkTimer = setInterval(
          () => this.checkForUpdates({ silent: true }),
          CHECK_INTERVAL_MS
        );
      }

      try {
        await localStorage.setItem(
          'autoUpdateEnabled',
          JSON.stringify(this.autoUpdateEnabled)
        );
        return { success: true, enabled: this.autoUpdateEnabled };
      } catch (error) {
        console.error('Error saving auto-update preference:', error);
        return { success: false, error: error.message };
      }
    });

    ipcMain.answerRenderer('get-auto-update-status', () => {
      return this.autoUpdateEnabled && !this.updatesDisabled;
    });

    ipcMain.answerRenderer('get-update-info', () => ({
      autoUpdateEnabled: this.autoUpdateEnabled,
      updatesDisabled: this.updatesDisabled,
      status: this.status,
    }));
  }

  async checkForUpdates({ silent = false } = {}) {
    if (this.updatesDisabled) {
      return {
        success: false,
        disabled: true,
        reason: this.updatesDisabledReason,
      };
    }

    if (this.isChecking) {
      return { success: false, error: 'Update check already in progress' };
    }

    this.currentVersion = getLocalVersion();

    let skipVersion = null;
    try {
      skipVersion = JSON.parse(
        (await localStorage.getItem('skippedUpdateVersion')) || 'null'
      );
    } catch {
      skipVersion = null;
    }

    this.isChecking = true;
    console.log(`[Updater] Checking GitHub. Local version: ${this.currentVersion}`);
    this.sendUpdateStatus('Checking for updates...', 'checking');

    try {
      const release = await fetchLatestRelease();
      const version = (release.tag_name || release.name || '').replace(/^v/i, '');
      this.isChecking = false;

      console.log(`[Updater] Latest release on GitHub: ${version || 'none'}`);

      if (!version || !isNewerVersion(version, this.currentVersion)) {
        this.sendUpdateStatus('You have the latest version', 'not-available');
        return { success: true, available: false, version: this.currentVersion };
      }

      this.releaseUrl = release.html_url || RELEASES_PAGE;

      this.sendUpdateStatus(`Update available: ${version}`, 'available');

      if (!silent && version !== skipVersion) {
        console.log(`[Updater] Prompting for version ${version}`);
        this.promptUpdate(version, release).catch((error) => {
          console.error('[Updater] Prompt failed:', error);
        });
      }

      return { success: true, available: true, version, url: this.releaseUrl };
    } catch (error) {
      this.isChecking = false;
      console.error('Error checking for updates:', error);
      this.sendUpdateStatus('Error checking for updates', 'error');
      return { success: false, error: error.message };
    }
  }

  async promptUpdate(version, release) {
    // One prompt per version. A second check can run while the dialog is open.
    if (this.promptedVersion === version) return;
    this.promptedVersion = version;

    const window = this.windowManager?.getWindow();
    const notes = (release.body || '').trim().split('\n').slice(0, 12).join('\n');
    const options = {
      type: 'info',
      buttons: ['Open download page', 'Later', "Don't tell me again"],
      defaultId: 0,
      cancelId: 1,
      title: 'Otter Notes update',
      message: `Otter Notes ${version} is available.`,
      detail: `You have version ${this.currentVersion}${
        notes ? `\n\n${notes}` : ''
      }`,
      noLink: true,
    };

    const { response } = await (
      window
        ? dialog.showMessageBox(window, options)
        : dialog.showMessageBox(options)
    ).finally(() => {
      this.promptedVersion = null;
    });

    if (response === 0) {
      await this.openReleasePage();
      return;
    }

    if (response === 2) {
      try {
        await localStorage.setItem(
          'skippedUpdateVersion',
          JSON.stringify(version)
        );
      } catch (error) {
        console.error('[Updater] Could not save skipped version:', error);
      }
    }
  }

  async openReleasePage() {
    const url = this.releaseUrl || RELEASES_PAGE;
    await shell.openExternal(url);
    return { success: true, url };
  }

  sendUpdateStatus(message, type) {
    this.status = { message, type };
    const window = this.windowManager?.getWindow();
    if (window && !window.isDestroyed() && window.webContents) {
      window.webContents.send('update-status-changed', this.status);
    }
  }
}
