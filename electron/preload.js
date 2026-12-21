/* Bliss Arcade: preload bridge.
 * Exposes the smallest possible desktop API to the renderer.
 * Nothing else from Node/Electron reaches the page. */
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("blissDesktop", {
  isDesktop: true,

  quit: () => ipcRenderer.invoke("desktop:quit"),
  restart: () => ipcRenderer.invoke("desktop:restart"),
  toggleFullscreen: () => ipcRenderer.invoke("desktop:toggle-fullscreen"),
  isFullscreen: () => ipcRenderer.invoke("desktop:is-fullscreen"),

  onFullscreenChange: (callback) => {
    ipcRenderer.on("desktop:fullscreen-changed", (_event, isFullscreen) => {
      callback(isFullscreen);
    });
  },
});
