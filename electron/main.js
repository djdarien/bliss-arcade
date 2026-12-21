/* Bliss Arcade: Electron main process.
 * Loads the static XP-style site (index.html) in a Chromium window.
 * External links (games, etc.) open in the default browser,
 * never in a bare Electron window. */
const { app, BrowserWindow, Menu, shell, ipcMain } = require("electron");
const path = require("path");

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 600,
    title: "Bliss Arcade",
    backgroundColor: "#000000",
    icon: path.join(__dirname, "..", "assets", "icon.png"),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  win.maximize();
  win.loadFile(path.join(__dirname, "..", "index.html"));

  // The page sets document.title itself; keep the window title as
  // "Bliss Arcade" instead.
  win.webContents.on("page-title-updated", (event) => {
    event.preventDefault();
  });

  // Any link that would open a new window (games use target="_blank")
  // opens in the default browser instead.
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  // In-page navigation to an external site also leaves Electron.
  win.webContents.on("will-navigate", (event, url) => {
    if (!url.startsWith("file://")) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  win.webContents.on("did-finish-load", () => {
    win.webContents.send("desktop:fullscreen-changed", win.isFullScreen());
  });

  win.on("enter-full-screen", () => {
    win.webContents.send("desktop:fullscreen-changed", true);
  });
  win.on("leave-full-screen", () => {
    win.webContents.send("desktop:fullscreen-changed", false);
  });

  win.on("closed", () => { win = null; });
}

// Only one copy of the app at a time; a second launch focuses the first.
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  app.quit();
});

// Renderer bridge (via preload.js).
ipcMain.handle("desktop:quit", () => app.quit());

ipcMain.handle("desktop:restart", () => {
  app.relaunch();
  app.quit();
});

ipcMain.handle("desktop:toggle-fullscreen", () => {
  if (!win) return false;
  win.setFullScreen(!win.isFullScreen());
  return win.isFullScreen();
});

ipcMain.handle("desktop:is-fullscreen", () => (win ? win.isFullScreen() : false));
