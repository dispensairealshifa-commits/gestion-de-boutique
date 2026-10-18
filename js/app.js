const $ = (id) => document.getElementById(id);
let data = { shopName: 'Ma Super Boutique', pin: '2002', products: [], history: [] };
let cart = [];
const money = (n) => `${Number(n || 0).toFixed(2)} DA`;
const safe = (value) => String(value ?? '');

async function persist() { await window.boutique.save(data); }
function notice(message) { const el = $('toast'); el.textContent = message; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2200); }
function text(tag, value, className) { const node = document.createElement(tag); node.textContent = safe(value); if (className) node.className = className; return node; }

function renderProducts() {
  const grid = $('products'); const list = $('product-list'); grid.replaceChildren(); list.replaceChildren();
  for (const p of data.products) {
    const card = document.createElement('button'); card.className = 'product-card'; card.type = 'button';
    if (p.image) { const image = document.createElement('img'); image.src = p.image; image.alt = ''; card.append(image); }
    card.append(text('strong', p.name), text('span', money(p.price), 'price'));
    card.addEventListener('click', () => addToCart(p.barcode)); grid.append(card);
    const row = document.createElement('div'); row.className = 'table-row';
    row.append(text('span', `${p.barcode} — ${p.name} — ${money(p.price)}`));
    const remove = text('button', 'Supprimer', 'danger'); remove.type = 'button'; remove.addEventListener('click', async () => { data.products = data.products.filter(item => item.barcode !== p.barcode); cart = cart.filter(item => item.barcode !== p.barcode); await persist(); renderProducts(); renderCart(); });
    row.append(remove); list.append(row);
  }
}
function addToCart(barcode) {
  const product = data.products.find(item => item.barcode === barcode);
  if (!product) { notice('Code-barres inconnu : ajoutez d’abord le produit dans les paramètres.'); $('barcode').focus(); return; }
  const found = cart.find(item => item.barcode === barcode);
  if (found) found.quantity += 1; else cart.push({ ...product, quantity: 1 });
  renderCart(); $('barcode').focus();
}
function renderCart() {
  const container = $('cart'); container.className = 'cart-list'; container.replaceChildren();
  if (!cart.length) container.append(text('p', 'Le panier est vide. Scannez un article pour commencer.', 'muted'));
  for (const item of cart) {
    const row = document.createElement('div'); row.className = 'cart-row';
    row.append(text('span', `${item.name} · ${money(item.price)} × ${item.quantity}`));
    const controls = document.createElement('div');
    for (const [label, delta] of [['−', -1], ['+', 1]]) { const button = text('button', label, 'qty'); button.type = 'button'; button.addEventListener('click', () => { item.quantity += delta; if (item.quantity < 1) cart = cart.filter(value => value.barcode !== item.barcode); renderCart(); }); controls.append(button); }
    row.append(controls); container.append(row);
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  $('total').textContent = money(total); updateChange();
}
function updateChange() { const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0); $('change').textContent = money(Math.max(0, Number($('received').value) - total)); }
function renderHistory() {
  const target = $('sales'); target.replaceChildren();
  if (!data.history.length) { target.append(text('p', 'Aucune vente enregistrée.', 'muted')); return; }
  for (const sale of data.history) {
    const row = document.createElement('div'); row.className = 'table-row';
    const summary = sale.items.map(item => `${item.name} × ${item.quantity}`).join(', ');
    row.append(text('span', `${sale.id} · ${sale.date} · ${summary} · ${money(sale.total)}`));
    const print = text('button', 'Réimprimer'); print.type = 'button'; print.addEventListener('click', () => printReceipt(sale)); row.append(print); target.append(row);
  }
}
function fillReceipt(sale) {
  let area = $('receipt-print-area');
  if (!area) { area = document.createElement('div'); area.id = 'receipt-print-area'; document.body.append(area); }
  area.replaceChildren(); const heading = text('h2', data.shopName, 'receipt-title'); area.append(heading, text('p', sale.date, 'receipt-title'));
  for (const item of sale.items) { const row = document.createElement('div'); row.className = 'receipt-line'; row.append(text('span', `${item.name} × ${item.quantity}`), text('span', money(item.price * item.quantity))); area.append(row); }
  const row = document.createElement('div'); row.className = 'receipt-line'; row.append(text('strong', 'TOTAL'), text('strong', money(sale.total))); area.append(row);
  const paid = document.createElement('div'); paid.className = 'receipt-line'; paid.append(text('span', 'Reçu'), text('span', money(sale.received))); area.append(paid);
  const change = document.createElement('div'); change.className = 'receipt-line'; change.append(text('span', 'Monnaie'), text('span', money(sale.change))); area.append(change);
  area.append(text('p', 'Merci de votre visite !', 'receipt-title'));
}
async function printReceipt(sale) { fillReceipt(sale); await window.boutique.print(); }

$('barcode').addEventListener('keydown', (event) => { if (event.key === 'Enter') { event.preventDefault(); const code = $('barcode').value.trim(); $('barcode').value = ''; if (code) addToCart(code); } });
$('received').addEventListener('input', updateChange);
document.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => { document.querySelectorAll('.view').forEach(view => view.classList.remove('active')); $(button.dataset.tab).classList.add('active'); if (button.dataset.tab === 'pos') $('barcode').focus(); }));
$('settings-button').addEventListener('click', () => { $('pin-input').value = ''; $('pin-error').textContent = ''; $('pin-dialog').showModal(); });
$('pin-form').addEventListener('submit', (event) => { event.preventDefault(); if ($('pin-input').value === data.pin) { $('pin-dialog').close(); document.querySelector('[data-tab="settings"]').click(); $('shop-name').value = data.shopName; } else { $('pin-error').textContent = 'Mot de passe incorrect.'; $('pin-input').select(); } });
$('save-shop').addEventListener('click', async () => { const name = $('shop-name').value.trim(); if (!name) return notice('Saisissez un nom de boutique.'); data.shopName = name; $('shop-title').textContent = name; await persist(); notice('Nom enregistré.'); });
$('add-product').addEventListener('click', () => { $('product-form').hidden = false; $('product-barcode').focus(); });
$('cancel-product').addEventListener('click', () => { $('product-form').reset(); $('product-form').hidden = true; });
$('product-form').addEventListener('submit', async (event) => {
  event.preventDefault(); const barcode = $('product-barcode').value.trim(); const name = $('product-name').value.trim(); const price = Number($('product-price').value);
  if (!barcode || !name || !Number.isFinite(price) || price <= 0) return notice('Vérifiez le code, le nom et le prix.');
  if (data.products.some(item => item.barcode === barcode)) return notice('Ce code-barres existe déjà.');
  const file = $('product-image').files[0]; let image = '';
  if (file) { if (file.size > 1500000) return notice('Image trop volumineuse (maximum 1,5 Mo).'); image = await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(file); }); }
  data.products.push({ barcode, name, price, image }); await persist(); renderProducts(); $('product-form').reset(); $('product-form').hidden = true; notice('Produit enregistré.');
});
$('pay').addEventListener('click', async () => {
  if (!cart.length) return notice('Le panier est vide.');
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0); const received = Number($('received').value);
  if (!Number.isFinite(received) || received < total) return notice('Le montant reçu est insuffisant.');
  const sale = { id: `V-${Date.now()}`, date: new Date().toLocaleString('fr-FR'), items: cart.map(item => ({ ...item })), total, received, change: received - total };
  data.history.unshift(sale); await persist(); renderHistory(); cart = []; $('received').value = ''; renderCart(); await printReceipt(sale); $('barcode').focus();
});
$('clear-history').addEventListener('click', async () => { if (confirm('Effacer tout l’historique ?')) { data.history = []; await persist(); renderHistory(); } });

(async function init() { data = await window.boutique.load(); $('shop-title').textContent = data.shopName; renderProducts(); renderCart(); renderHistory(); $('barcode').focus(); })();
