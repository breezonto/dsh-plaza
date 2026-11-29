# Plaza — Architecture

## Overview

Plaza is a DSH **bundle**: a package whose `package.json` declares
`dsh.bundle.patch` and `dsh.client`. It has a real Host half (a `plaza` Service)
and a self-contained browser half. Dependent plugins extend it on both sides.

```
browser (client.js)                          Host process
┌──────────────────────────────────┐         ┌──────────────────────────────────┐
│ sidebar.panellist "plaza"        │         │ plaza Service                     │
│ main "plaza"                     │         │  ├─ provider registry             │
│   PlazaPage (React)              │         │  │   registerProvider / transform │
│   ├─ tabs (one per provider)     │         │  ├─ storage unit ("plaza")        │
│   ├─ canvas (provider.canvas)    │         │  │   records / meta tables        │
│   └─ editor (provider.editor)    │── HTTP ─▶│  └─ /api/plaza route (webServer) │
│   plazaClient registry           │         └──────────────────────────────────┘
└──────────────────────────────────┘
```

The Host↔Client data path is a **plain HTTP route**, not a Typert Remote, because
a static (unbuilt) bundle cannot register a Remote namespace (see constraints).

## Components

### Host half — `index.js`

1. **`Plaza` Service** (`super(ctx, 'plaza')`, `static inject = ['storage',
   'webServer']`):
   - `registerProvider({ id, label, description, transform })` — dependent Host
     plugins call this; returns a disposer. `transform` is the abstract contract
     (data → LLM-readable corpora text), implemented by the dependent plugin.
   - `listProviders()` / `transform(id, data)` — registry reads.
   - `open()` — lazily opens the KV unit
     `{ name: 'plaza', version: 1, tables: ['records', 'meta'], hasGlobal: false }`
     on `ctx.storage.backend.get('json')`.
   - `getRecord(id)` / `putRecord(id, record)` / `listRecords()` — persistence.
   - `route()` — a `webServer` prefix route `/api/plaza` (auth `required`):
     - `GET /api/plaza` → `{ providers, records }`
     - `GET /api/plaza/:id` → `{ record }`
     - `PUT /api/plaza/:id` → persists the JSON body, returns `{ ok, record }`
     - `POST /api/plaza/:id/transform` → `{ text }`

### Browser half — `client.js`

2. **`plazaClient`** (published with `ctx.reflect.provide('plazaClient', api)`):
   - `register({ id, label, canvas, editor })` — dependent Client plugins call
     this; `canvas`/`editor` are React components receiving
     `{ record, status, onChange, plaza, providerId }`.
   - `subscribe`/`getSnapshot` — an observable snapshot of registered providers.
   - `get(id)` / `put(id, record)` / `transform(id, record)` — `fetch` wrappers
     over the Host route. `put` is serialized per provider id (a promise chain)
     so rapid edits cannot land out of order in the storage backend.
3. **`PlazaView`** (registered into `main`, key `plaza`) — owns `providers`
   (subscribed to `plazaClient`), the active tab id, the editor open state, the
   editor width, and the loaded `record`. It renders the header (title, tab list,
   editor toggle icon), the active provider's `canvas`, and the foldable editor
   overlay that hosts the active provider's `editor`.
4. **`PlazaErrorBoundary`** — wraps the view so a render error shows a message
   instead of a blank (abdicated) panel.
5. **`PlazaIcon` / `PanelToggleIcon`** — the sidebar glyph and the editor-toggle
   glyph (inline SVG, theme-token colors).
6. **Slots registered**:
   - `sidebar.panellist` — `id: 'plaza'`, `order: 9`, `label: 'Plaza'`.
   - `main` — `key: 'plaza'`.

## Data flow

```
dependent plugin (Client)                      dependent plugin (Host)
  plazaClient.register({ canvas, editor })       plaza.registerProvider({ transform })
        │                                               │
        ▼                                               ▼
PlazaView: providers + activeId                 plaza.transform(id, record)
  ├─ tab click → setActiveId                     └─ provider.transform(record) → text
  ├─ api.get(activeId) → record
  ├─ canvas(record, onChange)                   
  └─ editor(record, onChange)
        │ onChange(next)
        └─ api.put(activeId, next) ── PUT /api/plaza/:id ──▶ putRecord → storage
```

## DSH APIs used

| API | Use |
|---|---|
| `sidebar.panellist` slot | Registers the left-sidebar panel icon (`id: 'plaza'`, `order: 9`). |
| `main` slot | Registers the panel page (`key: 'plaza'`). |
| `ctx.storage.backend.get('json').kv.open(...)` | Cross-session persistence unit. |
| `ctx.webServer.register(route)` | The `/api/plaza` HTTP route (Host↔Client data). |
| `ctx.reflect.provide('plazaClient', api)` | Publishes the client registry to dependent plugins. |
| `ctx.effect(...)` | Registers all resources with cleanup disposers. |

## Service `inject`

- Host `index.js`: `['storage', 'webServer']`.
- Client `client.js`: `['slots']` (the `plazaClient` service is provided, not consumed).

## Extension points

- **New dependent plugin (Host):** `inject: ['plaza']`, call
  `ctx.plaza.registerProvider({ id, label, description, transform })`.
- **New dependent plugin (Client):** `inject: ['plazaClient']`, call
  `ctx.plazaClient.register({ id, label, canvas, editor })`.
- **New persistence shape:** add a table to the `UNIT` descriptor in `index.js`
  and expose it on the route; the storage backend is the only place that changes.

## Constraints and their implications

- **No Typert Remote for a static bundle** → data crosses the Host↔Client
  boundary over a `webServer` HTTP route instead.
- **Keyed `main` slot crashes abdicate** → the page is wrapped in an error
  boundary.
- **Storage writes are not internally serialized** → the client serializes
  `put` per provider id.
- **Static client module table** → only `require('react')`; all UI is
  `React.createElement` + theme tokens.
