const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('boutique', {
  load: () => ipcRenderer.invoke('data:load'),
  saveShopName: name => ipcRenderer.invoke('settings:save-shop', name),
  saveProduct: product => ipcRenderer.invoke('product:save', product),
  updateStock: (barcode, stock) => ipcRenderer.invoke('product:update-stock', barcode, stock),
  deleteProduct: barcode => ipcRenderer.invoke('product:delete', barcode),
  addSale: sale => ipcRenderer.invoke('sale:add', sale),
  print: () => ipcRenderer.invoke('receipt:print')
});
