const productDialog = document.getElementById('product-dialog');
const productForm = document.getElementById('product-form');
const imagePreview = document.getElementById('image-preview');
let previewUrl = '';

function resetProductDialog() {
  productForm?.reset();
  if (imagePreview) {
    imagePreview.replaceChildren();
    imagePreview.hidden = true;
  }
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = '';
  // Réinitialiser le mode édition
  if (typeof editingBarcode !== 'undefined') editingBarcode = null;
  const barcodeInput = document.getElementById('product-barcode');
  if (barcodeInput) {
    barcodeInput.readOnly = false;
    barcodeInput.style.opacity = '';
  }
  const costInput = document.getElementById('product-cost-price');
  if (costInput) costInput.value = '';
  const marginEl = document.getElementById('product-margin-preview');
  if (marginEl) {
    marginEl.textContent = '';
    marginEl.hidden = true;
  }
  const aliasHidden = document.getElementById('product-barcode-aliases');
  if (aliasHidden) aliasHidden.value = '';
  const extraStack = document.getElementById('product-extra-barcodes');
  if (extraStack) extraStack.replaceChildren();
  const aliasAlert = document.getElementById('product-barcode-match');
  if (aliasAlert) {
    aliasAlert.textContent = '';
    aliasAlert.hidden = true;
  }
  if (typeof window.resetProductExtraBarcodes === 'function') {
    window.resetProductExtraBarcodes();
  }
  const titleEl = document.getElementById('product-dialog-title');
  if (titleEl) titleEl.textContent = window.t ? window.t('addProductTitle') : 'Ajouter un produit';
  const submitEl = document.getElementById('product-submit-text');
  if (submitEl) submitEl.textContent = window.t ? window.t('saveProduct') : 'Enregistrer le produit';
}

function openProductDialog() {
  resetProductDialog();
  if (!productDialog.open) productDialog.showModal();
  document.getElementById('product-barcode').focus();
}

function closeProductDialog() {
  if (productDialog.open) productDialog.close();
  resetProductDialog();
}

document.getElementById('add-product').addEventListener('click', event => {
  event.preventDefault();
  if (typeof editingBarcode !== 'undefined') editingBarcode = null;
  openProductDialog();
});
document.getElementById('cancel-product').addEventListener('click', event => {
  event.preventDefault();
  if (typeof editingBarcode !== 'undefined') editingBarcode = null;
  closeProductDialog();
});
document.getElementById('close-product').addEventListener('click', () => {
  if (typeof editingBarcode !== 'undefined') editingBarcode = null;
  closeProductDialog();
});
productDialog.addEventListener('click', event => {
  if (event.target === productDialog) {
    if (typeof editingBarcode !== 'undefined') editingBarcode = null;
    closeProductDialog();
  }
});
productDialog.addEventListener('close', resetProductDialog);

document.getElementById('product-image')?.addEventListener('change', event => {
  if (!imagePreview) return;
  imagePreview.replaceChildren();
  const file = event.target.files[0];
  if (!file) { imagePreview.hidden = true; return; }
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = URL.createObjectURL(file);
  const image = document.createElement('img');
  image.src = previewUrl;
  image.alt = window.productTranslations?.[document.documentElement.lang]?.imagePreviewAlt || 'Aperçu';
  const caption = document.createElement('span');
  caption.textContent = file.name;
  imagePreview.append(image, caption);
  imagePreview.hidden = false;
});

new MutationObserver(() => {
  if (productForm.hidden && productDialog.open) closeProductDialog();
}).observe(productForm, { attributes: true, attributeFilter: ['hidden'] });

// Métriques inventaire (utilise la nouvelle classe CSS inventory-row-v2)
const productList = document.getElementById('product-list');
function updateInventoryMetrics() {
  if (typeof window.updateProductKpis === 'function') {
    window.updateProductKpis();
    return;
  }
  const rows = [...productList.querySelectorAll('.inventory-row-v2')];
  const stockValues = rows.map(row => {
    const stockEl = row.querySelector('.inv-stock');
    return stockEl ? Number(stockEl.textContent) || 0 : 0;
  });
  const metricProducts = document.getElementById('metric-products');
  const metricUnits = document.getElementById('metric-units');
  const metricLow = document.getElementById('metric-low');
  if (metricProducts) metricProducts.textContent = String(rows.length);
  if (metricUnits) metricUnits.textContent = String(stockValues.reduce((sum, n) => sum + n, 0));
  if (metricLow) metricLow.textContent = String(stockValues.filter(n => n <= 5).length);
}
new MutationObserver(updateInventoryMetrics).observe(productList, { childList: true, subtree: true });
