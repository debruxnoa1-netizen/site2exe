const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('hud', {
  choose: () => ipcRenderer.invoke('choose'),
  build: (name, url) => ipcRenderer.invoke('build', name, url),
  onLog: f => ipcRenderer.on('log', (e, t) => f(t))
});
