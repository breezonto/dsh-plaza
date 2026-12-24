# REQ-1 — Save the active tab's configuration (Plaza)

> The per-tab save path and Browse row were superseded by
> [REQ-31](REQ-31.md): Plaza now has one shared workspace setting and writes
> tab configurations there. The save format, `registerSerialize` contract, and
> `tabs.json` behavior below remain current.

## Summary

Add a "Save configuration" action to Plaza that writes the current configuration
of the active tab to a JSON file, and maintain a shared `tabs.json` that records
the open tabs and the active-tab pointer across service re-launch and page reload.

## Motivation

A tab's data view holds more than its persisted record — e.g. the Workbench board
remembers image file paths, their positions, and the pan/zoom viewport, and the
Knowledge Graph remembers its last navigation. Users want to capture that state
to a durable JSON file (and later restore it), and external tools want a single
source of truth for "which tabs are open and which is active".

## Acceptance criteria

1. Plaza provides a unified interface for dependent plugins to contribute their
   current configuration: a `registerSerialize` prop is passed to the canvas
   component (mirroring `registerCapture`), and Plaza falls back to the tab's
   persisted `record` when a plugin does not register one.
2. The saved JSON includes common metadata Plaza owns — the tab's provider id,
   tab id, label, the saved timestamp, and the right-side editor panel settings
   (`open`/`width`) — alongside the plugin's `data`.
3. The save UI sits in the right-side editor head, laid out horizontally as
   **Input Box | Browse Path | Save Button**.
4. The path input accepts a directory or a `*.json` file path; empty falls back
   to `$DSH_HOME/plaza-configs`. "Browse" opens an in-panel directory picker that
   fills the input with the chosen folder.
5. A saved configuration is written as pretty-printed JSON; the written path is
   recorded as the tab's config pointer.
6. Plaza maintains `$DSH_HOME/plaza-tabs.json`, a common JSON file with the
   active-tab pointer and one entry per open tab (each with its last config
   pointer). It is rewritten whenever the tab state changes or a config is saved,
   so it stays correct across re-launch and reload.
7. Transient view state is also auto-persisted into the tab record and restored
   on reload: the Workbench board stores `{ scale, ox, oy }` (zoom/pan) in
   `record.view`, and dsh-kgv stores its navigation in `record.viewState` (tagged
   with `viewStateSource` so a source change does not restore stale navigation).
   The canvas is keyed by tab id so each tab restores its own view.

## Design notes / constraints

- Host side (`index.js`): new `saveConfig(input)` and `writeTabsJson()` methods,
  plus `GET /api/plaza/config` (defaults) and `POST /api/plaza/config` routes.
  Config pointers are persisted under `state.configPaths` in the storage unit.
- Client side (`client.js`): new `api.getConfigInfo` / `api.saveConfig` methods,
  the save-config row, and a `PathBrowser` directory picker reusing the existing
  terminal-backed `ls` helper (so it needs a mounted chat session).
- The built-in `canvas` (Workbench) provider registers a serialize returning
  `{ images, view }` so image paths, positions, and the zoom/pan viewport are
  all captured; `dsh-kgv` registers one returning the record plus its live
  `viewState` (last graph navigation).
- No Typert Remote; data crosses the Host↔Client boundary over `/api/plaza`,
  as with snapshots.

## Status

- done
