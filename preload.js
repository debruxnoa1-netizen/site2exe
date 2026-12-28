const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('hud', {
  choose: () => ipcRenderer.invoke('choose'),
  build: name => ipcRenderer.invoke('build', name),
  onLog: f => ipcRenderer.on('log', (e, t) => f(t))
});
