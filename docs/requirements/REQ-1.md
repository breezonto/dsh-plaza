# REQ-1 — Save the active tab's configuration (Plaza)

## Summary

Save the active tab's configuration as a JSON file in the shared Plaza
workspace, and maintain `plaza-tabs.json` recording the open tabs and the
active-tab pointer across service re-launch and page reload.

## Motivation

A tab's data view holds more than its persisted record — for example the
Workbench board remembers image paths, positions, and viewport, and KGV
remembers its latest navigation. Users and external tools need a durable
configuration file and a single record of which tabs are open and active.

## Behaviour

- Plaza provides a unified `registerSerialize` canvas hook (mirroring
  `registerCapture`); it falls back to the tab's persisted `record` when a
  provider registers none.
- The saved JSON carries Plaza's common metadata — provider id, tab id, label,
  saved timestamp, and editor `open`/`width` — alongside the provider's `data`.
- The save row sits in the right-side editor head as the current workspace path
  (read-only) plus **Save**. Per-tab save paths and the **Browse** control are
  gone; providers with `hideConfigSave: true` omit the row.
- A saved configuration is written as pretty-printed JSON into the current
  Plaza workspace (REQ-31); the written path is recorded as the tab's config
  pointer.
- Plaza maintains `$DSH_HOME/plaza-tabs.json`, a common JSON file with the
  active-tab pointer and one entry per open tab (each with its last config
  pointer), rewritten whenever tab state changes or a config is saved.
- Transient view state is auto-persisted in the tab record and restored on
  reload: Workbench stores `{ scale, ox, oy }` in `record.view`, and KGV stores
  its navigation in `record.viewState` (tagged with `viewStateSource` so a
  source change does not restore stale navigation). The canvas is keyed by tab
  id so each tab restores its own view.

## Design notes / constraints

- Host side (`index.js`): `saveConfig(input)` and `writeTabsJson()`, plus
  `GET /api/plaza/config` and `POST /api/plaza/config`. Config pointers live
  under `state.configPaths` in the storage unit.
- Client side (`client.js`): `api.getConfigInfo` / `api.saveConfig`; the
  editor-head save row writes into the shared workspace and no longer hosts a
  path browser or file tree.
- The built-in `canvas` (Workbench) provider registers a serializer returning
  `{ images, view }`; `dsh-kgv` returns the record plus live `viewState`.
- No Typert Remote: configuration crosses the Host↔Client boundary over
  `/api/plaza`, like snapshots.

## Status

done
