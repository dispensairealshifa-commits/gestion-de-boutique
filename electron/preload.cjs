const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('boutique', {
  load: () => ipcRenderer.invoke('data:load'),
  verifyPin: pin => ipcRenderer.invoke('admin:verify-pin', pin),
  setDebtEnabled: (token, enabled) => ipcRenderer.invoke('settings:set-debt-enabled', token, enabled),
  loadCreditData: token => ipcRenderer.invoke('admin:credit-data', token),
  addCreditClient: (token, client) => ipcRenderer.invoke('admin:credit-client-add', token, client),
  updateCreditClient: (token, client) => ipcRenderer.invoke('admin:credit-client-update', token, client),
  toggleCreditClient: (token, id, active) => ipcRenderer.invoke('admin:credit-client-toggle', token, id, active),
  addCreditSale: (clientId, sale) => ipcRenderer.invoke('credit:sale-add', clientId, sale),
  saveShopName: name => ipcRenderer.invoke('settings:save-shop', name),
  saveProduct: product => ipcRenderer.invoke('product:save', product),
  updateStock: (barcode, stock) => ipcRenderer.invoke('product:update-stock', barcode, stock),
  deleteProduct: barcode => ipcRenderer.invoke('product:delete', barcode),
  addSale: sale => ipcRenderer.invoke('sale:add', sale),
  print: () => ipcRenderer.invoke('receipt:print')
});
