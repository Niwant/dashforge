import electron from "electron";

const { ipcMain } = electron;

export function registerDashboardsIpc() {
  ipcMain.handle("dashboards:listPlaceholder", async () => {
    return [];
  });
}
