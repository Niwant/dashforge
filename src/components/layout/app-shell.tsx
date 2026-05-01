import { LeftSidebar } from "../sidebar/left-sidebar";
import { MainCanvas } from "../workspace/main-canvas";
import { AiPanel } from "../ai-panel/ai-panel";
import type { DataSource, Workspace } from "../../lib/types";

type AppShellProps = {
  workspaces: Workspace[];
  dataSources: DataSource[];
  selectedWorkspaceId: string | null;
  selectedDataSourceId: string | null;
  onSelectWorkspace: (id: string) => void;
  onSelectDataSource: (id: string) => void;
  onCreateWorkspace: () => void;
  onAddDataSource: () => void;
};

export function AppShell(props: AppShellProps) {
  const {
    workspaces,
    dataSources,
    selectedWorkspaceId,
    selectedDataSourceId,
    onSelectWorkspace,
    onSelectDataSource,
    onCreateWorkspace,
    onAddDataSource,
  } = props;
  const activeWorkspace =
    workspaces.find((workspace) => workspace.id === selectedWorkspaceId) ?? null;
  const activeDataSource = dataSources.find((source) => source.id === selectedDataSourceId) ?? null;

  return (
    <div className="grid min-h-screen grid-cols-[280px_minmax(0,1fr)_340px] bg-zinc-950 text-zinc-200">
      <LeftSidebar
        workspaces={workspaces}
        dataSources={dataSources}
        selectedWorkspaceId={selectedWorkspaceId}
        selectedDataSourceId={selectedDataSourceId}
        onSelectWorkspace={onSelectWorkspace}
        onSelectDataSource={onSelectDataSource}
        onCreateWorkspace={onCreateWorkspace}
        onAddDataSource={onAddDataSource}
      />
      <MainCanvas activeWorkspace={activeWorkspace} activeDataSource={activeDataSource} />
      <AiPanel />
    </div>
  );
}
