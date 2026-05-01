Start implementing DashForge MVP.

First, set up the Electron + React + TypeScript + Vite project structure with a secure Electron architecture:

- main process
- preload script
- renderer React app
- IPC bridge
- contextIsolation enabled
- nodeIntegration disabled

Then create the initial desktop shell UI:

- dark mode
- left sidebar
- main canvas
- right AI panel
- empty workspace state
- “Create Workspace” button
- “Add Data Source” placeholder button

Use clean modular components and TypeScript types. Do not implement file parsing yet. Just create the foundation and layout.
