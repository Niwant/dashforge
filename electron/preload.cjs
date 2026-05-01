const { contextBridge, ipcRenderer } = require("electron");

const electronApi = {
  listWorkspaces: () => ipcRenderer.invoke("workspace:list"),
  createWorkspace: (name) => ipcRenderer.invoke("workspace:create", name),
  listDataSources: (workspaceId) => ipcRenderer.invoke("dataSource:list", workspaceId),
  importDataSource: (workspaceId) => ipcRenderer.invoke("files:importDataSource", workspaceId),
  generateDashboardPlaceholder: (prompt) =>
    ipcRenderer.invoke("ai:generateDashboardPlaceholder", prompt),
};

contextBridge.exposeInMainWorld("electronApi", electronApi);
