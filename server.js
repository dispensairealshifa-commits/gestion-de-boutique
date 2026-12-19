const http = require('node:http');
const fs = require('node:fs');
const fsPromises = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const whatsappService = require('./whatsapp-service.js');

const ROOT_DIR = __dirname;
let PKG_VERSION = '2.0.0';
try {
  PKG_VERSION = require('./package.json').version || '2.0.0';
} catch {}

function normalizeBarcodeServer(raw) {
  const cleaned = String(raw || '').replace(/[\r\n\t]+/g, '').trim();
  if (!cleaned) return '';
  const azertyMap = { '&': '1', 'é': '2', '"': '3', "'": '4', '(': '5', '-': '6', 'è': '7', '_': '8', 'ç': '9', 'à': '0' };
  const hasAzertyDigit = [...cleaned].some(ch => ch in azertyMap);
  const hasLetters = /[A-Za-z]/.test(cleaned);
  if (hasAzertyDigit && !hasLetters) {
    return [...cleaned].map(ch => azertyMap[ch] ?? ch).join('');
  }
  return cleaned;
}

function normalizeProductRecord(p) {
  const primary = normalizeBarcodeServer(p.barcode);
  const aliasList = Array.isArray(p.barcodes) ? p.barcodes.map(normalizeBarcodeServer).filter(Boolean) : [];
  const allCodes = Array.from(new Set([primary, ...aliasList].filter(Boolean)));
  const parsedCost = Number(p.costPrice);
  return {
    ...p,
    barcode: primary,
    barcodes: allCodes,
    costPrice: Number.isFinite(parsedCost) && parsedCost >= 0 ? parsedCost : 0,
    displayOrder: Number.isFinite(Number(p.displayOrder)) ? Number(p.displayOrder) : null
  };
}

function findProductByAnyBarcode(products, rawCode) {
  const norm = normalizeBarcodeServer(rawCode).toLowerCase();
  if (!norm) return null;
  return products.find(p => {
    if (String(p.barcode || '').toLowerCase() === norm) return true;
    if (Array.isArray(p.barcodes)) {
      return p.barcodes.some(b => String(b || '').toLowerCase() === norm);
    }
    return false;
  }) || null;
}

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseIntervalHours(val, fallback = 4) {
  if (val === undefined || val === null || val === '') return fallback;
  const num = Number(val);
  return Number.isFinite(num) && num >= 0 ? num : fallback;
}

// Produits de départ professionnels
const starterProducts = [
  { barcode: 'LOCAL-001', nameFr: 'Pain traditionnel', nameAr: 'خبز تقليدي', price: 25, stock: 60, icon: '🥖', color: '#ffb55f', cat: 'Boulangerie', photoFile: 'photo-local-001.jpg' },
  { barcode: 'LOCAL-002', nameFr: 'Œufs frais (unité)', nameAr: 'بيض طازج (حبة)', price: 30, stock: 150, icon: '🥚', color: '#ffe699', cat: 'Frais', photoFile: 'photo-local-002.jpg' },
  { barcode: 'LOCAL-003', nameFr: 'Poulet fermier entier (kg)', nameAr: 'دجاج بلدي كامل (كغ)', price: 520, stock: 20, icon: '🍗', color: '#f7a379', cat: 'Boucherie', photoFile: 'photo-local-003.jpg' },
  { barcode: 'LOCAL-004', nameFr: 'Lait pasteurisé en sachet (1L)', nameAr: 'حليب مبستر كيس (1 لتر)', price: 25, stock: 50, icon: '🥛', color: '#8cd2f4', cat: 'Crèmerie', photoFile: 'photo-local-004.jpg' },
  { barcode: 'LOCAL-005', nameFr: 'Pommes de terre (kg)', nameAr: 'بطاطا (كغ)', price: 90, stock: 45, icon: '🥔', color: '#d9b68c', cat: 'Légumes', photoFile: 'photo-local-005.jpg' },
  { barcode: 'LOCAL-006', nameFr: 'Tomates fraîches (kg)', nameAr: 'طماطم طازجة (كغ)', price: 140, stock: 35, icon: '🍅', color: '#ff7669', cat: 'Légumes', photoFile: 'photo-local-006.jpg' },
  { barcode: 'LOCAL-007', nameFr: 'Oignons rouges (kg)', nameAr: 'بصل أحمر (كغ)', price: 100, stock: 30, icon: '🧅', color: '#d89ec5', cat: 'Légumes' },
  { barcode: 'LOCAL-008', nameFr: 'Huile de table raffinée (1L)', nameAr: 'زيت المائدة مكرر (1 لتر)', price: 145, stock: 32, icon: '🫒', color: '#97c774', cat: 'Épicerie' },
  { barcode: 'LOCAL-009', nameFr: 'Sucre blanc fin (kg)', nameAr: 'سكر أبيض ناعم (كغ)', price: 100, stock: 40, icon: '🍚', color: '#c4ccde', cat: 'Épicerie' },
  { barcode: 'LOCAL-010', nameFr: 'Farine supérieure (kg)', nameAr: 'فرينة ممتازة (كغ)', price: 80, stock: 35, icon: '🌾', color: '#e8c976', cat: 'Épicerie' },
  { barcode: 'LOCAL-011', nameFr: 'Riz étuvé de qualité (kg)', nameAr: 'أرز مبخر عالي الجودة (كغ)', price: 180, stock: 28, icon: '🍚', color: '#ecd0a8', cat: 'Épicerie' },
  { barcode: 'LOCAL-012', nameFr: 'Lentilles brunes (kg)', nameAr: 'عدس بني (كغ)', price: 220, stock: 22, icon: '🫘', color: '#bd8b74', cat: 'Épicerie' },
  { barcode: 'LOCAL-013', nameFr: 'Eau minérale naturelle (1.5L)', nameAr: 'مياه معدنية طبيعية (1.5 لتر)', price: 40, stock: 48, icon: '💧', color: '#68c4ee', cat: 'Boissons' },
  { barcode: 'LOCAL-014', nameFr: 'Yaourt crémeux nature', nameAr: 'ياغورت طبيعي كريمي', price: 35, stock: 40, icon: '🥣', color: '#e5b8e7', cat: 'Crèmerie' },
  { barcode: 'LOCAL-015', nameFr: 'Café moulu torréfié (250g)', nameAr: 'قهوة مطحونة محمصة (250غ)', price: 420, stock: 20, icon: '☕', color: '#aa7b63', cat: 'Épicerie' },
  { barcode: 'LOCAL-016', nameFr: 'Pâtes Couscous fin (1kg)', nameAr: 'كسكس ناعم (1 كغ)', price: 110, stock: 30, icon: '🍲', color: '#f5c66d', cat: 'Épicerie' },
  { barcode: 'LOCAL-017', nameFr: 'Semoule fine (5kg)', nameAr: 'سميد ناعم (5 كغ)', price: 450, stock: 25, icon: '🌾', color: '#f3d188', cat: 'Épicerie' },
  { barcode: 'LOCAL-018', nameFr: 'Spaghetti / Pâtes (500g)', nameAr: 'سباغيتي / معكرونة (500غ)', price: 75, stock: 45, icon: '🍝', color: '#f6bd60', cat: 'Épicerie' },
  { barcode: 'LOCAL-019', nameFr: 'Concentré de tomate (400g)', nameAr: 'طماطم مصبرة (400غ)', price: 160, stock: 36, icon: '🥫', color: '#e76f51', cat: 'Épicerie' },
  { barcode: 'LOCAL-020', nameFr: 'Thon à l’huile (boîte)', nameAr: 'تونة بالزيت (علبة)', price: 140, stock: 40, icon: '🐟', color: '#7ea8be', cat: 'Épicerie' },
  { barcode: 'LOCAL-021', nameFr: 'Fromage portions (8 pcs)', nameAr: 'جبن مثلثات (8 قطع)', price: 150, stock: 30, icon: '🧀', color: '#ffd166', cat: 'Crèmerie' },
  { barcode: 'LOCAL-022', nameFr: 'Margarine / Beurre (250g)', nameAr: 'زبدة / مارغرين (250غ)', price: 165, stock: 28, icon: '🧈', color: '#f4d35e', cat: 'Crèmerie' },
  { barcode: 'LOCAL-023', nameFr: 'Lait UHT en brique (1L)', nameAr: 'حليب معلب (1 لتر)', price: 130, stock: 36, icon: '🥛', color: '#90cdf4', cat: 'Crèmerie' },
  { barcode: 'LOCAL-024', nameFr: 'Thé vert (250g)', nameAr: 'شاي أخضر (250غ)', price: 240, stock: 24, icon: '🍵', color: '#81b29a', cat: 'Épicerie' },
  { barcode: 'LOCAL-025', nameFr: 'Biscuits / Gâteau', nameAr: 'بسكويت / حلوى', price: 60, stock: 60, icon: '🍪', color: '#dda15e', cat: 'Confiserie' },
  { barcode: 'LOCAL-026', nameFr: 'Jus de fruits (1L)', nameAr: 'عصير فواكه (1 لتر)', price: 140, stock: 32, icon: '🧃', color: '#f28482', cat: 'Boissons' },
  { barcode: 'LOCAL-027', nameFr: 'Boisson gazeuse (1L)', nameAr: 'مشروب غازي (1 لتر)', price: 110, stock: 40, icon: '🥤', color: '#6b9ac4', cat: 'Boissons' },
  { barcode: 'LOCAL-028', nameFr: 'Chocolat à tartiner', nameAr: 'شوكولاتة للدهن', price: 320, stock: 20, icon: '🍫', color: '#9c6644', cat: 'Confiserie' },
  { barcode: 'LOCAL-029', nameFr: 'Eau de Javel (1L)', nameAr: 'ماء جافيل (1 لتر)', price: 65, stock: 30, icon: '🧴', color: '#72b5e8', cat: 'Entretien' },
  { barcode: 'LOCAL-030', nameFr: 'Liquide vaisselle', nameAr: 'سائل غسيل الأواني', price: 120, stock: 28, icon: '🫧', color: '#68b0ab', cat: 'Entretien' },
  { barcode: 'LOCAL-031', nameFr: 'Lessive en poudre (1kg)', nameAr: 'مسحوق غسيل (1 كغ)', price: 280, stock: 22, icon: '🧺', color: '#8e9aaf', cat: 'Entretien' },
  { barcode: 'LOCAL-032', nameFr: 'Savon de toilette', nameAr: 'صابون استحمام', price: 70, stock: 45, icon: '🧼', color: '#f3b0c3', cat: 'Hygiène' }
];

function genererBadgeSvg(p) {
  const safeFr = (p.nameFr || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const safeAr = (p.nameAr || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${p.color || '#4f46e5'}" stop-opacity="0.32" />
        <stop offset="100%" stop-color="${p.color || '#4f46e5'}" stop-opacity="0.95" />
      </linearGradient>
      <linearGradient id="glow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.7" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.15" />
      </linearGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#000000" flood-opacity="0.18" />
      </filter>
    </defs>
    <rect width="480" height="320" rx="28" fill="url(#bg)" />
    <circle cx="240" cy="118" r="82" fill="url(#glow)" filter="url(#shadow)" />
    <text x="240" y="152" text-anchor="middle" font-size="94">${p.icon || '🛍'}</text>
    <rect x="36" y="222" width="408" height="80" rx="18" fill="#ffffff" fill-opacity="0.94" filter="url(#shadow)" />
    <text x="240" y="254" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,'DM Sans','Segoe UI',sans-serif" font-size="21" font-weight="800" fill="#182338">${safeFr}</text>
    <text x="240" y="286" text-anchor="middle" font-family="'Noto Sans Arabic',sans-serif" font-size="20" font-weight="700" fill="#526079">${safeAr}</text>
  </svg>`;
}

function startServer(options = {}) {
  const APP_VERSION = options.appVersion || PKG_VERSION;
  const PORT = options.port !== undefined ? Number(options.port) : Number(process.env.PORT || 3000);
  const HOST = options.host || '0.0.0.0';
  const DATA_DIR = options.dataDir || path.join(ROOT_DIR, 'data');
  const LEGACY_DATA_DIR = options.legacyDataDir || null;
  const IMAGES_DIR = options.imagesDir || path.join(ROOT_DIR, 'product-images');
  const BACKUPS_DIR = path.join(DATA_DIR, 'backups');
  const DB_FILE = path.join(DATA_DIR, 'boutique-db.json');
  const DB_BACKUP_FILE = path.join(DATA_DIR, 'boutique-db.backup.json');
  const AUTO_OPEN_BROWSER = options.autoOpenBrowser !== undefined
    ? Boolean(options.autoOpenBrowser)
    : (process.platform === 'win32' && !process.env.NO_AUTO_OPEN);
  let pendingUpdateNotice = null;

  // Créer les dossiers de stockage local
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
  fs.mkdirSync(BACKUPS_DIR, { recursive: true });

  // Copier les photos de départ si on utilise un répertoire utilisateur séparé
  const bundledImagesDir = path.join(ROOT_DIR, 'product-images');
  if (path.resolve(IMAGES_DIR) !== path.resolve(bundledImagesDir) && fs.existsSync(bundledImagesDir)) {
    try {
      for (const file of fs.readdirSync(bundledImagesDir)) {
        const dest = path.join(IMAGES_DIR, file);
        if (!fs.existsSync(dest)) {
          fs.copyFileSync(path.join(bundledImagesDir, file), dest);
        }
      }
    } catch (err) {
      console.error('[Caisse Boutique] Copie images de départ:', err.message);
    }
  }

  // Moteur de base de données locale autonome, ultra-rapide et 100% portable
  let db = {
    settings: {
      shopName: 'Ma Super Boutique',
      pin: '2002',
      debt_enabled: '1',
      noPrinterMode: '0',
      allowZeroStock: '1',
      scanBeep: '1',
      starterVersion: '2',
      schemaVersion: 3,
      lastAppVersion: APP_VERSION,
      posLayout: 'layout2',
      productDisplayOrder: []
    },
    products: [],
    sales: [],
    creditClients: [],
    creditDebts: [],
    creditPayments: [],
    accounts: [],
    accountSessions: [],
    bons: []
  };

  function buildStarterProductEntry(p) {
    let imgPath = '';
    if (p.photoFile && (fs.existsSync(path.join(IMAGES_DIR, p.photoFile)) || fs.existsSync(path.join(bundledImagesDir, p.photoFile)))) {
      imgPath = `/product-images/${p.photoFile}`;
    } else {
      const filename = `local-${p.barcode.toLowerCase()}.svg`;
      const fullPath = path.join(IMAGES_DIR, filename);
      if (!fs.existsSync(fullPath)) {
        fs.writeFileSync(fullPath, genererBadgeSvg(p), 'utf8');
      }
      imgPath = `/product-images/${filename}`;
    }
    return {
      barcode: p.barcode,
      name: p.nameFr,
      nameFr: p.nameFr,
      nameAr: p.nameAr,
      price: p.price,
      stock: p.stock,
      image: imgPath
    };
  }

  // Initialisation des produits par défaut
  function initDefaultProducts() {
    return starterProducts.map(buildStarterProductEntry);
  }

  // Importer uniquement les produits de base manquants (sans écraser les produits existants)
  function syncMissingStarterProducts() {
    let added = 0;
    const existingCodes = new Set(db.products.map(p => String(p.barcode || '').toLowerCase()));
    for (const p of starterProducts) {
      if (!existingCodes.has(p.barcode.toLowerCase())) {
        db.products.push(buildStarterProductEntry(p));
        added++;
      }
    }
    db.settings.starterVersion = '2';
    return added;
  }

  // Sauvegarde journalière (max 30 jours conservés)
  function createDailyBackup(force = false) {
    try {
      if (!fs.existsSync(DB_FILE)) return;
      const dailyFile = path.join(BACKUPS_DIR, `boutique-db-${getLocalDateKey()}.json`);
      if (force || !fs.existsSync(dailyFile)) {
        fs.copyFileSync(DB_FILE, dailyFile);
      }
      const files = fs.readdirSync(BACKUPS_DIR)
        .filter(f => f.startsWith('boutique-db-') && f.endsWith('.json'))
        .sort();
      while (files.length > 30) {
        const oldest = files.shift();
        try { fs.unlinkSync(path.join(BACKUPS_DIR, oldest)); } catch {}
      }
    } catch (err) {
      console.error('[Caisse Boutique] Erreur sauvegarde journalière:', err.message);
    }
  }

  // Migration sécurisée depuis une ancienne installation portable si userData est vide
  function migrateLegacyDatabaseIfNeeded() {
    try {
      if (fs.existsSync(DB_FILE) || !LEGACY_DATA_DIR) return;
      if (path.resolve(LEGACY_DATA_DIR) === path.resolve(DATA_DIR)) return;
      const legacyFile = path.join(LEGACY_DATA_DIR, 'boutique-db.json');
      if (fs.existsSync(legacyFile)) {
        fs.copyFileSync(legacyFile, DB_FILE);
        console.log(`[Caisse Boutique] Base existante migrée depuis : ${legacyFile}`);
      }
    } catch (err) {
      console.error('[Caisse Boutique] Migration legacy:', err.message);
    }
  }

  // Chargement initial depuis le fichier local (avec préservation et migration de schéma)
  function loadDatabase() {
    migrateLegacyDatabaseIfNeeded();
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        const prevVersion = parsed?.settings?.lastAppVersion || '1.0.0';
        const hadExistingData = Array.isArray(parsed.products) && parsed.products.length > 0;

        db = {
          settings: { ...db.settings, ...(parsed.settings || {}), schemaVersion: 3, lastAppVersion: APP_VERSION },
          products: (Array.isArray(parsed.products) ? parsed.products : []).map(normalizeProductRecord),
          sales: Array.isArray(parsed.sales) ? parsed.sales : [],
          creditClients: Array.isArray(parsed.creditClients) ? parsed.creditClients : [],
          creditDebts: Array.isArray(parsed.creditDebts) ? parsed.creditDebts : [],
          creditPayments: Array.isArray(parsed.creditPayments) ? parsed.creditPayments : [],
          accounts: Array.isArray(parsed.accounts) ? parsed.accounts : [],
          accountSessions: Array.isArray(parsed.accountSessions) ? parsed.accountSessions : [],
          bons: Array.isArray(parsed.bons) ? parsed.bons : []
        };

        if (hadExistingData && prevVersion !== APP_VERSION) {
          pendingUpdateNotice = {
            fromVersion: prevVersion,
            toVersion: APP_VERSION,
            updatedAt: new Date().toISOString()
          };
        }

        if (!db.products.length) {
          db.products = initDefaultProducts().map(normalizeProductRecord);
          db.settings.starterVersion = '2';
          saveDatabaseSync();
        } else if (db.settings.starterVersion !== '2' || prevVersion !== APP_VERSION) {
          if (db.settings.starterVersion !== '2') syncMissingStarterProducts();
          saveDatabaseSync();
        }
        createDailyBackup(false);
      } else {
        db.products = initDefaultProducts().map(normalizeProductRecord);
        db.settings.starterVersion = '2';
        db.settings.schemaVersion = 3;
        db.settings.lastAppVersion = APP_VERSION;
        saveDatabaseSync();
        createDailyBackup(true);
      }
    } catch (err) {
      console.error('[Caisse Boutique] Erreur lecture BD locale, tentative restauration sauvegarde:', err.message);
      try {
        if (fs.existsSync(DB_FILE)) {
          fs.copyFileSync(DB_FILE, path.join(BACKUPS_DIR, `boutique-db.corrupted-${Date.now()}.json`));
        }
      } catch {}
      if (fs.existsSync(DB_BACKUP_FILE)) {
        try {
          const rawBackup = fs.readFileSync(DB_BACKUP_FILE, 'utf8');
          const parsedBackup = JSON.parse(rawBackup);
          db = {
            settings: { ...db.settings, ...(parsedBackup.settings || {}), schemaVersion: 3, lastAppVersion: APP_VERSION },
            products: (Array.isArray(parsedBackup.products) ? parsedBackup.products : initDefaultProducts()).map(normalizeProductRecord),
            sales: Array.isArray(parsedBackup.sales) ? parsedBackup.sales : [],
            creditClients: Array.isArray(parsedBackup.creditClients) ? parsedBackup.creditClients : [],
            creditDebts: Array.isArray(parsedBackup.creditDebts) ? parsedBackup.creditDebts : [],
            creditPayments: Array.isArray(parsedBackup.creditPayments) ? parsedBackup.creditPayments : [],
            accounts: Array.isArray(parsedBackup.accounts) ? parsedBackup.accounts : [],
            accountSessions: Array.isArray(parsedBackup.accountSessions) ? parsedBackup.accountSessions : [],
            bons: Array.isArray(parsedBackup.bons) ? parsedBackup.bons : []
          };
          saveDatabaseSync();
          return;
        } catch (e) {
          console.error('[Caisse Boutique] Échec restauration backup:', e.message);
        }
      }
      db.products = initDefaultProducts().map(normalizeProductRecord);
    }
  }

  // Sauvegarde atomique synchrone avec fsync disque (protection coupure de courant)
  function saveDatabaseSync() {
    const jsonStr = JSON.stringify(db, null, 2);
    const tempFile = `${DB_FILE}.tmp.${Date.now()}`;
    let fd = null;
    try {
      fd = fs.openSync(tempFile, 'w');
      fs.writeSync(fd, jsonStr, 0, 'utf8');
      fs.fsyncSync(fd);
      fs.closeSync(fd);
      fd = null;
      fs.renameSync(tempFile, DB_FILE);
      try { fs.copyFileSync(DB_FILE, DB_BACKUP_FILE); } catch {}
    } catch (err) {
      if (fd !== null) {
        try { fs.closeSync(fd); } catch {}
      }
      try { if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile); } catch {}
      console.error('[Caisse Boutique] Erreur sauvegarde BD:', err.message);
      throw new Error('Impossible d’enregistrer les données sur le disque : ' + err.message);
    }
  }

  loadDatabase();

  // Initialisation du service WhatsApp autonome (Baileys)
  whatsappService.init(() => db, { sessionDir: path.join(DATA_DIR, 'whatsapp-auth') });

let adminSessionToken = '';

function verifierAdmin(token) {
  if (!token || token !== adminSessionToken) {
    const error = new Error('Accès administrateur requis.');
    error.status = 403;
    throw error;
  }
}

// Décodage et enregistrement des images téléversées
function decodeImageDataUrl(value, limit = 5_000_000) {
  const match = /^data:image\/(png|jpeg|webp|svg\+xml);base64,([A-Za-z0-9+/]+={0,2})$/.exec(value);
  if (!match) throw new Error('Format d’image non pris en charge (PNG, JPG, WEBP).');
  const bytes = Buffer.from(match[2], 'base64');
  if (!bytes.length || bytes.length > limit) throw new Error('Image trop volumineuse (max 5 Mo).');
  const ext = match[1] === 'jpeg' ? 'jpg' : (match[1] === 'svg+xml' ? 'svg' : match[1]);
  return { bytes, extension: ext };
}

async function saveUploadedImage(dataUrl) {
  const { bytes, extension } = decodeImageDataUrl(dataUrl);
  const fileName = `img-${Date.now()}-${Math.floor(Math.random()*10000)}.${extension}`;
  const finalPath = path.join(IMAGES_DIR, fileName);
  await fsPromises.writeFile(finalPath, bytes);
  return `/product-images/${fileName}`;
}

// Données complètes pour le frontend
function getFullData() {
  const debtEnabled = db.settings.debt_enabled === '1';

  const approvedClients = debtEnabled
    ? db.creditClients.filter(c => c.active).map(c => {
        const totalBorrowed = (db.creditDebts || [])
          .filter(d => d.clientId === c.id)
          .reduce((s, d) => s + (Number(d.amount) || 0), 0);
        const totalRepaid = (db.creditPayments || [])
          .filter(p => p.clientId === c.id)
          .reduce((s, p) => s + (Number(p.amount) || 0), 0);
        return {
          id: c.id,
          first_name: c.firstName,
          last_name: c.lastName,
          phone: c.phone,
          credit_limit: Number(c.creditLimit) > 0 ? Number(c.creditLimit) : 0,
          total_owed: Math.max(0, totalBorrowed - totalRepaid)
        };
      })
    : [];

  const orderArr = Array.isArray(db.settings.productDisplayOrder) ? db.settings.productDisplayOrder : [];
  const orderRank = new Map(orderArr.map((bc, idx) => [String(bc || '').toLowerCase(), idx]));
  const sortedProducts = db.products.map(p => ({
      barcode: p.barcode,
      barcodes: Array.isArray(p.barcodes) && p.barcodes.length ? p.barcodes : [p.barcode],
      name: p.nameFr || p.name,
      nameFr: p.nameFr || p.name,
      nameAr: p.nameAr || '',
      price: Number(p.price) || 0,
      costPrice: Number.isFinite(Number(p.costPrice)) && Number(p.costPrice) >= 0 ? Number(p.costPrice) : 0,
      stock: Number(p.stock) || 0,
      image: p.image || '',
      displayOrder: Number.isFinite(Number(p.displayOrder)) ? Number(p.displayOrder) : 0
    }));
  if (orderArr.length) {
    sortedProducts.sort((a, b) => {
      const ra = orderRank.has(a.barcode.toLowerCase()) ? orderRank.get(a.barcode.toLowerCase()) : 1e6;
      const rb = orderRank.has(b.barcode.toLowerCase()) ? orderRank.get(b.barcode.toLowerCase()) : 1e6;
      if (ra !== rb) return ra - rb;
      return a.displayOrder - b.displayOrder;
    });
  }

  return {
    appVersion: APP_VERSION,
    updateNotice: pendingUpdateNotice,
    shopName: db.settings.shopName || 'Ma Super Boutique',
    shopPhone: db.settings.shopPhone || '',
    shopAddress: db.settings.shopAddress || '',
    whatsappPhone: db.settings.whatsappPhone || '',
    whatsappIntervalHours: parseIntervalHours(db.settings.whatsappIntervalHours, 4),
    whatsappAutoSend: db.settings.whatsappAutoSend !== '0',
    noPrinterMode: db.settings.noPrinterMode === '1',
    allowZeroStock: db.settings.allowZeroStock !== '0',
    scanBeep: db.settings.scanBeep !== '0',
    posLayout: ['layout1','layout2','layout3','layout4'].includes(db.settings.posLayout) ? db.settings.posLayout : 'layout2',
    productDisplayOrder: orderArr,
    pin: db.settings.pin || '2002',
    debtEnabled,
    products: sortedProducts,
    history: db.sales.slice().reverse(),
    approvedClients,
    accounts: (db.accounts || []).map(a => ({
      id: a.id,
      firstName: a.firstName,
      lastName: a.lastName,
      createdAt: a.createdAt,
      posLayout: ['layout1','layout2','layout3','layout4'].includes(a.posLayout) ? a.posLayout : (db.settings.posLayout || 'layout2')
    })),
    bons: (db.bons || []).slice().reverse()
  };
}

function isSameLocalDate(item, targetDateKey) {
  if (item?.timestamp) {
    const d = new Date(item.timestamp);
    if (!Number.isNaN(d.getTime())) return getLocalDateKey(d) === targetDateKey;
  }
  if (item?.date && typeof item.date === 'string') {
    if (item.date.startsWith(targetDateKey)) return true;
    const match = item.date.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (match) {
      const dStr = `${match[3]}-${match[2].padStart(2, '0')}-${match[1].padStart(2, '0')}`;
      return dStr === targetDateKey;
    }
  }
  return false;
}

function closeOpenAccountSessions(accountId = null) {
  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  let changed = false;
  for (const s of db.accountSessions || []) {
    if (!s.logoutAt && (!accountId || s.accountId === accountId)) {
      s.logoutAt = nowIso;
      const startMs = new Date(s.loginAt).getTime();
      s.durationMs = Number.isFinite(startMs) ? Math.max(0, nowMs - startMs) : 0;
      changed = true;
    }
  }
  return changed;
}

function computeWorkedMs(sessions, nowMs = Date.now()) {
  let total = 0;
  for (const s of sessions) {
    const start = new Date(s.loginAt).getTime();
    if (!Number.isFinite(start)) continue;
    if (s.logoutAt) {
      total += Number.isFinite(s.durationMs) ? s.durationMs : Math.max(0, new Date(s.logoutAt).getTime() - start);
    } else {
      total += Math.max(0, nowMs - start);
    }
  }
  return total;
}

function getSaleRefundedTotal(sale) {
  if (!sale) return 0;
  const total = Number(sale.total) || 0;
  if (sale.status === 'refunded') return total;
  return Math.min(total, Math.max(0, Number(sale.refundedTotal) || 0));
}

function getEffectiveSaleTotal(sale) {
  if (!sale) return 0;
  const total = Number(sale.total) || 0;
  if (sale.status === 'refunded') return 0;
  return Math.max(0, total - getSaleRefundedTotal(sale));
}

function getEffectiveItemQuantity(sale, item) {
  const qty = Number(item?.quantity) || 0;
  if (sale?.status === 'refunded') return 0;
  const returned = Math.min(qty, Math.max(0, Number(item?.refundedQty) || 0));
  return Math.max(0, qty - returned);
}

function getPriorDayCashRefundsForDate(sales, targetDateKey, accountId = '') {
  let amount = 0;
  let count = 0;
  for (const s of (sales || [])) {
    if (isSameLocalDate(s, targetDateKey)) continue;
    if (s.paymentMethod === 'debt') continue;
    const events = Array.isArray(s.refunds) && s.refunds.length
      ? s.refunds
      : (s.status === 'refunded' && s.refund ? [{ ...s.refund, amount: Number(s.total) || 0 }] : []);
    for (const ev of events) {
      if (!ev?.timestamp) continue;
      const d = new Date(ev.timestamp);
      if (Number.isNaN(d.getTime()) || getLocalDateKey(d) !== targetDateKey) continue;
      if (accountId && (ev.cashierId || s.cashierId) !== accountId) continue;
      const evAmt = Number(ev.amount) || 0;
      if (evAmt > 0) {
        amount += evAmt;
        count++;
      }
    }
  }
  return { amount, count };
}

function getTodayRefundMetrics(sales, targetDateKey, accountId = '') {
  let refundedTotal = 0;
  let refundsCount = 0;
  for (const s of (sales || [])) {
    const events = Array.isArray(s.refunds) && s.refunds.length
      ? s.refunds
      : (s.status === 'refunded' && s.refund ? [{ ...s.refund, amount: Number(s.total) || 0 }] : []);
    if (events.length) {
      for (const ev of events) {
        if (!ev?.timestamp) continue;
        const d = new Date(ev.timestamp);
        if (Number.isNaN(d.getTime()) || getLocalDateKey(d) !== targetDateKey) continue;
        if (accountId && (ev.cashierId || s.cashierId) !== accountId) continue;
        refundedTotal += Number(ev.amount) || 0;
        refundsCount++;
      }
    } else if (s.status === 'refunded' && isSameLocalDate(s, targetDateKey)) {
      if (accountId && s.cashierId !== accountId) continue;
      refundedTotal += Number(s.total) || 0;
      refundsCount++;
    }
  }
  return { refundedTotal: Math.round(refundedTotal), refundsCount };
}

function getTodayRefundEvents(sales, targetDateKey, accountId = '') {
  const list = [];
  for (const s of (sales || [])) {
    const events = Array.isArray(s.refunds) && s.refunds.length
      ? s.refunds
      : (s.status === 'refunded' && s.refund ? [{ ...s.refund, amount: Number(s.total) || 0, items: s.items || [] }] : []);
    if (events.length) {
      for (const ev of events) {
        if (!ev?.timestamp) continue;
        const d = new Date(ev.timestamp);
        if (Number.isNaN(d.getTime()) || getLocalDateKey(d) !== targetDateKey) continue;
        if (accountId && (ev.cashierId || s.cashierId) !== accountId) continue;
        list.push({
          id: ev.id || '',
          saleId: s.id,
          timestamp: ev.timestamp,
          soldAt: s.timestamp || s.date || '',
          mode: ev.mode === 'exchange' ? 'exchange' : 'refund',
          cashierId: ev.cashierId || s.cashierId || null,
          cashierName: ev.cashierName || s.cashierName || '',
          soldCashierName: s.cashierName || '',
          reason: ev.reason || '',
          amount: Math.round(Number(ev.amount) || 0),
          items: Array.isArray(ev.items) && ev.items.length
            ? ev.items.map(it => ({
                barcode: it.barcode || '',
                name: it.name || it.barcode || 'Article',
                quantity: Number(it.quantity) || 1,
                price: Number(it.price) || 0,
                amount: Math.round(Number(it.amount) || (Number(it.price) || 0) * (Number(it.quantity) || 1))
              }))
            : (Array.isArray(s.items) ? s.items.map(it => ({
                barcode: it.barcode || '',
                name: it.name || it.barcode || 'Article',
                quantity: Number(it.quantity) || 1,
                price: Number(it.price) || 0,
                amount: Math.round((Number(it.price) || 0) * (Number(it.quantity) || 1))
              })) : [])
        });
      }
    } else if (s.status === 'refunded' && isSameLocalDate(s, targetDateKey)) {
      if (accountId && s.cashierId !== accountId) continue;
      list.push({
        id: '',
        saleId: s.id,
        timestamp: s.timestamp || new Date().toISOString(),
        soldAt: s.timestamp || s.date || '',
        mode: 'refund',
        cashierId: s.cashierId || null,
        cashierName: s.cashierName || '',
        soldCashierName: s.cashierName || '',
        reason: '',
        amount: Math.round(Number(s.total) || 0),
        items: Array.isArray(s.items) ? s.items.map(it => ({
          barcode: it.barcode || '',
          name: it.name || it.barcode || 'Article',
          quantity: Number(it.quantity) || 1,
          price: Number(it.price) || 0,
          amount: Math.round((Number(it.price) || 0) * (Number(it.quantity) || 1))
        })) : []
      });
    }
  }
  return list.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

function getTodayCreditEvents(sales, targetDateKey, accountId = '') {
  const list = [];
  for (const s of (sales || [])) {
    if (s.paymentMethod !== 'debt') continue;
    if (!isSameLocalDate(s, targetDateKey)) continue;
    if (accountId && s.cashierId !== accountId) continue;
    const netAmount = getEffectiveSaleTotal(s);
    if (netAmount <= 0 && s.status === 'refunded') continue;
    const client = (db.creditClients || []).find(c => c.id === s.clientId);
    list.push({
      saleId: s.id,
      timestamp: s.timestamp || new Date().toISOString(),
      date: s.date || '',
      clientId: s.clientId || null,
      clientName: s.clientName || (client ? `${client.firstName} ${client.lastName}`.trim() : 'Client'),
      clientPhone: client ? client.phone : '',
      cashierId: s.cashierId || null,
      cashierName: s.cashierName || '',
      amount: Math.round(netAmount),
      originalAmount: Math.round(Number(s.total) || 0),
      items: (Array.isArray(s.items) ? s.items : [])
        .map(it => ({
          name: it.name || it.barcode || 'Article',
          quantity: getEffectiveItemQuantity(s, it),
          price: Number(it.price) || 0
        }))
        .filter(it => it.quantity > 0)
    });
  }
  return list.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

function buildFicheTechnique(accountId = '', dateKey = getLocalDateKey()) {
  const now = new Date();
  const targetDate = dateKey || getLocalDateKey(now);
  const dateLisible = now.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const heureLisible = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  const daySales = (db.sales || []).filter(s => isSameLocalDate(s, targetDate));
  const filteredSales = accountId ? daySales.filter(s => s.cashierId === accountId) : daySales;

  const priorCash = getPriorDayCashRefundsForDate(db.sales, targetDate, accountId);
  const refundMetrics = getTodayRefundMetrics(db.sales, targetDate, accountId);
  const refundEvents = getTodayRefundEvents(db.sales, targetDate, accountId);
  const creditEvents = getTodayCreditEvents(db.sales, targetDate, accountId);

  const totalTickets = filteredSales.filter(s => s.status !== 'refunded').length;
  const caTotal = filteredSales.reduce((acc, s) => acc + getEffectiveSaleTotal(s), 0) - priorCash.amount;
  const totalEspeces = filteredSales.filter(s => s.paymentMethod !== 'debt').reduce((acc, s) => acc + getEffectiveSaleTotal(s), 0) - priorCash.amount;
  const totalDettes = filteredSales.filter(s => s.paymentMethod === 'debt').reduce((acc, s) => acc + getEffectiveSaleTotal(s), 0);

  const dayPayments = (db.creditPayments || []).filter(p => isSameLocalDate(p, targetDate));
  const totalVersements = dayPayments.reduce((acc, p) => acc + (Number(p.amount) || 0), 0);
  const soldeCaisseEspeces = totalEspeces + (accountId ? 0 : totalVersements);

  const daySessions = (db.accountSessions || []).filter(s => {
    const d = new Date(s.loginAt);
    if (Number.isNaN(d.getTime())) return false;
    return getLocalDateKey(d) === targetDate && (!accountId || s.accountId === accountId);
  });
  const workedMs = computeWorkedMs(daySessions);

  const quantitesParProduit = {};
  for (const v of filteredSales) {
    if (Array.isArray(v.items)) {
      for (const it of v.items) {
        const netQty = getEffectiveItemQuantity(v, it);
        if (netQty <= 0) continue;
        const nom = it.name || it.barcode || 'Article';
        quantitesParProduit[nom] = (quantitesParProduit[nom] || 0) + netQty;
      }
    }
  }
  const produitsTries = Object.entries(quantitesParProduit).sort((a, b) => b[1] - a[1]);
  const topProduit = produitsTries[0] ? `${produitsTries[0][0]} (${produitsTries[0][1]})` : '-';

  let cashierName = '';
  if (accountId) {
    const acc = (db.accounts || []).find(a => a.id === accountId);
    cashierName = acc ? `${acc.firstName} ${acc.lastName}`.trim() : '';
  }

  const cashierBreakdown = (db.accounts || []).map(acc => {
    const cSales = daySales.filter(s => s.cashierId === acc.id);
    const cPrior = getPriorDayCashRefundsForDate(db.sales, targetDate, acc.id);
    const cRefunds = getTodayRefundMetrics(db.sales, targetDate, acc.id);
    const cSessions = (db.accountSessions || []).filter(s => {
      const d = new Date(s.loginAt);
      return !Number.isNaN(d.getTime()) && getLocalDateKey(d) === targetDate && s.accountId === acc.id;
    });
    return {
      accountId: acc.id,
      name: `${acc.firstName} ${acc.lastName}`.trim(),
      ticketsCount: cSales.filter(s => s.status !== 'refunded').length,
      salesTotal: Math.round(cSales.reduce((a, s) => a + getEffectiveSaleTotal(s), 0) - cPrior.amount),
      cashTotal: Math.round(cSales.filter(s => s.paymentMethod !== 'debt').reduce((a, s) => a + getEffectiveSaleTotal(s), 0) - cPrior.amount),
      debtTotal: Math.round(cSales.filter(s => s.paymentMethod === 'debt').reduce((a, s) => a + getEffectiveSaleTotal(s), 0)),
      refundedTotal: cRefunds.refundedTotal,
      refundsCount: cRefunds.refundsCount,
      workedMs: computeWorkedMs(cSessions),
      sessions: cSessions.map(s => ({ loginAt: s.loginAt, logoutAt: s.logoutAt, durationMs: s.durationMs || 0 }))
    };
  });

  return {
    dateKey: targetDate,
    dateLisible,
    heureLisible,
    accountId: accountId || null,
    cashierName,
    totalTickets,
    caTotal: Math.round(caTotal),
    totalEspeces: Math.round(totalEspeces),
    totalDettes: Math.round(totalDettes),
    creditCount: creditEvents.length,
    creditEvents,
    totalVersements: Math.round(totalVersements),
    totalRefunded: refundMetrics.refundedTotal,
    refundsCount: refundMetrics.refundsCount,
    refundEvents,
    soldeCaisseEspeces: Math.round(soldeCaisseEspeces),
    workedMs,
    sessions: daySessions.map(s => ({
      id: s.id,
      accountName: s.accountName,
      loginAt: s.loginAt,
      logoutAt: s.logoutAt,
      durationMs: s.durationMs || 0
    })),
    topProduit,
    cashierBreakdown
  };
}

function mergeDatabasePayload(rawInput) {
  const parsed = typeof rawInput === 'string' ? JSON.parse(rawInput) : rawInput;
  const payload = parsed?.data && typeof parsed.data === 'object' ? parsed.data : parsed;
  if (!payload || typeof payload !== 'object') {
    throw new Error('Format JSON invalide.');
  }

  const summary = {
    productsAdded: 0,
    productsUpdated: 0,
    salesAdded: 0,
    clientsAdded: 0,
    debtsAdded: 0,
    paymentsAdded: 0,
    accountsAdded: 0,
    bonsAdded: 0
  };

  if (Array.isArray(payload.products)) {
    for (const rawProd of payload.products) {
      if (!rawProd || !rawProd.barcode) continue;
      const incoming = normalizeProductRecord(rawProd);
      if (!incoming.barcode) continue;
      const existing = findProductByAnyBarcode(db.products, incoming.barcode);
      if (existing) {
        const mergedCodes = Array.from(new Set([
          existing.barcode,
          ...(Array.isArray(existing.barcodes) ? existing.barcodes : []),
          ...incoming.barcodes
        ]));
        existing.barcodes = mergedCodes;
        if (!existing.nameFr && incoming.nameFr) existing.nameFr = incoming.nameFr;
        if (!existing.nameAr && incoming.nameAr) existing.nameAr = incoming.nameAr;
        if (!existing.image && incoming.image) existing.image = incoming.image;
        if ((!Number(existing.costPrice) || Number(existing.costPrice) <= 0) && Number(incoming.costPrice) > 0) {
          existing.costPrice = Number(incoming.costPrice);
        }
        summary.productsUpdated++;
      } else {
        db.products.push({
          barcode: incoming.barcode,
          barcodes: incoming.barcodes,
          name: incoming.nameFr || incoming.nameAr || incoming.name || incoming.barcode,
          nameFr: incoming.nameFr || incoming.name || '',
          nameAr: incoming.nameAr || '',
          price: Number(incoming.price) > 0 ? Number(incoming.price) : 1,
          costPrice: Number.isFinite(Number(incoming.costPrice)) && Number(incoming.costPrice) >= 0 ? Number(incoming.costPrice) : 0,
          stock: Number.isInteger(Number(incoming.stock)) && Number(incoming.stock) >= 0 ? Number(incoming.stock) : 0,
          image: incoming.image || ''
        });
        summary.productsAdded++;
      }
    }
  }

  if (Array.isArray(payload.sales)) {
    const existingSaleIds = new Set(db.sales.map(s => String(s.id)));
    for (const s of payload.sales) {
      if (s && s.id && !existingSaleIds.has(String(s.id))) {
        db.sales.push(s);
        existingSaleIds.add(String(s.id));
        summary.salesAdded++;
      }
    }
  }

  if (Array.isArray(payload.creditClients)) {
    const existingIds = new Set(db.creditClients.map(c => c.id));
    const existingPhones = new Set(db.creditClients.map(c => String(c.phone || '').trim()));
    for (const c of payload.creditClients) {
      if (!c || !c.firstName) continue;
      const phone = String(c.phone || '').trim();
      if ((c.id && existingIds.has(c.id)) || (phone && existingPhones.has(phone))) continue;
      const nextId = c.id || (db.creditClients.reduce((m, x) => Math.max(m, x.id || 0), 0) + 1);
      db.creditClients.push({ ...c, id: nextId, active: c.active !== false });
      existingIds.add(nextId);
      if (phone) existingPhones.add(phone);
      summary.clientsAdded++;
    }
  }

  if (Array.isArray(payload.creditDebts)) {
    const existingDebtIds = new Set(db.creditDebts.map(d => String(d.id)));
    for (const d of payload.creditDebts) {
      if (d && d.id && !existingDebtIds.has(String(d.id))) {
        db.creditDebts.push(d);
        existingDebtIds.add(String(d.id));
        summary.debtsAdded++;
      }
    }
  }

  if (Array.isArray(payload.creditPayments)) {
    const existingPayIds = new Set(db.creditPayments.map(p => String(p.id)));
    for (const p of payload.creditPayments) {
      if (p && p.id && !existingPayIds.has(String(p.id))) {
        db.creditPayments.push(p);
        existingPayIds.add(String(p.id));
        summary.paymentsAdded++;
      }
    }
  }

  if (Array.isArray(payload.accounts)) {
    const existingAccIds = new Set(db.accounts.map(a => String(a.id)));
    for (const a of payload.accounts) {
      if (a && a.id && a.firstName && !existingAccIds.has(String(a.id))) {
        db.accounts.push(a);
        existingAccIds.add(String(a.id));
        summary.accountsAdded++;
      }
    }
  }

  if (Array.isArray(payload.accountSessions)) {
    const existingSessIds = new Set(db.accountSessions.map(s => String(s.id)));
    for (const s of payload.accountSessions) {
      if (s && s.id && !existingSessIds.has(String(s.id))) {
        db.accountSessions.push(s);
        existingSessIds.add(String(s.id));
      }
    }
  }

  if (Array.isArray(payload.bons)) {
    const existingBonIds = new Set(db.bons.map(b => String(b.id)));
    for (const b of payload.bons) {
      if (b && b.id && !existingBonIds.has(String(b.id))) {
        db.bons.push(b);
        existingBonIds.add(String(b.id));
        summary.bonsAdded++;
      }
    }
  }

  saveDatabaseSync();
  return summary;
}

// Générateur du bilan récapitulatif du jour (pour Ticket Z et WhatsApp)
function genererBilanDuJourTexte() {
  const now = new Date();
  const aujourdhuiStr = getLocalDateKey(now);
  const dateLisible = now.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const heureLisible = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  // Ventes du jour (sur base timestamp ISO en heure locale ou champ date)
  const ventesDuJour = (db.sales || []).filter(s => isSameLocalDate(s, aujourdhuiStr));
  const priorCash = getPriorDayCashRefundsForDate(db.sales, aujourdhuiStr);
  const refundMetrics = getTodayRefundMetrics(db.sales, aujourdhuiStr);

  const totalTickets = ventesDuJour.filter(s => s.status !== 'refunded').length;
  const caTotal = ventesDuJour.reduce((acc, s) => acc + getEffectiveSaleTotal(s), 0) - priorCash.amount;
  const totalEspeces = ventesDuJour.filter(s => s.paymentMethod !== 'debt').reduce((acc, s) => acc + getEffectiveSaleTotal(s), 0) - priorCash.amount;
  const totalDettes = ventesDuJour.filter(s => s.paymentMethod === 'debt').reduce((acc, s) => acc + getEffectiveSaleTotal(s), 0);

  // Versements de remboursement reçus aujourd'hui (heure locale)
  const versementsDuJour = (db.creditPayments || []).filter(p => {
    if (p.timestamp) {
      const d = new Date(p.timestamp);
      if (!Number.isNaN(d.getTime())) return getLocalDateKey(d) === aujourdhuiStr;
    }
    if (p.date && typeof p.date === 'string' && p.date.includes(aujourdhuiStr)) return true;
    return false;
  });
  const totalVersements = versementsDuJour.reduce((acc, p) => acc + (Number(p.amount) || 0), 0);

  // Solde espèces réel estimé encaissé aujourd'hui = ventes espèces nettes + versements de dettes reçus
  const soldeCaisseEspeces = totalEspeces + totalVersements;

  // Top produit le plus vendu du jour (hors articles remboursés)
  const quantitesParProduit = {};
  for (const v of ventesDuJour) {
    if (Array.isArray(v.items)) {
      for (const it of v.items) {
        const netQty = getEffectiveItemQuantity(v, it);
        if (netQty <= 0) continue;
        const nom = it.name || it.barcode || 'Article';
        quantitesParProduit[nom] = (quantitesParProduit[nom] || 0) + netQty;
      }
    }
  }

  const produitsTries = Object.entries(quantitesParProduit).sort((a, b) => b[1] - a[1]);
  const top1 = produitsTries[0] ? `${produitsTries[0][0]} (${produitsTries[0][1]} vendus)` : 'Aucun article vendu';

  const refundEvents = getTodayRefundEvents(db.sales, aujourdhuiStr);
  const creditEvents = getTodayCreditEvents(db.sales, aujourdhuiStr);

  const nomBoutique = db.settings.shopName || 'Ma Boutique';
  const telBoutique = db.settings.shopPhone ? `\n☎ Contact : ${db.settings.shopPhone}` : '';
  const ligneRemboursements = refundMetrics.refundsCount > 0
    ? `\n↩ *Retours / remboursements déduits :* -${refundMetrics.refundedTotal.toLocaleString('fr-FR')} DA (${refundMetrics.refundsCount})`
    : '';

  const detailsCredits = creditEvents.length
    ? '\n\n📝 *Détail des crédits du jour :*\n' + creditEvents.slice(0, 10).map(ev => {
        const hhmm = new Date(ev.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        const who = ev.cashierName ? ` · par ${ev.cashierName}` : '';
        const itemsTxt = (ev.items || []).map(i => `${i.name} ×${i.quantity}`).join(', ');
        return `• ${hhmm} — ${ev.clientName}${who} : ${itemsTxt} (-${ev.amount.toLocaleString('fr-FR')} DA)`;
      }).join('\n')
    : '';

  const detailsRetours = refundEvents.length
    ? '\n\n📋 *Détail des retours du jour :*\n' + refundEvents.slice(0, 8).map(ev => {
        const hhmm = new Date(ev.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        const who = ev.cashierName || 'Caisse';
        const itemsTxt = (ev.items || []).map(i => `${i.name} ×${i.quantity}`).join(', ');
        return `• ${hhmm} — ${who} : ${itemsTxt} (-${ev.amount.toLocaleString('fr-FR')} DA)`;
      }).join('\n')
    : '';

  const message = `📊 *BILAN DE CAISSE (TICKET Z) — ${nomBoutique.toUpperCase()}*${telBoutique}
📅 *Date :* ${dateLisible} à ${heureLisible}

🧾 *Total des reçus actifs :* ${totalTickets} ticket(s)
💰 *Chiffre d'affaires net :* ${Math.round(caTotal).toLocaleString('fr-FR')} DA
💵 *Espèces encaissées (net) :* ${Math.round(totalEspeces).toLocaleString('fr-FR')} DA
📝 *Ventes à crédit (Corsi) :* ${totalDettes > 0 ? '-' : ''}${Math.round(totalDettes).toLocaleString('fr-FR')} DA (${creditEvents.length})
🤝 *Remboursements dettes reçus :* ${Math.round(totalVersements).toLocaleString('fr-FR')} DA${ligneRemboursements}
━━━━━━━━━━━━━━━━━━
💼 *TOTAL ENCAISSÉ EN CAISSE :* ${Math.round(soldeCaisseEspeces).toLocaleString('fr-FR')} DA${detailsCredits}${detailsRetours}

🏆 *Produit le plus vendu :*
👉 ${top1}

✅ Rapport de caisse généré avec succès.`;

  return {
    dateLisible,
    heureLisible,
    totalTickets,
    caTotal: Math.round(caTotal),
    totalEspeces: Math.round(totalEspeces),
    totalDettes: Math.round(totalDettes),
    creditCount: creditEvents.length,
    creditEvents,
    totalVersements: Math.round(totalVersements),
    totalRefunded: refundMetrics.refundedTotal,
    refundsCount: refundMetrics.refundsCount,
    soldeCaisseEspeces: Math.round(soldeCaisseEspeces),
    topProduit: top1,
    message
  };
}

// Données d'administration des crédits/dettes
function getCreditAdminData() {
  const clients = db.creditClients.map(c => {
    const totalBorrowed = db.creditDebts
      .filter(d => d.clientId === c.id)
      .reduce((s, d) => s + (Number(d.amount) || 0), 0);
    const totalRepaid = db.creditPayments
      .filter(p => p.clientId === c.id)
      .reduce((s, p) => s + (Number(p.amount) || 0), 0);
    const totalOwed = totalBorrowed - totalRepaid;

    return {
      id: c.id,
      first_name: c.firstName,
      last_name: c.lastName,
      phone: c.phone,
      credit_limit: Number(c.creditLimit) > 0 ? Number(c.creditLimit) : 0,
      active: c.active ? 1 : 0,
      total_borrowed: totalBorrowed,
      total_repaid: totalRepaid,
      total_owed: Math.max(0, totalOwed)
    };
  });

  const debts = db.creditDebts.map(d => {
    const c = db.creditClients.find(cl => cl.id === d.clientId);
    return {
      id: d.id,
      sale_id: d.saleId,
      client_id: d.clientId,
      amount: d.amount,
      timestamp: d.timestamp,
      items: d.items,
      first_name: c ? c.firstName : '',
      last_name: c ? c.lastName : '',
      phone: c ? c.phone : ''
    };
  }).reverse();

  const payments = db.creditPayments.map(p => {
    const c = db.creditClients.find(cl => cl.id === p.clientId);
    return {
      id: p.id,
      client_id: p.clientId,
      amount: p.amount,
      timestamp: p.timestamp,
      note: p.note || '',
      first_name: c ? c.firstName : '',
      last_name: c ? c.lastName : '',
      phone: c ? c.phone : ''
    };
  }).reverse();

  return { clients, debts, payments };
}

// Types MIME
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 10_000_000) {
        req.destroy();
        reject(new Error('Corps de requête trop volumineux.'));
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        reject(new Error('JSON invalide.'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(data));
}

// Serveur HTTP principal
const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(parsedUrl.pathname);

  // Headers CORS pour compatibilité
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  try {
    // ═══════════════ API ROUTES ═══════════════

    // 1. Chargement des données complètes
    if (pathname === '/api/load' && req.method === 'GET') {
      return sendJson(res, 200, getFullData());
    }

    // 2. Vérification PIN gérant
    if (pathname === '/api/verify-pin' && req.method === 'POST') {
      const { pin } = await readJsonBody(req);
      const savedPin = db.settings.pin || '2002';
      if (typeof pin === 'string' && pin === savedPin) {
        adminSessionToken = randomUUID();
        return sendJson(res, 200, { token: adminSessionToken });
      }
      return sendJson(res, 401, { error: 'Code incorrect.', token: '' });
    }

    // 3. Changement du code PIN
    if (pathname === '/api/change-pin' && req.method === 'POST') {
      const { token, oldPin, newPin } = await readJsonBody(req);
      verifierAdmin(token);
      const savedPin = db.settings.pin || '2002';
      if (oldPin !== savedPin) {
        return sendJson(res, 400, { error: 'L’ancien code PIN est erroné.' });
      }
      if (!newPin || typeof newPin !== 'string' || newPin.length < 4) {
        return sendJson(res, 400, { error: 'Le nouveau code PIN doit comporter au moins 4 chiffres.' });
      }
      db.settings.pin = newPin;
      saveDatabaseSync();
      return sendJson(res, 200, { success: true, message: 'Code PIN mis à jour avec succès.' });
    }

    // 4. Activer/désactiver les crédits
    if (pathname === '/api/settings/debt-enabled' && req.method === 'POST') {
      const { token, enabled } = await readJsonBody(req);
      verifierAdmin(token);
      db.settings.debt_enabled = enabled ? '1' : '0';
      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    // 5. Nom de la boutique (rétro-compatibilité)
    if (pathname === '/api/settings/shop-name' && req.method === 'POST') {
      const { name } = await readJsonBody(req);
      if (!name || !name.trim()) return sendJson(res, 400, { error: 'Nom de boutique vide.' });
      db.settings.shopName = name.trim();
      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    // 5b. Informations complètes boutique & WhatsApp (Protégé par Code PIN)
    if (pathname === '/api/settings/shop-info' && req.method === 'POST') {
      const { token, name, phone, address, whatsappPhone, whatsappIntervalHours, whatsappAutoSend, noPrinterMode, allowZeroStock, scanBeep } = await readJsonBody(req);
      verifierAdmin(token);
      if (name && name.trim()) db.settings.shopName = name.trim();
      if (phone !== undefined) db.settings.shopPhone = String(phone || '').trim();
      if (address !== undefined) db.settings.shopAddress = String(address || '').trim();
      if (whatsappPhone !== undefined) db.settings.whatsappPhone = String(whatsappPhone || '').trim();
      if (whatsappIntervalHours !== undefined) db.settings.whatsappIntervalHours = parseIntervalHours(whatsappIntervalHours, 4);
      if (whatsappAutoSend !== undefined) db.settings.whatsappAutoSend = whatsappAutoSend ? '1' : '0';
      if (noPrinterMode !== undefined) db.settings.noPrinterMode = noPrinterMode ? '1' : '0';
      if (allowZeroStock !== undefined) db.settings.allowZeroStock = allowZeroStock ? '1' : '0';
      if (scanBeep !== undefined) db.settings.scanBeep = scanBeep ? '1' : '0';
      saveDatabaseSync();
      return sendJson(res, 200, { success: true, message: 'Paramètres enregistrés avec succès.' });
    }

    // 5g. Importer les produits de base manquants (Protégé par Code PIN)
    if (pathname === '/api/products/import-starters' && req.method === 'POST') {
      const { token } = await readJsonBody(req);
      verifierAdmin(token);
      const added = syncMissingStarterProducts();
      saveDatabaseSync();
      return sendJson(res, 200, { success: true, added });
    }

    // 5h. Exporter sauvegarde complète (Protégé par Code PIN)
    if (pathname === '/api/backup/export' && req.method === 'GET') {
      const token = parsedUrl.searchParams.get('token') || req.headers.authorization?.replace(/^Bearer\s+/i, '');
      verifierAdmin(token);
      return sendJson(res, 200, {
        exportedAt: new Date().toISOString(),
        version: 2,
        data: db
      });
    }

    // 5i. Restaurer une sauvegarde complète (Protégé par Code PIN)
    if (pathname === '/api/backup/import' && req.method === 'POST') {
      const { token, backup } = await readJsonBody(req);
      verifierAdmin(token);
      const payload = backup?.data && typeof backup.data === 'object' ? backup.data : backup;
      if (!payload || !Array.isArray(payload.products) || !Array.isArray(payload.sales)) {
        return sendJson(res, 400, { error: 'Fichier de sauvegarde invalide.' });
      }
      try {
        if (fs.existsSync(DB_FILE)) {
          fs.copyFileSync(DB_FILE, path.join(BACKUPS_DIR, `boutique-db.pre-restore-${Date.now()}.json`));
        }
      } catch {}
      db = {
        settings: { ...db.settings, ...(payload.settings || {}) },
        products: Array.isArray(payload.products) ? payload.products : [],
        sales: Array.isArray(payload.sales) ? payload.sales : [],
        creditClients: Array.isArray(payload.creditClients) ? payload.creditClients : [],
        creditDebts: Array.isArray(payload.creditDebts) ? payload.creditDebts : [],
        creditPayments: Array.isArray(payload.creditPayments) ? payload.creditPayments : []
      };
      saveDatabaseSync();
      createDailyBackup(true);
      return sendJson(res, 200, { success: true });
    }

    // 5j. Import / Fusionner JSON (sans écraser les données existantes)
    if (pathname === '/api/backup/merge' && req.method === 'POST') {
      const { token, payload } = await readJsonBody(req);
      verifierAdmin(token);
      if (!payload) {
        return sendJson(res, 400, { error: 'Données JSON manquantes.' });
      }
      try {
        if (fs.existsSync(DB_FILE)) {
          fs.copyFileSync(DB_FILE, path.join(BACKUPS_DIR, `boutique-db.pre-merge-${Date.now()}.json`));
        }
      } catch {}
      const summary = mergeDatabasePayload(payload);
      return sendJson(res, 200, { success: true, summary });
    }

    // 5k. Acquitter la notification de mise à jour
    if (pathname === '/api/update-notice/dismiss' && req.method === 'POST') {
      pendingUpdateNotice = null;
      return sendJson(res, 200, { success: true });
    }

    // 5l. Comptes & Profils Caissiers
    if (pathname === '/api/accounts/admin-data' && req.method === 'GET') {
      const token = parsedUrl.searchParams.get('token') || req.headers.authorization?.replace(/^Bearer\s+/i, '');
      verifierAdmin(token);
      const todayKey = getLocalDateKey();
      const accounts = (db.accounts || []).map(acc => {
        const sessions = (db.accountSessions || []).filter(s => s.accountId === acc.id).slice().reverse();
        const todaySessions = sessions.filter(s => {
          const d = new Date(s.loginAt);
          return !Number.isNaN(d.getTime()) && getLocalDateKey(d) === todayKey;
        });
        const totalWorkedMs = computeWorkedMs(sessions);
        const todayWorkedMs = computeWorkedMs(todaySessions);
        const todaySales = (db.sales || []).filter(s => s.cashierId === acc.id && isSameLocalDate(s, todayKey));
        const priorCash = getPriorDayCashRefundsForDate(db.sales, todayKey, acc.id);
        const refundMetrics = getTodayRefundMetrics(db.sales, todayKey, acc.id);
        const todaySalesTotal = Math.round(todaySales.reduce((a, s) => a + getEffectiveSaleTotal(s), 0) - priorCash.amount);
        return {
          id: acc.id,
          firstName: acc.firstName,
          lastName: acc.lastName,
          createdAt: acc.createdAt,
          isOnline: sessions.some(s => !s.logoutAt),
          todayWorkedMs,
          totalWorkedMs,
          todayTickets: todaySales.filter(s => s.status !== 'refunded').length,
          todaySalesTotal,
          todayRefundedTotal: refundMetrics.refundedTotal,
          sessions: sessions.slice(0, 12),
          posLayout: ['layout1','layout2','layout3','layout4'].includes(acc.posLayout) ? acc.posLayout : (db.settings.posLayout || 'layout2')
        };
      });
      return sendJson(res, 200, { accounts });
    }

    if (pathname === '/api/accounts/create' && req.method === 'POST') {
      const { token, firstName, lastName, pin, confirmPin } = await readJsonBody(req);
      verifierAdmin(token);
      const fn = String(firstName || '').trim();
      const ln = String(lastName || '').trim();
      const p = String(pin || '');
      const cp = String(confirmPin || '');
      if (!fn || !ln) {
        return sendJson(res, 400, { error: 'Prénom et Nom obligatoires.' });
      }
      if (p.length < 4) {
        return sendJson(res, 400, { error: 'Le code PIN / mot de passe doit contenir au moins 4 caractères.' });
      }
      if (p !== cp) {
        return sendJson(res, 400, { error: 'Les deux codes ne correspondent pas.' });
      }
      const account = {
        id: `ACC-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        firstName: fn,
        lastName: ln,
        pin: p,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      db.accounts.push(account);
      saveDatabaseSync();
      return sendJson(res, 200, {
        success: true,
        account: { id: account.id, firstName: account.firstName, lastName: account.lastName, createdAt: account.createdAt }
      });
    }

    if (pathname === '/api/accounts/delete' && req.method === 'POST') {
      const { token, accountId } = await readJsonBody(req);
      verifierAdmin(token);
      if (!accountId) return sendJson(res, 400, { error: 'Compte introuvable.' });
      closeOpenAccountSessions(accountId);
      db.accounts = db.accounts.filter(a => a.id !== accountId);
      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    if (pathname === '/api/accounts/reset-pin' && req.method === 'POST') {
      const { token, accountId, newPin } = await readJsonBody(req);
      verifierAdmin(token);
      const acc = db.accounts.find(a => a.id === accountId);
      if (!acc) return sendJson(res, 404, { error: 'Compte introuvable.' });
      if (!newPin || String(newPin).length < 4) {
        return sendJson(res, 400, { error: 'Le code doit contenir au moins 4 caractères.' });
      }
      acc.pin = String(newPin);
      acc.updatedAt = new Date().toISOString();
      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    if (pathname === '/api/accounts/login' && req.method === 'POST') {
      const { accountId, pin } = await readJsonBody(req);
      const acc = db.accounts.find(a => a.id === accountId);
      if (!acc) return sendJson(res, 404, { error: 'Profil introuvable.' });
      if (String(pin || '') !== String(acc.pin || '')) {
        return sendJson(res, 401, { error: 'Code PIN / mot de passe incorrect.' });
      }
      closeOpenAccountSessions(acc.id);
      const session = {
        id: `SES-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        accountId: acc.id,
        accountName: `${acc.firstName} ${acc.lastName}`.trim(),
        loginAt: new Date().toISOString(),
        logoutAt: null,
        durationMs: 0
      };
      db.accountSessions.push(session);
      saveDatabaseSync();
      return sendJson(res, 200, {
        success: true,
        account: { id: acc.id, firstName: acc.firstName, lastName: acc.lastName, posLayout: ['layout1','layout2','layout3','layout4'].includes(acc.posLayout) ? acc.posLayout : (db.settings.posLayout || 'layout2') },
        session
      });
    }

    if (pathname === '/api/accounts/logout' && req.method === 'POST') {
      const { sessionId, accountId } = await readJsonBody(req);
      const nowIso = new Date().toISOString();
      const nowMs = Date.now();
      let closed = false;
      for (const s of db.accountSessions || []) {
        if (!s.logoutAt && ((sessionId && s.id === sessionId) || (accountId && s.accountId === accountId))) {
          s.logoutAt = nowIso;
          const startMs = new Date(s.loginAt).getTime();
          s.durationMs = Number.isFinite(startMs) ? Math.max(0, nowMs - startMs) : 0;
          closed = true;
        }
      }
      if (closed) saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    if (pathname === '/api/accounts/change-own-pin' && req.method === 'POST') {
      const { accountId, currentPin, newPin, confirmPin } = await readJsonBody(req);
      const acc = db.accounts.find(a => a.id === accountId);
      if (!acc) return sendJson(res, 404, { error: 'Compte introuvable.' });
      if (String(currentPin || '') !== String(acc.pin || '')) {
        return sendJson(res, 401, { error: 'Code actuel incorrect.' });
      }
      if (!newPin || String(newPin).length < 4) {
        return sendJson(res, 400, { error: 'Le nouveau code doit contenir au moins 4 caractères.' });
      }
      if (String(newPin) !== String(confirmPin)) {
        return sendJson(res, 400, { error: 'Les deux nouveaux codes ne correspondent pas.' });
      }
      acc.pin = String(newPin);
      acc.updatedAt = new Date().toISOString();
      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    if (pathname === '/api/accounts/activity' && req.method === 'GET') {
      const accountId = parsedUrl.searchParams.get('accountId') || '';
      const dateKey = parsedUrl.searchParams.get('date') || getLocalDateKey();
      const fiche = buildFicheTechnique(accountId, dateKey);
      const allSessions = (db.accountSessions || [])
        .filter(s => s.accountId === accountId)
        .slice()
        .reverse()
        .slice(0, 20);
      return sendJson(res, 200, { ...fiche, recentSessions: allSessions });
    }

    // 5m. Fiche Technique journalière complète
    if (pathname === '/api/fiche-technique' && req.method === 'GET') {
      const accountId = parsedUrl.searchParams.get('accountId') || '';
      const dateKey = parsedUrl.searchParams.get('date') || getLocalDateKey();
      return sendJson(res, 200, buildFicheTechnique(accountId, dateKey));
    }

    // 5n. Les Bons (Vouchers / Slips)
    if (pathname === '/api/bons' && req.method === 'GET') {
      return sendJson(res, 200, { bons: (db.bons || []).slice().reverse() });
    }

    if (pathname === '/api/bons/save' && req.method === 'POST') {
      const { bon } = await readJsonBody(req);
      if (!bon || typeof bon !== 'object') {
        return sendJson(res, 400, { error: 'Données du bon invalides.' });
      }
      const type = bon.type === 'livraison' ? 'livraison' : 'commande';
      const status = ['pending', 'received', 'paid'].includes(bon.status) ? bon.status : 'pending';
      const supplier = String(bon.supplier || '').trim();
      const voucherNumber = String(bon.voucherNumber || '').trim();
      const orderNumber = String(bon.orderNumber || '').trim();
      const rawLines = Array.isArray(bon.lines) ? bon.lines : [];
      const lines = rawLines
        .map(l => ({
          name: String(l?.name || '').trim(),
          qty: Math.max(1, Number(l?.qty) || 1),
          unitPrice: Math.max(0, Number(l?.unitPrice) || 0)
        }))
        .filter(l => l.name);
      const computedFromLines = lines.reduce((sum, l) => sum + l.qty * l.unitPrice, 0);
      const itemsText = String(bon.itemsText || '').trim() || lines.map(l => `${l.qty}x ${l.name}`).join(', ');
      const notes = String(bon.notes || '').trim();
      const hasAmount = bon.amount !== undefined && bon.amount !== null && String(bon.amount).trim() !== '';
      const amount = hasAmount ? Number(bon.amount) : (lines.length && computedFromLines > 0 ? computedFromLines : null);
      if (amount !== null && (!Number.isFinite(amount) || amount < 0)) {
        return sendJson(res, 400, { error: 'Montant invalide.' });
      }
      if (!voucherNumber && !orderNumber && !supplier && !itemsText && !lines.length && amount === null && !notes) {
        return sendJson(res, 400, { error: 'Veuillez renseigner au moins un champ.' });
      }
      const nowIso = new Date().toISOString();
      const date = String(bon.date || getLocalDateKey()).trim();
      if (bon.id) {
        const existing = db.bons.find(b => b.id === bon.id);
        if (!existing) return sendJson(res, 404, { error: 'Bon introuvable.' });
        existing.type = type;
        existing.status = status;
        existing.supplier = supplier;
        existing.voucherNumber = voucherNumber || existing.voucherNumber;
        existing.orderNumber = orderNumber;
        existing.lines = lines;
        existing.itemsText = itemsText;
        existing.amount = amount;
        existing.date = date;
        existing.notes = notes;
        existing.updatedAt = nowIso;
      } else {
        db.bons.push({
          id: `BON-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          type,
          status,
          supplier,
          voucherNumber: voucherNumber || `B-${String(db.bons.length + 1).padStart(3, '0')}`,
          orderNumber,
          lines,
          itemsText,
          amount,
          date,
          notes,
          createdBy: String(bon.createdBy || ''),
          createdAt: nowIso,
          updatedAt: nowIso
        });
      }
      saveDatabaseSync();
      return sendJson(res, 200, { success: true, bons: db.bons.slice().reverse() });
    }

    if (pathname === '/api/bons/status' && req.method === 'POST') {
      const { id, status } = await readJsonBody(req);
      if (!id || !['pending', 'received', 'paid'].includes(status)) {
        return sendJson(res, 400, { error: 'Statut ou identifiant invalide.' });
      }
      const existing = (db.bons || []).find(b => b.id === id);
      if (!existing) return sendJson(res, 404, { error: 'Bon introuvable.' });
      existing.status = status;
      existing.updatedAt = new Date().toISOString();
      saveDatabaseSync();
      return sendJson(res, 200, { success: true, bons: db.bons.slice().reverse() });
    }

    if (pathname === '/api/bons/delete' && req.method === 'POST') {
      const { id } = await readJsonBody(req);
      if (!id) return sendJson(res, 400, { error: 'Identifiant manquant.' });
      db.bons = (db.bons || []).filter(b => b.id !== id);
      saveDatabaseSync();
      return sendJson(res, 200, { success: true, bons: db.bons.slice().reverse() });
    }

    // 5o. Associer un code-barres supplémentaire (Alias) à un produit existant
    if (pathname === '/api/product/add-alias' && req.method === 'POST') {
      const { token, targetBarcode, aliasBarcode } = await readJsonBody(req);
      verifierAdmin(token);
      const targetNorm = normalizeBarcodeServer(targetBarcode);
      const aliasNorm = normalizeBarcodeServer(aliasBarcode);
      if (!targetNorm || !aliasNorm) {
        return sendJson(res, 400, { error: 'Code-barres manquant.' });
      }
      const existingCollision = findProductByAnyBarcode(db.products, aliasNorm);
      if (existingCollision && existingCollision.barcode.toLowerCase() !== targetNorm.toLowerCase()) {
        return sendJson(res, 400, { error: `Ce code-barres est déjà utilisé par "${existingCollision.name}".` });
      }
      const targetProd = findProductByAnyBarcode(db.products, targetNorm);
      if (!targetProd) {
        return sendJson(res, 404, { error: 'Produit cible introuvable.' });
      }
      const set = new Set(Array.isArray(targetProd.barcodes) ? targetProd.barcodes : [targetProd.barcode]);
      set.add(targetProd.barcode);
      set.add(aliasNorm);
      targetProd.barcodes = Array.from(set);
      saveDatabaseSync();
      return sendJson(res, 200, { success: true, barcodes: targetProd.barcodes });
    }

    // 5c. Rapport de Clôture Z (Pour affichage et impression)
    if (pathname === '/api/z-report' && req.method === 'GET') {
      const bilan = genererBilanDuJourTexte();
      return sendJson(res, 200, bilan);
    }

    // 5d. Statut WhatsApp Baileys (Appareils Connectés)
    if (pathname === '/api/whatsapp/status' && req.method === 'GET') {
      const waInfo = whatsappService.getStatus();
      const bilanArabe = whatsappService.genererBilan('ar');
      const bilanFr = whatsappService.genererBilan('fr');
      const phoneClean = (db.settings.whatsappPhone || '').replace(/[^0-9+]/g, '');
      const waBase = phoneClean
        ? `https://wa.me/${phoneClean.startsWith('+') ? phoneClean.slice(1) : (phoneClean.startsWith('0') ? '213' + phoneClean.slice(1) : phoneClean)}`
        : '';
      const waUrl = waBase ? `${waBase}?text=${encodeURIComponent(bilanArabe)}` : '';
      const waUrlFr = waBase ? `${waBase}?text=${encodeURIComponent(bilanFr)}` : '';

      return sendJson(res, 200, {
        configured: Boolean(db.settings.whatsappPhone),
        phone: db.settings.whatsappPhone || '',
        autoSend: db.settings.whatsappAutoSend !== '0',
        intervalHours: parseIntervalHours(db.settings.whatsappIntervalHours, 4),
        bilanArabe,
        bilanFr,
        waUrl,
        waUrlFr,
        ...waInfo
      });
    }

    // 5e. Envoi direct automatique via Baileys (sans rescanner)
    if (pathname === '/api/whatsapp/send-now' && req.method === 'POST') {
      const { phone, lang } = await readJsonBody(req);
      const target = phone || db.settings.whatsappPhone;
      if (!target) return sendJson(res, 400, { error: 'Aucun numéro WhatsApp configuré.' });

      try {
        const result = await whatsappService.sendReportTo(target, lang === 'fr' ? 'fr' : 'ar');
        return sendJson(res, 200, result);
      } catch (err) {
        return sendJson(res, 500, { error: err.message || 'Échec de l’envoi WhatsApp.' });
      }
    }

    // 5f. Déconnexion WhatsApp (pour changer d'appareil)
    if (pathname === '/api/whatsapp/logout' && req.method === 'POST') {
      const { token } = await readJsonBody(req);
      verifierAdmin(token);
      const result = await whatsappService.logout();
      return sendJson(res, 200, result);
    }

    // 5f-bis. Actualiser / reconnecter le QR WhatsApp
    if (pathname === '/api/whatsapp/reconnect' && req.method === 'POST') {
      const { token } = await readJsonBody(req);
      verifierAdmin(token);
      const result = whatsappService.reconnect();
      return sendJson(res, 200, result);
    }

    // 6. Données de crédit
    if (pathname === '/api/credit/data' && req.method === 'GET') {
      const token = parsedUrl.searchParams.get('token') || req.headers.authorization?.replace(/^Bearer\s+/i, '');
      verifierAdmin(token);
      return sendJson(res, 200, getCreditAdminData());
    }

    // 7. Ajouter un client crédit
    if (pathname === '/api/credit/client-add' && req.method === 'POST') {
      const { token, client } = await readJsonBody(req);
      verifierAdmin(token);
      if (!client?.firstName?.trim() || !client?.lastName?.trim() || !client?.phone?.trim()) {
        return sendJson(res, 400, { error: 'Champs client obligatoires manquants.' });
      }
      const nextId = db.creditClients.reduce((max, c) => Math.max(max, c.id || 0), 0) + 1;
      const limitVal = Number(client.creditLimit);
      db.creditClients.push({
        id: nextId,
        firstName: client.firstName.trim(),
        lastName: client.lastName.trim(),
        phone: client.phone.trim(),
        creditLimit: Number.isFinite(limitVal) && limitVal > 0 ? limitVal : 0,
        active: true
      });
      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    // 8. Modifier un client crédit
    if (pathname === '/api/credit/client-update' && req.method === 'POST') {
      const { token, client } = await readJsonBody(req);
      verifierAdmin(token);
      if (!client?.id || !client?.firstName?.trim() || !client?.lastName?.trim() || !client?.phone?.trim()) {
        return sendJson(res, 400, { error: 'Informations client incomplètes.' });
      }
      const target = db.creditClients.find(c => c.id === client.id);
      if (!target) return sendJson(res, 404, { error: 'Client introuvable.' });
      const limitVal = Number(client.creditLimit);
      target.firstName = client.firstName.trim();
      target.lastName = client.lastName.trim();
      target.phone = client.phone.trim();
      target.creditLimit = Number.isFinite(limitVal) && limitVal > 0 ? limitVal : 0;
      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    // 9. Activer/désactiver un client
    if (pathname === '/api/credit/client-toggle' && req.method === 'POST') {
      const { token, id, active } = await readJsonBody(req);
      verifierAdmin(token);
      const target = db.creditClients.find(c => c.id === id);
      if (target) {
        target.active = Boolean(active);
        saveDatabaseSync();
      }
      return sendJson(res, 200, { success: true });
    }

    // 10. Supprimer un client
    if (pathname === '/api/credit/client-delete' && req.method === 'POST') {
      const { token, id } = await readJsonBody(req);
      verifierAdmin(token);
      const target = db.creditClients.find(c => c.id === id);
      if (!target) return sendJson(res, 404, { error: 'Client introuvable.' });

      const totalBorrowed = db.creditDebts.filter(d => d.clientId === id).reduce((s, d) => s + d.amount, 0);
      const totalRepaid = db.creditPayments.filter(p => p.clientId === id).reduce((s, p) => s + p.amount, 0);
      const owed = totalBorrowed - totalRepaid;

      if (owed > 0) {
        return sendJson(res, 400, { error: `Ce client a encore ${owed.toFixed(2)} DA de dette non remboursée. Soldez d'abord sa dette.` });
      }

      db.creditClients = db.creditClients.filter(c => c.id !== id);
      db.creditDebts = db.creditDebts.filter(d => d.clientId !== id);
      db.creditPayments = db.creditPayments.filter(p => p.clientId !== id);
      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    // 11. Ajouter un paiement / versement de dette
    if (pathname === '/api/credit/payment-add' && req.method === 'POST') {
      const { token, clientId, amount, note } = await readJsonBody(req);
      verifierAdmin(token);
      const parsedAmount = Number(amount);
      if (!clientId || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
        return sendJson(res, 400, { error: 'Montant de versement invalide.' });
      }
      const paymentId = `PAY-${Date.now()}`;
      db.creditPayments.push({
        id: paymentId,
        clientId,
        amount: parsedAmount,
        timestamp: new Date().toISOString(),
        note: note || ''
      });
      saveDatabaseSync();
      return sendJson(res, 200, { success: true, paymentId });
    }

    // 12. Vente à crédit (dette)
    if (pathname === '/api/credit/sale-add' && req.method === 'POST') {
      const { clientId, sale } = await readJsonBody(req);
      if (db.settings.debt_enabled !== '1') {
        return sendJson(res, 400, { error: 'Le carnet de dettes est actuellement désactivé.' });
      }
      const client = db.creditClients.find(c => c.id === clientId && c.active);
      if (!client) {
        return sendJson(res, 400, { error: 'Client introuvable ou non autorisé au crédit.' });
      }
      if (!sale?.items?.length) {
        return sendJson(res, 400, { error: 'Panier vide.' });
      }

      const allowZeroStock = db.settings.allowZeroStock !== '0';

      // Vérifier le stock si le blocage à 0 est activé
      if (!allowZeroStock) {
        for (const it of sale.items) {
          const prod = findProductByAnyBarcode(db.products, it.barcode);
          if (!prod || prod.stock < it.quantity) {
            return sendJson(res, 400, { error: `Stock insuffisant pour ${it.name || it.barcode}.` });
          }
        }
      }

      // Décrémenter le stock (jamais en dessous de 0) et figer le prix d'achat au moment de la vente
      const enrichedItems = sale.items.map(it => {
        const prod = findProductByAnyBarcode(db.products, it.barcode);
        if (prod) prod.stock = Math.max(0, (Number(prod.stock) || 0) - (Number(it.quantity) || 0));
        const itemCost = Number.isFinite(Number(it.costPrice)) && Number(it.costPrice) > 0
          ? Number(it.costPrice)
          : (prod && Number.isFinite(Number(prod.costPrice)) && Number(prod.costPrice) >= 0 ? Number(prod.costPrice) : 0);
        return { ...it, costPrice: itemCost };
      });

      const total = enrichedItems.reduce((s, it) => s + Number(it.price) * Number(it.quantity), 0);
      const clientLimit = Number(client.creditLimit) || 0;
      if (clientLimit > 0) {
        const borrowed = (db.creditDebts || []).filter(d => d.clientId === client.id).reduce((s, d) => s + (Number(d.amount) || 0), 0);
        const repaid = (db.creditPayments || []).filter(p => p.clientId === client.id).reduce((s, p) => s + (Number(p.amount) || 0), 0);
        const owed = Math.max(0, borrowed - repaid);
        if (owed + total > clientLimit) {
          return sendJson(res, 400, {
            error: `Plafond crédit dépassé (${Math.round(clientLimit)} DA). Solde actuel : ${Math.round(owed)} DA.`
          });
        }
      }
      const timestamp = sale.timestamp || new Date().toISOString();

      db.sales.push({
        id: sale.id,
        date: sale.date,
        items: enrichedItems,
        total,
        received: 0,
        change: 0,
        timestamp,
        paymentMethod: 'debt',
        clientId: client.id,
        clientName: `${client.firstName} ${client.lastName}`,
        cashierId: sale.cashierId || null,
        cashierName: sale.cashierName || ''
      });

      db.creditDebts.push({
        id: randomUUID(),
        saleId: sale.id,
        clientId: client.id,
        amount: total,
        timestamp,
        items: sale.items,
        cashierId: sale.cashierId || null,
        cashierName: sale.cashierName || ''
      });

      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    // 13. Vente comptant
    if (pathname === '/api/sale/add' && req.method === 'POST') {
      const { sale } = await readJsonBody(req);
      if (!sale?.items?.length || !Number.isFinite(sale.total)) {
        return sendJson(res, 400, { error: 'Vente invalide.' });
      }

      const allowZeroStock = db.settings.allowZeroStock !== '0';

      // Vérifier le stock si le blocage à 0 est activé
      if (!allowZeroStock) {
        for (const it of sale.items) {
          const prod = findProductByAnyBarcode(db.products, it.barcode);
          if (!prod || prod.stock < it.quantity) {
            return sendJson(res, 400, { error: `Stock insuffisant pour ${it.name || it.barcode}.` });
          }
        }
      }

      // Décrémenter le stock (jamais en dessous de 0) et figer le prix d'achat au moment de la vente
      const enrichedItems = sale.items.map(it => {
        const prod = findProductByAnyBarcode(db.products, it.barcode);
        if (prod) prod.stock = Math.max(0, (Number(prod.stock) || 0) - (Number(it.quantity) || 0));
        const itemCost = Number.isFinite(Number(it.costPrice)) && Number(it.costPrice) > 0
          ? Number(it.costPrice)
          : (prod && Number.isFinite(Number(prod.costPrice)) && Number(prod.costPrice) >= 0 ? Number(prod.costPrice) : 0);
        return { ...it, costPrice: itemCost };
      });

      db.sales.push({
        id: sale.id,
        date: sale.date,
        items: enrichedItems,
        total: sale.total,
        received: sale.received,
        change: sale.change,
        timestamp: sale.timestamp || new Date().toISOString(),
        paymentMethod: 'cash',
        clientId: null,
        clientName: '',
        cashierId: sale.cashierId || null,
        cashierName: sale.cashierName || ''
      });

      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    // 13b. Annuler / Rembourser une vente (Protégé par Code PIN)
    if (pathname === '/api/sale/cancel' && req.method === 'POST') {
      const { token, saleId } = await readJsonBody(req);
      verifierAdmin(token);
      if (!saleId) return sendJson(res, 400, { error: 'Identifiant de vente manquant.' });
      const idx = db.sales.findIndex(s => s.id === saleId);
      if (idx === -1) return sendJson(res, 404, { error: 'Vente introuvable.' });

      const sale = db.sales[idx];
      if (Array.isArray(sale.items)) {
        for (const it of sale.items) {
          const prod = db.products.find(p => p.barcode === it.barcode);
          if (prod) {
            prod.stock = Math.max(0, (Number(prod.stock) || 0) + (Number(it.quantity) || 0));
          }
        }
      }
      db.sales.splice(idx, 1);
      db.creditDebts = db.creditDebts.filter(d => d.saleId !== saleId);
      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    // 13c. Remboursement / échange (total ou article par article)
    if (pathname === '/api/sale/refund' && req.method === 'POST') {
      const { token, saleId, mode, cashierId, cashierName, reason, items } = await readJsonBody(req);
      if (token) verifierAdmin(token);
      if (!saleId) return sendJson(res, 400, { error: 'Identifiant de vente manquant.' });
      const sale = db.sales.find(s => s.id === saleId);
      if (!sale) return sendJson(res, 404, { error: 'Vente introuvable.' });
      if (sale.status === 'refunded') return sendJson(res, 400, { error: 'Cette vente a déjà été intégralement remboursée.' });

      const saleItems = Array.isArray(sale.items) ? sale.items : [];
      const safeMode = mode === 'exchange' ? 'exchange' : 'refund';
      const nowIso = new Date().toISOString();
      const cleanReason = String(reason || '').trim();
      const returnedLines = [];
      let refundAmount = 0;

      if (Array.isArray(items) && items.length > 0) {
        for (const reqItem of items) {
          const idx = Number.isInteger(reqItem.itemIndex) ? reqItem.itemIndex : -1;
          let targetItem = (idx >= 0 && idx < saleItems.length) ? saleItems[idx] : null;
          if (!targetItem && reqItem.barcode) {
            const reqCode = normalizeBarcodeServer(reqItem.barcode).toLowerCase();
            targetItem = saleItems.find(it => {
              const remaining = (Number(it.quantity) || 0) - (Number(it.refundedQty) || 0);
              if (remaining <= 0) return false;
              if (normalizeBarcodeServer(it.barcode || '').toLowerCase() === reqCode) return true;
              const catalogMatch = findProductByAnyBarcode(db.products, reqCode);
              return catalogMatch && normalizeBarcodeServer(catalogMatch.barcode).toLowerCase() === normalizeBarcodeServer(it.barcode || '').toLowerCase();
            });
          }
          if (!targetItem) {
            return sendJson(res, 400, { error: 'Article introuvable sur ce ticket.' });
          }

          const totalQty = Number(targetItem.quantity) || 0;
          const alreadyReturned = Math.min(totalQty, Math.max(0, Number(targetItem.refundedQty) || 0));
          const remainingQty = Math.max(0, totalQty - alreadyReturned);
          const qtyToReturn = Math.min(remainingQty, Math.max(1, Math.floor(Number(reqItem.quantity) || 1)));

          if (remainingQty <= 0 || qtyToReturn <= 0) {
            return sendJson(res, 400, { error: `L'article "${targetItem.name || targetItem.barcode}" a déjà été rendu.` });
          }

          const product = findProductByAnyBarcode(db.products, targetItem.barcode);
          if (product) {
            product.stock = (Number(product.stock) || 0) + qtyToReturn;
          }

          targetItem.refundedQty = alreadyReturned + qtyToReturn;
          targetItem.lastRefundAt = nowIso;
          targetItem.lastRefundMode = safeMode;
          if (!Array.isArray(targetItem.refundEvents)) targetItem.refundEvents = [];
          targetItem.refundEvents.push({
            timestamp: nowIso,
            quantity: qtyToReturn,
            mode: safeMode,
            cashierId: cashierId || null,
            cashierName: cashierName || '',
            reason: cleanReason
          });

          const lineAmt = (Number(targetItem.price) || 0) * qtyToReturn;
          refundAmount += lineAmt;
          returnedLines.push({
            barcode: targetItem.barcode,
            name: targetItem.name,
            price: Number(targetItem.price) || 0,
            quantity: qtyToReturn,
            amount: lineAmt
          });
        }
      } else {
        for (const item of saleItems) {
          const totalQty = Number(item.quantity) || 0;
          const alreadyReturned = Math.min(totalQty, Math.max(0, Number(item.refundedQty) || 0));
          const remainingQty = Math.max(0, totalQty - alreadyReturned);
          if (remainingQty <= 0) continue;

          const product = findProductByAnyBarcode(db.products, item.barcode);
          if (product) {
            product.stock = (Number(product.stock) || 0) + remainingQty;
          }

          item.refundedQty = totalQty;
          item.lastRefundAt = nowIso;
          item.lastRefundMode = safeMode;
          if (!Array.isArray(item.refundEvents)) item.refundEvents = [];
          item.refundEvents.push({
            timestamp: nowIso,
            quantity: remainingQty,
            mode: safeMode,
            cashierId: cashierId || null,
            cashierName: cashierName || '',
            reason: cleanReason
          });

          const lineAmt = (Number(item.price) || 0) * remainingQty;
          refundAmount += lineAmt;
          returnedLines.push({
            barcode: item.barcode,
            name: item.name,
            price: Number(item.price) || 0,
            quantity: remainingQty,
            amount: lineAmt
          });
        }
      }

      const saleTotal = Number(sale.total) || 0;
      const prevRefunded = Math.min(saleTotal, Math.max(0, Number(sale.refundedTotal) || 0));
      const remainingSaleTotal = Math.max(0, saleTotal - prevRefunded);
      refundAmount = Math.min(remainingSaleTotal, Math.max(0, refundAmount));

      sale.refundedTotal = Math.min(saleTotal, prevRefunded + refundAmount);

      const refundRecord = {
        id: `REF-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        mode: safeMode,
        timestamp: nowIso,
        cashierId: cashierId || null,
        cashierName: cashierName || '',
        reason: cleanReason,
        amount: refundAmount,
        items: returnedLines
      };

      if (!Array.isArray(sale.refunds)) sale.refunds = [];
      sale.refunds.push(refundRecord);
      sale.refund = refundRecord;

      const allReturned = saleItems.length === 0 || saleItems.every(it => (Number(it.refundedQty) || 0) >= (Number(it.quantity) || 0));
      sale.status = allReturned ? 'refunded' : 'partial_refund';

      if (allReturned) {
        db.creditDebts = db.creditDebts.filter(d => d.saleId !== saleId);
      } else {
        for (const debt of db.creditDebts) {
          if (debt.saleId === saleId) {
            debt.amount = Math.max(0, (Number(debt.amount) || 0) - refundAmount);
            if (Array.isArray(debt.items)) {
              debt.items = saleItems
                .map(it => ({ ...it, quantity: Math.max(0, (Number(it.quantity) || 0) - (Number(it.refundedQty) || 0)) }))
                .filter(it => it.quantity > 0);
            }
          }
        }
        db.creditDebts = db.creditDebts.filter(d => d.saleId !== saleId || (Number(d.amount) || 0) > 0);
      }

      saveDatabaseSync();
      return sendJson(res, 200, { success: true, sale, refundAmount, refundRecord });
    }

    // 14. Ajouter / Sauvegarder un produit
    if (pathname === '/api/product/save' && req.method === 'POST') {
      const product = await readJsonBody(req);
      verifierAdmin(product.token);
      const barcode = normalizeBarcodeServer(product.barcode);
      const nameFr = product.nameFr?.trim() || '';
      const nameAr = product.nameAr?.trim() || '';
      const name = nameFr || nameAr;
      const price = Number(product.price);
      const rawCost = product.costPrice === '' || product.costPrice === undefined || product.costPrice === null ? 0 : Number(product.costPrice);
      const rawStock = product.stock === '' || product.stock === undefined || product.stock === null ? 0 : Number(product.stock);
      const stock = Math.max(0, Number.isFinite(rawStock) ? Math.floor(rawStock) : 0);

      if (!barcode || !name || !Number.isFinite(price) || price <= 0 || !Number.isFinite(rawCost) || rawCost < 0 || !Number.isInteger(stock) || stock < 0) {
        return sendJson(res, 400, { error: 'Vérifiez le code, le nom, le prix de vente et le prix d’achat.' });
      }

      let imagePath = '';
      if (product.image && product.image.startsWith('data:image/')) {
        imagePath = await saveUploadedImage(product.image);
      }

      const existing = findProductByAnyBarcode(db.products, barcode);
      if (existing) {
        const barcodes = Array.from(new Set([existing.barcode, ...(existing.barcodes || []), ...(Array.isArray(product.barcodes) ? product.barcodes.map(normalizeBarcodeServer).filter(Boolean) : [])]));
        Object.assign(existing, {
          name,
          nameFr,
          nameAr,
          price,
          costPrice: rawCost,
          stock,
          barcodes,
          image: imagePath || existing.image || ''
        });
      } else {
        const barcodes = Array.from(new Set([barcode, ...(Array.isArray(product.barcodes) ? product.barcodes.map(normalizeBarcodeServer).filter(Boolean) : [])]));
        db.products.push({
          barcode,
          barcodes,
          name,
          nameFr,
          nameAr,
          price,
          costPrice: rawCost,
          stock,
          image: imagePath || ''
        });
      }

      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    // 14b. Enregistrement rapide depuis la caisse (code-barres inconnu, sans PIN ni quantité obligatoire)
    if (pathname === '/api/product/quick-add' && req.method === 'POST') {
      const product = await readJsonBody(req);
      const barcode = normalizeBarcodeServer(product.barcode);
      const nameFr = product.nameFr?.trim() || product.name?.trim() || '';
      const nameAr = product.nameAr?.trim() || '';
      const name = nameFr || nameAr;
      const price = Number(product.price);
      const rawCost = product.costPrice === '' || product.costPrice === undefined || product.costPrice === null ? 0 : Number(product.costPrice);
      const rawStock = product.stock === '' || product.stock === undefined || product.stock === null ? 0 : Number(product.stock);
      const stock = Math.max(0, Number.isFinite(rawStock) ? Math.floor(rawStock) : 0);

      if (!barcode || !name || !Number.isFinite(price) || price <= 0 || !Number.isFinite(rawCost) || rawCost < 0) {
        return sendJson(res, 400, { error: 'Vérifiez le code, le nom, le prix de vente et le prix d’achat.' });
      }

      const existing = findProductByAnyBarcode(db.products, barcode);
      if (existing) {
        return sendJson(res, 409, { error: 'Ce code-barres existe déjà.', product: existing });
      }

      const created = {
        barcode,
        barcodes: [barcode],
        name,
        nameFr,
        nameAr,
        price,
        costPrice: rawCost,
        stock,
        image: ''
      };
      db.products.push(created);
      saveDatabaseSync();
      return sendJson(res, 200, { success: true, product: created });
    }

    // 15. Modifier un produit existant
    if (pathname === '/api/product/update' && req.method === 'POST') {
      const product = await readJsonBody(req);
      verifierAdmin(product.token);
      const barcode = normalizeBarcodeServer(product.barcode);
      const nameFr = product.nameFr?.trim() || '';
      const nameAr = product.nameAr?.trim() || '';
      const name = nameFr || nameAr;
      const price = Number(product.price);
      const rawCost = product.costPrice === '' || product.costPrice === undefined || product.costPrice === null ? 0 : Number(product.costPrice);
      const rawStock = product.stock === '' || product.stock === undefined || product.stock === null ? 0 : Number(product.stock);
      const stock = Math.max(0, Number.isFinite(rawStock) ? Math.floor(rawStock) : 0);

      if (!barcode || !name || !Number.isFinite(price) || price <= 0 || !Number.isFinite(rawCost) || rawCost < 0 || !Number.isInteger(stock) || stock < 0) {
        return sendJson(res, 400, { error: 'Vérifiez le code, le nom, le prix de vente et le prix d’achat.' });
      }

      const existingIndex = db.products.findIndex(p => p.barcode.toLowerCase() === barcode.toLowerCase());
      if (existingIndex === -1) {
        return sendJson(res, 404, { error: 'Produit introuvable.' });
      }

      let imagePath = '';
      if (product.image && product.image.startsWith('data:image/')) {
        imagePath = await saveUploadedImage(product.image);
      }

      const existing = db.products[existingIndex];
      const barcodes = Array.from(new Set([
        existing.barcode,
        ...(Array.isArray(product.barcodes) ? product.barcodes.map(normalizeBarcodeServer).filter(Boolean) : (existing.barcodes || []))
      ]));
      db.products[existingIndex] = {
        barcode: existing.barcode,
        barcodes,
        name,
        nameFr,
        nameAr,
        price,
        costPrice: rawCost,
        stock,
        image: imagePath || existing.image || '',
        displayOrder: existing.displayOrder
      };

      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    // 16. Mettre à jour le stock rapide
    if (pathname === '/api/product/update-stock' && req.method === 'POST') {
      const { token, barcode, stock } = await readJsonBody(req);
      verifierAdmin(token);
      const numStock = Number(stock);
      if (!barcode || !Number.isInteger(numStock) || numStock < 0) {
        return sendJson(res, 400, { error: 'Stock invalide.' });
      }
      const prod = db.products.find(p => p.barcode === barcode);
      if (prod) {
        prod.stock = numStock;
        saveDatabaseSync();
      }
      return sendJson(res, 200, { success: true });
    }

    // 17. Supprimer un produit
    if (pathname === '/api/product/delete' && req.method === 'POST') {
      const { token, barcode } = await readJsonBody(req);
      verifierAdmin(token);
      if (!barcode) return sendJson(res, 400, { error: 'Code-barres manquant.' });

      const prod = db.products.find(p => p.barcode === barcode);
      if (prod && prod.image && prod.image.startsWith('/product-images/img-')) {
        const imgName = path.basename(prod.image);
        const fullImg = path.join(IMAGES_DIR, imgName);
        try { if (fs.existsSync(fullImg)) fs.unlinkSync(fullImg); } catch {}
      }

      db.products = db.products.filter(p => p.barcode !== barcode);
      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    // 5c. Mise en page POS instantanée
    if (pathname === '/api/settings/pos-layout' && req.method === 'POST') {
      const { layout, accountId } = await readJsonBody(req);
      const allowed = ['layout1', 'layout2', 'layout3', 'layout4'];
      if (!allowed.includes(layout)) return sendJson(res, 400, { error: 'Mise en page POS invalide.' });
      db.settings.posLayout = layout;
      if (accountId) {
        const account = (db.accounts || []).find(a => a.id === accountId);
        if (account) account.posLayout = layout;
      }
      saveDatabaseSync();
      return sendJson(res, 200, { success: true, posLayout: layout });
    }

    // 5d. Ordre personnalisé des produits
    if (pathname === '/api/settings/product-order' && req.method === 'POST') {
      const { order } = await readJsonBody(req);
      if (!Array.isArray(order)) return sendJson(res, 400, { error: 'Ordre des produits invalide.' });
      db.settings.productDisplayOrder = order;
      order.forEach((barcode, index) => {
        const product = findProductByAnyBarcode(db.products, barcode);
        if (product) product.displayOrder = index;
      });
      saveDatabaseSync();
      return sendJson(res, 200, { success: true });
    }

    // ═══════════════ SERVICE STATIQUE ═══════════════
    if (pathname.startsWith('/product-images/')) {
      const imgRel = path.normalize(pathname.replace(/^\/product-images\//, ''));
      const candidateUser = path.normalize(path.join(IMAGES_DIR, imgRel));
      const candidateBundled = path.normalize(path.join(bundledImagesDir, imgRel));
      let imgPath = null;
      if (candidateUser.startsWith(path.normalize(IMAGES_DIR)) && fs.existsSync(candidateUser) && fs.statSync(candidateUser).isFile()) {
        imgPath = candidateUser;
      } else if (candidateBundled.startsWith(path.normalize(bundledImagesDir)) && fs.existsSync(candidateBundled) && fs.statSync(candidateBundled).isFile()) {
        imgPath = candidateBundled;
      }
      if (imgPath) {
        const ext = path.extname(imgPath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'public, max-age=3600' });
        fs.createReadStream(imgPath).pipe(res);
        return;
      }
    }

    let relativeFilePath = pathname === '/' ? 'index.html' : pathname.replace(/^\//, '');
    let safeFilePath = path.normalize(path.join(ROOT_DIR, relativeFilePath));

    if (!safeFilePath.startsWith(path.normalize(ROOT_DIR))) {
      res.writeHead(403);
      res.end('Accès refusé.');
      return;
    }

    if (fs.existsSync(safeFilePath) && fs.statSync(safeFilePath).isFile()) {
      const ext = path.extname(safeFilePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': ext.match(/\.(svg|png|jpg|jpeg|webp|woff2)$/) ? 'public, max-age=3600' : 'no-cache'
      });
      fs.createReadStream(safeFilePath).pipe(res);
      return;
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Fichier non trouvé.');
  } catch (err) {
    console.error('[Caisse Boutique] Erreur requête:', err);
    sendJson(res, err.status || 500, { error: err.message || 'Erreur interne du serveur.' });
  }
});

function ouvrirFenetreApplication(url) {
  const { exec } = require('node:child_process');
  const edgePath86 = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const edgePath = 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

  console.log('[Caisse Boutique] Ouverture de l’application dans la fenêtre de bureau...');
  if (fs.existsSync(edgePath86)) {
    exec(`"${edgePath86}" --app=${url} --window-size=1280,820`);
  } else if (fs.existsSync(edgePath)) {
    exec(`"${edgePath}" --app=${url} --window-size=1280,820`);
  } else if (fs.existsSync(chromePath)) {
    exec(`"${chromePath}" --app=${url} --window-size=1280,820`);
  } else {
    exec(`cmd /c start ${url}`);
  }
}

let actualPort = PORT;
const readyPromise = new Promise((resolve, reject) => {
  server.on('error', err => {
    if (err.code === 'EADDRINUSE' && PORT !== 0) {
      console.warn(`[Caisse Boutique] Port ${PORT} occupé, sélection d’un port libre...`);
      server.listen(0, HOST);
      return;
    }
    reject(err);
  });

  server.listen(PORT, HOST, () => {
    const addr = server.address();
    actualPort = typeof addr === 'object' && addr ? addr.port : PORT;
    console.log(`[Caisse Boutique] Serveur local démarré sur http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${actualPort}`);
    console.log(`[Caisse Boutique] Données stockées dans : ${DB_FILE}`);
    console.log(`[Caisse Boutique] Photos stockées dans  : ${IMAGES_DIR}`);
    if (AUTO_OPEN_BROWSER) {
      ouvrirFenetreApplication(`http://localhost:${actualPort}`);
    }
    resolve({ port: actualPort, dataDir: DATA_DIR, backupsDir: BACKUPS_DIR });
  });
});

let isShuttingDown = false;
function shutdown(signal = 'CLOSE') {
  if (isShuttingDown) return Promise.resolve();
  isShuttingDown = true;
  console.log(`\n[Caisse Boutique] Fermeture (${signal}). Sauvegarde finale des données...`);
  try {
    closeOpenAccountSessions();
    saveDatabaseSync();
    createDailyBackup(true);
    console.log('[Caisse Boutique] Toutes les données ont été sauvegardées avec succès.');
  } catch (err) {
    console.error('[Caisse Boutique] Erreur sauvegarde finale:', err.message);
  }
  whatsappService.stop();
  return new Promise(resolve => {
    server.close(() => resolve());
    setTimeout(resolve, 1200);
  });
}

return {
  server,
  readyPromise,
  shutdown,
  getPort: () => actualPort,
  dataDir: DATA_DIR,
  backupsDir: BACKUPS_DIR
};
}

if (require.main === module) {
  const instance = startServer();
  process.on('SIGINT', () => instance.shutdown('SIGINT').then(() => process.exit(0)));
  process.on('SIGTERM', () => instance.shutdown('SIGTERM').then(() => process.exit(0)));
}

module.exports = { startServer };
