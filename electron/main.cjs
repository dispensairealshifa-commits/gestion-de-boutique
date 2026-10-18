const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

const dataPath = () => path.join(app.getPath('userData'), 'boutique-data.json');
const initialData = { shopName: 'Ma Super Boutique', pin: '2002', products: [], history: [] };

async function readData() {
  try {
    return { ...initialData, ...JSON.parse(await fs.readFile(dataPath(), 'utf8')) };
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await fs.writeFile(dataPath(), JSON.stringify(initialData, null, 2), 'utf8');
    return { ...initialData };
  }
}

ipcMain.handle('data:load', () => readData());
ipcMain.handle('data:save', async (_event, data) => {
  if (!data || !Array.isArray(data.products) || !Array.isArray(data.history)) throw new Error('Données invalides');
  await fs.writeFile(dataPath(), JSON.stringify(data, null, 2), 'utf8');
  return true;
});
ipcMain.handle('receipt:print', async () => {
  const win = BrowserWindow.getFocusedWindow();
  if (win) await win.webContents.print({ printBackground: true });
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 900,
    minHeight: 620,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile(path.join(__dirname, '..', 'index.html'));
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
