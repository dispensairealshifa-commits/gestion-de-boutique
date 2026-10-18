const $ = (id) => document.getElementById(id);
const translations = {
  fr: { appName: 'Caisse Boutique', cashier: 'Caisse', history: 'Historique', settings: 'Paramètres', language: 'Langue', scanLabel: 'Scanner un code-barres ou rechercher', scanPlaceholder: 'Scannez puis appuyez sur Entrée', cart: 'Panier', total: 'Total', received: 'Montant reçu (DA)', change: 'Monnaie à rendre', payPrint: 'Valider et imprimer le ticket', salesHistory: 'Historique des ventes', clearHistory: 'Effacer l’historique', shopSettings: 'Paramètres de la boutique', shopName: 'Nom de la boutique', saveName: 'Enregistrer le nom', products: 'Produits', addProduct: 'Ajouter un produit', barcode: 'Code-barres', productName: 'Nom du produit', price: 'Prix (DA)', optionalImage: 'Image (facultative)', saveProduct: 'Enregistrer le produit', cancel: 'Annuler', localStorageNote: 'Les données sont enregistrées automatiquement dans la base locale SQLite.', secureAccess: 'Accès aux paramètres', password: 'Mot de passe', continue: 'Continuer', emptyCart: 'Le panier est vide. Scannez un article pour commencer.', emptySales: 'Aucune vente enregistrée.', unknownBarcode: 'Code-barres inconnu : ajoutez d’abord le produit dans les paramètres.', incorrectPassword: 'Mot de passe incorrect.', enterShopName: 'Saisissez un nom de boutique.', saved: 'Enregistré.', checkProduct: 'Vérifiez le code, le nom et le prix.', duplicateBarcode: 'Ce code-barres existe déjà.', imageTooLarge: 'Image trop volumineuse (maximum 1,5 Mo).', productSaved: 'Produit enregistré.', emptyCartError: 'Le panier est vide.', insufficient: 'Le montant reçu est insuffisant.', confirmClear: 'Effacer tout l’historique ?', delete: 'Supprimer', reprint: 'Réimprimer', thankYou: 'Merci de votre visite !', receiptTotal: 'TOTAL', receiptReceived: 'Reçu', receiptChange: 'Monnaie' },
  ar: { appName: 'نظام صندوق المتجر', cashier: 'الصندوق', history: 'سجل المبيعات', settings: 'الإعدادات', language: 'اللغة', scanLabel: 'امسح الرمز الشريطي أو ابحث', scanPlaceholder: 'امسح المنتج ثم اضغط إدخال', cart: 'السلة', total: 'المجموع', received: 'المبلغ المستلم (دج)', change: 'الباقي', payPrint: 'تأكيد وطباعة الفاتورة', salesHistory: 'سجل المبيعات', clearHistory: 'مسح السجل', shopSettings: 'إعدادات المتجر', shopName: 'اسم المتجر', saveName: 'حفظ الاسم', products: 'المنتجات', addProduct: 'إضافة منتج', barcode: 'الرمز الشريطي', productName: 'اسم المنتج', price: 'السعر (دج)', optionalImage: 'صورة (اختيارية)', saveProduct: 'حفظ المنتج', cancel: 'إلغاء', localStorageNote: 'تُحفظ البيانات تلقائياً في قاعدة SQLite المحلية.', secureAccess: 'الدخول إلى الإعدادات', password: 'كلمة المرور', continue: 'متابعة', emptyCart: 'السلة فارغة. امسح منتجاً للبدء.', emptySales: 'لا توجد مبيعات مسجلة.', unknownBarcode: 'الرمز غير معروف. أضف المنتج أولاً من الإعدادات.', incorrectPassword: 'كلمة المرور غير صحيحة.', enterShopName: 'أدخل اسم المتجر.', saved: 'تم الحفظ.', checkProduct: 'تحقق من الرمز والاسم والسعر.', duplicateBarcode: 'هذا الرمز موجود بالفعل.', imageTooLarge: 'الصورة كبيرة جداً (الحد الأقصى 1.5 ميغابايت).', productSaved: 'تم حفظ المنتج.', emptyCartError: 'السلة فارغة.', insufficient: 'المبلغ المستلم غير كافٍ.', confirmClear: 'هل تريد مسح سجل المبيعات بالكامل؟', delete: 'حذف', reprint: 'إعادة الطباعة', thankYou: 'شكراً لزيارتكم!', receiptTotal: 'المجموع', receiptReceived: 'المبلغ المستلم', receiptChange: 'الباقي' }
};
let language = localStorage.getItem('caisse-language') === 'ar' ? 'ar' : 'fr';
let data = { shopName: 'Ma Super Boutique', pin: '2002', products: [], history: [] };
let cart = [];
const t = (key) => translations[language][key] || translations.fr[key] || key;
const money = (n) => `${Number(n || 0).toFixed(2)} ${language === 'ar' ? 'دج' : 'DA'}`;
const safe = (value) => String(value ?? '');
async function refreshData() { data = await window.boutique.load(); }
function notice(message) { const el = $('toast'); el.textContent = message; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2200); }
function text(tag, value, className) { const node = document.createElement(tag); node.textContent = safe(value); if (className) node.className = className; return node; }
function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  $('language').value = language;
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(node => { node.placeholder = t(node.dataset.i18nPlaceholder); });
  $('shop-title').textContent = data.shopName || t('appName');
  renderProducts(); renderCart(); renderHistory();
}
function activateTab(tab) {
  document.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view.id === tab));
  if (tab === 'pos') $('barcode').focus();
}
function renderProducts() {
  const grid = $('products'); const list = $('product-list'); grid.replaceChildren(); list.replaceChildren();
  for (const p of data.products) {
    const card = document.createElement('button'); card.className = 'product-card'; card.type = 'button';
    if (p.image) { const image = document.createElement('img'); image.src = p.image; image.alt = ''; card.append(image); }
    card.append(text('strong', p.name), text('span', money(p.price), 'price'));
    card.addEventListener('click', () => addToCart(p.barcode)); grid.append(card);
    const row = document.createElement('div'); row.className = 'table-row'; row.append(text('span', `${p.barcode} — ${p.name} — ${money(p.price)}`));
    const remove = text('button', t('delete'), 'danger'); remove.type = 'button'; remove.addEventListener('click', async () => { await window.boutique.deleteProduct(p.barcode); await refreshData(); cart = cart.filter(item => item.barcode !== p.barcode); renderProducts(); renderCart(); });
    row.append(remove); list.append(row);
  }
}
function addToCart(barcode) {
  const product = data.products.find(item => item.barcode === barcode);
  if (!product) { notice(t('unknownBarcode')); $('barcode').focus(); return; }
  const found = cart.find(item => item.barcode === barcode);
  if (found) found.quantity += 1; else cart.push({ ...product, quantity: 1 });
  renderCart(); $('barcode').focus();
}
function renderCart() {
  const container = $('cart'); container.className = 'cart-list'; container.replaceChildren();
  if (!cart.length) container.append(text('p', t('emptyCart'), 'muted'));
  for (const item of cart) {
    const row = document.createElement('div'); row.className = 'cart-row'; row.append(text('span', `${item.name} · ${money(item.price)} × ${item.quantity}`));
    const controls = document.createElement('div');
    for (const [label, delta] of [['−', -1], ['+', 1]]) { const button = text('button', label, 'qty'); button.type = 'button'; button.addEventListener('click', () => { item.quantity += delta; if (item.quantity < 1) cart = cart.filter(value => value.barcode !== item.barcode); renderCart(); }); controls.append(button); }
    row.append(controls); container.append(row);
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0); $('total').textContent = money(total); updateChange();
}
function updateChange() { const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0); $('change').textContent = money(Math.max(0, Number($('received').value) - total)); }
function renderHistory() {
  const target = $('sales'); target.replaceChildren();
  if (!data.history.length) { target.append(text('p', t('emptySales'), 'muted')); return; }
  for (const sale of data.history) {
    const row = document.createElement('div'); row.className = 'table-row';
    const summary = sale.items.map(item => `${item.name} × ${item.quantity}`).join(', '); row.append(text('span', `${sale.id} · ${sale.date} · ${summary} · ${money(sale.total)}`));
    const print = text('button', t('reprint')); print.type = 'button'; print.addEventListener('click', () => printReceipt(sale)); row.append(print); target.append(row);
  }
}
function fillReceipt(sale) {
  let area = $('receipt-print-area'); if (!area) { area = document.createElement('div'); area.id = 'receipt-print-area'; document.body.append(area); }
  area.replaceChildren(); area.append(text('h2', data.shopName, 'receipt-title'), text('p', sale.date, 'receipt-title'));
  for (const item of sale.items) { const row = document.createElement('div'); row.className = 'receipt-line'; row.append(text('span', `${item.name} × ${item.quantity}`), text('span', money(item.price * item.quantity))); area.append(row); }
  for (const [label, amount] of [[t('receiptTotal'), sale.total], [t('receiptReceived'), sale.received], [t('receiptChange'), sale.change]]) { const row = document.createElement('div'); row.className = 'receipt-line'; row.append(text('span', label), text('strong', money(amount))); area.append(row); }
  area.append(text('p', t('thankYou'), 'receipt-title'));
}
async function printReceipt(sale) { fillReceipt(sale); await window.boutique.print(); }

$('barcode').addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); const code = $('barcode').value.trim(); $('barcode').value = ''; if (code) addToCart(code); } });
$('received').addEventListener('input', updateChange);
document.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => activateTab(button.dataset.tab)));
$('settings-button').addEventListener('click', () => { $('pin-input').value = ''; $('pin-error').textContent = ''; $('pin-dialog').showModal(); });
$('pin-form').addEventListener('submit', event => {
  event.preventDefault();
  if ($('pin-input').value === data.pin) { $('pin-dialog').close(); activateTab('settings'); $('shop-name').value = data.shopName; renderProducts(); }
  else { $('pin-error').textContent = t('incorrectPassword'); $('pin-input').select(); }
});
$('language').addEventListener('change', () => { language = $('language').value; localStorage.setItem('caisse-language', language); applyLanguage(); });
$('save-shop').addEventListener('click', async () => { const name = $('shop-name').value.trim(); if (!name) return notice(t('enterShopName')); await window.boutique.saveShopName(name); await refreshData(); applyLanguage(); notice(t('saved')); });
$('add-product').addEventListener('click', () => { $('product-form').hidden = false; $('product-barcode').focus(); });
$('cancel-product').addEventListener('click', () => { $('product-form').reset(); $('product-form').hidden = true; });
$('product-form').addEventListener('submit', async event => {
  event.preventDefault(); const barcode = $('product-barcode').value.trim(); const name = $('product-name').value.trim(); const price = Number($('product-price').value);
  if (!barcode || !name || !Number.isFinite(price) || price <= 0) return notice(t('checkProduct'));
  if (data.products.some(item => item.barcode === barcode)) return notice(t('duplicateBarcode'));
  const file = $('product-image').files[0]; let image = '';
  if (file) { if (file.size > 1500000) return notice(t('imageTooLarge')); image = await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(file); }); }
  await window.boutique.saveProduct({ barcode, name, price, image }); await refreshData(); renderProducts(); $('product-form').reset(); $('product-form').hidden = true; notice(t('productSaved'));
});
$('pay').addEventListener('click', async () => {
  if (!cart.length) return notice(t('emptyCartError'));
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0); const received = Number($('received').value);
  if (!Number.isFinite(received) || received < total) return notice(t('insufficient'));
  const sale = { id: `V-${Date.now()}`, date: new Date().toLocaleString(language === 'ar' ? 'ar-DZ' : 'fr-FR'), items: cart.map(item => ({ ...item })), total, received, change: received - total };
  await window.boutique.addSale(sale); await refreshData(); renderHistory(); cart = []; $('received').value = ''; renderCart(); await printReceipt(sale); $('barcode').focus();
});
$('clear-history').addEventListener('click', async () => { if (confirm(t('confirmClear'))) { await window.boutique.clearSales(); await refreshData(); renderHistory(); } });

(async function init() { await refreshData(); applyLanguage(); $('shop-title').textContent = data.shopName; })();
