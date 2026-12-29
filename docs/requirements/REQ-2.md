# REQ-2 — Tab Manager

## Summary

Add a Tab Manager to the Plaza Plaza header: a `+` tab opens a menu of registered
data-view types; each open tab gets its own canvas/editor and a close `×`; the
set of open tabs, their order, and the active tab persist across Plaza
re-entry and across full application restarts.

## Motivation

Plaza previously showed one fixed tab per registered provider: the tab list was
derived from the provider registry, tabs could not be opened or closed, and a
single persisted record per provider was shared by everything. There was no way
to open multiple views of the same type (for example, two 3D models side by
side) or to remember which views the user had opened.

## Acceptance criteria

- The Plaza header renders one tab per open view plus a trailing `+` tab.
- Clicking `+` opens a menu listing every registered data-view type
  (`3D models` from dsh-babylon, `Knowledge Graph` from dsh-kgv, and any future
  `plazaClient.register({ id, label, canvas, editor })`); selecting one appends
  a new tab and activates it.
- Every non-`+` tab shows an `×` close button that removes that tab; closing the
  active tab activates its right neighbor (else its left neighbor).
- The ordered tab list and the active tab id are persisted in the storage unit's
  new `state` table; each tab's record is persisted in the `records` table keyed
  by tab id. On re-entry, and after a full shutdown/restart, Plaza restores the
  same tabs, order, active tab, and per-tab data.

## Design notes / constraints

- **Tabs are instances, not provider types.** Each tab is `{ id, providerId,
  label }`; the id is the durable key for its record. Duplicates of one type are
  allowed and disambiguated with a numeric suffix on the label.
- **First tab reuses the provider id** (`babylon`, `kgv`, …), so pre-existing
  per-provider records (from the pre-Tab-Manager schema) bind to the first tab
  of that type with no migration step.
- **Storage schema:** the JSON KV unit now declares a `state` table
  (`tables: ['records', 'meta', 'state']`, same `version: 1`); a missing
  `state` table in an existing file reads as empty, so old files upgrade in
  place. The Host bootstraps a default state (one tab per registered provider)
  and persists it on first access.
- **Host API** (`/api/plaza`): `GET /` returns `{ providers, state }`;
  `PUT /state` persists the sanitized tab state; `GET/PUT/DELETE /tab/:tabId`
  read/write/delete a tab's record; `POST /:providerId/transform` is unchanged.
  Tab ids are validated path-safe (`[a-zA-Z0-9_-]+`) before use as record keys.
- **Client write ordering:** all mutating requests (`putState`, `putTab`,
  `deleteTab`) run through one promise chain, since the JSON backend's
  single-unit publishes the whole file and write ordering belongs to the caller.
- **Sanitization:** the Host drops tabs whose provider is no longer registered
  and fixes a dangling active-tab id on both read and write.

## Status

done
