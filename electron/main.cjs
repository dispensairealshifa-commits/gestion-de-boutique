const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const initSqlJs = require('sql.js');

let db;
let databasePath;
const initialData = { shopName: 'Ma Super Boutique', pin: '2002', products: [], history: [] };

function rows(sql, params = []) {
  const statement = db.prepare(sql);
  statement.bind(params);
  const result = [];
  while (statement.step()) result.push(statement.getAsObject());
  statement.free();
  return result;
}
function run(sql, params = []) { db.run(sql, params); }
async function persistDatabase() {
  const temporaryPath = `${databasePath}.tmp`;
  await fs.writeFile(temporaryPath, Buffer.from(db.export()));
  await fs.rename(temporaryPath, databasePath);
}
async function initDatabase() {
  databasePath = path.join(app.getPath('userData'), 'boutique.sqlite');
  const wasmPath = app.isPackaged
    ? path.join(process.resourcesPath, 'app.asar.unpacked', 'node_modules', 'sql.js', 'dist', 'sql-wasm.wasm')
    : path.join(path.dirname(require.resolve('sql.js')), 'sql-wasm.wasm');
  const SQL = await initSqlJs({ locateFile: () => wasmPath });
  try { db = new SQL.Database(new Uint8Array(await fs.readFile(databasePath))); }
  catch (error) { if (error.code !== 'ENOENT') throw error; db = new SQL.Database(); }
  db.run('PRAGMA foreign_keys = ON');
  db.run('CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)');
  db.run('CREATE TABLE IF NOT EXISTS products (barcode TEXT PRIMARY KEY, name TEXT NOT NULL, price REAL NOT NULL, image TEXT NOT NULL DEFAULT \'\')');
  db.run('CREATE TABLE IF NOT EXISTS sales (id TEXT PRIMARY KEY, date TEXT NOT NULL, items TEXT NOT NULL, total REAL NOT NULL, received REAL NOT NULL, change REAL NOT NULL)');
  const hasSettings = rows('SELECT key FROM settings LIMIT 1').length > 0;
  if (!hasSettings) {
    const legacyPath = path.join(app.getPath('userData'), 'boutique-data.json');
    let legacy = initialData;
    try { legacy = { ...initialData, ...JSON.parse(await fs.readFile(legacyPath, 'utf8')) }; } catch (error) { if (error.code !== 'ENOENT') throw error; }
    db.run('BEGIN TRANSACTION');
    try {
      run('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', ['shopName', String(legacy.shopName)]);
      run('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', ['pin', String(legacy.pin || '2002')]);
      for (const product of legacy.products || []) run('INSERT OR IGNORE INTO products (barcode, name, price, image) VALUES (?, ?, ?, ?)', [product.barcode, product.name, Number(product.price), product.image || '']);
      for (const sale of legacy.history || []) run('INSERT OR IGNORE INTO sales (id, date, items, total, received, change) VALUES (?, ?, ?, ?, ?, ?)', [sale.id, sale.date, JSON.stringify(sale.items), sale.total, sale.received, sale.change]);
      db.run('COMMIT');
    } catch (error) { db.run('ROLLBACK'); throw error; }
  }
  await persistDatabase();
}
function loadData() {
  const settings = Object.fromEntries(rows('SELECT key, value FROM settings').map(item => [item.key, item.value]));
  const products = rows('SELECT barcode, name, price, image FROM products ORDER BY name COLLATE NOCASE');
  const history = rows('SELECT id, date, items, total, received, change FROM sales ORDER BY rowid DESC').map(sale => ({ ...sale, items: JSON.parse(sale.items) }));
  return { shopName: settings.shopName || initialData.shopName, pin: settings.pin || '2002', products, history };
}

ipcMain.handle('data:load', () => loadData());
ipcMain.handle('settings:save-shop', async (_event, name) => {
  if (typeof name !== 'string' || !name.trim()) throw new Error('Nom de boutique invalide');
  run('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', ['shopName', name.trim()]); await persistDatabase();
});
ipcMain.handle('product:save', async (_event, product) => {
  if (!product || typeof product.barcode !== 'string' || !product.barcode.trim() || typeof product.name !== 'string' || !product.name.trim() || !Number.isFinite(product.price) || product.price <= 0 || typeof product.image !== 'string') throw new Error('Produit invalide');
  run('INSERT INTO products (barcode, name, price, image) VALUES (?, ?, ?, ?)', [product.barcode.trim(), product.name.trim(), product.price, product.image]); await persistDatabase();
});
ipcMain.handle('product:delete', async (_event, barcode) => { run('DELETE FROM products WHERE barcode = ?', [barcode]); await persistDatabase(); });
ipcMain.handle('sale:add', async (_event, sale) => {
  if (!sale || typeof sale.id !== 'string' || !Array.isArray(sale.items) || !Number.isFinite(sale.total)) throw new Error('Vente invalide');
  run('INSERT INTO sales (id, date, items, total, received, change) VALUES (?, ?, ?, ?, ?, ?)', [sale.id, sale.date, JSON.stringify(sale.items), sale.total, sale.received, sale.change]); await persistDatabase();
});
ipcMain.handle('sales:clear', async () => { run('DELETE FROM sales'); await persistDatabase(); });
ipcMain.handle('receipt:print', async () => { const win = BrowserWindow.getFocusedWindow(); if (win) await win.webContents.print({ printBackground: true }); });

function createWindow() {
  const win = new BrowserWindow({ width: 1280, height: 820, minWidth: 900, minHeight: 620, webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, nodeIntegration: false } });
  win.loadFile(path.join(__dirname, '..', 'index.html'));
}
app.whenReady().then(async () => {
  await initDatabase(); createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
