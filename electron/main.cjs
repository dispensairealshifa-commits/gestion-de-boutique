const { app, BrowserWindow, Menu, Tray, shell, nativeImage } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { startServer } = require('../server.js');

let mainWindow = null;
let splashWindow = null;
let tray = null;
let serverInstance = null;
let isQuitting = false;
let trayNoticeShown = false;
let isOpeningWithSplash = false;

const COLD_SPLASH_MS = 1800;
const REOPEN_SPLASH_MS = 900;

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    reopenAppWithWelcome();
  });
}

function getAssetPath(...segments) {
  return path.join(__dirname, '..', ...segments);
}

function getPrefsPath() {
  return path.join(app.getPath('userData'), 'launcher-prefs.json');
}

function readPrefs() {
  try {
    return JSON.parse(fs.readFileSync(getPrefsPath(), 'utf8'));
  } catch {
    return {};
  }
}

function writePrefs(prefs) {
  try {
    fs.mkdirSync(app.getPath('userData'), { recursive: true });
    fs.writeFileSync(getPrefsPath(), JSON.stringify(prefs, null, 2), 'utf8');
  } catch {}
}

function initAutoLaunchSetting() {
  if (!app.isPackaged) return;
  const prefs = readPrefs();
  if (prefs.autoLaunchInitialized === undefined || (prefs.openAtLogin && prefs.exePath !== process.execPath)) {
    try {
      app.setLoginItemSettings({ openAtLogin: prefs.openAtLogin !== false });
      writePrefs({ ...prefs, autoLaunchInitialized: true, openAtLogin: prefs.openAtLogin !== false, exePath: process.execPath });
    } catch {}
  }
}

function isAutoLaunchEnabled() {
  if (!app.isPackaged) return false;
  try {
    return Boolean(app.getLoginItemSettings().openAtLogin);
  } catch {
    return false;
  }
}

function toggleAutoLaunch(enabled) {
  if (!app.isPackaged) return;
  try {
    app.setLoginItemSettings({ openAtLogin: Boolean(enabled) });
    const prefs = readPrefs();
    writePrefs({ ...prefs, autoLaunchInitialized: true, openAtLogin: Boolean(enabled), exePath: process.execPath });
  } catch {}
}

function showMainWindow() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
}

function createSplashWindow(durationMs = COLD_SPLASH_MS) {
  if (splashWindow && !splashWindow.isDestroyed()) {
    splashWindow.focus();
    return splashWindow;
  }
  const iconPath = getAssetPath('build', 'icon.ico');
  splashWindow = new BrowserWindow({
    width: 480,
    height: 440,
    frame: false,
    transparent: true,
    resizable: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    center: true,
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  splashWindow.loadFile(path.join(__dirname, 'splash.html'), {
    query: { duration: String(durationMs) }
  });
  splashWindow.on('closed', () => {
    splashWindow = null;
  });
  return splashWindow;
}

function reopenAppWithWelcome() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (mainWindow.isVisible()) {
    showMainWindow();
    return;
  }
  if (isOpeningWithSplash) return;
  isOpeningWithSplash = true;
  createSplashWindow(REOPEN_SPLASH_MS);
  setTimeout(() => {
    isOpeningWithSplash = false;
    if (splashWindow && !splashWindow.isDestroyed()) {
      splashWindow.close();
    }
    showMainWindow();
  }, REOPEN_SPLASH_MS);
}

function createTray(dataDir, backupsDir) {
  const trayIconPath = getAssetPath('build', 'tray-icon.png');
  const fallbackIconPath = getAssetPath('build', 'icon.png');
  const iconFile = fs.existsSync(trayIconPath) ? trayIconPath : fallbackIconPath;
  if (!fs.existsSync(iconFile)) return;
  const iconImg = nativeImage.createFromPath(iconFile);
  if (iconImg.isEmpty()) return;

  tray = new Tray(iconImg);
  tray.setToolTip('Caisse Boutique — Abdelwahab');

  const rebuildMenu = () => {
    const template = [
      { label: 'Ouvrir Caisse Boutique', click: () => reopenAppWithWelcome() },
      { type: 'separator' },
      {
        label: 'Lancement automatique avec Windows',
        type: 'checkbox',
        enabled: app.isPackaged,
        checked: isAutoLaunchEnabled(),
        click: item => {
          toggleAutoLaunch(item.checked);
          rebuildMenu();
        }
      },
      {
        label: 'Dossier des sauvegardes',
        click: () => {
          const target = fs.existsSync(backupsDir) ? backupsDir : dataDir;
          shell.openPath(target);
        }
      },
      { type: 'separator' },
      {
        label: 'Quitter complètement',
        click: () => {
          isQuitting = true;
          app.quit();
        }
      }
    ];
    tray.setContextMenu(Menu.buildFromTemplate(template));
  };

  rebuildMenu();
  tray.on('click', () => reopenAppWithWelcome());
  tray.on('double-click', () => reopenAppWithWelcome());
}

function createMainWindow(port) {
  const iconPath = getAssetPath('build', 'icon.ico');
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 960,
    minHeight: 640,
    show: false,
    autoHideMenuBar: true,
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.setMenuBarVisibility(false);

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url) && !url.startsWith(`http://127.0.0.1:${port}`)) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  mainWindow.on('close', event => {
    if (!isQuitting) {
      event.preventDefault();
      mainWindow.hide();
      if (tray && !trayNoticeShown && process.platform === 'win32') {
        trayNoticeShown = true;
        try {
          tray.displayBalloon({
            title: 'Caisse Boutique',
            content: 'Le logiciel reste actif en arrière-plan (WhatsApp & sauvegardes). Clic droit sur l’icône pour quitter.'
          });
        } catch {}
      }
    }
  });

  mainWindow.loadURL(`http://127.0.0.1:${port}/`);
  return mainWindow;
}

app.whenReady().then(async () => {
  if (!gotLock) return;

  const splashStartedAt = Date.now();
  createSplashWindow(COLD_SPLASH_MS);
  initAutoLaunchSetting();

  const userDataRoot = app.getPath('userData');
  const dataDir = path.join(userDataRoot, 'data');
  const imagesDir = path.join(userDataRoot, 'product-images');
  const legacyDataDir = path.join(__dirname, '..', 'data');

  serverInstance = startServer({
    host: '127.0.0.1',
    port: 0,
    dataDir,
    imagesDir,
    legacyDataDir,
    appVersion: app.getVersion(),
    autoOpenBrowser: false
  });

  const info = await serverInstance.readyPromise;
  createTray(info.dataDir, info.backupsDir);

  const win = createMainWindow(info.port);

  win.once('ready-to-show', () => {
    const elapsed = Date.now() - splashStartedAt;
    const waitMs = Math.max(0, COLD_SPLASH_MS - elapsed);
    setTimeout(() => {
      if (splashWindow && !splashWindow.isDestroyed()) {
        splashWindow.close();
      }
      showMainWindow();
    }, waitMs);
  });
});

app.on('before-quit', async event => {
  if (!isQuitting) {
    isQuitting = true;
  }
  if (serverInstance) {
    event.preventDefault();
    const inst = serverInstance;
    serverInstance = null;
    await inst.shutdown('ELECTRON_QUIT').catch(() => {});
    app.exit(0);
  }
});

app.on('window-all-closed', () => {
  if (isQuitting && process.platform !== 'darwin') {
    app.quit();
  }
});
