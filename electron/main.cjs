const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { fileURLToPath, pathToFileURL } = require('node:url');
const initSqlJs = require('sql.js');

let db;
let databasePath;
let adminSessionToken = '';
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
  const dataDirectory = path.dirname(databasePath);
  const imageDirectory = path.join(dataDirectory, 'product-images');
  await fs.mkdir(imageDirectory, { recursive: true });
  for (const product of rows('SELECT barcode, image, image_path FROM products WHERE image != \'\' OR image_path IS NULL OR image_path != \'\'')) {
    let imagePath = product.image_path || '';
    if (product.image.startsWith('data:image/')) {
      try { imagePath = (await saveImageFile(product.image, 20_000_000)).relativePath; }
      catch { imagePath = ''; }
    } else if (product.image && !imagePath) {
      imagePath = product.image;
    }
    if (imagePath && !/^https?:\/\//i.test(imagePath)) {
      try {
        const source = /^file:/i.test(imagePath) ? fileURLToPath(imagePath) : path.resolve(dataDirectory, imagePath);
        const relative = path.relative(dataDirectory, source);
        if (relative.startsWith('..') || path.isAbsolute(relative)) {
          const extension = path.extname(source).toLowerCase();
          if (['.png', '.jpg', '.jpeg', '.webp', '.svg'].includes(extension)) {
            const filename = `${randomUUID()}${extension}`;
            await fs.copyFile(source, path.join(imageDirectory, filename));
            imagePath = path.join('product-images', filename);
          } else imagePath = '';
        } else imagePath = relative;
        await fs.access(path.resolve(dataDirectory, imagePath));
      } catch { imagePath = ''; }
    }
    if (product.image || product.image_path !== imagePath) run('UPDATE products SET image = ?, image_path = ? WHERE barcode = ?', ['', imagePath, product.barcode]);
  }
}
function imageSource(imagePath) {
  if (!imagePath) return '';
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  const dataDirectory = path.dirname(databasePath);
  let absolutePath;
  try { absolutePath = /^file:/i.test(imagePath) ? fileURLToPath(imagePath) : path.resolve(dataDirectory, imagePath); }
  catch { return ''; }
  const relativePath = path.relative(dataDirectory, absolutePath);
  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) return '';
  return pathToFileURL(absolutePath).href;
}
const starterProducts = [
  { barcode: 'LOCAL-001', nameFr: 'Pain maison', nameAr: 'خبز منزلي', price: 25, stock: 40, icon: '🥖', color: '#f6d39a' },
  { barcode: 'LOCAL-002', nameFr: 'Œufs frais (unité)', nameAr: 'بيض طازج (حبة)', price: 30, stock: 120, icon: '🥚', color: '#f6edcf' },
  { barcode: 'LOCAL-003', nameFr: 'Poulet entier (kg)', nameAr: 'دجاج كامل (كغ)', price: 520, stock: 18, icon: '🍗', color: '#f5d9c8' },
  { barcode: 'LOCAL-004', nameFr: 'Lait en sachet (L)', nameAr: 'حليب كيس (لتر)', price: 25, stock: 48, icon: '🥛', color: '#d9edfa' },
  { barcode: 'LOCAL-005', nameFr: 'Pommes de terre (kg)', nameAr: 'بطاطا (كغ)', price: 90, stock: 35, icon: '🥔', color: '#eadac1' },
  { barcode: 'LOCAL-006', nameFr: 'Tomates (kg)', nameAr: 'طماطم (كغ)', price: 140, stock: 22, icon: '🍅', color: '#f7d4cf' },
  { barcode: 'LOCAL-007', nameFr: 'Oignons (kg)', nameAr: 'بصل (كغ)', price: 100, stock: 20, icon: '🧅', color: '#f0e1cf' },
  { barcode: 'LOCAL-008', nameFr: 'Huile de table (L)', nameAr: 'زيت المائدة (لتر)', price: 145, stock: 26, icon: '🫒', color: '#e5ecd0' },
  { barcode: 'LOCAL-009', nameFr: 'Sucre (kg)', nameAr: 'سكر (كغ)', price: 100, stock: 30, icon: '🍚', color: '#e8eaf0' },
  { barcode: 'LOCAL-010', nameFr: 'Farine (kg)', nameAr: 'فرينة (كغ)', price: 80, stock: 28, icon: '🌾', color: '#f4e8c8' },
  { barcode: 'LOCAL-011', nameFr: 'Riz (kg)', nameAr: 'أرز (كغ)', price: 180, stock: 24, icon: '🍚', color: '#eee7d9' },
  { barcode: 'LOCAL-012', nameFr: 'Lentilles (kg)', nameAr: 'عدس (كغ)', price: 220, stock: 16, icon: '🫘', color: '#eddbca' },
  { barcode: 'LOCAL-013', nameFr: 'Eau minérale (1,5 L)', nameAr: 'مياه معدنية (1.5 لتر)', price: 40, stock: 36, icon: '💧', color: '#d8eff7' },
  { barcode: 'LOCAL-014', nameFr: 'Yaourt nature', nameAr: 'ياغورت طبيعي', price: 35, stock: 32, icon: '🥣', color: '#f3e8d8' },
  { barcode: 'LOCAL-015', nameFr: 'Café moulu (250 g)', nameAr: 'قهوة مطحونة (250غ)', price: 420, stock: 14, icon: '☕', color: '#e8d8ca' }
];
async function ajouterProduitsDeDepart() {
  const dossier = path.join(path.dirname(databasePath), 'product-images');
  await fs.mkdir(dossier, { recursive: true });
  for (const produit of starterProducts) {
    const fichier = `local-${produit.barcode.slice(-3)}.svg`;
    const cheminRelatif = path.join('product-images', fichier);
    const cheminAbsolu = path.join(path.dirname(databasePath), cheminRelatif);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300"><rect width="480" height="300" rx="28" fill="${produit.color}"/><circle cx="240" cy="115" r="76" fill="#ffffff" fill-opacity=".55"/><text x="240" y="145" text-anchor="middle" font-size="94">${produit.icon}</text><text x="240" y="232" text-anchor="middle" font-family="sans-serif" font-size="23" font-weight="700" fill="#263149">${produit.nameFr.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</text><text x="240" y="270" text-anchor="middle" font-family="sans-serif" font-size="21" fill="#263149">${produit.nameAr.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</text></svg>`;
    try { await fs.access(cheminAbsolu); } catch { await fs.writeFile(cheminAbsolu, svg, { flag: 'wx' }); }
    run('INSERT OR IGNORE INTO products (barcode, name, name_fr, name_ar, price, image, image_path, stock) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [produit.barcode, produit.nameFr, produit.nameFr, produit.nameAr, produit.price, '', cheminRelatif, produit.stock]);
  }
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
  run("CREATE TABLE IF NOT EXISTS credit_clients (id INTEGER PRIMARY KEY AUTOINCREMENT, first_name TEXT NOT NULL, last_name TEXT NOT NULL, phone TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1)");
  run('CREATE TABLE IF NOT EXISTS credit_debts (id TEXT PRIMARY KEY, sale_id TEXT NOT NULL UNIQUE REFERENCES sales(id), client_id INTEGER NOT NULL REFERENCES credit_clients(id), amount REAL NOT NULL, timestamp TEXT NOT NULL, items TEXT NOT NULL)');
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
  run("INSERT OR IGNORE INTO settings (key, value) VALUES ('debt_enabled', '0')");
  await ajouterProduitsDeDepart();
  await migrateImagesToFiles();
  await persistDatabase();
}
function loadData() {
  const settings = Object.fromEntries(rows('SELECT key, value FROM settings').map(item => [item.key, item.value]));
  const products = rows('SELECT barcode, name, name_fr, name_ar, price, image_path, stock FROM products ORDER BY name COLLATE NOCASE').map(product => ({ ...product, image: imageSource(product.image_path) }));
  const history = rows('SELECT s.id, s.date, s.items, s.total, s.received, s.change, s.timestamp, d.client_id, c.first_name, c.last_name FROM sales s LEFT JOIN credit_debts d ON d.sale_id = s.id LEFT JOIN credit_clients c ON c.id = d.client_id ORDER BY s.rowid DESC').map(sale => {
    let timestamp = sale.timestamp;
    if (!timestamp) {
      const legacyDate = String(sale.date).match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
      if (legacyDate) timestamp = new Date(Number(legacyDate[3]), Number(legacyDate[2]) - 1, Number(legacyDate[1]), Number(legacyDate[4] || 0), Number(legacyDate[5] || 0), Number(legacyDate[6] || 0)).toISOString();
    }
    return { ...sale, timestamp, paymentMethod: sale.client_id ? 'debt' : 'cash', clientName: sale.client_id ? `${sale.first_name} ${sale.last_name}` : '', items: JSON.parse(sale.items) };
  });
  const debtEnabled = settings.debt_enabled === '1';
  const approvedClients = debtEnabled ? rows('SELECT id, first_name, last_name, phone FROM credit_clients WHERE active = 1 ORDER BY last_name, first_name') : [];
  return { shopName: settings.shopName || initialData.shopName, pin: settings.pin || '2002', products, history, debtEnabled, approvedClients };
}

function verifierAdministrateur(token) {
  if (!token || token !== adminSessionToken) throw new Error('Accès administrateur requis.');
}
ipcMain.handle('admin:verify-pin', (_event, pin) => {
  const savedPin = rows("SELECT value FROM settings WHERE key = 'pin'")[0]?.value || '2002';
  if (typeof pin !== 'string' || pin !== savedPin) return '';
  adminSessionToken = randomUUID();
  return adminSessionToken;
});
ipcMain.handle('data:load', () => loadData());
ipcMain.handle('settings:set-debt-enabled', async (_event, token, enabled) => {
  verifierAdministrateur(token);
  if (typeof enabled !== 'boolean') throw new Error('État du carnet invalide.');
  run('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', ['debt_enabled', enabled ? '1' : '0']);
  await persistDatabase();
});
ipcMain.handle('admin:credit-data', (_event, token) => {
  verifierAdministrateur(token);
  const clients = rows('SELECT c.id, c.first_name, c.last_name, c.phone, c.active, COALESCE(SUM(d.amount), 0) AS total_owed FROM credit_clients c LEFT JOIN credit_debts d ON d.client_id = c.id GROUP BY c.id ORDER BY c.last_name, c.first_name');
  const debts = rows('SELECT d.id, d.sale_id, d.client_id, d.amount, d.timestamp, d.items, c.first_name, c.last_name, c.phone FROM credit_debts d JOIN credit_clients c ON c.id = d.client_id ORDER BY d.timestamp DESC').map(debt => ({ ...debt, items: JSON.parse(debt.items) }));
  return { clients, debts };
});
ipcMain.handle('admin:credit-client-add', async (_event, token, client) => {
  verifierAdministrateur(token);
  if (!client || typeof client.firstName !== 'string' || !client.firstName.trim() || typeof client.lastName !== 'string' || !client.lastName.trim() || typeof client.phone !== 'string' || !client.phone.trim()) throw new Error('Informations client invalides.');
  run('INSERT INTO credit_clients (first_name, last_name, phone, active) VALUES (?, ?, ?, 1)', [client.firstName.trim(), client.lastName.trim(), client.phone.trim()]);
  await persistDatabase();
});
ipcMain.handle('admin:credit-client-update', async (_event, token, client) => {
  verifierAdministrateur(token);
  if (!client || !Number.isInteger(client.id) || typeof client.firstName !== 'string' || !client.firstName.trim() || typeof client.lastName !== 'string' || !client.lastName.trim() || typeof client.phone !== 'string' || !client.phone.trim()) throw new Error('Informations client invalides.');
  run('UPDATE credit_clients SET first_name = ?, last_name = ?, phone = ? WHERE id = ?', [client.firstName.trim(), client.lastName.trim(), client.phone.trim(), client.id]);
  await persistDatabase();
});
ipcMain.handle('admin:credit-client-toggle', async (_event, token, id, active) => {
  verifierAdministrateur(token);
  if (!Number.isInteger(id) || typeof active !== 'boolean') throw new Error('Client invalide.');
  run('UPDATE credit_clients SET active = ? WHERE id = ?', [active ? 1 : 0, id]);
  await persistDatabase();
});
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
ipcMain.handle('credit:sale-add', async (_event, clientId, sale) => {
  if (typeof clientId !== 'number' || !Number.isInteger(clientId) || !sale || typeof sale.id !== 'string' || !Array.isArray(sale.items) || !sale.items.length || typeof sale.timestamp !== 'string' || typeof sale.date !== 'string') throw new Error('Vente à crédit invalide.');
  if (rows("SELECT value FROM settings WHERE key = 'debt_enabled'")[0]?.value !== '1') throw new Error('Le carnet de dettes est désactivé.');
  const client = rows('SELECT id FROM credit_clients WHERE id = ? AND active = 1', [clientId])[0];
  if (!client) throw new Error('Ce client n’est pas autorisé au crédit.');
  const total = sale.items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
  if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(sale.total) || Math.abs(total - sale.total) > 0.01) throw new Error('Montant de la vente invalide.');
  run('BEGIN TRANSACTION');
  try {
    for (const item of sale.items) {
      if (!item || typeof item.barcode !== 'string' || !Number.isInteger(item.quantity) || item.quantity <= 0 || !Number.isFinite(item.price) || item.price <= 0) throw new Error('Article de vente invalide.');
      const product = rows('SELECT stock FROM products WHERE barcode = ?', [item.barcode])[0];
      if (!product || product.stock < item.quantity) throw new Error('Stock insuffisant pour un ou plusieurs produits.');
      run('UPDATE products SET stock = stock - ? WHERE barcode = ?', [item.quantity, item.barcode]);
    }
    run('INSERT INTO sales (id, date, items, total, received, change, timestamp) VALUES (?, ?, ?, ?, 0, 0, ?)', [sale.id, sale.date, JSON.stringify(sale.items), total, sale.timestamp]);
    run('INSERT INTO credit_debts (id, sale_id, client_id, amount, timestamp, items) VALUES (?, ?, ?, ?, ?, ?)', [randomUUID(), sale.id, clientId, total, sale.timestamp, JSON.stringify(sale.items)]);
    run('COMMIT');
  } catch (error) { run('ROLLBACK'); throw error; }
  await persistDatabase();
});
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
  const preloadPath = path.join(app.getAppPath(), 'electron', 'preload.cjs');
  const win = new BrowserWindow({ width: 1280, height: 820, minWidth: 900, minHeight: 620, webPreferences: { preload: preloadPath, contextIsolation: true, nodeIntegration: false } });
  win.webContents.on('preload-error', (_event, scriptPath, error) => console.error(`Échec du préchargement Electron (${scriptPath}):`, error));
  win.loadFile(path.join(app.getAppPath(), 'index.html'));
}
app.whenReady().then(async () => {
  await initDatabase(); createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
