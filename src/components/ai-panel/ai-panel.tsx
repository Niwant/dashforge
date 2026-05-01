import { Sparkles } from "lucide-react";

export function AiPanel() {
  return (
    <aside className="border-l border-zinc-800 bg-zinc-900/40 p-4">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-zinc-300" />
        <p className="text-sm font-semibold text-zinc-100">AI Builder</p>
      </div>

      <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-3">
        <p className="text-xs text-zinc-500">Suggested prompt</p>
        <p className="mt-2 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-300">
          Create a leadership dashboard
        </p>
      </div>

      <textarea
        className="mt-4 h-48 w-full resize-none rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-200 outline-none ring-zinc-500/60 placeholder:text-zinc-500 focus:ring"
        placeholder="Ask DashForge to create a dashboard from your dataset."
      />

      <button
        type="button"
        className="mt-3 w-full rounded-md border border-zinc-600 bg-zinc-800 px-3 py-2 text-sm font-medium text-zinc-100 hover:bg-zinc-700"
      >
        Generate Dashboard
      </button>
    </aside>
  );
}
