const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('boutique', {
  load: () => ipcRenderer.invoke('data:load'),
  save: data => ipcRenderer.invoke('data:save', data),
  print: () => ipcRenderer.invoke('receipt:print')
});
