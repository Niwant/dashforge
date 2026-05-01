import { Inbox } from "lucide-react";
import type { DataSource, Workspace } from "../../lib/types";

type MainCanvasProps = {
  activeWorkspace: Workspace | null;
  activeDataSource: DataSource | null;
};

export function MainCanvas({ activeWorkspace, activeDataSource }: MainCanvasProps) {
  if (!activeWorkspace) {
    return (
      <main className="flex items-center justify-center bg-zinc-950 p-8">
        <div className="max-w-xl rounded-xl border border-dashed border-zinc-700 bg-zinc-900/50 p-8 text-center">
          <Inbox className="mx-auto mb-4 h-8 w-8 text-zinc-500" />
          <h1 className="mb-2 text-2xl font-semibold text-zinc-100">Create your first workspace</h1>
          <p className="text-sm text-zinc-400">
            DashForge keeps your dashboards local. Create a workspace to begin importing data.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-zinc-950 p-6">
      <div className="h-full rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
        <p className="text-xs uppercase tracking-widest text-zinc-300">Workspace</p>
        <h2 className="mt-2 text-2xl font-semibold text-zinc-100">{activeWorkspace.name}</h2>
        {!activeDataSource ? (
          <div className="mt-6 rounded-lg border border-dashed border-zinc-700 bg-zinc-950/70 p-4">
            <p className="text-sm font-medium text-zinc-200">Data preview area</p>
            <p className="mt-2 text-sm text-zinc-400">
              Import a CSV or Excel file to inspect schema, sample rows, and profiling details.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-4">
              <p className="text-sm font-medium text-zinc-100">{activeDataSource.name}</p>
              <p className="mt-1 text-xs text-zinc-500">
                {activeDataSource.type.toUpperCase()} · {activeDataSource.rowCount} rows ·{" "}
                {activeDataSource.schemaJson.columns.length} columns
              </p>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-4">
              <p className="mb-3 text-sm font-medium text-zinc-200">Column profile</p>
              <div className="grid gap-2 md:grid-cols-2">
                {activeDataSource.schemaJson.columns.map((column) => (
                  <div key={column.name} className="rounded-md border border-zinc-800 bg-zinc-900/60 p-3">
                    <p className="text-xs font-semibold text-zinc-100">{column.name}</p>
                    <p className="mt-1 text-xs text-zinc-400">
                      {column.inferredType} · nulls: {column.nullableCount} · unique: {column.uniqueCount}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-4">
              <p className="mb-3 text-sm font-medium text-zinc-200">Sample rows</p>
              <div className="overflow-auto rounded-md border border-zinc-800">
                <table className="min-w-full divide-y divide-zinc-800 text-xs">
                  <thead className="bg-zinc-900/70 text-zinc-300">
                    <tr>
                      {activeDataSource.schemaJson.columns.map((column) => (
                        <th key={column.name} className="px-3 py-2 text-left font-medium">
                          {column.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800 bg-zinc-950/80 text-zinc-300">
                    {activeDataSource.sampleJson.map((row, index) => (
                      <tr key={`${activeDataSource.id}-${index}`}>
                        {activeDataSource.schemaJson.columns.map((column) => (
                          <td key={`${index}-${column.name}`} className="max-w-56 truncate px-3 py-2">
                            {String(row[column.name] ?? "")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
