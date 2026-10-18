const productDialog = document.getElementById('product-dialog');
const productForm = document.getElementById('product-form');
const imagePreview = document.getElementById('image-preview');
let previewUrl = '';

function closeProductDialog() {
  productDialog.close();
  productForm.reset();
  imagePreview.replaceChildren();
  imagePreview.hidden = true;
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = '';
}

document.getElementById('add-product').addEventListener('click', () => {
  productForm.reset();
  imagePreview.replaceChildren();
  imagePreview.hidden = true;
  productDialog.showModal();
  document.getElementById('product-barcode').focus();
});
document.getElementById('cancel-product').addEventListener('click', closeProductDialog);
document.getElementById('close-product').addEventListener('click', closeProductDialog);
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
