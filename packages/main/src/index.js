// main.js
import path from 'path';
import { app } from 'electron';
import store from './store';
import { copySync, existsSync } from 'fs-extra';
import { WindowManager } from './modules/window-manager.js';
import { ProtocolManager } from './modules/protocol-manager.js';
import { IPCHandlers } from './modules/ipc-handlers.js';
import { AutoUpdater } from './modules/auto-updater.js';
import { MenuManager } from './modules/menu-manager.js';
import { FileHandler } from './modules/file-handler.js';

const APP_DIR_NAME = 'Otter Notes';

// Copy data from older builds ("Beaver-notes", "Beaver Notes") on first start.
// The old folders are kept, so a copy is always possible.
async function migrateOldData() {
  const base = app.getPath('appData');
  const newDir = path.join(base, APP_DIR_NAME);
  const legacyDirs = [
    path.join(base, 'Beaver-notes'),
    path.join(base, 'Beaver Notes'),
  ];

  store.settings.set('dataDir', newDir);

  if (existsSync(path.join(newDir, 'config.json'))) return;

  const source = legacyDirs.find(
    (dir) => dir !== newDir && existsSync(path.join(dir, 'config.json'))
  );
  if (!source) return;

  try {
    copySync(source, newDir, { overwrite: false });
    console.log(`[Migration] Copied data from ${source}`);
  } catch (e) {
    console.error('[Migration] Failed:', e);
  }
}

class Application {
  constructor() {
    this.windowManager = new WindowManager();
    this.protocolManager = new ProtocolManager();
    this.ipcHandlers = new IPCHandlers();
    this.autoUpdater = new AutoUpdater();
    this.menuManager = new MenuManager();
    this.fileHandler = new FileHandler();

    this.protocolManager.registerSchemes();
  }

  async initialize() {
    try {
      await app.whenReady();

      await this.protocolManager.initialize();
      await this.ipcHandlers.initialize(this.windowManager);
      await this.windowManager.createWindow();
      await this.autoUpdater.initialize(this.windowManager);
      await this.menuManager.initialize(this.windowManager);

      if (pendingFilePath) {
        this.fileHandler.handleFileOpen(
          { preventDefault() {} },
          pendingFilePath,
          this.windowManager
        );
        pendingFilePath = null;
      }

      this.fileHandler.handleStartupFile(this.windowManager);
      this.setupEventListeners();
    } catch (error) {
      console.error('Failed to initialize application:', error);
    }
  }

  setupEventListeners() {
    app.on('open-file', (event, filePath) => {
      this.fileHandler.handleFileOpen(event, filePath, this.windowManager);
    });

    app.on('second-instance', () => {
      this.windowManager.focusWindow();
    });

    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') app.quit();
    });

    app.on(
      'NSApplicationDelegate.applicationSupportsSecureRestorableState',
      () => true
    );
  }
}

// Rule for all Linux builds: turn off the GPU sandbox.
// On some systems the GPU process cannot start under Chromium's sandbox. The
// window then never opens and the app exits. Hardware acceleration stays on,
// and so does the rest of the sandbox. Chromium runs the GPU process without a
// sandbox on Linux with X11 for the same reason. See "Linux GPU note" in
// README.md.
if (process.platform === 'linux') {
  app.commandLine.appendSwitch('disable-gpu-sandbox');
}

app.setName(APP_DIR_NAME);

let pendingFilePath = null;
app.on('open-file', (event, filePath) => {
  event.preventDefault();
  pendingFilePath = filePath;
});

const isSingleInstance = app.requestSingleInstanceLock();
if (!isSingleInstance) {
  app.quit();
  process.exit(0);
}

if (process.env.PORTABLE_EXECUTABLE_DIR) {
  app.setPath(
    'userData',
    path.join(process.env.PORTABLE_EXECUTABLE_DIR, 'data')
  );
}

const application = new Application();

(async () => {
  await migrateOldData();

  await app.whenReady();
  await application.initialize();
})();
