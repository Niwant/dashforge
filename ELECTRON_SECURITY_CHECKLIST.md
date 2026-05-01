# Electron Security Checklist

Use this checklist before release and after Electron upgrades.

## Core BrowserWindow settings

- [x] `contextIsolation: true`
- [x] `nodeIntegration: false`
- [x] `preload` is set explicitly and points to the correct file
- [x] `sandbox: true` (validate preload behavior after upgrades)

## Navigation and window controls

- [x] Block untrusted renderer navigations (`will-navigate`)
- [x] Deny `window.open` in-app windows by default (`setWindowOpenHandler`)
- [x] Open external `http/https` links with `shell.openExternal`

## IPC surface

- [ ] Expose only minimal APIs via `contextBridge`
- [ ] Validate IPC arguments before use
- [ ] Avoid generic pass-through IPC handlers
- [ ] Return typed, bounded data from IPC handlers

## Content and build hygiene

- [ ] Use a strict Content Security Policy in renderer HTML
- [ ] Keep Electron and dependencies updated
- [ ] Run production build smoke test (`npm run build`) before packaging
- [ ] Verify production app loads only local `file://` assets

## Quick runtime checks

- [ ] In Electron DevTools, `window.electronApi` exists
- [ ] In regular browser, `window.electronApi` is `undefined`
- [ ] External links open in system browser, not inside app window
- [ ] Unexpected URL navigations are blocked
