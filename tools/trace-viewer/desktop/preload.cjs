'use strict';
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('resolverFiles', Object.freeze({
  open: () => ipcRenderer.invoke('files:open'),
  project: () => ipcRenderer.invoke('files:project'),
  previewProjectFile: id => ipcRenderer.invoke('files:previewProjectFile', id),
  projectFile: id => ipcRenderer.invoke('files:projectFile', id),
  save: request => ipcRenderer.invoke('files:save', request),
  release: id => ipcRenderer.invoke('files:release', id)
}));
contextBridge.exposeInMainWorld('resolverInspectionExchange', Object.freeze({
  receive: () => ipcRenderer.invoke('inspections:receive'),
  follow: () => ipcRenderer.invoke('inspections:follow'),
  latest: version => ipcRenderer.invoke('inspections:latest', version),
  stop: () => ipcRenderer.invoke('inspections:stop')
}));
