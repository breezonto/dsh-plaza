# REQ-14 — Plaza chat overlay reusing the shipped Conversation widgets

## Summary

Add a Conversation overlay to Plaza that reuses DSH's existing message scroll
and message composer, with a session selector and collapsible transcript over
the Plaza canvas.

## Motivation

The long-term Plaza workflow keeps the open data-view tabs as the
multimodal/heterogeneous context of a chat session. The chat interaction should
live inside Plaza rather than requiring a separate main Conversation panel, and
it should reuse the shipped chat widgets instead of reimplementing them.

## Behaviour

- A composer button at the canvas bottom-left shows/hides the embedded
  Conversation. The overlay renders the shipped `conversation.content` factory
  with its embedded variant, so the transcript, message actions, composer,
  model selector, and other Conversation slots are the real DSH widgets.
- Plaza retains the selected session through `ctx.sessions.retain` and wraps
  the session-scoped `plaza.chat.conversation` child slot in `SessionProvider`.
- The message composer starts hidden. The bottom-left composer toggle shows it
  together with the **Session** selector and the **Show scroll** / **Hide
  scroll** button next to the selector. The selector chooses which session's
  Conversation is displayed; wiring the Plaza tab context to the agent is
  future work.
- The scroll button controls whether the message scroll is shown. The
  transcript stays mounted while hidden; with the scroll hidden, only the
  composer and its controls intercept pointer events over the canvas.
- Hiding the composer hides the whole chat surface, including the selector and
  scroll control; there is no separate path to the message scroll without the
  composer.
- The message scroll paints over an opaque overlay covering the canvas.

## Design notes / constraints

- The main `plaza` registration declares the child slot
  `plaza.chat.conversation` (scope `session`) and injects a `retainSession`
  callback backed by `ctx.sessions.retain`. The Client plugin therefore injects
  the `sessions` service and declares
  `@deepseek-ai/dsh-client-ui-conversation`,
  `@deepseek-ai/dsh-client-ui-chat`, and
  `@deepseek-ai/dsh-api-session-controller` in `dsh.client.inject`.
- The bottom-left composer toggle, selector, and scroll toggle are owned by
  `PlazaView`, not by a slot contribution. The selector and scroll control are
  positioned above the real composer using a `ResizeObserver`-measured composer
  height. The session selector retains the next `SessionReference` before
  swapping the displayed session, so the overlay stays mounted.
- Composer visibility and transcript collapse are local React state, not
  storage schema changes.
- The chat overlay is intentionally a first usable surface; the active Plaza
  tab is not yet sent as session context.

## Acceptance criteria

- [x] The chat overlay uses the shipped message scroll and composer through the
  `conversation.content` factory.
- [x] The composer is hidden on first open and can be shown/hidden.
- [x] A small session selector appears at the top-left of the composer.
- [x] The message scroll can be collapsed and expanded while the composer
  remains.
- [x] The overlay background is transparent over the canvas.
- [x] The active Plaza tab is not yet injected into the session context.

## Status

done
