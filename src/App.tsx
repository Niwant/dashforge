import { useEffect, useMemo, useState } from "react";
import { AppShell } from "./components/layout/app-shell";
import { electronApi } from "./lib/env";
import type { DataSource, Workspace } from "./lib/types";

function App() {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [dataSources, setDataSources] = useState<DataSource[]>([]);
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<string | null>(null);
  const [selectedDataSourceId, setSelectedDataSourceId] = useState<string | null>(null);

  useEffect(() => {
    if (!electronApi) {
      return;
    }

    void electronApi.listWorkspaces().then((rows) => {
      setWorkspaces(rows);
      setSelectedWorkspaceId(rows[0]?.id ?? null);
    });
  }, []);

  useEffect(() => {
    if (!electronApi || !selectedWorkspaceId) {
      setDataSources([]);
      return;
    }

    void electronApi.listDataSources(selectedWorkspaceId).then((rows) => {
      setDataSources(rows);
      setSelectedDataSourceId(rows[0]?.id ?? null);
    });
  }, [selectedWorkspaceId]);

  const canUseDesktopBridge = useMemo(() => Boolean(electronApi), []);

  const handleCreateWorkspace = async () => {
    if (!electronApi) {
      return;
    }

    const name = `Workspace ${workspaces.length + 1}`;
    const created = await electronApi.createWorkspace(name);
    setWorkspaces((current) => [created, ...current]);
    setSelectedWorkspaceId(created.id);
  };

  const handleAddDataSource = async () => {
    if (!electronApi) {
      return;
    }
    const response = await electronApi.importDataSource(selectedWorkspaceId);
    if (!response.ok || !selectedWorkspaceId) {
      return;
    }

    const rows = await electronApi.listDataSources(selectedWorkspaceId);
    setDataSources(rows);
    setSelectedDataSourceId(rows[0]?.id ?? null);
  };

  return (
    <>
      {!canUseDesktopBridge ? (
        <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-zinc-300">
          Open this app through Electron to use DashForge desktop APIs.
        </div>
      ) : null}
      {canUseDesktopBridge ? (
        <AppShell
          workspaces={workspaces}
          dataSources={dataSources}
          selectedWorkspaceId={selectedWorkspaceId}
          selectedDataSourceId={selectedDataSourceId}
          onSelectWorkspace={setSelectedWorkspaceId}
          onSelectDataSource={setSelectedDataSourceId}
          onCreateWorkspace={handleCreateWorkspace}
          onAddDataSource={handleAddDataSource}
        />
      ) : null}
    </>
  );
}

export default App;
