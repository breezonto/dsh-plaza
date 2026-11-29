# AGENTS.md

> Shared context for AI agents and any base model working on this repository.
> Read this first; the files in `docs/` hold the full details.

## What this is

**Plaza** (`@local/dsh-plaza`) is a DeepSeek Harness (DSH) **base plugin** — the
external data router and previewer that other plugins register into. It adds a
**Plaza** panel to the left sidebar (between **Corpora** and **Automation
tasks**) whose view has three parts: a **top bar with data-view tabs**, a
background **canvas** for previewing and inspecting data, and a **foldable,
resizable right-side editor** (an overlay). Dependent plugins (such as
`dsh-babylon`) register a data view here, and Plaza persists their
records/metadata across chat sessions.

## Critical DSH constraints (do not re-learn these the hard way)

These facts cost a lot of investigation to establish and are easy to get wrong:

1. **A `main` panel is root-scoped and keyed.** Register the page into `main`
   with a `key`, and register the same string as `id` into `sidebar.panellist`.
   The sidebar row selects the matching `main` entry; a `main` panel receives no
   `sessionId` — it is a global panel, not a per-session view.
2. **Client plugins share services with `ctx.reflect.provide`, not
   `ctx.provide`.** A base plugin publishes a service into the parent scope with
   `ctx.reflect.provide('plazaClient', api)` (wrap it in `ctx.effect` so the
   disposer runs on unload); a dependent plugin declares `inject: ['plazaClient']`
   and reads `ctx.plazaClient`. `ctx.provide` only reaches the plugin's own
   subtree, so siblings cannot see it.
3. **A static bundle's client half can only `require('react')`** (and the other
   platform modules). It can **not** import `@deepseek-ai/dsh-*`, can **not** use
   `host.call`/`harness.handle`, and can **not** register a Typert Remote
   namespace without the build tooling. This is why Plaza's Host↔Client data path
   is a plain `webServer` HTTP route (`/api/plaza`), not a Remote namespace.
4. **`webServer.register` routes are authenticated by default** (`auth` defaults
   to `'required'`). The browser's same-origin `fetch('/api/plaza')` carries the
   session cookie, so the route works with no token; an unauthenticated request
   returns 401. Do not set `auth: 'anonymous'` for a data route.
5. **Cross-session persistence = the shipped storage backend.** Open a KV unit
   with `ctx.storage.backend.get('json').kv.open({ name, version, tables,
   hasGlobal })` (inject `['storage']`). The JSON backend's root is
   `dshHomePath('storages')`, so the unit lives at `$DSH_HOME/storages/<unit>.json`
   and survives across sessions. Writes are durable (`putRecord`); write ordering
   is the caller's responsibility.
6. **A keyed slot entry that throws during render abdicates** (retires from its
   cell), leaving a blank panel. Wrap the page body in a React error boundary so
   a crash surfaces a message instead of a blank view.
7. **`main` panel height.** The panel root must fill its flex container — use
   `height: 100%; width: 100%; flex: 1; min-height: 0` (the shipped panel pages
   use `height: 100%`).
8. **Panel ordering.** `sidebar.panellist` sorts by ascending `order`. Plaza uses
   `order: 9` to sit between `corpora` (5) and `schedules`/Automation tasks (10).

## Where things live

| File | Purpose |
|---|---|
| `index.js` | Host half: the `Plaza` service (provider registry, storage unit, `/api/plaza` HTTP route). |
| `client.js` | Browser half: `plazaClient` registry + the Plaza page (tabs/canvas/editor). |
| `cordis.patch.yml` | Loader patch that inserts the `plaza` row. |
| `package.json` | Manifest (`dsh.bundle.patch` + `dsh.client` + `engines.dsh`). |
| `locale/*.json` | Display metadata (`meta.title` / `meta.description`). |
| `icon.svg` | Sidebar panel icon. |
| `docs/ARCHITECTURE.md` | Components, data flow, extension points. |
| `docs/DEVELOPMENT.md` | Setup, debug loop, dependent-plugin recipe. |
| `docs/requirements/REQ-0.md` | Baseline requirements; `REQ-N.md` files here are the change log / feature proposals. |
| `docs/WIKI.md` | FAQ, troubleshooting, glossary. |

## Extension cheatsheet

- **Make a plugin depend on Plaza (Host side):** declare `export const inject =
  ['plaza']` and, in `apply`, call `ctx.plaza.registerProvider({ id, label,
  description, transform(data) })`. `transform` turns the plugin's data into
  LLM-readable corpora text (the abstract contract Plaza defines); the returned
  disposer unregisters it.
- **Register a data view (Client side):** declare `inject: ['plazaClient']` and,
  in `apply`, call `ctx.plazaClient.register({ id, label, canvas, editor })`.
  `canvas` and `editor` are React components that receive
  `{ record, status, onChange, plaza, providerId }`. `onChange(next)` updates the
  page's local record and persists it (`PUT /api/plaza/:id`).
- **Read / write / extract:** `plaza.get(id)`, `plaza.put(id, record)`,
  `plaza.transform(id, record)` (the last calls the provider's `transform`).
- **After any `client.js`/`package.json` change:** `plugin_manager` `set_plugin`
  with `target: 'include:plaza'`, `enabled: true` to recompose; verify with
  `cordis_inspect` `Slots.listSubTree` `{ root: 'sidebar.panellist' }` (expect an
  `active` `plaza` occupant, order 9) and `{ root: 'main' }` (expect an `active`
  `plaza` key). Hard-refresh the page if the client half did not reload.
