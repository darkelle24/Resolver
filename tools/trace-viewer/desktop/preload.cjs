'use strict';
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('resolverFiles', Object.freeze({
  open: () => ipcRenderer.invoke('files:open'),
  project: () => ipcRenderer.invoke('files:project'),
  projectFile: id => ipcRenderer.invoke('files:projectFile', id),
  save: request => ipcRenderer.invoke('files:save', request),
  release: id => ipcRenderer.invoke('files:release', id)
}));
contextBridge.exposeInMainWorld('resolverInspectionExchange', Object.freeze({
  receive: () => ipcRenderer.invoke('inspections:receive'),
  stop: () => ipcRenderer.invoke('inspections:stop')
}));
