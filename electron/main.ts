import path from "node:path";
import electron from "electron";
import { registerAiIpc } from "./ipc/ai.ipc";
import { registerDashboardsIpc } from "./ipc/dashboards.ipc";
import { registerFilesIpc } from "./ipc/files.ipc";
import { registerWorkspaceIpc } from "./ipc/workspace.ipc";

const isDev = Boolean(process.env.VITE_DEV_SERVER_URL);
const { app, BrowserWindow } = electron;

function createWindow() {
  const win = new BrowserWindow({
    width: 1560,
    height: 980,
    minWidth: 1200,
    minHeight: 760,
    title: "DashForge",
    backgroundColor: "#090b10",
    webPreferences: {
      preload: path.join(app.getAppPath(), "electron", "preload.ts"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  if (isDev && process.env.VITE_DEV_SERVER_URL) {
    void win.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    void win.loadFile(path.join(app.getAppPath(), "dist", "index.html"));
  }
}

app.whenReady().then(() => {
  registerWorkspaceIpc();
  registerFilesIpc();
  registerDashboardsIpc();
  registerAiIpc();
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
