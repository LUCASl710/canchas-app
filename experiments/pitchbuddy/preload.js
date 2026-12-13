const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
  close: () => ipcRenderer.send('win:close'),
  pin: (value) => ipcRenderer.send('win:pin', value),
})
