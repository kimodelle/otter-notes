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
    this.isDownloading = false;
    this.currentVersion = app.getVersion();
    this.availableVersion = null;
    this.releaseUrl = null;
    this.checkTimer = null;
    this.promptedVersion = null;
  }

  get isBusy() {
    return this.isChecking;
  }

  get updatesDisabled() {
    return Boolean(this.updatesDisabledReason);
  }

  async initialize(windowManager) {
    this.windowManager = windowManager;
    this.registerIPCHandlers();

    if (process.env.MODE === 'development') return;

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
    ipcMain.answerRenderer('renderer-ready', () => ({ success: true }));

    ipcMain.answerRenderer('check-for-updates', () => this.checkForUpdates());

    ipcMain.answerRenderer('open-update-page', () => this.openReleasePage());

    // Kept for the old renderer calls: opening the page is all this app can do
    // for deb, rpm and Flatpak, because the package manager installs them.
    ipcMain.answerRenderer('download-update', () => this.openReleasePage());
    ipcMain.answerRenderer('install-update', () => this.openReleasePage());

    ipcMain.answerRenderer('toggle-auto-update', (enabled) => {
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
        localStorage.setItem(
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

    ipcMain.answerRenderer('is-update-downloading', () => false);

    ipcMain.answerRenderer('get-update-info', () => ({
      isChecking: this.isChecking,
      isDownloading: false,
      currentVersion: this.currentVersion,
      availableVersion: this.availableVersion,
      autoUpdateEnabled: this.autoUpdateEnabled,
      updatesDisabled: this.updatesDisabled,
      updatesDisabledReason: this.updatesDisabledReason,
      isBusy: this.isBusy,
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

    this.currentVersion =
      process.env.OTTER_NOTES_VERSION_OVERRIDE || app.getVersion();

    const skipVersion = (() => {
      try {
        return JSON.parse(localStorage.getItem('skippedUpdateVersion') || 'null');
      } catch {
        return null;
      }
    })();

    this.isChecking = true;
    console.log(`[Updater] Checking GitHub. Local version: ${this.currentVersion}`);
    this.sendUpdateStatus('Checking for updates...', 'checking');

    try {
      const release = await fetchLatestRelease();
      const version = (release.tag_name || release.name || '').replace(/^v/i, '');
      this.isChecking = false;

      console.log(`[Updater] Latest release on GitHub: ${version || 'none'}`);

      if (!version || !isNewerVersion(version, this.currentVersion)) {
        this.sendUpdateStatus('You have the latest version', 'not-available', {
          version: this.currentVersion,
        });
        return { success: true, available: false, version: this.currentVersion };
      }

      this.availableVersion = version;
      this.releaseUrl = release.html_url || RELEASES_PAGE;

      this.sendUpdateStatus(`Update available: ${version}`, 'available', {
        version,
        url: this.releaseUrl,
      });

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
      this.sendUpdateStatus('Error checking for updates', 'error', {
        error: error.message,
      });
      return { success: false, error: error.message };
    }
  }

  async promptUpdate(version, release) {
    // One prompt per version. A second check can run while the dialog is open.
    if (this.promptedVersion === version) return;
    this.promptedVersion = version;

    const window = this.windowManager?.getWindow();
    const notes = (release.body || '').trim().split('\n').slice(0, 12).join('\n');

    const { response } = await dialog.showMessageBox(window || undefined, {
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
    }).finally(() => {
      this.promptedVersion = null;
    });

    if (response === 0) {
      await this.openReleasePage();
      return;
    }

    if (response === 2) {
      try {
        localStorage.setItem('skippedUpdateVersion', JSON.stringify(version));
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

  async sendUpdateStatus(message, type, extra = {}) {
    const payload = {
      message,
      type,
      timestamp: new Date().toISOString(),
      ...extra,
    };

    const window = this.windowManager?.getWindow();

    try {
      if (window?.webContents) {
        await ipcMain.callRenderer(
          window.webContents,
          'update-status-changed',
          payload
        );
        return;
      }
      await ipcMain.callFocusedRenderer('update-status-changed', payload);
    } catch (error) {
      console.error('Error sending update status to renderer:', error);
    }
  }
}
