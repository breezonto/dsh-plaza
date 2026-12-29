# REQ-4 — Built-in infinite canvas (PureRef-style) + file explorer

> **UI note:** [REQ-7](REQ-7.md) moved the file explorer out of the right-side
> panel and into the Plaza header **Open** dialog; the editor panel is now the
> selected-node detail panel. The canvas behavior below is unchanged.
>
> **Rename note:** [REQ-8](REQ-8.md) renamed this provider's display label from
> **PureRef** to **Workbench**.

## Summary

Port dsh-library's PureRef-like **infinite canvas** (a pan/zoom image board)
into dsh-plaza as a **built-in data view**, and add dsh-library's **file
explorer** to the right-side editor panel so images can be picked from disk and
placed on the board. The canvas becomes the **default tab type** of Plaza, but
Plaza no longer auto-opens any tab on first launch.

## Motivation

Plaza is the generic data router/previewer, but its default view relied on
dependent plugins (babylon, kgv) and auto-opened one tab per provider. A
PureRef-style board is a natural default surface for reviewing images, and the
file explorer gives it a source of files.

## Acceptance criteria

- A new built-in provider **`canvas`** (label **Workbench**) is registered
  first, so it is the default (first) entry in the `+` tab menu.
- The canvas renders a selected image on an infinite pan/zoom board: drag empty
  space to pan, drag the image to move it, scroll to zoom around the cursor, and
  a bottom-right toolbar (zoom out / fit % / zoom in) over a dotted grid.
- The editor panel shows a file explorer (directory tree) that browses
  folders and selects an image; the selection is persisted in the tab's record
  (`{ selectedPath }`) so the canvas and editor stay in sync across re-entry.
- Plaza does **not** auto-open tabs when no tab state is persisted (empty state +
  `+`). Existing persisted tabs still restore.

## Design notes / constraints

- **Ported from dsh-library.** `ImageCanvas` (pan/zoom board) and `FileTree`
  (file explorer) were moved into `src/client.js` and re-prefixed (`dsw-plaza-*`),
  with the markdown/JSON/CSV/PDF renderers and save-to-disk left out.
- **File listing uses a persistent terminal shell** (`ls -1p --color=never`),
  because there is no client API that lists arbitrary folders; file bytes are
  read through the `workspaceFiles` Remote (`readBytes`). Both require new
  `dsh.client.inject` deps (`@deepseek-ai/dsh-api-remotes`,
  `@deepseek-ai/dsh-api-workspace-files`,
  `@deepseek-ai/dsh-api-terminal-controller`,
  `@deepseek-ai/dsh-client-ui-sidebar-right`) and client `inject` keys
  (`remote`, `remote.workspaceFiles`, `remote.terminal`, `sidebarRight`).
- **Session source** is `sidebarRight.mounted` (the on-screen session), matching
  dsh-library; if none is mounted, the explorer shows a hint.
- **Last directory** is remembered in `localStorage` (`dsh-plaza.lastCwd`).
- **No auto-open:** `getState()` no longer bootstraps one tab per provider; a
  missing state now yields `{ tabs: [], activeTabId: null }`.
- **Editor flush:** when the `canvas` provider is active, the editor body drops
  its padding so the file tree fills the panel.

## Status

done
