import electron from "electron";

const { ipcMain } = electron;

export function registerAiIpc() {
  ipcMain.handle("ai:generateDashboardPlaceholder", async (_event, prompt: string) => {
    return {
      ok: true,
      prompt,
      message: "Mock dashboard generation will be implemented in the next step.",
    };
  });
}
