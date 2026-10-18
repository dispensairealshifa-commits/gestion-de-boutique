const productDialog = document.getElementById('product-dialog');
const productForm = document.getElementById('product-form');
const imagePreview = document.getElementById('image-preview');
let previewUrl = '';

function resetProductDialog() {
  productForm.reset();
  imagePreview.replaceChildren();
  imagePreview.hidden = true;
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = '';
}
function closeProductDialog() {
  if (productDialog.open) productDialog.close();
  resetProductDialog();
}

document.getElementById('add-product').addEventListener('click', event => {
  event.preventDefault();
  event.stopImmediatePropagation();
  resetProductDialog();
  productDialog.showModal();
  document.getElementById('product-barcode').focus();
}, true);
document.getElementById('cancel-product').addEventListener('click', event => {
  event.preventDefault();
  event.stopImmediatePropagation();
  closeProductDialog();
}, true);
document.getElementById('close-product').addEventListener('click', closeProductDialog);
productDialog.addEventListener('click', event => {
  if (event.target === productDialog) closeProductDialog();
});
productDialog.addEventListener('close', resetProductDialog);
document.getElementById('product-image').addEventListener('change', event => {
  imagePreview.replaceChildren();
  const file = event.target.files[0];
  if (!file) { imagePreview.hidden = true; return; }
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = URL.createObjectURL(file);
  const image = document.createElement('img');
  image.src = previewUrl;
  image.alt = window.productTranslations[document.documentElement.lang].imagePreviewAlt;
  const caption = document.createElement('span');
  caption.textContent = file.name;
  imagePreview.append(image, caption);
  imagePreview.hidden = false;
});
new MutationObserver(() => {
  if (productForm.hidden && productDialog.open) closeProductDialog();
}).observe(productForm, { attributes: true, attributeFilter: ['hidden'] });

const productList = document.getElementById('product-list');
function updateInventoryMetrics() {
  const rows = [...productList.querySelectorAll('.inventory-row')];
  const quantities = rows.map(row => Number(row.querySelector('input').value));
  document.getElementById('metric-products').textContent = String(rows.length);
  document.getElementById('metric-units').textContent = String(quantities.reduce((sum, count) => sum + count, 0));
  document.getElementById('metric-low').textContent = String(quantities.filter(count => count <= 5).length);
}
new MutationObserver(updateInventoryMetrics).observe(productList, { childList: true, subtree: true });
