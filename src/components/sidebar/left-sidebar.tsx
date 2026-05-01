import { Database, FolderOpen, LayoutDashboard, Plus } from "lucide-react";
import type { DataSource, Workspace } from "../../lib/types";

type LeftSidebarProps = {
  workspaces: Workspace[];
  dataSources: DataSource[];
  selectedWorkspaceId: string | null;
  selectedDataSourceId: string | null;
  onSelectWorkspace: (id: string) => void;
  onSelectDataSource: (id: string) => void;
  onCreateWorkspace: () => void;
  onAddDataSource: () => void;
};

export function LeftSidebar({
  workspaces,
  dataSources,
  selectedWorkspaceId,
  selectedDataSourceId,
  onSelectWorkspace,
  onSelectDataSource,
  onCreateWorkspace,
  onAddDataSource,
}: LeftSidebarProps) {
  return (
    <aside className="border-r border-zinc-800 bg-zinc-950/95 p-4">
      <div className="mb-6 flex items-center gap-2">
        <div className="rounded-md border border-zinc-600/50 bg-zinc-800/70 p-2">
          <LayoutDashboard className="h-4 w-4 text-zinc-300" />
        </div>
        <div>
          <p className="text-sm font-semibold text-zinc-100">DashForge</p>
          <p className="text-xs text-zinc-400">Local-first dashboards</p>
        </div>
      </div>

      <button
        type="button"
        className="mb-6 flex w-full items-center justify-center gap-2 rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 hover:border-zinc-500 hover:bg-zinc-800"
        onClick={onCreateWorkspace}
      >
        <Plus className="h-4 w-4" />
        Create Workspace
      </button>

      <div className="mb-6">
        <p className="mb-2 text-xs uppercase tracking-wider text-zinc-500">Workspaces</p>
        <div className="space-y-2">
          {workspaces.length === 0 ? (
            <p className="rounded-md border border-dashed border-zinc-700 px-3 py-4 text-xs text-zinc-500">
              No workspaces yet.
            </p>
          ) : null}
          {workspaces.map((workspace) => {
            const isActive = workspace.id === selectedWorkspaceId;
            return (
              <button
                key={workspace.id}
                type="button"
                className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm ${
                  isActive
                    ? "bg-zinc-700/40 text-zinc-100"
                    : "bg-zinc-900/70 text-zinc-300 hover:bg-zinc-800"
                }`}
                onClick={() => onSelectWorkspace(workspace.id)}
              >
                <FolderOpen className="h-4 w-4" />
                {workspace.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wider text-zinc-500">Data Sources</p>
        <button
          type="button"
          className="flex w-full items-center gap-2 rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 hover:border-zinc-500 hover:bg-zinc-800"
          onClick={onAddDataSource}
        >
          <Database className="h-4 w-4" />
          Add Data Source
        </button>
        <div className="space-y-2 pt-1">
          {dataSources.length === 0 ? (
            <p className="rounded-md border border-dashed border-zinc-700 px-3 py-2 text-xs text-zinc-500">
              No data sources yet.
            </p>
          ) : null}
          {dataSources.map((source) => {
            const isActive = source.id === selectedDataSourceId;
            return (
              <button
              key={source.id}
              type="button"
              className={`w-full rounded-md border px-3 py-2 text-left text-xs ${
                isActive
                  ? "border-zinc-600 bg-zinc-800/80 text-zinc-100"
                  : "border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:bg-zinc-800"
              }`}
              onClick={() => onSelectDataSource(source.id)}
            >
              <p className="truncate font-medium text-zinc-200">{source.name}</p>
              <p className="mt-1 text-zinc-500">
                {source.type.toUpperCase()} · {source.rowCount} rows
              </p>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
