const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('sibiAPI', {
  readStorage: (filename, fallback) => ipcRenderer.invoke('storage:read', filename, fallback),
  writeStorage: (filename, data) => ipcRenderer.invoke('storage:write', filename, data),
  getSystemStats: () => ipcRenderer.invoke('system:stats'),
  isElectron: true,
});
