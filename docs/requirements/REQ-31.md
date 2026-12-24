# REQ-31 — Plaza-level workspace

## Summary

Add a single **workspace** setting at the Plaza level. Dependent views no longer
own a workspace path; they inherit the current Plaza workspace and interpret it
for their data.

## Motivation

Each dependent plugin had its own directory concept: KGD stored a working
directory in its tab record, Workbench saved configurations under a per-tab
save path, and KGV configurations lived outside the Plaza data workspace. A
shared workspace makes a Plaza project self-contained and lets every view read
and write the same project directory.

## Behaviour

- Plaza settings are `{ workspace, outputPath, fontSize }`, persisted under
  `state.settings`. The default workspace is `$DSH_HOME/plaza-workspace`.
- The settings page has a **Workspace** section with a path field and a
  **Browse** folder picker.
- Every provider `canvas` and `editor` receives the current `workspace` prop.
  The Host half exposes `ctx.plaza.getWorkspace()` for dependent Host plugins.
- Saving a tab configuration writes the JSON file into the current workspace.
  The editor head shows the shared workspace read-only and has a **Save**
  button; there is no per-tab save-path input or Browse control.
- The Open dialog starts in the current workspace and adds a **Workspace**
  button beside Home/Up. Users can still browse other directories.
- KGD treats the workspace as its documents workspace (Markdown documents at
  the workspace root). Workbench treats it as its card-configuration
  directory. KGV configuration files live in the workspace and can link raw
  RDF source data by absolute path or relative to the config file.
- KGD no longer stores `workingDirectory`; its tab record keeps only the
  derived `workspaceId` used to decide whether saved open tabs belong to the
  current workspace. Switching the Plaza workspace starts the view from the
  files in the new workspace.
- The snapshot output path remains a separate Plaza setting and is unchanged.

## Design notes / constraints

- Plaza owns the setting; dependent plugins must not add their own workspace
  path controls. KGD's Host `/api/kgd` falls back to
  `ctx.plaza.getWorkspace()` when a request carries no directory.
- KGD's workspace explorer, Workbench card albums/configurations, and KGV
  config imports all operate on files in the shared directory. The workspace
  holds configuration files and Card Markdown; raw source data can live
  outside it (for example in the surrounding assets directory) and configs
  reference it by path.
- KGV config parsing resolves a relative `url` against the config file's
  directory, so a workspace config can reference `../kgs/graph.ttl` without an
  absolute machine path.
- The combined test workspace is
  `assets/plaza-example-workspace` (KGD Card Markdown at the root,
  `albums/` for Workbench card configs, and KGV config JSON files at the
  root). Raw card images/PDFs and RDF data stay under `assets/albums/` and
  `assets/kgs/`.

## Acceptance criteria

- [x] Plaza settings expose and persist a shared workspace path.
- [x] The settings page provides the workspace field and folder browse.
- [x] Provider canvases/editors receive the current workspace.
- [x] Saved tab configurations land in the workspace.
- [x] The Open dialog starts at the workspace and has a Workspace shortcut.
- [x] KGD loads its documents from the inherited workspace and has no working
  directory control.
- [x] KGV relative config source paths resolve against the config file.
- [ ] Visual confirmation in the running GUI.

## Status

in-progress (implementation complete; awaiting visual confirmation)
