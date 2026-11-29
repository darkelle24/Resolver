"use strict";
const { app, BrowserWindow, Menu, session, dialog, ipcMain } = require("electron");
const path = require("node:path");
const { isLocalResource } = require("./policy.cjs");
const { createFileService } = require('./files.cjs');
const { createInspectionExchange } = require('./inspection-exchange.cjs');
const root = path.join(__dirname, "../dist/browser");
let window;
const files = createFileService(dialog, () => window);
const inspections = createInspectionExchange(dialog, () => window);
function registerWindowAction(channel, handler) {
  ipcMain.handle(channel, (event, request) => {
    if (!window || event.sender !== window.webContents || event.senderFrame !== window.webContents.mainFrame) throw new Error('File access is limited to the application window.');
    return handler(request);
  });
}
for (const action of ['open', 'project', 'previewProjectFile', 'projectFile', 'save', 'release']) {
  registerWindowAction('files:' + action, files[action]);
}
registerWindowAction('inspections:receive', inspections.receive);
registerWindowAction('inspections:follow', inspections.follow);
registerWindowAction('inspections:latest', inspections.latest);
registerWindowAction('inspections:stop', inspections.stop);

function createWindow() {
  window = new BrowserWindow({
    title: "Resolver Atelier", width: 1440, height: 960, minWidth: 720, minHeight: 540,
    backgroundColor: "#101413", show: false,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, webSecurity: true, preload: path.join(__dirname, 'preload.cjs') }
  });
  window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  window.webContents.on("will-navigate", event => event.preventDefault());
  window.webContents.on('will-prevent-unload', event => {
    const choice = dialog.showMessageBoxSync(window, { type: 'warning', buttons: ['Keep editing', 'Discard changes'], defaultId: 0, cancelId: 0, title: 'Unsaved files', message: 'Close without saving your draft changes?' });
    if (choice === 1) event.preventDefault();
  });
  window.once("ready-to-show", () => window.show());
  window.on("closed", () => { inspections.stop(); files.clear(); window = null; });
  void window.loadFile(path.join(root, "index.html"));
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on("second-instance", () => { if (window) { if (window.isMinimized()) window.restore(); window.focus(); } });
  app.whenReady().then(() => {
    app.setAccessibilitySupportEnabled(true);
    Menu.setApplicationMenu(null);
    session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => callback(false));
    session.defaultSession.setPermissionCheckHandler(() => false);
    session.defaultSession.webRequest.onBeforeRequest((details, callback) => callback({ cancel: !isLocalResource(details.url, root) }));
    session.defaultSession.on("will-download", (_event, item) => item.setSaveDialogOptions({ title: "Save JSON file", defaultPath: path.basename(item.getFilename()) }));
    createWindow();
    app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });
  app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
}
