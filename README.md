# DashForge (DataDesk MVP)

DashForge is a local-first desktop app that helps users import CSV/Excel files and turn them into interactive dashboards.  
The app runs on Electron with a React + TypeScript renderer and stores local metadata in SQLite.

## Product Overview

Current MVP foundation includes:

- Electron desktop shell with secure preload bridge (`contextIsolation: true`, `nodeIntegration: false`)
- Workspace creation and persistence in local SQLite
- Data source import flow for CSV and Excel files
- Basic schema profiling (type inference, null/unique counts, min/max, sample values)
- Sample row preview in the main canvas
- Dark, grey-toned desktop UI with sidebar, center canvas, and AI panel scaffold

Planned next steps:

- richer preview table with TanStack Table
- mock AI dashboard specification generation
- chart/table dashboard renderer
- save and reopen dashboards

## Tech Stack

- Electron
- React
- TypeScript
- Vite
- Tailwind CSS
- better-sqlite3
- papaparse
- xlsx

## Prerequisites

- Node.js 20+ (recommended: latest LTS)
- npm
- macOS, Windows, or Linux with Electron-supported environment

## Installation

1. Clone the repository

```bash
git clone <your-repo-url>
cd dashforge
```

2. Install dependencies

```bash
npm install
```

3. Rebuild native Electron modules (required for `better-sqlite3`)

```bash
npx @electron/rebuild -f -w better-sqlite3
```

## Running the App

Start both renderer (Vite) and Electron:

```bash
npm run dev
```

This runs:

- `dev:renderer` (Vite on `http://localhost:5173`)
- `dev:electron` (Electron app pointing at the dev server)

## Useful Scripts

- `npm run dev` - start renderer + Electron
- `npm run dev:renderer` - start Vite only
- `npm run dev:electron` - start Electron only (expects renderer on `5173`)
- `npm run typecheck` - run TypeScript project checks
- `npm run lint` - run ESLint
- `npm run build` - build renderer

## Project Structure (Current)

```txt
dashforge/
  electron/
    main.cjs
    preload.cjs
  local-runtime/
    db/
      client.cjs
      migrations.cjs
      schema.cjs
    profiler/
      data-profiler.cjs
  src/
    components/
      layout/
      sidebar/
      workspace/
      ai-panel/
    lib/
      env.ts
      types.ts
    App.tsx
```

## Troubleshooting

### `better-sqlite3` Node module version mismatch

If you see errors like:

`was compiled against a different Node.js version`  

run:

```bash
npx @electron/rebuild -f -w better-sqlite3
```

Then restart:

```bash
npm run dev
```
