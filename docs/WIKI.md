# Plaza — Wiki

## FAQ

**What is Plaza for?**
Plaza is a base plugin (an "external data router and previewer"). It does not
render any data itself — it provides the shared surface (tabs, canvas, editor)
and the shared machinery (provider registry, cross-session persistence, the
abstract `transform → corpora` contract) that dependent plugins register into.

**Where is the Plaza button?**
In the left sidebar, between **Corpora** and **Automation tasks** (order 9).

**Why is the Plaza view empty?**
Because no dependent plugin is installed. Install `dsh-babylon` (or another
plugin that registers into `plazaClient`), and a tab appears.

**How does data persist across chat sessions?**
Each provider's record is stored in the DSH storage backend under the `plaza`
unit (`$DSH_HOME/storages/plaza.json`, tables `records` and `meta`). The editor
saves with `PUT /api/plaza/:id`; the view reloads with `GET /api/plaza/:id`.

**What is the "transform" / corpora?**
`transform(data) → string` is the abstract contract Plaza defines and the
dependent plugin implements. It turns the plugin's data into LLM-readable text
(e.g. a 3D model record into "3D asset …"). It is exposed via
`POST /api/plaza/:id/transform` and the client `plaza.transform(id, record)`.

**Is the HTTP API authenticated?**
Yes. `/api/plaza` is a `webServer` route with the default `auth: 'required'`, so
it only answers the authenticated page; unauthenticated requests get 401.

## Known limitations

- English-only UI text (not routed through the client locale service).
- The editor width resets to its default on re-entering the Plaza view (it is
  component state, not persisted).
- No browser-side screenshot verification — live slot inspection is used instead.

## Troubleshooting

| Symptom | Likely cause / fix |
|---|---|
| Plaza tab missing | Plugin not enabled, or the client half didn't reload. Re-enable the row and hard-refresh. |
| Plaza view is blank | A render error abdicated the `main` entry (check the console). The error boundary should show a message instead. |
| "Plaza is not available" | `plazaClient` failed to initialize (client service absent). Re-enable the row. |
| "No data providers" | No dependent plugin registered into `plazaClient`. Install one. |
| Edits don't persist | Check `PUT /api/plaza/:id` in the network tab and the storage file; the route must answer the authenticated page. |
| `/api/plaza` returns 401 from curl | Expected — the route requires the session cookie; use the page, not curl. |

## Glossary

- **Bundle** — a DSH plugin package (`package.json` with `dsh.bundle.patch`).
- **Host half** — `index.js`, runs in the Node host process.
- **Client half / browser half** — `client.js`, runs in the Web page.
- **Provider** — a dependent plugin's contribution: metadata + `transform` (Host)
  and `canvas`/`editor` (Client).
- **`plaza` (Host service)** — the provider registry + persistence + route.
- **`plazaClient` (client service)** — the client provider registry + fetch API.
- **`transform`** — the abstract data→corpora contract implemented by providers.
- **Storage unit** — the `plaza` KV unit (`records`, `meta` tables) under the
  JSON backend (`$DSH_HOME/storages/plaza.json`).
- **`sidebar.panellist`** — the left-sidebar panel list (icon + label); each id
  addresses the matching `main` panel.
- **`main`** — the root-scoped central panel slot (keyed by panel id).
- **`webServer`** — the Host HTTP carrier; Plaza registers `/api/plaza` on it.
