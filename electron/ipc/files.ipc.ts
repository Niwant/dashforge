import electron from "electron";

const { ipcMain } = electron;

export function registerFilesIpc() {
  ipcMain.handle("files:addDataSourcePlaceholder", async () => {
    return {
      ok: true,
      message: "File upload flow will be implemented in the next step.",
    };
  });
}
