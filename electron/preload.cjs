const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('boutique', {
  load: () => ipcRenderer.invoke('data:load'),
  saveShopName: name => ipcRenderer.invoke('settings:save-shop', name),
  saveProduct: product => ipcRenderer.invoke('product:save', product),
  deleteProduct: barcode => ipcRenderer.invoke('product:delete', barcode),
  addSale: sale => ipcRenderer.invoke('sale:add', sale),
  clearSales: () => ipcRenderer.invoke('sales:clear'),
  print: () => ipcRenderer.invoke('receipt:print')
});
