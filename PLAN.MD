# DataDesk MVP Plan

Last updated: 2026-04-29  
Status legend: [ ] todo, [~] in progress, [x] done, [!] blocked

## 1) Current Snapshot

- [x] Electron + React + TypeScript + Vite foundation
- [x] Secure IPC bridge baseline (`preload`, `contextIsolation: true`, `nodeIntegration: false`)
- [x] Initial desktop shell layout (sidebar, canvas, AI panel)
- [x] Grey-tone theme pass
- [~] Electron hardening (navigation/window guards added; final production checklist pending)
- [x] SQLite persistence
- [ ] CSV/Excel upload + parsing
- [ ] Data profiling
- [ ] Dashboard spec + mock AI generation
- [ ] Dashboard rendering + save/reopen

## 2) MVP Checklist (Execution Order)

### Phase A — Core Persistence
- [x] Create SQLite client and schema bootstrap
- [x] Add tables: `workspaces`, `data_sources`, `dashboards`
- [x] Replace in-memory workspace store with SQLite-backed IPC

### Phase B — Data Ingestion
- [x] File picker + upload flow in UI
- [x] CSV parser (`papaparse`) integration in main/runtime layer
- [x] Excel parser (`xlsx`) integration in main/runtime layer
- [x] Persist data source metadata + sample rows + schema JSON

### Phase C — Profiling + Preview
- [x] Build column profiler (type inference, null/unique counts, min/max, samples)
- [x] Save profiler output to DB
- [~] Render preview table (first N rows) with TanStack Table

### Phase D — Dashboard Intelligence
- [ ] Define dashboard spec types
- [ ] Implement `mock-ai` / dashboard generator from schema profile
- [ ] Generate: 2–4 metrics, 1–2 charts, 1 table, filters, 1 insight

### Phase E — Dashboard Renderer
- [ ] Build renderer by block type (metric/chart/table/insight/filter)
- [ ] Add local aggregation engine (sum/avg/count/min/max)
- [ ] Add group-by + filtering support
- [ ] Save generated dashboard spec to DB
- [ ] Reopen saved dashboards by workspace

### Phase F — UX + Reliability
- [ ] Upload modal polish (loading/error states)
- [ ] Empty states and action affordances
- [ ] Regenerate / Save / Back actions
- [ ] Basic validation + error handling pass
- [ ] Final security and packaging checks

## 3) File/Module Plan

- [ ] `electron/ipc/workspace.ipc.ts`
- [ ] `electron/ipc/files.ipc.ts`
- [ ] `electron/ipc/dashboards.ipc.ts`
- [ ] `electron/ipc/ai.ipc.ts`
- [ ] `local-runtime/db/{client,schema,migrations}.ts`
- [ ] `local-runtime/parsers/{csv-parser,excel-parser}.ts`
- [ ] `local-runtime/profiler/data-profiler.ts`
- [ ] `local-runtime/dashboard/{dashboard-generator,dashboard-renderer-types}.ts`
- [ ] `src/lib/{types,dashboard-spec,mock-ai,api}.ts`
- [ ] `src/components/{data-preview,dashboard,charts,tables}/...`

## 4) Milestones

- [x] M1: Persistent workspaces + data source records
- [ ] M2: Upload + parse + profile + preview
- [ ] M3: Generate first leadership dashboard spec
- [ ] M4: Render and save/reopen dashboards
- [ ] M5: UI polish + security finalization

## 5) Active Sprint (Now)

### Goal
Deliver M1 (persistent workspaces + DB schema) and start M2 upload pipeline.

### Tasks
- [x] Implement SQLite bootstrap and migrations
- [x] Move workspace IPC to DB
- [x] Add data source DB model and IPC stubs
- [x] Wire renderer calls for real persistence

### Exit Criteria
- [ ] App restart preserves workspaces
- [x] Workspace create/list works through DB only
- [ ] No regression in Electron preload/IPC flow

## 6) Risks / Blockers

- [ ] `better-sqlite3` native module compatibility with Electron runtime
- [ ] Large file parsing performance in renderer (must stay in main/runtime)
- [ ] Schema inference quality for mixed-type columns

## 7) Decision Log

- [x] Local-first only; no cloud backend in MVP
- [x] Mock AI first, real LLM later
- [x] Keep Node APIs hidden behind preload IPC
- [x] Dark desktop-first layout

## 8) Test Checklist (Lightweight)

- [ ] `npm run dev` boots renderer + electron cleanly
- [ ] `window.electronApi` exists in Electron, absent in browser
- [ ] Workspace CRUD flow works after restart
- [ ] CSV and Excel upload parse success paths
- [ ] Dashboard generation deterministic for same profile input
- [ ] Dashboard save/reopen restores same spec