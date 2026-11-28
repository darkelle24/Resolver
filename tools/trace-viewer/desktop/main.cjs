"use strict";
const { app, BrowserWindow, Menu, session } = require("electron");
const path = require("node:path");
const { isLocalResource } = require("./policy.cjs");
const root = path.join(__dirname, "../dist/browser");
let window;

function createWindow() {
  window = new BrowserWindow({
    title: "Resolver Inspector", width: 1440, height: 960, minWidth: 720, minHeight: 540,
    backgroundColor: "#101413", show: false,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, webSecurity: true }
  });
  window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  window.webContents.on("will-navigate", event => event.preventDefault());
  window.once("ready-to-show", () => window.show());
  window.on("closed", () => { window = null; });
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
    session.defaultSession.on("will-download", (_event, item) => item.setSaveDialogOptions({ title: "Save inspection", defaultPath: "resolver-inspection.json" }));
    createWindow();
    app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });
  app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
}
