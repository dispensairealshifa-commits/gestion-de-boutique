const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { pathToFileURL } = require('node:url');
const initSqlJs = require('sql.js');

let db;
let databasePath;
const initialData = { shopName: 'Ma Super Boutique', pin: '2002', products: [], history: [] };
const maximumImageBytes = 1_500_000;

function rows(sql, params = []) {
  const statement = db.prepare(sql);
  statement.bind(params);
  const result = [];
  while (statement.step()) result.push(statement.getAsObject());
  statement.free();
  return result;
}
const run = (sql, params = []) => db.run(sql, params);
async function persistDatabase() {
  const temporaryPath = `${databasePath}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(temporaryPath, Buffer.from(db.export()));
    await fs.rename(temporaryPath, databasePath);
  } finally {
    await fs.rm(temporaryPath, { force: true });
  }
}
function decodeImageDataUrl(value, limit = maximumImageBytes) {
  const match = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(value);
  if (!match || match[2].length % 4 !== 0) throw new Error('Format d’image non pris en charge.');
  const imageBytes = Buffer.from(match[2], 'base64');
  if (!imageBytes.length || imageBytes.length > limit) throw new Error('Image invalide ou trop volumineuse.');
  return { bytes: imageBytes, extension: match[1] === 'jpeg' ? 'jpg' : match[1] };
}
async function saveImageFile(dataUrl, limit = maximumImageBytes) {
  const { bytes, extension } = decodeImageDataUrl(dataUrl, limit);
  const directory = path.join(path.dirname(databasePath), 'product-images');
  await fs.mkdir(directory, { recursive: true });
  const fileName = `${randomUUID()}.${extension}`;
  const finalPath = path.join(directory, fileName);
  const temporaryPath = `${finalPath}.tmp`;
  try {
    await fs.writeFile(temporaryPath, bytes, { flag: 'wx' });
    await fs.rename(temporaryPath, finalPath);
  } catch (error) {
    await fs.rm(temporaryPath, { force: true });
    throw error;
  }
  return { relativePath: path.join('product-images', fileName), absolutePath: finalPath };
}
async function migrateImagesToFiles() {
  await fs.mkdir(path.join(path.dirname(databasePath), 'product-images'), { recursive: true });
  for (const product of rows('SELECT barcode, image, image_path FROM products WHERE image != \'\' OR image_path IS NULL')) {
    let imagePath = product.image_path || '';
    if (product.image.startsWith('data:image/')) {
      try {
        imagePath = (await saveImageFile(product.image, 20_000_000)).relativePath;
      } catch {
        imagePath = '';
      }
    } else if (product.image && !imagePath) {
      imagePath = product.image;
    }
    if (product.image || product.image_path === null) run('UPDATE products SET image = ?, image_path = ? WHERE barcode = ?', ['', imagePath, product.barcode]);
  }
}
function imageSource(imagePath) {
  if (!imagePath) return '';
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  const dataDirectory = path.dirname(databasePath);
  const absolutePath = path.resolve(dataDirectory, imagePath);
  const relativePath = path.relative(dataDirectory, absolutePath);
  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) return '';
  return pathToFileURL(absolutePath).href;
}
async function initDatabase() {
  databasePath = path.join(app.getPath('userData'), 'boutique.sqlite');
  const wasmPath = app.isPackaged
    ? path.join(process.resourcesPath, 'app.asar.unpacked', 'node_modules', 'sql.js', 'dist', 'sql-wasm.wasm')
    : path.join(path.dirname(require.resolve('sql.js')), 'sql-wasm.wasm');
  const SQL = await initSqlJs({ locateFile: () => wasmPath });
  try { db = new SQL.Database(new Uint8Array(await fs.readFile(databasePath))); }
  catch (error) { if (error.code !== 'ENOENT') throw error; db = new SQL.Database(); }
  run('PRAGMA foreign_keys = ON');
  run("CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)");
  run("CREATE TABLE IF NOT EXISTS products (barcode TEXT PRIMARY KEY, name TEXT NOT NULL, name_fr TEXT NOT NULL DEFAULT '', name_ar TEXT NOT NULL DEFAULT '', price REAL NOT NULL, image TEXT NOT NULL DEFAULT '', image_path TEXT NOT NULL DEFAULT '', stock INTEGER NOT NULL DEFAULT 0)");
  run('CREATE TABLE IF NOT EXISTS sales (id TEXT PRIMARY KEY, date TEXT NOT NULL, items TEXT NOT NULL, total REAL NOT NULL, received REAL NOT NULL, change REAL NOT NULL, timestamp TEXT)');
  const productColumns = rows('PRAGMA table_info(products)').map(column => column.name);
  if (!productColumns.includes('stock')) run('ALTER TABLE products ADD COLUMN stock INTEGER NOT NULL DEFAULT 0');
  if (!productColumns.includes('name_fr')) run("ALTER TABLE products ADD COLUMN name_fr TEXT NOT NULL DEFAULT ''");
  if (!productColumns.includes('name_ar')) run("ALTER TABLE products ADD COLUMN name_ar TEXT NOT NULL DEFAULT ''");
  if (!productColumns.includes('image_path')) run("ALTER TABLE products ADD COLUMN image_path TEXT NOT NULL DEFAULT ''");
  run("UPDATE products SET name_fr = name WHERE name_fr = '' AND name_ar = ''");
  const saleColumns = rows('PRAGMA table_info(sales)').map(column => column.name);
  if (!saleColumns.includes('timestamp')) run('ALTER TABLE sales ADD COLUMN timestamp TEXT');
  const hasSettings = rows('SELECT key FROM settings LIMIT 1').length > 0;
  if (!hasSettings) {
    const legacyPath = path.join(app.getPath('userData'), 'boutique-data.json');
    let legacy = initialData;
    try { legacy = { ...initialData, ...JSON.parse(await fs.readFile(legacyPath, 'utf8')) }; } catch (error) { if (error.code !== 'ENOENT') throw error; }
    run('BEGIN TRANSACTION');
    try {
      run('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', ['shopName', String(legacy.shopName)]);
      run('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', ['pin', String(legacy.pin || '2002')]);
      for (const product of legacy.products || []) {
        const nameFr = String(product.nameFr || product.name_fr || product.name || '');
        const nameAr = String(product.nameAr || product.name_ar || '');
        run('INSERT OR IGNORE INTO products (barcode, name, name_fr, name_ar, price, image, image_path, stock) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [product.barcode, nameFr || nameAr, nameFr, nameAr, Number(product.price), product.image || '', '', Number.isInteger(product.stock) ? product.stock : 0]);
      }
      for (const sale of legacy.history || []) run('INSERT OR IGNORE INTO sales (id, date, items, total, received, change, timestamp) VALUES (?, ?, ?, ?, ?, ?, ?)', [sale.id, sale.date, JSON.stringify(sale.items), sale.total, sale.received, sale.change, sale.timestamp || null]);
      run('COMMIT');
    } catch (error) { run('ROLLBACK'); throw error; }
  }
  await migrateImagesToFiles();
  await persistDatabase();
}
function loadData() {
  const settings = Object.fromEntries(rows('SELECT key, value FROM settings').map(item => [item.key, item.value]));
  const products = rows('SELECT barcode, name, name_fr, name_ar, price, image_path, stock FROM products ORDER BY name COLLATE NOCASE').map(product => ({ ...product, image: imageSource(product.image_path) }));
  const history = rows('SELECT id, date, items, total, received, change, timestamp FROM sales ORDER BY rowid DESC').map(sale => ({ ...sale, items: JSON.parse(sale.items) }));
  return { shopName: settings.shopName || initialData.shopName, pin: settings.pin || '2002', products, history };
}

ipcMain.handle('data:load', () => loadData());
ipcMain.handle('settings:save-shop', async (_event, name) => {
  if (typeof name !== 'string' || !name.trim()) throw new Error('Nom de boutique invalide');
  run('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', ['shopName', name.trim()]); await persistDatabase();
});
ipcMain.handle('product:save', async (_event, product) => {
  if (!product || typeof product.barcode !== 'string' || !product.barcode.trim() || typeof product.nameFr !== 'string' || typeof product.nameAr !== 'string' || (!product.nameFr.trim() && !product.nameAr.trim()) || !Number.isFinite(product.price) || product.price <= 0 || !Number.isInteger(product.stock) || product.stock < 0 || typeof product.image !== 'string') throw new Error('Produit invalide');
  const barcode = product.barcode.trim();
  const nameFr = product.nameFr.trim(); const nameAr = product.nameAr.trim();
  let savedImage = null;
  let inserted = false;
  try {
    if (product.image) savedImage = await saveImageFile(product.image);
    run('INSERT INTO products (barcode, name, name_fr, name_ar, price, image, image_path, stock) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [barcode, nameFr || nameAr, nameFr, nameAr, product.price, '', savedImage?.relativePath || '', product.stock]);
    inserted = true;
    await persistDatabase();
  } catch (error) {
    if (inserted) {
      run('DELETE FROM products WHERE barcode = ?', [barcode]);
      await persistDatabase().catch(() => {});
    }
    if (savedImage) await fs.rm(savedImage.absolutePath, { force: true });
    throw error;
  }
});
ipcMain.handle('product:update-stock', async (_event, barcode, stock) => {
  if (typeof barcode !== 'string' || !Number.isInteger(stock) || stock < 0) throw new Error('Stock invalide');
  run('UPDATE products SET stock = ? WHERE barcode = ?', [stock, barcode]); await persistDatabase();
});
ipcMain.handle('product:delete', async (_event, barcode) => { run('DELETE FROM products WHERE barcode = ?', [barcode]); await persistDatabase(); });
ipcMain.handle('sale:add', async (_event, sale) => {
  if (!sale || typeof sale.id !== 'string' || !Array.isArray(sale.items) || !Number.isFinite(sale.total) || !sale.timestamp) throw new Error('Vente invalide');
  run('BEGIN TRANSACTION');
  try {
    for (const item of sale.items) {
      const product = rows('SELECT stock FROM products WHERE barcode = ?', [item.barcode])[0];
      if (!product || product.stock < item.quantity) throw new Error('Stock insuffisant pour un ou plusieurs produits.');
      run('UPDATE products SET stock = stock - ? WHERE barcode = ?', [item.quantity, item.barcode]);
    }
    run('INSERT INTO sales (id, date, items, total, received, change, timestamp) VALUES (?, ?, ?, ?, ?, ?, ?)', [sale.id, sale.date, JSON.stringify(sale.items), sale.total, sale.received, sale.change, sale.timestamp]);
    run('COMMIT');
  } catch (error) { run('ROLLBACK'); throw error; }
  await persistDatabase();
});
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
