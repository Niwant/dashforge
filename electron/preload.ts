import electron from "electron";

const { contextBridge, ipcRenderer } = electron;

const electronApi = {
  listWorkspaces: () => ipcRenderer.invoke("workspace:list"),
  createWorkspace: (name: string) => ipcRenderer.invoke("workspace:create", name),
  addDataSourcePlaceholder: () => ipcRenderer.invoke("files:addDataSourcePlaceholder"),
  generateDashboardPlaceholder: (prompt: string) =>
    ipcRenderer.invoke("ai:generateDashboardPlaceholder", prompt),
};

contextBridge.exposeInMainWorld("electronApi", electronApi);
