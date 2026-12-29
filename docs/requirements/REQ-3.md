# REQ-3 — Snapshot capture and Settings

## Summary

Add two Plaza header controls to Plaza: a **snapshot** (camera) button that captures
the active view's canvas and saves it to disk, and a **settings** (gear) button
that opens an in-viewport settings page. The first setting is the snapshot
**output path**; the page layout is built to host future settings.

## Motivation

Plaza previews external data but had no way to export what is on screen, and no
way to configure Plaza itself. A snapshot function makes the previewer useful
for capture-and-share workflows; a settings page gives Plaza a place to grow
configuration without scattering toggles.

## Acceptance criteria

- The Plaza header shows, left-to-right, the **snapshot** (camera) button, the
  **settings** (gear) button, and the existing editor-collapse toggle.
- Clicking the camera captures the active view and writes a PNG to the
  configured output directory; a toast reports the saved path (or the error).
- Clicking the gear opens a settings page in the viewport (replacing the
  canvas/editor); clicking it again (or **Back to Plaza**) returns.
- The settings page lists settings under sections; currently one section
  (**Snapshots**) with one field (**Output path**).
- The output path persists across sessions and defaults to
  `$DSH_HOME/plaza-snapshots` when unset.

## Design notes / constraints

- **Capture is provider-aware.** The canvas component receives an optional
  `registerCapture(fn)` prop and registers a provider-specific capture. If a
  provider registers none, Plaza falls back to the first `<canvas>` in the view
  (`toDataURL('image/png')`), which works for engines configured with
  `preserveDrawingBuffer: true` (e.g. `dsh-babylon`).
- **Host writes the file.** The browser POSTs a base64 `data:image/...` URL to
  `POST /api/plaza/snapshot`; the Host decodes it and writes it under the
  configured output path (Node `fs/promises`), because the browser cannot write
  to the host filesystem directly. The body limit was raised to 32 MiB for this.
- **Settings are storage-backed**, not Config: `{ outputPath }` is persisted in
  the `state` table under the `settings` key, and read/written over
  `GET/PUT /api/plaza/settings`. The default path is
  `join(process.env.DSH_HOME || ~/.dsh, 'plaza-snapshots')`.
- **Extensible settings layout.** `SETTINGS_SCHEMA` in `src/client.js` is an array of
  `{ id, title, fields: [{ key, label, description, kind, placeholder }] }`;
  future settings add entries instead of writing new page markup.

## Status

done
