import electron from "electron";

const { ipcMain } = electron;
import { randomUUID } from "node:crypto";

type Workspace = {
  id: string;
  name: string;
  createdAt: string;
};

const workspaces: Workspace[] = [];

export function registerWorkspaceIpc() {
  ipcMain.handle("workspace:list", async () => workspaces);

  ipcMain.handle("workspace:create", async (_event, name: string) => {
    const workspace: Workspace = {
      id: randomUUID(),
      name: name.trim(),
      createdAt: new Date().toISOString(),
    };

    workspaces.unshift(workspace);
    return workspace;
  });
}
