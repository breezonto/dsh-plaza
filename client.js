window.__ModuleLoader__.load({
  id: '@local/dsh-plaza',
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement

    /** Observable DOM seat used by portals that render into the chat header. */
    function createNodeHostStore() {
      let node = null
      const listeners = new Set()
      return {
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        getSnapshot() { return node },
        set(next) {
          if (node === next) return
          node = next
          for (const listener of listeners) listener()
        },
      }
    }

    const plazaHeaderActionsHost = createNodeHostStore()

    const en = {
      title: 'Plaza',
      addTab: 'Add tab',
      closeTab: 'Close tab',
      renameTab: 'Rename tab',
      tabDragHint: 'Drag to reorder · Double-click or F2 to rename · Shift+←/→ to move',
      tabMoved: 'Moved tab to position',
      chat: 'Chat',
      chatComposer: 'Composer',
      chatSession: 'Session',
      chatNoSession: 'No session',
      chatShowComposer: 'Show composer',
      chatHideComposer: 'Hide composer',
      chatShowScroll: 'Show scroll',
      chatHideScroll: 'Hide scroll',
      plazaTabs: 'Plaza tabs',
      chatOverlayLabel: 'Chat overlay',
      chatOverlayShow: 'Show chat',
      chatOverlayHide: 'Hide chat to show Plaza controls',
      snapshot: 'Snapshot',
      openFile: 'Open file',
      openSearchPlaceholder: 'Search files in this folder…',
      openSearching: 'Searching…',
      openNoMatch: 'No matching files.',
      openResultLimit: 'Showing the first 200 matches.',
      openOpening: 'Opening…',
      openUnsupported: 'The active view cannot open files.',
      openUnsupportedFile: 'This file type cannot be opened here',
      settings: 'Settings',
      settingsTitle: 'Plaza settings',
      settingsSubtitle: 'Configure Plaza. New settings can be added here over time.',
      snapshotsSection: 'Snapshots',
      outputPathLabel: 'Output path',
      outputPathDesc: 'Host filesystem directory where snapshot images are saved.',
      back: 'Back to Plaza',
      saved: 'Saved',
      canvasHint: 'Drag to pan · Scroll to zoom · Shift/Ctrl/Cmd-click or right-drag to multi-select · Open or drop files/cards.json to add',
      deleteImage: 'Delete selected',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      fitToView: 'Fit to view',
      cardAnnotationsShow: 'Show OCR annotations',
      cardAnnotationsHide: 'Hide OCR annotations',
      cardImportError: 'Could not load card album',
      cardImportNotAlbum: 'Not a card model album (expected kind "artbook-cards")',
      cardImportNone: 'All cards from this album are already on the board.',
      cardImportDone: 'card(s) added',
      cardImportReloaded: 'card(s) reloaded (album changed; layout reset)',
      imageAdded: 'Image added',
      cardHint: 'Click cards.json to load one node per card (picture albums show cropped illustrations).',
      cardLoadError: 'Could not read card image',
      cardAlbumError: 'Could not load card album',
      cardNotFound: 'Card not found in album',
      cardNoImage: 'No image',
      cardNoText: 'No text',
      cardTextShow: 'Show card text',
      cardTextHide: 'Hide card text',
      cardActions: 'Card actions',
      copyCardId: 'Copy card ID',
      copyCardText: 'Copy card text',
      deleteCard: 'Delete card',
      cardIdCopied: 'Card ID copied',
      cardTextCopied: 'Card text copied',
      copyFailed: 'Could not copy to clipboard',
      detailTitle: 'Details',
      detailMetadata: 'Metadata',
      detailSelect: 'Select a node to see its details.',
      detailNotFound: 'Node not found.',
      detailType: 'Type',
      detailImage: 'Image',
      detailCard: 'Card',
      detailId: 'ID',
      detailName: 'Name',
      detailPath: 'Path',
      detailPosition: 'Position',
      detailScale: 'Scale',
      detailPage: 'Page',
      detailClassification: 'Classification',
      detailAlbum: 'Album',
      detailLabel: 'Label',
      detailMode: 'Mode',
      detailScore: 'Score',
      detailSamScore: 'SAM score',
      detailSourcePage: 'Source page',
      detailBBox: 'BBox (page px)',
      detailImageSize: 'Image size',
      detailLanguage: 'Language',
      detailLanguageUnavailable: 'The language selected not available now',
      detailText: 'Text',
      fileUp: 'Up',
      fileHome: 'Home',
      fileDirError: 'Could not list this folder.',
      fileEmptyDir: 'No files here.',
      fileNoSession: 'Open a chat session to browse its files.',
      canvasEmpty: 'Use Open to search for files, or drag images and cards.json onto the board.',
      noProvidersTitle: 'No data providers',
      noProvidersBody: 'Install a dependent plugin such as dsh-babylon or dsh-kgv to add a data view here.',
      noTabsTitle: 'No tab open',
      noTabsBody: 'Click the add button in the top bar to open a data view tab.',
      menuEmpty: 'No data views are registered.',
      loading: 'Loading…',
      fold: 'Hide panel',
      unfold: 'Show panel',
      editor: 'Editor',
      saveConfig: 'Save',
      saveConfigTitle: 'Save configuration',
      saveConfigPathLabel: 'Save path',
      saveConfigPathPlaceholder: '/absolute/path/to/directory',
      browsePath: 'Browse',
      configSaved: 'Configuration saved',
      configSaveError: 'Could not save configuration',
      browserUseFolder: 'Use this folder',
      browserEmpty: 'No folders here.',
      browserError: 'Could not list this folder.',
      browserClose: 'Close',
    }

    const DETAIL_LANGUAGE_KEY = 'dsh-plaza.detailLanguage'
    const DETAIL_DEFAULT_LANGUAGE = 'en-US'
    const DETAIL_LANGUAGES = [
      { value: 'en-US', label: 'English (US)' },
      { value: 'zh-Hans', label: 'Simplified Chinese' },
      { value: 'ja-JP', label: 'Japanese' },
      { value: 'es-ES', label: 'Spanish (Spain)' },
    ]
    function readDetailLanguage() {
      try {
        const value = window.localStorage.getItem(DETAIL_LANGUAGE_KEY)
        return DETAIL_LANGUAGES.some((language) => language.value === value) ? value : DETAIL_DEFAULT_LANGUAGE
      } catch { return DETAIL_DEFAULT_LANGUAGE }
    }
    function writeDetailLanguage(value) {
      try { window.localStorage.setItem(DETAIL_LANGUAGE_KEY, String(value)) } catch { /* noop */ }
    }

    // Module-level handle so the page never depends on slot-level inject.
    let plazaApi = null
    // Remote + sidebar services backing the built-in infinite-canvas file explorer.
    let remote = null
    let sidebarRight = null

    function cx(...parts) {
      return parts.filter(Boolean).join(' ')
    }

    /** Editor toggle glyph: a right side-panel mark; the right half fills when open. */
    function PanelToggleIcon({ open = false, size = 16 }) {
      const s = typeof size === 'number' ? size : 16
      // Always the same neutral color as the other top-bar buttons; the open
      // state is shown by the filled right half, not by a color change.
      const color = 'var(--dsw-alias-label-secondary)'
      return h('svg', {
        viewBox: '0 0 18 18', width: s, height: s, 'aria-hidden': true,
        style: { display: 'block' },
      },
        h('rect', { x: 2, y: 3, width: 14, height: 12, rx: 2, fill: 'none', stroke: color, strokeWidth: 1.4 }),
        h('line', { x1: 11, y1: 3, x2: 11, y2: 15, stroke: color, strokeWidth: 1.4 }),
        open ? h('rect', { x: 11, y: 3, width: 5, height: 12, fill: color, opacity: 0.3 }) : null,
      )
    }

    /** Add-tab glyph: a plus mark, matching the other top-bar icon buttons. */
    function AddTabIcon({ size = 16 }) {
      const s = typeof size === 'number' ? size : 16
      return h('svg', {
        viewBox: '0 0 18 18', width: s, height: s, 'aria-hidden': true,
        style: { display: 'block' },
      },
        h('line', { x1: 9, y1: 3, x2: 9, y2: 15, stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }),
        h('line', { x1: 3, y1: 9, x2: 15, y2: 9, stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }),
      )
    }

    /** Snapshot glyph: a camera. */
    function SnapshotIcon({ size = 16 }) {
      const s = typeof size === 'number' ? size : 16
      return h('svg', {
        viewBox: '0 0 18 18', width: s, height: s, 'aria-hidden': true,
        style: { display: 'block' },
      },
        h('rect', { x: 2, y: 5, width: 14, height: 10, rx: 2, fill: 'none', stroke: 'currentColor', strokeWidth: 1.4 }),
        h('path', { d: 'M6 5l1.2-2h3.6L12 5', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('circle', { cx: 9, cy: 10, r: 3, fill: 'none', stroke: 'currentColor', strokeWidth: 1.4 }),
      )
    }

    /** Open glyph: a folder, for opening a searchable file explorer. */
    function OpenIcon({ size = 16 }) {
      const s = typeof size === 'number' ? size : 16
      return h('svg', {
        viewBox: '0 0 18 18', width: s, height: s, 'aria-hidden': true,
        style: { display: 'block' },
      },
        h('path', {
          d: 'M2 5.2h4.5l1.3 1.6H16v7.2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z',
          fill: 'none', stroke: 'currentColor', strokeWidth: 1.4,
          strokeLinejoin: 'round', strokeLinecap: 'round',
        }),
      )
    }

    /** Chat glyph: a speech bubble for the Plaza conversation overlay. */
    function ChatIcon({ size = 16 }) {
      const s = typeof size === 'number' ? size : 16
      return h('svg', {
        viewBox: '0 0 18 18', width: s, height: s, 'aria-hidden': true,
        style: { display: 'block' },
      },
        h('path', {
          d: 'M3 4.2h12a1 1 0 0 1 1 1v6.6a1 1 0 0 1-1 1H8.2L4.8 15v-2.2H3a1 1 0 0 1-1-1V5.2a1 1 0 0 1 1-1z',
          fill: 'none', stroke: 'currentColor', strokeWidth: 1.4,
          strokeLinejoin: 'round', strokeLinecap: 'round',
        }),
        h('line', { x1: 5.2, y1: 7.2, x2: 12.8, y2: 7.2, stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }),
        h('line', { x1: 5.2, y1: 9.6, x2: 10.8, y2: 9.6, stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }),
      )
    }

    /** Settings glyph: a gear. */
    function SettingsIcon({ size = 16 }) {
      const s = typeof size === 'number' ? size : 16
      const cx = 9
      const cy = 9
      const r1 = 5.4
      const r2 = 7.1
      const teeth = []
      for (let i = 0; i < 8; i += 1) {
        const angle = (Math.PI / 4) * i
        teeth.push(h('line', {
          key: i,
          x1: (cx + Math.cos(angle) * r1).toFixed(2),
          y1: (cy + Math.sin(angle) * r1).toFixed(2),
          x2: (cx + Math.cos(angle) * r2).toFixed(2),
          y2: (cy + Math.sin(angle) * r2).toFixed(2),
          stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round',
        }))
      }
      return h('svg', {
        viewBox: '0 0 18 18', width: s, height: s, 'aria-hidden': true,
        style: { display: 'block' },
      },
        h('circle', { cx, cy, r: r1, fill: 'none', stroke: 'currentColor', strokeWidth: 1.2 }),
        ...teeth,
        h('circle', { cx, cy, r: 2.6, fill: 'none', stroke: 'currentColor', strokeWidth: 1.2 }),
      )
    }

    const styles = h('style', null, `
      .dsw-plaza-root { position: relative; display: flex; flex-direction: column; flex: 1; min-height: 0;
        width: 100%; height: 100%; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); overflow: hidden; }
      .dsw-plaza-header { display: flex; align-items: center; gap: 8px; padding: 8px 12px;
        border-bottom: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); flex: none; }
      .dsw-plaza-title { font-size: 15px; font-weight: 600; line-height: 24px; margin-right: 4px; flex: none; }
      .dsw-plaza-tabs { display: flex; gap: 2px; flex: 1; min-width: 0; overflow-x: auto; align-items: center; }
      .dsw-plaza-tab { display: inline-flex; align-items: center; gap: 2px; flex: none; border: 1px solid transparent;
        border-radius: 6px; padding: 0 4px 0 2px; user-select: none; }
      .dsw-plaza-tab:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-tab-active { background: var(--dsw-alias-bg-layer-2); border-color: var(--dsw-alias-border-l1); }
      .dsw-plaza-tab-dragging { opacity: 0.45; }
      .dsw-plaza-tab-drop-before, .dsw-plaza-tab-drop-after { position: relative; }
      .dsw-plaza-tab-drop-before::before, .dsw-plaza-tab-drop-after::after {
        content: ''; position: absolute; top: 2px; bottom: 2px; width: 2px; border-radius: 1px;
        background: var(--dsw-alias-brand-primary); pointer-events: none; }
      .dsw-plaza-tab-drop-before::before { left: 0; }
      .dsw-plaza-tab-drop-after::after { right: 0; }
      .dsw-plaza-tab-label { appearance: none; border: 0; background: transparent;
        color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 22px; padding: 2px 4px 2px 8px;
        cursor: grab; white-space: nowrap; border-radius: 6px; }
      .dsw-plaza-tab-label:active, .dsw-plaza-tab-dragging .dsw-plaza-tab-label { cursor: grabbing; }
      .dsw-plaza-tab-label:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .dsw-plaza-tab-active .dsw-plaza-tab-label { color: var(--dsw-alias-label-primary); }
      .dsw-plaza-tab-active .dsw-plaza-tab-close { color: var(--dsw-alias-label-primary); }
      .dsw-plaza-tab-close { appearance: none; border: 0; background: transparent; color: var(--dsw-alias-label-secondary);
        width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center;
        border-radius: 4px; cursor: pointer; font-size: 15px; line-height: 1; padding: 0; flex: none; }
      .dsw-plaza-tab-close:hover { background: var(--dsw-alias-bg-layer-3, rgba(0,0,0,0.08)); }
      .dsw-plaza-addwrap { flex: none; }
      .dsw-plaza-tab-input { width: 130px; box-sizing: border-box; background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-brand-primary);
        border-radius: 6px; font-size: 13px; line-height: 20px; padding: 1px 6px; user-select: text; }
      .dsw-plaza-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
        overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
      .dsw-plaza-menu { min-width: 190px;
        background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        box-shadow: 0 6px 24px rgba(0,0,0,0.18); padding: 4px; z-index: 30; }
      .dsw-plaza-menu-item { appearance: none; width: 100%; border: 0; background: transparent; text-align: left;
        color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 22px; padding: 5px 10px;
        border-radius: 6px; cursor: pointer; white-space: nowrap; }
      .dsw-plaza-menu-item:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-menu-item-danger { color: var(--dsw-alias-state-error-primary); }
      .dsw-plaza-menu-sep { height: 1px; margin: 4px 2px; background: var(--dsw-alias-border-l1); }
      .dsw-plaza-card-menu { z-index: 1200; }
      .dsw-plaza-menu-empty { padding: 6px 10px; font-size: 12px; color: var(--dsw-alias-label-secondary); white-space: normal; }
      .dsw-plaza-iconbtn { appearance: none; border: 1px solid transparent; background: transparent;
        color: var(--dsw-alias-label-secondary); width: 28px; height: 28px; display: inline-flex;
        align-items: center; justify-content: center; border-radius: 6px; cursor: pointer; flex: none; }
      .dsw-plaza-iconbtn:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-body { position: relative; flex: 1; min-height: 0; }
      .dsw-plaza-canvas { position: absolute; inset: 0; }
      .dsw-plaza-empty { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center;
        justify-content: center; gap: 6px; text-align: center; padding: 24px; }
      .dsw-plaza-empty-title { font-size: 15px; font-weight: 600; color: var(--dsw-alias-label-primary); }
      .dsw-plaza-empty-body { font-size: 13px; color: var(--dsw-alias-label-secondary); max-width: 340px; }
      .dsw-plaza-error { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center;
        justify-content: center; gap: 8px; padding: 24px; text-align: center; }
      .dsw-plaza-error-title { font-size: 15px; font-weight: 600; color: var(--dsw-alias-state-error-primary); }
      .dsw-plaza-error-body { font-size: 13px; color: var(--dsw-alias-label-secondary); max-width: 480px;
        white-space: pre-wrap; word-break: break-word; }
      .dsw-plaza-editor { position: absolute; top: 0; right: 0; bottom: 0; max-width: 92%;
        box-sizing: border-box; background: var(--dsw-alias-bg-layer-1); border-left: 1px solid var(--dsw-alias-border-l1);
        box-shadow: 0 0 24px rgba(0,0,0,0.18); display: flex; flex-direction: column; z-index: 2;
        transition: transform 0.16s ease; }
      .dsw-plaza-editor-folded { transform: translateX(100%); box-shadow: none; }
      .dsw-plaza-resizer { position: absolute; left: -4px; top: 0; bottom: 0; width: 9px;
        cursor: col-resize; touch-action: none; z-index: 3; }
      .dsw-plaza-resizer::after { content: ''; position: absolute; left: 3px; top: 0; bottom: 0; width: 2px;
        border-radius: 1px; background: transparent; transition: background 0.12s ease; }
      .dsw-plaza-resizer:hover::after { background: var(--dsw-alias-brand-primary); }
      .dsw-plaza-editor-head { display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 8px 12px; border-bottom: 1px solid var(--dsw-alias-border-l1); flex: none; }
      .dsw-plaza-editor-title { font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); }
      .dsw-plaza-editor-body { flex: 1; min-height: 0; overflow-y: auto; padding: 12px; }
      .dsw-plaza-iconbtn-active { color: var(--dsw-alias-brand-primary); }
      .dsw-plaza-iconbtn:disabled { opacity: 0.45; cursor: default; }
      .dsw-plaza-openbtn { appearance: none; border: 1px solid transparent; background: transparent;
        color: var(--dsw-alias-label-secondary); height: 28px; padding: 0 8px; display: inline-flex;
        align-items: center; justify-content: center; gap: 4px; border-radius: 6px; cursor: pointer;
        font: inherit; font-size: 12px; flex: none; }
      .dsw-plaza-openbtn:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-openbtn:disabled { opacity: 0.45; cursor: default; }
      .dsw-plaza-chat { position: absolute; inset: 0; z-index: 1; display: flex; flex-direction: column;
        background: transparent; }
      .dsw-plaza-chat[data-messages-collapsed="false"] { background: var(--dsw-alias-bg-base); }
      .dsw-plaza-chat [data-conversation-content], .dsw-plaza-chat [data-conversation-scroll] { background: transparent; }
      .dsw-plaza-chat[data-messages-collapsed="true"] { pointer-events: none; }
      .dsw-plaza-chat[data-messages-collapsed="true"] [data-conversation-region="composer"] { pointer-events: auto; }
      .dsw-plaza-chat[data-messages-collapsed="true"] [data-slot="conversation.session"] { display: none !important; }
      .dsw-plaza-chat-dock { position: absolute; left: 50%; bottom: calc(var(--dsw-plaza-chat-composer-height, 152px) + 6px);
        transform: translateX(-50%); z-index: 3; display: flex; align-items: center; gap: 6px; box-sizing: border-box;
        width: min(calc(100% - 32px), 912px); padding: 0 4px; pointer-events: auto; }
      .dsw-plaza-chat-session { display: inline-flex; align-items: center; gap: 4px; min-width: 0;
        color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 18px; }
      .dsw-plaza-chat-session-label { flex: none; }
      .dsw-plaza-chat-session-select { max-width: 260px; min-width: 0; height: 24px; box-sizing: border-box;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary); font: inherit; font-size: 11px; line-height: 18px; padding: 0 6px; }
      .dsw-plaza-chat-dock-btn { appearance: none; border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px;
        background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 11px;
        line-height: 18px; padding: 2px 8px; cursor: pointer; white-space: nowrap; }
      .dsw-plaza-chat-dock-btn:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-composer-toggle { position: absolute; left: 12px; bottom: 12px; z-index: 4; width: 32px; height: 32px;
        padding: 0; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 50%; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
        box-shadow: 0 6px 20px rgba(0,0,0,0.25); cursor: pointer; }
      .dsw-plaza-composer-toggle:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-composer-toggle-active { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
      .dsw-plaza-composer-toggle:disabled { opacity: 0.45; cursor: default; }
      [data-conversation-trailing] .dsw-plaza-iconbtn { width: 24px; height: 24px; }
      /* Match the Conversation View tabs while retaining the scroll container
         that houses a long Plaza tab list. The tabs' 35px vertical target
         reaches 10px above the row like a View tab; the negative container
         margins keep the row's 25px layout height and let the underline sit
         just below it without being clipped by horizontal overflow. The
         scroller's left padding and offsetting margin keep the first tab's
         left hit area inside the scrollport while aligning its text. */
      [data-conversation-trailing] .dsw-plaza-tabs {
        --dsw-plaza-tab-active: var(--dsw-alias-state-done-primary, #7c3aed);
        flex: 0 1 auto; box-sizing: border-box; height: 37px; margin: -10px 0 -2px -10px;
        gap: 16px; padding: 0 0 0 10px; overflow-x: auto; align-items: flex-start;
        scrollbar-width: none;
      }
      [data-conversation-trailing] .dsw-plaza-tabs::-webkit-scrollbar { display: none; }
      [data-conversation-trailing] .dsw-plaza-tab {
        height: 35px; box-sizing: border-box; align-items: flex-start; gap: 0; padding: 0;
        border: 0; border-radius: 0; background: transparent;
      }
      [data-conversation-trailing] .dsw-plaza-tab:hover,
      [data-conversation-trailing] .dsw-plaza-tab-active { background: transparent; }
      [data-conversation-trailing] .dsw-plaza-tab-active { border-color: transparent; }
      [data-conversation-trailing] .dsw-plaza-tab-label {
        position: relative; display: inline-flex; align-items: flex-start; align-self: flex-start;
        box-sizing: border-box; height: 35px; margin: 0 0 0 -10px; padding: 10px 0 9px 10px;
        border-radius: 0; color: var(--dsw-alias-label-tertiary);
        font-size: 13px; font-weight: 500; line-height: 16px;
      }
      [data-conversation-trailing] .dsw-plaza-tab-label::after {
        content: ''; position: absolute; left: 10px; right: 0; bottom: -1px; height: 2px;
        border-radius: 2px; background: transparent;
      }
      [data-conversation-trailing] .dsw-plaza-tab-active .dsw-plaza-tab-label {
        color: var(--dsw-plaza-tab-active);
      }
      [data-conversation-trailing] .dsw-plaza-tab-active .dsw-plaza-tab-label::after {
        background: var(--dsw-plaza-tab-active);
      }
      [data-conversation-trailing] .dsw-plaza-tab-close {
        width: 20px; height: 20px; margin-top: 8px; color: var(--dsw-alias-label-tertiary);
      }
      [data-conversation-trailing] .dsw-plaza-tab-active .dsw-plaza-tab-close {
        color: var(--dsw-plaza-tab-active);
      }
      [data-conversation-trailing] .dsw-plaza-tab-close:hover {
        background: transparent;
      }
      [data-conversation-trailing] .dsw-plaza-tab-label:focus-visible,
      [data-conversation-trailing] .dsw-plaza-tab-close:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
      [data-conversation-trailing] .dsw-plaza-addwrap {
        align-self: flex-start; margin: -4px 0 0 0;
      }
      [data-conversation-trailing] .dsw-plaza-tabbar-right {
        display: flex; flex: 0 1 auto; align-items: flex-start; gap: 12px;
        min-width: 0; min-height: 25px; margin-left: auto;
      }
      .dsw-plaza-header-utilities { display: inline-flex; align-items: center; gap: 8px; }
      .dsw-plaza-header-utilities .dsw-plaza-iconbtn,
      .dsw-plaza-header-utilities .dsw-plaza-openbtn {
        box-sizing: border-box; width: 28px; height: 28px; padding: 0; border: 0;
        border-radius: var(--dsw-radius-sm, 8px);
      }
      .dsw-plaza-header-utilities .dsw-plaza-iconbtn:not(.dsw-plaza-iconbtn-active):hover,
      .dsw-plaza-header-utilities .dsw-plaza-openbtn:hover {
        color: var(--dsw-alias-label-secondary);
        background: var(--dsw-alias-interactive-bg-hover);
      }
      .dsw-plaza-header-actions-host { display: inline-flex; align-items: center; gap: 4px; }
      .dsw-plaza-header-actions-host:empty { display: none; }
      .dsw-plaza-bg-stage { position: relative; display: flex; flex: 1; min-width: 0; min-height: 0; }
      .dsw-plaza-bg-stage[data-background="false"] { display: contents; }
      .dsw-plaza-bg-stage[data-background="false"] > .dsw-plaza-bg-chat { display: contents; }
      .dsw-plaza-bg-workspace { position: absolute; inset: 0; z-index: 0; display: flex; flex-direction: column;
        min-width: 0; min-height: 0; }
      .dsw-plaza-bg-workspace > .dsw-plaza-root { flex: 1; height: auto; min-height: 0; }
      .dsw-plaza-bg-chat { position: absolute; inset: 0; z-index: 5; display: flex; flex-direction: column;
        min-width: 0; min-height: 0;
        background: color-mix(in srgb, var(--dsw-alias-bg-base) 62%, transparent); }
      .dsw-plaza-bg-veil { position: absolute; inset: 0; z-index: 4; pointer-events: none;
        background: color-mix(in srgb, var(--dsw-alias-bg-base) 80%, transparent); }
      .dsw-plaza-bg-chat[data-chat-hidden="true"] { visibility: hidden; opacity: 0; pointer-events: none; }
      [data-conversation-content][data-plaza-chat-hidden="true"] [data-width-handle] { display: none !important; }
      header[data-plaza-chat-hidden="true"] [data-conversation-tabs-row] > [data-conversation-tabs],
      header[data-plaza-chat-hidden="true"] [data-conversation-tabs-row] > *:has([data-conversation-views-more]) {
        display: none !important; }
      .dsw-plaza-modal-backdrop { position: absolute; inset: 0; z-index: 50; display: flex; align-items: center;
        justify-content: center; padding: 24px; box-sizing: border-box; background: rgba(0,0,0,0.35); }
      .dsw-plaza-open-dialog { width: min(720px, 92%); height: min(72vh, 600px); max-height: 92%; display: flex;
        flex-direction: column; background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 10px; box-shadow: 0 12px 40px rgba(0,0,0,0.3); overflow: hidden; }
      .dsw-plaza-open-head { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 8px 10px 8px 14px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
      .dsw-plaza-open-title { font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); }
      .dsw-plaza-open-searchrow { flex: none; padding: 10px 12px 6px; }
      .dsw-plaza-open-search { width: 100%; box-sizing: border-box; background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px;
        font: inherit; font-size: 13px; line-height: 20px; padding: 6px 10px; }
      .dsw-plaza-open-search:focus { outline: none; border-color: var(--dsw-alias-brand-primary); }
      .dsw-plaza-detail { display: flex; flex-direction: column; gap: 12px; }
      .dsw-plaza-detail-heading { font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); }
      .dsw-plaza-detail-note { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
      .dsw-plaza-detail-preview { display: block; width: 100%; max-height: 220px; object-fit: contain;
        background: var(--dsw-alias-bg-layer-2); border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; }
      .dsw-plaza-detail-preview-note { display: flex; align-items: center; justify-content: center; min-height: 100px;
        padding: 8px; box-sizing: border-box; background: var(--dsw-alias-bg-layer-2);
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; font-size: 11px;
        color: var(--dsw-alias-label-tertiary); text-align: center; }
      .dsw-plaza-detail-section { display: flex; flex-direction: column; gap: 6px; }
      .dsw-plaza-detail-title { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary); }
      .dsw-plaza-detail-texthead { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .dsw-plaza-detail-langselect { max-width: 58%; background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px;
        font: inherit; font-size: 11px; line-height: 16px; padding: 2px 4px; }
      .dsw-plaza-detail-disclosure { appearance: none; border: 0; background: transparent; color: var(--dsw-alias-label-primary);
        display: flex; align-items: center; gap: 4px; width: 100%; padding: 2px 0; font: inherit; font-size: 12px;
        font-weight: 600; text-align: left; cursor: pointer; }
      .dsw-plaza-detail-disclosure:hover { color: var(--dsw-alias-brand-primary); }
      .dsw-plaza-detail-disclosure:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; border-radius: 4px; }
      .dsw-plaza-detail-disclosure-caret { flex: none; width: 12px; color: var(--dsw-alias-label-secondary); font-size: 10px; }
      .dsw-plaza-detail-disclosure-body { display: flex; flex-direction: column; gap: 6px; }
      .dsw-plaza-detail-row { display: grid; grid-template-columns: 86px minmax(0, 1fr); gap: 6px;
        font-size: 12px; line-height: 17px; }
      .dsw-plaza-detail-label { color: var(--dsw-alias-label-secondary); }
      .dsw-plaza-detail-value { color: var(--dsw-alias-label-primary); word-break: break-word; white-space: pre-wrap; }
      .dsw-plaza-detail-text { max-height: 220px; overflow: auto; padding: 8px; box-sizing: border-box;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 17px;
        white-space: pre-wrap; word-break: break-word; }
      .dsw-plaza-settings { position: absolute; inset: 0; overflow-y: auto; padding: 20px 24px; box-sizing: border-box; }
      .dsw-plaza-settings-title { font-size: 16px; font-weight: 600; color: var(--dsw-alias-label-primary); margin-bottom: 4px; }
      .dsw-plaza-settings-subtitle { font-size: 13px; color: var(--dsw-alias-label-secondary); margin-bottom: 20px; max-width: 560px; }
      .dsw-plaza-settings-section { margin-bottom: 24px; }
      .dsw-plaza-settings-section-title { font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
      .dsw-plaza-setting-field { margin-bottom: 16px; max-width: 640px; }
      .dsw-plaza-setting-label { display: block; font-size: 12px; color: var(--dsw-alias-label-secondary); margin-bottom: 4px; }
      .dsw-plaza-setting-input { width: 100%; box-sizing: border-box; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; font-size: 13px; line-height: 20px; padding: 6px 10px; }
      .dsw-plaza-setting-desc { font-size: 12px; color: var(--dsw-alias-label-secondary); margin-top: 4px; }
      .dsw-plaza-setting-saved { font-size: 12px; color: var(--dsw-alias-state-success-primary); margin-top: 4px; }
      .dsw-plaza-settings-back { appearance: none; border: 1px solid var(--dsw-alias-border-l1); background: transparent; color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 24px; padding: 2px 12px; border-radius: 6px; cursor: pointer; margin-bottom: 16px; }
      .dsw-plaza-settings-back:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-toast { position: absolute; top: 12px; right: 12px; max-width: 440px; z-index: 20; font-size: 12px; line-height: 18px; padding: 8px 12px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); border: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-primary); box-shadow: 0 4px 16px rgba(0,0,0,0.18); word-break: break-word; }
      .dsw-plaza-toast-error { border-color: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); }
      .dsw-plaza-board { position: absolute; inset: 0; overflow: hidden; background-color: var(--dsw-alias-bg-base); touch-action: none; cursor: grab; user-select: none; }
      .dsw-plaza-board:active { cursor: grabbing; }
      .dsw-plaza-board-world { position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform; }
      .dsw-plaza-board-img { position: absolute; left: 0; top: 0; transform-origin: 0 0; max-width: none; max-height: none; cursor: move; box-shadow: 0 0 0 1px var(--dsw-alias-border-l1), 0 6px 20px rgba(0,0,0,0.25); user-select: none; -webkit-user-drag: none; }
      .dsw-plaza-board-hint { position: absolute; left: 52px; bottom: 12px; max-width: calc(100% - 230px); box-sizing: border-box;
        padding: 3px 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-tertiary); font-size: 11px; line-height: 16px; pointer-events: none; }
      .dsw-plaza-board-toolbar { position: absolute; right: 12px; bottom: 12px; display: flex; align-items: center; gap: 2px; padding: 3px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); box-shadow: 0 6px 20px rgba(0,0,0,0.25); }
      .dsw-plaza-board-btn { width: 26px; height: 26px; padding: 0; border: none; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-primary); font-size: 15px; line-height: 1; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
      .dsw-plaza-board-btn:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-board-pct { min-width: 46px; height: 26px; padding: 0 8px; border: none; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; line-height: 1; cursor: pointer; }
      .dsw-plaza-board-pct:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-board-img-selected { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .dsw-plaza-board-img-loading { min-width: 84px; min-height: 60px; background: var(--dsw-alias-bg-layer-2); display: flex; align-items: center; justify-content: center; font-size: 11px; color: var(--dsw-alias-label-tertiary); padding: 6px 10px; box-sizing: border-box; }
      .dsw-plaza-board-btn-danger:hover { background: var(--dsw-alias-state-error-primary); color: #fff; }
      .dsw-plaza-board-btn-active { color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-board-notice { position: absolute; left: 12px; top: 12px; z-index: 5; max-width: 440px; font-size: 12px; line-height: 18px; padding: 6px 10px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); border: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-primary); box-shadow: 0 4px 16px rgba(0,0,0,0.18); word-break: break-word; pointer-events: none; }
      .dsw-plaza-board-notice-error { border-color: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); }
      .dsw-plaza-marquee { position: absolute; z-index: 4; box-sizing: border-box; border: 1px dashed var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent); pointer-events: none; }
      .dsw-plaza-card { position: absolute; left: 0; top: 0; transform-origin: 0 0; box-sizing: border-box; background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; box-shadow: 0 6px 20px rgba(0,0,0,0.25); cursor: move; overflow: hidden; user-select: none; }
      .dsw-plaza-card-selected { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; z-index: 2; }
      .dsw-plaza-card-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; height: 28px; padding: 0 6px 0 8px; box-sizing: border-box; border-bottom: 1px solid var(--dsw-alias-border-l1); font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); }
      .dsw-plaza-card-title { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
      .dsw-plaza-card-id { font-weight: 600; color: var(--dsw-alias-label-primary); }
      .dsw-plaza-card-provenance { color: var(--dsw-alias-label-secondary); }
      .dsw-plaza-card-menu-btn { appearance: none; flex: none; width: 22px; height: 22px; padding: 0; border: 0; border-radius: 4px; background: transparent; color: var(--dsw-alias-label-secondary); font-size: 16px; line-height: 1; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
      .dsw-plaza-card-menu-btn:hover, .dsw-plaza-card-menu-btn[aria-expanded="true"] { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-card-menu-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
      .dsw-plaza-card-stage { position: relative; width: 100%; overflow: hidden; background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-card-img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: contain; user-select: none; -webkit-user-drag: none; }
      .dsw-plaza-card-stage-note { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 8px; box-sizing: border-box; text-align: center; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary); word-break: break-word; }
      .dsw-plaza-card-overlays { position: absolute; inset: 0; pointer-events: none; }
      .dsw-plaza-card-block { position: absolute; box-sizing: border-box; overflow: hidden; pointer-events: auto; border: 1px solid; border-radius: 2px; font-size: 9px; line-height: 1.1; padding: 1px 2px; white-space: pre-wrap; word-break: break-word; color: rgba(255,255,255,0.92); text-shadow: 0 1px 2px rgba(0,0,0,0.85); background: rgba(0,0,0,0.35); cursor: move; }
      .dsw-plaza-card-block-top { border-color: rgba(96,165,250,0.95); background: rgba(37,99,235,0.22); }
      .dsw-plaza-card-block-bottom { border-color: rgba(74,222,128,0.95); background: rgba(22,163,74,0.22); }
      .dsw-plaza-card-block-left { border-color: rgba(251,191,36,0.95); background: rgba(217,119,6,0.22); }
      .dsw-plaza-card-block-right { border-color: rgba(196,181,253,0.95); background: rgba(124,58,237,0.22); }
      .dsw-plaza-card-block-center { border-color: rgba(203,213,225,0.95); background: rgba(100,116,139,0.22); }
      .dsw-plaza-card-picture { position: absolute; box-sizing: border-box; overflow: hidden; pointer-events: auto; border: 1px dashed rgba(244,114,182,0.95); background: rgba(236,72,153,0.08); border-radius: 2px; cursor: move; }
      .dsw-plaza-card-picture-sam2 { border-color: rgba(45,212,191,0.95); background: rgba(20,184,166,0.10); }
      .dsw-plaza-card-picture-label { display: inline-block; font-size: 8px; line-height: 11px; padding: 0 3px; background: rgba(0,0,0,0.55); color: #fff; white-space: nowrap; }
      .dsw-plaza-card-expanded { z-index: 3; }
      .dsw-plaza-card-selected.dsw-plaza-card-expanded { z-index: 4; }
      .dsw-plaza-card-foot { height: 38px; box-sizing: border-box; border-top: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); overflow: hidden; }
      .dsw-plaza-card-foot.is-open { height: auto; max-height: 240px; overflow-y: auto; overscroll-behavior: contain; }
      .dsw-plaza-card-foot-toggle { display: flex; align-items: flex-start; gap: 4px; width: 100%; height: 100%; padding: 3px 8px; box-sizing: border-box; border: 0; background: transparent; color: inherit; font-family: inherit; font-size: 10px; line-height: 14px; text-align: left; cursor: pointer; overflow: hidden; }
      .dsw-plaza-card-foot-toggle:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-card-foot.is-open .dsw-plaza-card-foot-toggle { height: auto; align-items: flex-start; }
      .dsw-plaza-card-foot-caret { flex: none; width: 12px; color: var(--dsw-alias-label-secondary); }
      .dsw-plaza-card-foot-text { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; white-space: pre-wrap; word-break: break-word; }
      .dsw-plaza-card-foot.is-open .dsw-plaza-card-foot-text { display: block; -webkit-line-clamp: unset; overflow: visible; }
      .dsw-plaza-card-foot-empty { padding: 3px 8px; font-size: 10px; line-height: 14px; color: var(--dsw-alias-label-tertiary); }
      .dsw-plaza-card-notice { flex: none; padding: 4px 6px; border-bottom: 1px solid var(--dsw-alias-border-l1); font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); white-space: pre-wrap; word-break: break-word; }
      .dsw-plaza-card-notice-error { color: var(--dsw-alias-state-error-primary); }
      .dsw-plaza-editor-head-col { display: flex; flex-direction: column; gap: 8px; width: 100%; }
      .dsw-plaza-savecfg { display: flex; align-items: center; gap: 6px; width: 100%; }
      .dsw-plaza-savecfg-input { flex: 1; min-width: 0; box-sizing: border-box; background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px;
        font-size: 12px; line-height: 20px; padding: 2px 6px; }
      .dsw-plaza-savecfg-btn { appearance: none; border: 1px solid var(--dsw-alias-border-l1); background: transparent;
        color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 20px; padding: 2px 10px;
        border-radius: 6px; cursor: pointer; white-space: nowrap; }
      .dsw-plaza-savecfg-btn:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-savecfg-save { appearance: none; border: 1px solid var(--dsw-alias-brand-primary);
        background: var(--dsw-alias-brand-primary); color: #fff; font-size: 12px; line-height: 20px;
        padding: 2px 12px; border-radius: 6px; cursor: pointer; white-space: nowrap; }
      .dsw-plaza-savecfg-save:hover { filter: brightness(1.06); }
      .dsw-plaza-savecfg-save:disabled { opacity: 0.55; cursor: default; }
      .dsw-plaza-picker { display: flex; flex-direction: column; gap: 4px; width: 100%; max-height: 220px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); overflow: hidden; }
      .dsw-plaza-picker-foot { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding: 4px 6px; border-top: 1px solid var(--dsw-alias-border-l1); }
      .dsw-plaza-fs { flex: 1; min-height: 0; display: flex; flex-direction: column; }
      .dsw-plaza-fs-toolbar { flex: none; display: flex; align-items: center; gap: 4px; padding: 4px 6px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
      .dsw-plaza-fs-btn { flex: none; width: 24px; height: 24px; padding: 0; border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 1; cursor: pointer; }
      .dsw-plaza-fs-btn:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-fs-path { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary); }
      .dsw-plaza-fs-list { flex: 1; min-height: 0; overflow: auto; padding: 4px 6px; }
      .dsw-plaza-tree-row { display: flex; align-items: center; gap: 6px; box-sizing: border-box; width: 100%; padding: 2px 6px; border: none; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; text-align: left; cursor: pointer; }
      .dsw-plaza-tree-row:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-tree-selected { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-tree-caret { flex: none; width: 12px; color: var(--dsw-alias-label-tertiary); font-family: ui-monospace, monospace; font-size: 10px; }
      .dsw-plaza-tree-note { padding: 2px 6px; color: var(--dsw-alias-label-tertiary); font-size: 12px; }
    `)

    function nextTabId(providerId, tabs) {
      if (!tabs.some((tab) => tab.id === providerId)) return providerId
      let n = 2
      while (tabs.some((tab) => tab.id === `${providerId}-${n}`)) n += 1
      return `${providerId}-${n}`
    }

    function tabLabel(provider, providerId, tabs) {
      const base = provider.label || providerId
      const typeTabs = tabs.filter((tab) => tab.providerId === providerId)
      const used = new Set(typeTabs.map((tab) => tab.label))
      let n = typeTabs.length
      let label = `${base} ${n}`
      while (used.has(label)) {
        n += 1
        label = `${base} ${n}`
      }
      return label
    }

    /** Resolve a tab's display label, falling back to its provider label. */
    function resolveTabLabel(tab, providers) {
      const label = typeof tab.label === 'string' ? tab.label.trim() : ''
      if (label !== '') return label
      const provider = providers.find((item) => item.id === tab.providerId)
      return provider?.label || tab.providerId
    }

    // ---- Shared Plaza tab state -----------------------------------------
    // The chat header's tab strip and the background view edit the same
    // persisted tab set. One module-level store keeps them from drifting
    // apart.
    function createPlazaTabStore() {
      let state = {
        tabs: [],
        activeTabId: null,
        booted: false,
        chatAvailableBySession: {},
        chatHiddenBySession: {},
      }
      const listeners = new Set()
      let loadStarted = false
      const emit = () => {
        for (const listener of listeners) listener()
      }
      const update = (patch) => {
        state = { ...state, ...patch }
        emit()
      }
      const persist = (tabs, activeTabId) => {
        if (plazaApi === null) return
        void plazaApi.putState({ tabs, activeTabId }).catch(() => undefined)
      }
      return {
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        getSnapshot() { return state },
        ensureLoaded() {
          if (loadStarted || plazaApi === null) return
          loadStarted = true
          const api = plazaApi
          api.getState()
            .then((result) => {
              if (plazaApi !== api) return
              update({
                tabs: Array.isArray(result?.tabs) ? result.tabs : [],
                activeTabId: typeof result?.activeTabId === 'string' ? result.activeTabId : null,
                booted: true,
              })
            })
            .catch(() => {
              if (plazaApi === api) update({ booted: true })
            })
        },
        addTab(tab) {
          const tabs = [...state.tabs, tab]
          update({ tabs, activeTabId: tab.id })
          persist(tabs, tab.id)
        },
        removeTab(tabId) {
          const index = state.tabs.findIndex((tab) => tab.id === tabId)
          if (index < 0) return
          const tabs = state.tabs.filter((tab) => tab.id !== tabId)
          let activeTabId = state.activeTabId
          if (activeTabId === tabId) {
            const neighbor = tabs[index] ?? tabs[index - 1] ?? null
            activeTabId = neighbor === null ? null : neighbor.id
          }
          update({ tabs, activeTabId })
          persist(tabs, activeTabId)
          if (plazaApi !== null) void plazaApi.deleteTab(tabId).catch(() => undefined)
        },
        activateTab(tabId) {
          if (tabId === state.activeTabId) return
          update({ activeTabId: tabId })
          persist(state.tabs, tabId)
        },
        renameTab(tabId, nextLabel) {
          const label = String(nextLabel ?? '').trim()
          if (label === '') return
          const tabs = state.tabs.map((tab) => (tab.id === tabId ? { ...tab, label } : tab))
          update({ tabs })
          persist(tabs, state.activeTabId)
        },
        reorderTab(sourceId, targetId, after) {
          if (sourceId === targetId) return null
          const fromIndex = state.tabs.findIndex((tab) => tab.id === sourceId)
          if (fromIndex < 0) return null
          const moved = state.tabs[fromIndex]
          const tabs = state.tabs.filter((tab) => tab.id !== sourceId)
          const targetIndex = tabs.findIndex((tab) => tab.id === targetId)
          if (targetIndex < 0) return null
          const newIndex = targetIndex + (after ? 1 : 0)
          tabs.splice(newIndex, 0, moved)
          update({ tabs })
          persist(tabs, state.activeTabId)
          return { tabs, newIndex, moved }
        },
        setChatHidden(sessionId, hidden) {
          if (typeof sessionId !== 'string' || sessionId === '') return
          if (hidden && state.chatAvailableBySession[sessionId] !== true) return
          const current = state.chatHiddenBySession[sessionId] === true
          if (current === hidden) return
          const chatHiddenBySession = { ...state.chatHiddenBySession }
          if (hidden) chatHiddenBySession[sessionId] = true
          else delete chatHiddenBySession[sessionId]
          update({ chatHiddenBySession })
        },
        setChatOverlayAvailable(sessionId, available) {
          if (typeof sessionId !== 'string' || sessionId === '') return
          const current = state.chatAvailableBySession[sessionId] === true
          const chatAvailableBySession = { ...state.chatAvailableBySession }
          let changed = false
          if (available) {
            if (!current) {
              chatAvailableBySession[sessionId] = true
              changed = true
            }
          } else if (current) {
            delete chatAvailableBySession[sessionId]
            changed = true
          }
          if (changed) update({ chatAvailableBySession })
        },
        clearChatHidden() {
          if (Object.keys(state.chatHiddenBySession).length === 0) return
          update({ chatHiddenBySession: {} })
        },
      }
    }

    const plazaTabStore = createPlazaTabStore()

    function usePlazaTabState() {
      React.useEffect(() => { plazaTabStore.ensureLoaded() }, [])
      return React.useSyncExternalStore(plazaTabStore.subscribe, plazaTabStore.getSnapshot)
    }

    function usePlazaProviders() {
      const [providers, setProviders] = React.useState(() => (plazaApi === null ? [] : plazaApi.getSnapshot()))
      React.useEffect(() => {
        if (plazaApi === null) {
          setProviders([])
          return undefined
        }
        setProviders(plazaApi.getSnapshot())
        return plazaApi.subscribe(() => setProviders(plazaApi.getSnapshot()))
      }, [])
      return providers
    }

    /** Valid tabs and the id the surface should display for the persisted state. */
    function plazaTabView(tabs, activeTabId, providers) {
      const validTabs = tabs.filter((tab) => providers.some((provider) => provider.id === tab.providerId))
      const displayActiveId = validTabs.some((tab) => tab.id === activeTabId)
        ? activeTabId
        : (validTabs[0]?.id ?? null)
      return { validTabs, displayActiveId }
    }

    function Tab({
      tab, label, active, onSelect, onClose, onRename,
      dragging, dropHint, onDragStartTab, onDragEndTab, onDragOverTab, onDragLeaveTab,
      onDropTab, onMoveTab,
    }) {
      const [editing, setEditing] = React.useState(false)
      const [draft, setDraft] = React.useState(label)
      const inputRef = React.useRef(null)
      const doneRef = React.useRef(false)

      React.useEffect(() => {
        if (!editing) return
        doneRef.current = false
        if (inputRef.current !== null) {
          inputRef.current.focus()
          inputRef.current.select()
        }
      }, [editing])

      const commit = () => {
        if (doneRef.current) return
        doneRef.current = true
        setEditing(false)
        const next = draft.trim()
        if (next !== '' && next !== label) onRename(tab.id, next)
      }

      const cancel = () => {
        doneRef.current = true
        setEditing(false)
        setDraft(label)
      }

      const handleDragStart = (event) => {
        if (event.dataTransfer != null) {
          event.dataTransfer.effectAllowed = 'move'
          event.dataTransfer.setData('text/plain', tab.id)
        }
        onDragStartTab(tab.id)
      }

      const handleDragOver = (event) => {
        if (dragging) return
        event.preventDefault()
        if (event.dataTransfer != null) event.dataTransfer.dropEffect = 'move'
        const rect = event.currentTarget.getBoundingClientRect()
        onDragOverTab(tab.id, event.clientX > rect.left + rect.width / 2)
      }

      const handleDragLeave = (event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return
        onDragLeaveTab(tab.id)
      }

      const handleDrop = (event) => {
        event.preventDefault()
        const sourceId = event.dataTransfer != null ? event.dataTransfer.getData('text/plain') : ''
        if (sourceId === '' || sourceId === tab.id) {
          onDragEndTab()
          return
        }
        const rect = event.currentTarget.getBoundingClientRect()
        onDropTab(sourceId, tab.id, event.clientX > rect.left + rect.width / 2)
      }

      if (editing) {
        return h('div', {
          className: cx('dsw-plaza-tab', active && 'dsw-plaza-tab-active'),
          role: 'presentation',
        },
          h('input', {
            ref: inputRef,
            className: 'dsw-plaza-tab-input',
            value: draft,
            'aria-label': en.renameTab,
            onChange: (event) => setDraft(event.target.value),
            onBlur: commit,
            onKeyDown: (event) => {
              if (event.key === 'Enter') commit()
              else if (event.key === 'Escape') cancel()
            },
          }),
        )
      }

      const dropSide = dropHint !== null && dropHint.tabId === tab.id && !dragging
        ? (dropHint.after ? 'dsw-plaza-tab-drop-after' : 'dsw-plaza-tab-drop-before')
        : null

      return h('div', {
        className: cx('dsw-plaza-tab', active && 'dsw-plaza-tab-active',
          dragging && 'dsw-plaza-tab-dragging', dropSide),
        role: 'presentation',
        onDragOver: handleDragOver,
        onDragLeave: handleDragLeave,
        onDrop: handleDrop,
      },
        h('button', {
          type: 'button',
          role: 'tab',
          'aria-selected': active ? 'true' : 'false',
          className: 'dsw-plaza-tab-label',
          title: en.tabDragHint,
          draggable: true,
          onDragStart: handleDragStart,
          onDragEnd: onDragEndTab,
          onClick: () => onSelect(tab.id),
          onDoubleClick: () => { setDraft(label); setEditing(true) },
          onKeyDown: (event) => {
            if (event.key === 'F2') {
              event.preventDefault()
              setDraft(label)
              setEditing(true)
              return
            }
            if (!event.shiftKey || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
            event.preventDefault()
            onMoveTab(tab.id, event.key === 'ArrowLeft' ? -1 : 1)
          },
          'aria-keyshortcuts': 'F2 Shift+ArrowLeft Shift+ArrowRight',
        }, label),
        h('button', {
          type: 'button',
          className: 'dsw-plaza-tab-close',
          'aria-label': `${en.closeTab} ${label}`,
          title: `${en.closeTab} ${label}`,
          draggable: false,
          onDragStart: (event) => event.preventDefault(),
          onClick: () => onClose(tab.id),
        }, '×'),
      )
    }

    /** The Plaza tab strip mounted in the chat session's Conversation View tab row. */
    function PlazaTabBar({ addFirst = false } = {}) {
      const providers = usePlazaProviders()
      const tabState = usePlazaTabState()
      const { validTabs, displayActiveId } = plazaTabView(tabState.tabs, tabState.activeTabId, providers)
      const [menuOpen, setMenuOpen] = React.useState(false)
      const [menuPos, setMenuPos] = React.useState(null)
      const [dragTabId, setDragTabId] = React.useState(null)
      const [dropHint, setDropHint] = React.useState(null)
      const [tabAnnouncement, setTabAnnouncement] = React.useState('')
      const menuRef = React.useRef(null)
      const menuListRef = React.useRef(null)
      const addButtonRef = React.useRef(null)
      const tabsRef = React.useRef(null)

      // Menu dismissal on outside pointerdown / Escape / scroll / resize.
      React.useEffect(() => {
        if (!menuOpen) return
        const onDown = (event) => {
          if (menuRef.current !== null && !menuRef.current.contains(event.target)) setMenuOpen(false)
        }
        const onKey = (event) => {
          if (event.key === 'Escape') setMenuOpen(false)
        }
        const close = () => setMenuOpen(false)
        document.addEventListener('pointerdown', onDown)
        document.addEventListener('keydown', onKey)
        window.addEventListener('resize', close)
        window.addEventListener('scroll', close, true)
        return () => {
          document.removeEventListener('pointerdown', onDown)
          document.removeEventListener('keydown', onKey)
          window.removeEventListener('resize', close)
          window.removeEventListener('scroll', close, true)
        }
      }, [menuOpen])

      React.useEffect(() => {
        if (!menuOpen) return
        const list = menuListRef.current
        if (list === null) return
        const first = list.querySelector('button')
        if (first !== null) first.focus()
        else list.focus()
      }, [menuOpen])

      React.useEffect(() => {
        if (validTabs.length > 0) return
        plazaTabStore.clearChatHidden()
      }, [validTabs.length])

      React.useEffect(() => {
        const scroller = tabsRef.current
        if (scroller === null) return
        const activeLabel = scroller.querySelector('[role="tab"][aria-selected="true"]')
        if (activeLabel === null) return
        const activeTab = activeLabel.closest('.dsw-plaza-tab') ?? activeLabel
        const activeClose = activeTab.querySelector('.dsw-plaza-tab-close')
        const scrollerRect = scroller.getBoundingClientRect()
        const labelRect = activeLabel.getBoundingClientRect()
        const tabRect = activeTab.getBoundingClientRect()
        const closeRect = activeClose === null ? null : activeClose.getBoundingClientRect()
        const left = closeRect === null ? labelRect.left : Math.min(labelRect.left, tabRect.left, closeRect.left)
        const right = closeRect === null ? labelRect.right : Math.max(labelRect.right, tabRect.right, closeRect.right)
        if (left < scrollerRect.left) scroller.scrollLeft -= scrollerRect.left - left
        else if (right > scrollerRect.right) scroller.scrollLeft += right - scrollerRect.right
      }, [displayActiveId, validTabs.length])

      const addTab = (providerId) => {
        const provider = providers.find((item) => item.id === providerId)
        if (provider === undefined) return
        const id = nextTabId(providerId, tabState.tabs)
        plazaTabStore.addTab({ id, providerId, label: tabLabel(provider, providerId, tabState.tabs) })
        setMenuOpen(false)
        if (addButtonRef.current !== null) addButtonRef.current.focus()
      }

      const reorderTab = (sourceId, targetId, after) => {
        const result = plazaTabStore.reorderTab(sourceId, targetId, after)
        if (result === null) return
        setTabAnnouncement(`${en.tabMoved} ${result.newIndex + 1} of ${result.tabs.length}: ${resolveTabLabel(result.moved, providers)}`)
      }

      const moveTabBy = (tabId, delta) => {
        const index = tabState.tabs.findIndex((tab) => tab.id === tabId)
        if (index < 0) return
        const target = tabState.tabs[index + delta]
        if (target === undefined) return
        reorderTab(tabId, target.id, delta > 0)
      }

      const startTabDrag = (tabId) => {
        setDragTabId(tabId)
        setDropHint(null)
        setMenuOpen(false)
      }

      const endTabDrag = () => {
        setDragTabId(null)
        setDropHint(null)
      }

      const dragOverTab = (tabId, after) => {
        if (dragTabId === null || dragTabId === tabId) return
        setDropHint((prev) => (prev !== null && prev.tabId === tabId && prev.after === after
          ? prev
          : { tabId, after }))
      }

      const dragLeaveTab = (tabId) => {
        setDropHint((prev) => (prev !== null && prev.tabId === tabId ? null : prev))
      }

      const dropTab = (sourceId, targetId, after) => {
        reorderTab(sourceId, targetId, after)
        endTabDrag()
      }

      const toggleMenu = () => {
        if (menuOpen) {
          setMenuOpen(false)
          return
        }
        const el = addButtonRef.current
        if (el === null) return
        const rect = el.getBoundingClientRect()
        setMenuPos({ top: rect.bottom + 6, right: Math.max(8, window.innerWidth - rect.right) })
        setMenuOpen(true)
      }

      const handleMenuKeyDown = (event) => {
        const list = menuListRef.current
        if (list === null) return
        const items = Array.from(list.querySelectorAll('button'))
        if (event.key === 'Escape') {
          event.preventDefault()
          setMenuOpen(false)
          if (addButtonRef.current !== null) addButtonRef.current.focus()
          return
        }
        if (items.length === 0) return
        const current = items.indexOf(document.activeElement)
        if (event.key === 'ArrowDown') {
          event.preventDefault()
          items[(current + 1 + items.length) % items.length].focus()
        } else if (event.key === 'ArrowUp') {
          event.preventDefault()
          items[(current - 1 + items.length) % items.length].focus()
        } else if (event.key === 'Home') {
          event.preventDefault()
          items[0].focus()
        } else if (event.key === 'End') {
          event.preventDefault()
          items[items.length - 1].focus()
        }
      }

      const tabList = h('div', {
        ref: tabsRef,
        className: 'dsw-plaza-tabs',
        role: 'tablist',
        'aria-label': en.plazaTabs,
      },
        validTabs.map((tab) => h(Tab, {
          key: tab.id,
          tab,
          label: resolveTabLabel(tab, providers),
          active: tab.id === displayActiveId,
          onSelect: (tabId) => plazaTabStore.activateTab(tabId),
          onClose: (tabId) => plazaTabStore.removeTab(tabId),
          onRename: (tabId, label) => plazaTabStore.renameTab(tabId, label),
          dragging: tab.id === dragTabId,
          dropHint,
          onDragStartTab: startTabDrag,
          onDragEndTab: endTabDrag,
          onDragOverTab: dragOverTab,
          onDragLeaveTab: dragLeaveTab,
          onDropTab: dropTab,
          onMoveTab: moveTabBy,
        })))

      const addControl = h('div', { className: 'dsw-plaza-addwrap', ref: menuRef },
        h('button', {
          type: 'button',
          ref: addButtonRef,
          className: 'dsw-plaza-iconbtn',
          'aria-label': en.addTab,
          'aria-haspopup': 'menu',
          'aria-expanded': menuOpen ? 'true' : 'false',
          title: en.addTab,
          onClick: toggleMenu,
        }, h(AddTabIcon)),
        menuOpen && menuPos !== null
          ? h('div', {
              className: 'dsw-plaza-menu',
              role: 'menu',
              ref: menuListRef,
              tabIndex: -1,
              onKeyDown: handleMenuKeyDown,
              style: { position: 'fixed', top: `${menuPos.top}px`, right: `${menuPos.right}px` },
            },
              providers.length === 0
                ? h('div', { className: 'dsw-plaza-menu-empty' }, en.menuEmpty)
                : providers.map((provider) => h('button', {
                    type: 'button',
                    role: 'menuitem',
                    className: 'dsw-plaza-menu-item',
                    key: provider.id,
                    onClick: () => addTab(provider.id),
                  }, provider.label || provider.id)))
          : null)

      const status = h('span', { className: 'dsw-plaza-sr-only', role: 'status', 'aria-live': 'polite' }, tabAnnouncement)

      if (addFirst) {
        return h('div', { className: 'dsw-plaza-tabbar-right' },
          addControl,
          validTabs.length > 0 ? tabList : null,
          status)
      }

      return h(React.Fragment, null, tabList, addControl, status)
    }

    // -------------------------------------------------------------------
    // Settings page — extensible: add sections/fields to SETTINGS_SCHEMA
    // -------------------------------------------------------------------
    const SETTINGS_SCHEMA = [
      {
        id: 'snapshots',
        title: en.snapshotsSection,
        fields: [
          {
            key: 'outputPath',
            label: en.outputPathLabel,
            description: en.outputPathDesc,
            kind: 'text',
            placeholder: '/absolute/path/to/directory',
          },
        ],
      },
    ]

    function SettingField({ field, value, onSave }) {
      const [draft, setDraft] = React.useState(value)
      const [saved, setSaved] = React.useState(false)

      React.useEffect(() => { setDraft(value) }, [value])

      const commit = () => {
        const next = draft.trim()
        if (next === '' || next === value) { setDraft(value); return }
        onSave(next)
        setSaved(true)
      }

      return h('div', { className: 'dsw-plaza-setting-field' },
        h('label', { className: 'dsw-plaza-setting-label' }, field.label),
        h('input', {
          type: 'text',
          className: 'dsw-plaza-setting-input',
          value: draft,
          placeholder: field.placeholder,
          spellCheck: false,
          onChange: (event) => { setDraft(event.target.value); setSaved(false) },
          onBlur: commit,
          onKeyDown: (event) => {
            if (event.key === 'Enter') event.target.blur()
            else if (event.key === 'Escape') { setDraft(value); event.target.blur() }
          },
        }),
        field.description ? h('div', { className: 'dsw-plaza-setting-desc' }, field.description) : null,
        saved ? h('div', { className: 'dsw-plaza-setting-saved' }, en.saved) : null,
      )
    }

    function SettingsPage({ settings, onSave, onBack }) {
      return h('div', { className: 'dsw-plaza-settings' },
        styles,
        h('button', { type: 'button', className: 'dsw-plaza-settings-back', onClick: onBack }, `← ${en.back}`),
        h('div', { className: 'dsw-plaza-settings-title' }, en.settingsTitle),
        h('div', { className: 'dsw-plaza-settings-subtitle' }, en.settingsSubtitle),
        SETTINGS_SCHEMA.map((section) => h('div', { className: 'dsw-plaza-settings-section', key: section.id },
          h('div', { className: 'dsw-plaza-settings-section-title' }, section.title),
          section.fields.map((field) => h(SettingField, {
            key: field.key,
            field,
            value: settings[field.key] ?? '',
            onSave: (value) => onSave(field.key, value),
          })),
        )),
      )
    }

    /** Catches any render error in the Plaza body and shows it instead of blanking the panel. */
    class PlazaErrorBoundary extends React.Component {
      constructor(props) {
        super(props)
        this.state = { error: null }
      }
      static getDerivedStateFromError(error) {
        return { error }
      }
      componentDidCatch(error, info) {
        console.error('dsh-plaza render failed:', error, info)
      }
      render() {
        if (this.state.error !== null) {
          const message = this.state.error instanceof Error ? this.state.error.message : String(this.state.error)
          return h('div', { className: 'dsw-plaza-root' }, styles,
            h('div', { className: 'dsw-plaza-error' },
              h('div', { className: 'dsw-plaza-error-title' }, 'Plaza failed to render'),
              h('div', { className: 'dsw-plaza-error-body' }, message)),
          )
        }
        return this.props.children
      }
    }

    function PlazaView({ variant = 'panel', showChrome = true, useSessions, SessionProvider, renderSlot, retainSession }) {
      const api = plazaApi
      const background = variant === 'background'
      const providers = usePlazaProviders()
      const tabState = usePlazaTabState()
      const headerActionsHost = React.useSyncExternalStore(
        plazaHeaderActionsHost.subscribe,
        plazaHeaderActionsHost.getSnapshot,
      )
      const tabs = tabState.tabs
      const activeTabId = tabState.activeTabId
      const booted = tabState.booted
      // The tab record/status are tagged with the tab id they were loaded for.
      // This lets us derive a *per-active-tab* view below so provider views never
      // observe a stale record (from the previously active tab) during the one
      // render before the new tab's record has finished loading.
      const [tabRecord, setTabRecord] = React.useState({ tabId: null, status: 'idle', record: null })
      const [editorOpen, setEditorOpen] = React.useState(true)
      const [editorWidth, setEditorWidth] = React.useState(340)
      const [viewMode, setViewMode] = React.useState('plaza')
      const [settings, setSettings] = React.useState({ outputPath: '' })
      const [snapshotBusy, setSnapshotBusy] = React.useState(false)
      const [notice, setNotice] = React.useState(null)
      const [focusedId, setFocusedId] = React.useState(null)
      const [openDialog, setOpenDialog] = React.useState(false)
      const [detailLanguage, setDetailLanguage] = React.useState(() => readDetailLanguage())
      const [chatOpen, setChatOpen] = React.useState(false)
      const [messagesCollapsed, setMessagesCollapsed] = React.useState(false)
      const [chatSessionChoice, setChatSessionChoice] = React.useState(undefined)
      const [chatReference, setChatReference] = React.useState(null)
      const [configPath, setConfigPath] = React.useState('')
      const [configBusy, setConfigBusy] = React.useState(false)
      const [browserOpen, setBrowserOpen] = React.useState(false)
      const resizeRef = React.useRef(null)
      const canvasRef = React.useRef(null)
      const captureRef = React.useRef(null)
      const serializeRef = React.useRef(null)
      const openFileRef = React.useRef(null)
      const chatLayerRef = React.useRef(null)
      const chatButtonRef = React.useRef(null)
      const chatSessionSelectRef = React.useRef(null)
      const chatWasOpenRef = React.useRef(false)

      React.useEffect(() => {
        writeDetailLanguage(detailLanguage)
      }, [detailLanguage])

      // A modal Plaza surface must not stay open (and inert) behind a shown
      // chat overlay; closing it lets the toolbar action start cleanly next time.
      React.useEffect(() => {
        if (!background || showChrome) return
        setOpenDialog(false)
        setBrowserOpen(false)
      }, [background, showChrome])

      // Load persisted settings once on mount.
      React.useEffect(() => {
        if (api === null) return
        let cancelled = false
        api.getSettings()
          .then((result) => { if (!cancelled) setSettings(result.settings ?? { outputPath: '' }) })
          .catch(() => undefined)
        return () => { cancelled = true }
      }, [api])

      // Load the default configuration save path once on mount.
      React.useEffect(() => {
        if (api === null) return
        let cancelled = false
        api.getConfigInfo()
          .then((result) => { if (!cancelled && typeof result.defaultDir === 'string') setConfigPath(result.defaultDir) })
          .catch(() => undefined)
        return () => { cancelled = true }
      }, [api])

      // Auto-dismiss the toast (snapshot + configuration notices).
      React.useEffect(() => {
        if (notice === null) return
        const timer = setTimeout(() => setNotice(null), 5000)
        return () => clearTimeout(timer)
      }, [notice])

      const { validTabs, displayActiveId } = plazaTabView(tabs, activeTabId, providers)
      const activeTab = validTabs.find((tab) => tab.id === displayActiveId) ?? null
      const activeProvider = activeTab === null ? null : (providers.find((provider) => provider.id === activeTab.providerId) ?? null)
      const hideConfigSave = activeProvider !== null && activeProvider.hideConfigSave === true
      React.useEffect(() => {
        if (hideConfigSave) setBrowserOpen(false)
      }, [hideConfigSave])
      const mountedSession = useCurrentSession()
      const sessionList = typeof useSessions === 'function' ? useSessions((state) => state) : null
      const fallbackSession = sessionList != null && Array.isArray(sessionList.ids) && sessionList.ids.length > 0
        ? sessionList.ids[0]
        : undefined
      const sessionId = mountedSession ?? fallbackSession
      const chatSessionId = chatSessionChoice ?? sessionId ?? null
      const retainSessionRef = React.useRef(retainSession)
      retainSessionRef.current = retainSession

      React.useEffect(() => {
        if (chatReference == null) return undefined
        const reference = chatReference.reference
        return () => {
          try { reference.release() } catch (error) { /* noop */ }
        }
      }, [chatReference])

      React.useEffect(() => {
        if (background || !chatOpen || viewMode !== 'plaza' || chatSessionId == null) setChatReference(null)
      }, [background, chatOpen, viewMode, chatSessionId])

      React.useEffect(() => {
        if (background || !chatOpen || viewMode !== 'plaza' || chatSessionId == null) return
        if (chatReference != null && chatReference.id === chatSessionId) return
        if (typeof retainSessionRef.current !== 'function') return
        let reference
        try {
          reference = retainSessionRef.current(chatSessionId)
        } catch (error) {
          return
        }
        setChatReference({ id: chatSessionId, reference })
      }, [background, chatOpen, viewMode, chatSessionId, chatReference])

      const activeChatReference = !background && chatOpen && viewMode === 'plaza' && chatSessionId != null && chatReference != null
        ? chatReference.reference
        : null
      const chatOverlayActive = activeChatReference !== null
        && typeof SessionProvider === 'function' && typeof renderSlot === 'function'

      React.useEffect(() => {
        const root = chatLayerRef.current
        if (root == null || !chatOverlayActive) {
          if (root != null) root.style.removeProperty('--dsw-plaza-chat-composer-height')
          return undefined
        }
        const composer = root.querySelector('[data-conversation-region="composer"]')
        if (composer == null) {
          root.style.removeProperty('--dsw-plaza-chat-composer-height')
          return undefined
        }
        const update = () => {
          root.style.setProperty('--dsw-plaza-chat-composer-height', `${composer.getBoundingClientRect().height}px`)
        }
        update()
        if (typeof ResizeObserver !== 'function') {
          return () => { root.style.removeProperty('--dsw-plaza-chat-composer-height') }
        }
        const observer = new ResizeObserver(update)
        observer.observe(composer)
        return () => {
          observer.disconnect()
          root.style.removeProperty('--dsw-plaza-chat-composer-height')
        }
      }, [chatOverlayActive, activeChatReference, messagesCollapsed])

      React.useEffect(() => {
        if (!chatOverlayActive) return
        if (chatSessionSelectRef.current != null) {
          chatSessionSelectRef.current.focus()
        }
      }, [chatOverlayActive])

      React.useEffect(() => {
        if (chatWasOpenRef.current && !chatOpen && chatButtonRef.current != null) chatButtonRef.current.focus()
        chatWasOpenRef.current = chatOpen
      }, [chatOpen])

      const chatSessionOptions = React.useMemo(() => {
        const ids = sessionList != null && Array.isArray(sessionList.ids) ? sessionList.ids : []
        const options = []
        for (const id of ids) {
          const row = sessionList.byId != null ? sessionList.byId[id] : null
          if (row != null) options.push({ id, label: row.displayTitle || row.title || id })
        }
        if (chatSessionId != null && !options.some((option) => option.id === chatSessionId)) {
          options.unshift({ id: chatSessionId, label: chatSessionId })
        }
        return options
      }, [sessionList, chatSessionId])

      const selectChatSession = (nextId) => {
        if (typeof nextId !== 'string' || nextId === '' || nextId === chatSessionId) return
        if (typeof retainSessionRef.current !== 'function') return
        let reference
        try {
          reference = retainSessionRef.current(nextId)
        } catch (error) {
          return
        }
        setChatReference({ id: nextId, reference })
        setChatSessionChoice(nextId)
      }

      const toggleChat = () => {
        if (chatOpen) {
          setChatOpen(false)
          setMessagesCollapsed(false)
        } else {
          setChatOpen(true)
        }
      }

      // The record/status the active tab actually sees. When the loaded record
      // belongs to a different tab (e.g. right after switching tabs, before the
      // new tab's record arrives), present a null record and a 'loading' status
      // so dependent views don't fall back to a default/demo source.
      const record = tabRecord.tabId === displayActiveId ? tabRecord.record : null
      const status = tabRecord.tabId === displayActiveId ? tabRecord.status : 'loading'

      React.useEffect(() => {
        setFocusedId(null)
        setOpenDialog(false)
      }, [displayActiveId])

      React.useEffect(() => {
        if (api === null || displayActiveId === null) {
          setTabRecord({ tabId: null, status: 'idle', record: null })
          return
        }
        let cancelled = false
        setTabRecord({ tabId: displayActiveId, status: 'loading', record: null })
        api.getTab(displayActiveId)
          .then((result) => {
            if (!cancelled) { setTabRecord({ tabId: displayActiveId, status: 'ready', record: result.record ?? null }) }
          })
          .catch(() => { if (!cancelled) { setTabRecord({ tabId: displayActiveId, status: 'error', record: null }) } })
        return () => { cancelled = true }
      }, [api, displayActiveId])

      const registerCapture = React.useCallback((fn) => { captureRef.current = fn }, [])
      const registerSerialize = React.useCallback((fn) => { serializeRef.current = fn }, [])
      const registerOpenFile = React.useCallback((fn) => {
        openFileRef.current = typeof fn === 'function' ? fn : null
      }, [])

      const toggleSettings = () => {
        setOpenDialog(false)
        if (viewMode === 'settings') {
          setViewMode('plaza')
          return
        }
        setChatOpen(false)
        setMessagesCollapsed(false)
        setViewMode('settings')
      }

      const saveSetting = (key, value) => {
        const next = { ...settings, [key]: value }
        setSettings(next)
        if (api !== null) void api.putSettings(next).catch(() => undefined)
      }

      const takeSnapshot = () => {
        if (api === null || snapshotBusy || activeTab === null) return
        setSnapshotBusy(true)
        setNotice(null)
        const capture = typeof captureRef.current === 'function' ? captureRef.current : null
        const source = capture !== null
          ? Promise.resolve(capture())
          : Promise.resolve().then(() => {
              const canvas = canvasRef.current?.querySelector('canvas')
              if (canvas === null || canvas === undefined) throw new Error('No capturable canvas in the current view')
              return canvas.toDataURL('image/png')
            })
        source
          .then((dataUrl) => {
            if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
              throw new Error('The current view did not produce an image')
            }
            return api.saveSnapshot(dataUrl)
          })
          .then((result) => {
            setNotice({ kind: 'ok', text: `Snapshot saved to ${result.path}` })
            setSnapshotBusy(false)
          })
          .catch((error) => {
            setNotice({ kind: 'error', text: error instanceof Error ? error.message : String(error) })
            setSnapshotBusy(false)
          })
      }

      const saveConfig = () => {
        if (api === null || configBusy || activeTab === null) return
        setConfigBusy(true)
        setNotice(null)
        const serialize = typeof serializeRef.current === 'function' ? serializeRef.current : null
        const source = serialize !== null ? Promise.resolve(serialize()) : Promise.resolve(record)
        source
          .then((providerData) => {
            const config = {
              schemaVersion: 1,
              savedAt: new Date().toISOString(),
              providerId: activeTab.providerId,
              tabId: activeTab.id,
              tabLabel: resolveTabLabel(activeTab, providers),
              editor: { open: editorOpen, width: editorWidth },
              data: providerData ?? record,
            }
            return api.saveConfig({ path: configPath, config })
          })
          .then((result) => {
            setNotice({ kind: 'ok', text: `${en.configSaved} to ${result.path}` })
            setConfigBusy(false)
          })
          .catch((error) => {
            setNotice({ kind: 'error', text: `${en.configSaveError}: ${error instanceof Error ? error.message : String(error)}` })
            setConfigBusy(false)
          })
      }

      const onChange = (next) => {
        setTabRecord((prev) => ({ ...prev, record: next }))
        if (api !== null && displayActiveId !== null) void api.putTab(displayActiveId, next).catch(() => undefined)
      }

      const onResizePointerDown = (event) => {
        event.preventDefault()
        const startX = event.clientX
        const startWidth = editorWidth
        resizeRef.current = { startX, startWidth }
        const onMove = (move) => {
          if (resizeRef.current === null) return
          const dx = move.clientX - resizeRef.current.startX
          const next = Math.max(240, Math.min(720, resizeRef.current.startWidth - dx))
          setEditorWidth(next)
        }
        const onUp = () => {
          resizeRef.current = null
          window.removeEventListener('pointermove', onMove)
          window.removeEventListener('pointerup', onUp)
        }
        window.addEventListener('pointermove', onMove)
        window.addEventListener('pointerup', onUp)
      }

      if (api === null) {
        return h('div', { className: 'dsw-plaza-root' }, styles,
          h('div', { className: 'dsw-plaza-empty' },
            h('div', { className: 'dsw-plaza-empty-title' }, 'Plaza is not available'),
            h('div', { className: 'dsw-plaza-empty-body' }, 'The Plaza client service did not initialize.'),
          ),
        )
      }

      const headerActions = h(React.Fragment, null,
        h('button', {
          type: 'button',
          className: 'dsw-plaza-openbtn',
          'aria-label': en.openFile,
          title: en.openFile,
          disabled: activeTab === null || activeProvider === null || !activeProvider.openable || viewMode === 'settings',
          onClick: () => setOpenDialog(true),
        }, h(OpenIcon)),
        h('button', {
          type: 'button',
          className: 'dsw-plaza-iconbtn',
          'aria-label': en.snapshot,
          title: en.snapshot,
          disabled: snapshotBusy || activeTab === null || viewMode === 'settings',
          onClick: takeSnapshot,
        }, h(SnapshotIcon)),
        h('button', {
          type: 'button',
          className: cx('dsw-plaza-iconbtn', viewMode === 'settings' && 'dsw-plaza-iconbtn-active'),
          'aria-label': en.settings,
          'aria-pressed': viewMode === 'settings' ? 'true' : 'false',
          title: en.settings,
          onClick: toggleSettings,
        }, h(SettingsIcon)),
        h('button', {
          type: 'button', className: 'dsw-plaza-iconbtn',
          'aria-expanded': editorOpen ? 'true' : 'false',
          'aria-label': editorOpen ? en.fold : en.unfold,
          title: editorOpen ? en.fold : en.unfold,
          onClick: () => setEditorOpen((value) => !value),
        }, h(PanelToggleIcon, { open: editorOpen })),
      )

      return h('div', { className: cx('dsw-plaza-root', background && 'dsw-plaza-root-background') },
        styles,
        background && showChrome && headerActionsHost !== null
          ? ReactDOM.createPortal(headerActions, headerActionsHost)
          : null,
        !background && showChrome ? h('div', { className: 'dsw-plaza-header' },
          h('div', { className: 'dsw-plaza-title' }, en.title),
          h(PlazaTabBar),
          headerActions,
        ) : null,
        h('div', { className: 'dsw-plaza-body' },
          viewMode === 'settings'
            ? h(SettingsPage, {
                settings,
                onSave: saveSetting,
                onBack: () => setViewMode('plaza'),
              })
            : (!booted
                ? h('div', { className: 'dsw-plaza-empty' }, h('div', { className: 'dsw-plaza-empty-body' }, en.loading))
                : activeTab === null || activeProvider === null
                  ? h('div', { className: 'dsw-plaza-empty' },
                      providers.length === 0
                        ? h('div', { className: 'dsw-plaza-empty-title' }, en.noProvidersTitle)
                        : h('div', { className: 'dsw-plaza-empty-title' }, en.noTabsTitle),
                      h('div', { className: 'dsw-plaza-empty-body' }, providers.length === 0 ? en.noProvidersBody : en.noTabsBody))
                  : h('div', {
                      className: 'dsw-plaza-canvas',
                      ref: canvasRef,
                      inert: chatOverlayActive && !messagesCollapsed ? 'inert' : undefined,
                    },
                      h(activeProvider.canvas, {
                        key: activeTab.id,
                        record,
                        status,
                        onChange,
                        plaza: api,
                        providerId: activeTab.providerId,
                        registerCapture,
                        registerSerialize,
                        registerOpenFile,
                        onFocus: setFocusedId,
                        sessionId,
                      }))),
          chatOverlayActive
            ? h('div', {
                id: 'dsw-plaza-chat-layer',
                className: 'dsw-plaza-chat',
                role: 'region',
                'aria-label': en.chat,
                'data-messages-collapsed': messagesCollapsed ? 'true' : 'false',
                ref: chatLayerRef,
                style: { right: editorOpen ? `${editorWidth}px` : '0px' },
              },
                h(SessionProvider, { session: activeChatReference },
                  renderSlot('plaza.chat.conversation', {})),
                h('div', { className: 'dsw-plaza-chat-dock' },
                  h('label', { className: 'dsw-plaza-chat-session', title: en.chatSession },
                    h('span', { className: 'dsw-plaza-chat-session-label' }, en.chatSession),
                    h('select', {
                      ref: chatSessionSelectRef,
                      className: 'dsw-plaza-chat-session-select',
                      value: chatSessionId ?? '',
                      'aria-label': en.chatSession,
                      title: en.chatSession,
                      disabled: chatSessionOptions.length === 0,
                      onChange: (event) => selectChatSession(event.target.value),
                    }, chatSessionOptions.length === 0
                      ? h('option', { value: '' }, en.chatNoSession)
                      : chatSessionOptions.map((option) => h('option', { key: option.id, value: option.id }, option.label)))),
                  h('button', {
                    type: 'button',
                    className: 'dsw-plaza-chat-dock-btn',
                    title: messagesCollapsed ? en.chatShowScroll : en.chatHideScroll,
                    onClick: () => setMessagesCollapsed((value) => !value),
                  }, messagesCollapsed ? en.chatShowScroll : en.chatHideScroll)))
            : null,
          !background && viewMode === 'plaza'
            ? h('button', {
                type: 'button',
                ref: chatButtonRef,
                className: cx('dsw-plaza-composer-toggle', chatOpen && 'dsw-plaza-composer-toggle-active'),
                'aria-label': en.chatComposer,
                'aria-pressed': chatOpen ? 'true' : 'false',
                'aria-controls': 'dsw-plaza-chat-layer',
                title: chatOpen ? en.chatHideComposer : en.chatShowComposer,
                disabled: chatSessionId == null,
                onClick: toggleChat,
              }, h(ChatIcon))
            : null,
          viewMode === 'plaza'
            ? h('div', {
                className: cx('dsw-plaza-editor', !editorOpen && 'dsw-plaza-editor-folded'),
                style: { width: `${editorWidth}px`, display: showChrome ? undefined : 'none' },
                'aria-hidden': editorOpen ? 'false' : 'true',
                inert: editorOpen ? undefined : 'inert',
              },
                h('div', {
                  className: 'dsw-plaza-resizer',
                  role: 'separator',
                  'aria-orientation': 'vertical',
                  'aria-label': 'Resize editor width',
                  onPointerDown: onResizePointerDown,
                }),
                activeTab !== null && hideConfigSave
                  ? null
                  : h('div', { className: 'dsw-plaza-editor-head' },
                      activeTab === null
                        ? h('div', { className: 'dsw-plaza-editor-title' }, en.editor)
                        : h('div', { className: 'dsw-plaza-editor-head-col' },
                            h('div', { className: 'dsw-plaza-savecfg' },
                              h('input', {
                                type: 'text',
                                className: 'dsw-plaza-savecfg-input',
                                value: configPath,
                                placeholder: en.saveConfigPathPlaceholder,
                                title: en.saveConfigPathLabel,
                                'aria-label': en.saveConfigPathLabel,
                                spellCheck: false,
                                onChange: (event) => setConfigPath(event.target.value),
                              }),
                              h('button', {
                                type: 'button',
                                className: 'dsw-plaza-savecfg-btn',
                                title: en.browsePath,
                                onClick: () => setBrowserOpen((value) => !value),
                              }, en.browsePath),
                              h('button', {
                                type: 'button',
                                className: 'dsw-plaza-savecfg-save',
                                title: en.saveConfigTitle,
                                disabled: configBusy,
                                onClick: saveConfig,
                              }, en.saveConfig),
                            ),
                            browserOpen
                              ? h(PathBrowser, {
                                  sessionId,
                                  initial: configPath,
                                  onSelect: (dir) => { setConfigPath(dir); setBrowserOpen(false) },
                                  onClose: () => setBrowserOpen(false),
                                })
                              : null,
                          ),
                    ),
                h('div', { className: 'dsw-plaza-editor-body' },
                  activeTab === null || activeProvider === null
                    ? null
                    : h(activeProvider.editor, {
                        record,
                        status,
                        onChange,
                        plaza: api,
                        providerId: activeTab.providerId,
                        sessionId,
                        focusedId,
                        detailLanguage,
                        onDetailLanguageChange: setDetailLanguage,
                      })),
              )
            : null,
          notice !== null
            ? h('div', { className: cx('dsw-plaza-toast', notice.kind === 'error' && 'dsw-plaza-toast-error') }, notice.text)
            : null,
          openDialog
            ? h(FileOpenDialog, {
                sessionId,
                onOpen: async (path) => {
                  const opener = openFileRef.current
                  if (typeof opener !== 'function') throw new Error(en.openUnsupported)
                  await opener(path)
                },
                onClose: () => setOpenDialog(false),
              })
            : null,
        ),
      )
    }

    // =====================================================================
    // Built-in "Workbench" data view: pan/zoom canvas, searchable file picker,
    // and a selected-node detail panel. Ported from dsh-library's canvas.
    // =====================================================================
    const CANVAS_PROVIDER_ID = 'canvas'
    const CANVAS_MIN_SCALE = 0.05
    const CANVAS_MAX_SCALE = 32
    const IMAGE_EXT_RE = /\.(png|jpe?g|gif|webp|bmp|ico|avif)$/i
    const IMAGE_MIMES = {
      png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif',
      webp: 'image/webp', bmp: 'image/bmp', ico: 'image/x-icon', avif: 'image/avif',
    }
    const CARD_MODEL_KIND = 'artbook-cards'
    const CARD_BOX_WIDTH = 340
    const CARD_BOX_GAP = 40
    const CARD_COLUMNS = 6
    const CARD_HEADER_HEIGHT = 28
    const CARD_FOOTER_HEIGHT = 38

    function shellQuote(value) {
      return "'" + String(value).replace(/'/g, "'\\''") + "'"
    }
    /** Remove terminal color/control sequences before showing shell output in the UI. */
    function stripAnsi(value) {
      return String(value ?? '').replace(/\u001b\[[0-?]*[ -/]*[@-~]/g, '')
    }
    function basename(path) {
      const parts = String(path).split('/')
      return parts[parts.length - 1] || path
    }
    function genId() {
      return 'plaza-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10)
    }
    function joinAbs(dir, name) {
      return dir.endsWith('/') ? dir + name : dir + '/' + name
    }
    function parentDir(path) {
      const trimmed = String(path).replace(/\/+$/, '')
      const idx = trimmed.lastIndexOf('/')
      return idx <= 0 ? '/' : trimmed.slice(0, idx)
    }
    function relativeToDir(base, path) {
      const root = String(base ?? '').replace(/\/+$/, '')
      const target = String(path ?? '')
      if (root === '') return target
      const prefix = root + '/'
      return target.startsWith(prefix) ? target.slice(prefix.length) : target
    }
    function clampScale(s) {
      return Math.min(CANVAS_MAX_SCALE, Math.max(CANVAS_MIN_SCALE, s))
    }
    function imageMimeFor(name) {
      const m = /\.([a-z0-9]+)$/i.exec(String(name || ''))
      return (m != null && IMAGE_MIMES[m[1].toLowerCase()]) || 'application/octet-stream'
    }
    function isTypingTarget(target) {
      if (target == null) return false
      if (target.isContentEditable === true) return true
      if (typeof target.closest === 'function' && target.closest('[contenteditable="true"]') != null) return true
      const tag = target.tagName
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
    }
    function globEscape(value) {
      return String(value ?? '').replace(/[\\*?[\]]/g, '\\$&')
    }

    // ---- Card-model albums (pocr / docs/CARD_MODEL.md) ----
    function isCardModelDoc(doc) {
      return doc !== null && typeof doc === 'object'
        && doc.kind === CARD_MODEL_KIND
        && Array.isArray(doc.cards)
    }

    /** Resolve a path relative to a directory, normalising `.` and `..`. */
    function resolveFromDir(dir, relative) {
      const rel = String(relative ?? '')
      if (rel.startsWith('/')) return rel
      const base = String(dir ?? '').replace(/\/+$/, '')
      const parts = (base + '/' + rel).split('/')
      const out = []
      for (const part of parts) {
        if (part === '' || part === '.') continue
        if (part === '..') { if (out.length > 0) out.pop(); continue }
        out.push(part)
      }
      return '/' + out.join('/')
    }

    function cardDedupeKey(albumPath, cardId) {
      return String(albumPath ?? '') + '\0' + String(cardId ?? '')
    }

    function cardBoxHeight(box) {
      const width = Number(box?.imageWidth)
      const height = Number(box?.imageHeight)
      const w = Number.isFinite(width) && width > 0 ? width : 1
      const h = Number.isFinite(height) && height > 0 ? height : 1.6 * w
      return CARD_HEADER_HEIGHT + CARD_BOX_WIDTH * (h / w) + CARD_FOOTER_HEIGHT
    }

    /**
     * Turn a card-model album into board boxes. Each card becomes an isolated
     * box carrying a reference to its source album; the image and OCR geometry
     * stay in cards.json (authoritative), so the tab record only stores layout.
     */
    function layoutNewCardBoxes(doc, albumPath, existingCards, startX, startY) {
      const cards = Array.isArray(doc?.cards) ? doc.cards : []
      const existing = Array.isArray(existingCards) ? existingCards : []
      const seen = new Set(existing.map((box) => cardDedupeKey(box?.albumPath, box?.cardId)))
      const additions = []
      let col = 0
      let rowY = startY
      let rowHeight = 0
      for (const card of cards) {
        if (card === null || typeof card !== 'object' || typeof card.id !== 'string' || card.id === '') continue
        const key = cardDedupeKey(albumPath, card.id)
        if (seen.has(key)) continue
        seen.add(key)
        const image = card.image !== null && typeof card.image === 'object' ? card.image : {}
        const box = {
          id: genId(),
          albumPath,
          cardId: card.id,
          page: Number.isFinite(card.page) ? card.page : null,
          classification: typeof card.classification === 'string' ? card.classification : null,
          imagePath: typeof image.path === 'string' ? image.path : null,
          imageWidth: Number.isFinite(image.width) && image.width > 0 ? image.width : null,
          imageHeight: Number.isFinite(image.height) && image.height > 0 ? image.height : null,
          x: startX + col * (CARD_BOX_WIDTH + CARD_BOX_GAP),
          y: rowY,
          scale: 1,
        }
        additions.push(box)
        const height = cardBoxHeight(box)
        if (height > rowHeight) rowHeight = height
        col += 1
        if (col >= CARD_COLUMNS) {
          col = 0
          rowY += rowHeight + CARD_BOX_GAP
          rowHeight = 0
        }
      }
      return additions
    }

    /** Where the next album import starts, avoiding existing card boxes. */
    function nextCardImportOrigin(existingCards) {
      const cards = Array.isArray(existingCards) ? existingCards : []
      let maxX = -Infinity
      let minY = Infinity
      for (const box of cards) {
        if (!Number.isFinite(box?.x) || !Number.isFinite(box?.y)) continue
        if (box.x > maxX) maxX = box.x
        if (box.y < minY) minY = box.y
      }
      if (!Number.isFinite(maxX) || !Number.isFinite(minY)) return { x: 60, y: 60 }
      return { x: maxX + CARD_BOX_WIDTH + CARD_BOX_GAP, y: minY }
    }

    /**
     * If an album's card ids changed (for example page cards replaced by
     * picture cards), treat the re-import as a reload: drop the old boxes for
     * that album so stale ids cannot linger with "card not found" errors.
     * An unchanged album keeps its existing boxes and positions.
     */
    function prepareCardImport(doc, albumPath, existingCards) {
      const cards = Array.isArray(existingCards) ? existingCards : []
      const existing = cards.filter((box) => box?.albumPath === albumPath)
      if (existing.length === 0) return { cards, replaced: false }
      const nextIds = new Set(
        (Array.isArray(doc?.cards) ? doc.cards : [])
          .map((card) => card?.id)
          .filter((id) => typeof id === 'string' && id !== ''),
      )
      const byId = new Map(
        (Array.isArray(doc?.cards) ? doc.cards : [])
          .filter((card) => card !== null && typeof card === 'object' && typeof card.id === 'string')
          .map((card) => [card.id, card]),
      )
      const same = existing.length === nextIds.size && existing.every((box) => {
        const card = byId.get(box.cardId)
        if (card === undefined) return false
        const image = card.image !== null && typeof card.image === 'object' ? card.image : {}
        const imagePath = typeof image.path === 'string' ? image.path : null
        const imageWidth = Number.isFinite(image.width) && image.width > 0 ? image.width : null
        const imageHeight = Number.isFinite(image.height) && image.height > 0 ? image.height : null
        const classification = typeof card.classification === 'string' ? card.classification : null
        return box.imagePath === imagePath
          && box.imageWidth === imageWidth
          && box.imageHeight === imageHeight
          && box.classification === classification
      })
      if (same) return { cards, replaced: false }
      const positioned = existing.filter((box) => Number.isFinite(box?.x) && Number.isFinite(box?.y))
      const origin = positioned.length > 0
        ? {
            x: Math.min(...positioned.map((box) => box.x)),
            y: Math.min(...positioned.map((box) => box.y)),
          }
        : null
      return { cards: cards.filter((box) => box?.albumPath !== albumPath), replaced: true, origin }
    }

    async function readWorkspaceText(sessionId, path) {
      const controller = new AbortController()
      const result = await remote.workspaceFiles.readBytes(sessionId, path, {}, controller.signal)
      if (!result.ok) {
        throw new Error((result.error && result.error.message) || 'could not read file')
      }
      return new TextDecoder('utf-8', { fatal: false }).decode(result.value.data)
    }

    const albumCache = new Map()
    function loadCardAlbum(sessionId, albumPath, options = {}) {
      const key = String(sessionId ?? '') + '\0' + String(albumPath ?? '')
      if (options.fresh === true) albumCache.delete(key)
      const cached = albumCache.get(key)
      if (cached !== undefined) return cached
      const promise = readWorkspaceText(sessionId, albumPath)
        .then((text) => {
          const doc = JSON.parse(text)
          if (!isCardModelDoc(doc)) throw new Error('not a card model album')
          return doc
        })
        .catch((error) => {
          albumCache.delete(key)
          throw error
        })
      albumCache.set(key, promise)
      return promise
    }

    function useCardAlbum(sessionId, albumPath) {
      const [state, setState] = React.useState({ status: 'idle', doc: null, error: null })
      React.useEffect(() => {
        if (sessionId == null || albumPath == null || albumPath === '' || remote == null) {
          setState({ status: 'idle', doc: null, error: null })
          return undefined
        }
        let cancelled = false
        setState({ status: 'loading', doc: null, error: null })
        loadCardAlbum(sessionId, albumPath).then(
          (doc) => { if (!cancelled) setState({ status: 'ready', doc, error: null }) },
          (error) => { if (!cancelled) setState({ status: 'error', doc: null, error }) },
        )
        return () => { cancelled = true }
      }, [sessionId, albumPath])
      return state
    }

    function axisPct(value, total) {
      if (!(total > 0)) return '0%'
      const n = Math.min(100, Math.max(0, (value / total) * 100))
      return n + '%'
    }

    function zoneName(zone) {
      return (zone === 'top' || zone === 'bottom' || zone === 'left' || zone === 'right' || zone === 'center')
        ? zone
        : 'center'
    }

    function renderCardAnnotations(card, imageWidth, imageHeight) {
      const children = []
      const blocks = Array.isArray(card?.text_blocks) ? card.text_blocks : []
      for (let i = 0; i < blocks.length; i += 1) {
        const block = blocks[i]
        if (block === null || typeof block !== 'object' || !Array.isArray(block.bbox_px) || block.bbox_px.length !== 4) continue
        const [x0, y0, x1, y1] = block.bbox_px.map(Number)
        if (![x0, y0, x1, y1].every(Number.isFinite) || x1 <= x0 || y1 <= y0) continue
        children.push(h('div', {
          key: 'block:' + (block.id ?? i),
          className: cx('dsw-plaza-card-block', 'dsw-plaza-card-block-' + zoneName(block.zone)),
          style: {
            left: axisPct(x0, imageWidth),
            top: axisPct(y0, imageHeight),
            width: axisPct(x1 - x0, imageWidth),
            height: axisPct(y1 - y0, imageHeight),
          },
          title: typeof block.text === 'string' ? block.text : '',
        }, typeof block.text === 'string' ? block.text : ''))
      }
      const pictures = Array.isArray(card?.pictures) ? card.pictures : []
      for (let i = 0; i < pictures.length; i += 1) {
        const picture = pictures[i]
        if (picture === null || typeof picture !== 'object' || !Array.isArray(picture.bbox_px) || picture.bbox_px.length !== 4) continue
        const [x0, y0, x1, y1] = picture.bbox_px.map(Number)
        if (![x0, y0, x1, y1].every(Number.isFinite) || x1 <= x0 || y1 <= y0) continue
        const label = typeof picture.label === 'string' && picture.label !== '' ? picture.label : 'picture'
        children.push(h('div', {
          key: 'picture:' + (picture.id ?? i),
          className: cx('dsw-plaza-card-picture', picture.mode === 'sam2' && 'dsw-plaza-card-picture-sam2'),
          style: {
            left: axisPct(x0, imageWidth),
            top: axisPct(y0, imageHeight),
            width: axisPct(x1 - x0, imageWidth),
            height: axisPct(y1 - y0, imageHeight),
          },
          title: label + (typeof picture.text === 'string' && picture.text !== '' ? ': ' + picture.text : ''),
        }, h('span', { className: 'dsw-plaza-card-picture-label' }, label)))
      }
      return children.length > 0 ? h('div', { className: 'dsw-plaza-card-overlays' }, children) : null
    }

    // ---- Terminal shell (directory listing via ls) ----
    let shellSession = null
    let shellHandle = null
    let shellIterator = null
    let shellInfoId = null
    let shellSeq = 0
    let shellQueue = Promise.resolve()

    function readShellOutput(iterator, marker, timeoutMs) {
      return new Promise((resolve, reject) => {
        let buffer = ''
        let settled = false
        let timer
        const settle = (fn, value) => { if (settled) return; settled = true; clearTimeout(timer); fn(value) }
        timer = setTimeout(() => { settle(reject, new Error('shell timed out')) }, timeoutMs)
        ;(async () => {
          try {
            for (;;) {
              const { value, done } = await iterator.next()
              if (done) { settle(resolve, buffer); return }
              if (settled) return
              if (value != null && value.type === 'output' && typeof value.data === 'string') {
                buffer += value.data
                if (buffer.indexOf(marker) >= 0) { settle(resolve, buffer); return }
              }
            }
          } catch (error) { settle(reject, error) }
        })()
      })
    }

    async function ensureShell(sessionId) {
      if (shellIterator != null && shellSession === sessionId) return shellIterator
      await closeShell()
      const created = await remote.terminal.create(sessionId, { id: 'plaza-shell-' + genId(), cols: 120, rows: 30 }, undefined)
      if (!created.ok) throw new Error((created.error && created.error.message) || 'could not start shell')
      if (created.value.state !== 'running') throw new Error(created.value.error || 'shell failed to start')
      shellSession = sessionId
      shellInfoId = created.value.id
      shellHandle = remote.terminal.attach(sessionId, created.value.id, undefined)
      shellIterator = shellHandle[Symbol.asyncIterator]()
      shellSeq = 0
      return shellIterator
    }

    async function closeShell() {
      if (shellHandle == null) return
      try { await remote.terminal.close(shellSession, shellInfoId) } catch { /* noop */ }
      if (typeof shellHandle.dispose === 'function') { try { shellHandle.dispose() } catch { /* noop */ } }
      shellHandle = null; shellIterator = null; shellSession = null; shellInfoId = null
    }

    function runShell(sessionId, command) {
      const run = shellQueue.then(async () => {
        const iterator = await ensureShell(sessionId)
        const s = 'S' + Math.random().toString(36).slice(2)
        const e = 'E' + Math.random().toString(36).slice(2)
        const hs = Math.ceil(s.length / 2)
        const he = Math.ceil(e.length / 2)
        const full = 'printf "' + s.slice(0, hs) + '" ; printf "' + s.slice(hs) + '" ; '
          + command + ' ; printf "' + e.slice(0, he) + '" ; printf "' + e.slice(he) + '"\n'
        shellHandle.send({ type: 'write', sequence: ++shellSeq, data: full })
        const output = await readShellOutput(iterator, e, 15000)
        const si = output.indexOf(s)
        const ei = output.indexOf(e, si >= 0 ? si : 0)
        if (si < 0 || ei < 0) return ''
        return stripAnsi(output.slice(si + s.length, ei))
      })
      shellQueue = run.catch(() => {})
      return run
    }

    // ---- Current (mounted) session ----
    function useCurrentSession() {
      return React.useSyncExternalStore(
        (listener) => (sidebarRight == null ? (() => {}) : sidebarRight.mounted.subscribe(listener)),
        () => (sidebarRight == null ? undefined : sidebarRight.mounted.getSnapshot()),
      )
    }

    // ---- Last working directory (localStorage, best-effort) ----
    const CWD_KEY = 'dsh-plaza.lastCwd'
    function readLastCwd() {
      try {
        const value = window.localStorage.getItem(CWD_KEY)
        return (typeof value === 'string' && value.length > 0) ? value : null
      } catch { return null }
    }
    function writeLastCwd(path) {
      try { if (typeof path === 'string' && path.length > 0) window.localStorage.setItem(CWD_KEY, path) } catch { /* noop */ }
    }

    // ---- Read one file's bytes ----
    function useFileText(sessionId, path) {
      const [state, setState] = React.useState({ status: 'idle', text: '', data: null, absolutePath: null })
      React.useEffect(() => {
        if (path == null || remote == null || sessionId == null) {
          setState({ status: 'idle', text: '', data: null, absolutePath: null })
          return undefined
        }
        let cancelled = false
        const controller = new AbortController()
        setState({ status: 'loading', text: '', data: null, absolutePath: null })
        remote.workspaceFiles.readBytes(sessionId, path, {}, controller.signal)
          .then((result) => {
            if (cancelled) return
            if (!result.ok) { setState({ status: 'error', text: '', data: null, absolutePath: null }); return }
            const data = result.value.data
            let text = ''
            try { text = new TextDecoder('utf-8', { fatal: false }).decode(data) }
            catch { setState({ status: 'error', text: '', data: null, absolutePath: null }); return }
            setState({ status: 'ready', text, data, absolutePath: result.value.absolutePath })
          })
          .catch(() => { if (!cancelled) setState({ status: 'error', text: '', data: null, absolutePath: null }) })
        return () => { cancelled = true; controller.abort() }
      }, [sessionId, path])
      return state
    }

    // ---- Blob URL for image previews ----
    function useObjectUrl(data, mime) {
      const [url, setUrl] = React.useState(null)
      React.useEffect(() => {
        if (data == null || mime == null) { setUrl(null); return undefined }
        let objectUrl = null
        try { objectUrl = URL.createObjectURL(new Blob([data], { type: mime })) } catch { setUrl(null); return undefined }
        setUrl(objectUrl)
        return () => { URL.revokeObjectURL(objectUrl) }
      }, [data, mime])
      return url
    }

    // ---- Searchable file explorer (opened from the top-bar Open button) ----
    function FileOpenDialog({ sessionId, onOpen, onClose }) {
      const [cwd, setCwd] = React.useState(null)
      const [homePath, setHomePath] = React.useState(null)
      const [entries, setEntries] = React.useState({ status: 'loading', dirs: [], files: [] })
      const [query, setQuery] = React.useState('')
      const [search, setSearch] = React.useState({ status: 'idle', files: [], message: null })
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState(null)
      const mounted = React.useRef(true)
      const restoredRef = React.useRef(false)
      const dialogRef = React.useRef(null)
      const searchRef = React.useRef(null)

      React.useEffect(() => {
        mounted.current = true
        ;(async () => {
          if (sessionId == null || remote == null) return
          try {
            const home = (await runShell(sessionId, 'echo "$HOME"')).trim()
            if (!mounted.current) return
            const homeDir = home || '/'
            const saved = readLastCwd()
            setHomePath(homeDir)
            restoredRef.current = saved != null
            setCwd(saved != null ? saved : homeDir)
          } catch (error) {
            if (mounted.current) setEntries({ status: 'error', dirs: [], files: [], message: (error && error.message) || String(error) })
          }
        })()
        return () => { mounted.current = false }
      }, [sessionId])

      React.useEffect(() => { if (cwd != null) writeLastCwd(cwd) }, [cwd])

      React.useEffect(() => {
        if (cwd == null || sessionId == null || remote == null) return undefined
        let cancelled = false
        setEntries({ status: 'loading', dirs: [], files: [] })
        runShell(sessionId, 'command ls -1p --color=never -- ' + shellQuote(cwd))
          .then((out) => {
            if (cancelled) return
            restoredRef.current = false
            const dirs = []
            const files = []
            for (const raw of out.split('\n')) {
              const line = raw.trim()
              if (line === '' || line === '.' || line === '..') continue
              if (line.endsWith('/')) {
                const name = line.slice(0, -1)
                if (name !== '') dirs.push({ name, path: joinAbs(cwd, name) })
              } else {
                files.push({ name: line, path: joinAbs(cwd, line) })
              }
            }
            dirs.sort((a, b) => a.name.localeCompare(b.name))
            files.sort((a, b) => a.name.localeCompare(b.name))
            setEntries({ status: 'ready', dirs, files })
          })
          .catch((error) => {
            if (cancelled) return
            if (restoredRef.current && homePath != null && cwd !== homePath) {
              restoredRef.current = false
              setCwd(homePath)
            } else {
              setEntries({ status: 'error', dirs: [], files: [], message: (error && error.message) || String(error) })
            }
          })
        return () => { cancelled = true }
      }, [cwd, sessionId, homePath])

      React.useEffect(() => {
        const term = query.trim()
        if (term === '') {
          setSearch({ status: 'idle', files: [], message: null })
          return undefined
        }
        if (cwd == null || sessionId == null || remote == null) return undefined
        let cancelled = false
        setSearch({ status: 'loading', files: [], message: null })
        const timer = setTimeout(() => {
          const pattern = '*' + globEscape(term) + '*'
          const command = 'timeout 12s find ' + shellQuote(cwd)
            + ' -maxdepth 8 \\( -type d \\( -name .git -o -name node_modules -o -name .venv'
            + ' -o -name .cache -o -name __pycache__ -o -name models \\) -prune \\)'
            + ' -o -type f -iname ' + shellQuote(pattern) + ' -print 2>/dev/null'
            + ' | sort'
            + ' | head -n 200'
          runShell(sessionId, command)
            .then((out) => {
              if (cancelled) return
              const files = out.split('\n')
                .map((line) => line.trim())
                .filter((path) => path !== '')
                .map((path) => ({ path, name: basename(path) }))
              setSearch({
                status: 'ready',
                files,
                message: files.length >= 200 ? en.openResultLimit : null,
              })
            })
            .catch((error) => {
              if (cancelled) return
              setSearch({ status: 'error', files: [], message: (error && error.message) || String(error) })
            })
        }, 250)
        return () => { cancelled = true; clearTimeout(timer) }
      }, [query, cwd, sessionId])

      React.useEffect(() => {
        const previous = typeof document !== 'undefined' ? document.activeElement : null
        if (searchRef.current != null) {
          try { searchRef.current.focus() } catch { /* noop */ }
        }
        return () => {
          if (previous != null && typeof previous.focus === 'function' && previous.isConnected !== false) {
            try { previous.focus() } catch { /* noop */ }
          }
        }
      }, [])

      React.useEffect(() => {
        const onKey = (event) => {
          if (event.key === 'Escape') {
            onClose()
            return
          }
          if (event.key !== 'Tab') return
          const root = dialogRef.current
          if (root == null) return
          const focusable = Array.from(root.querySelectorAll(
            'button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])',
          )).filter((element) => element.offsetParent !== null)
          if (focusable.length === 0) {
            event.preventDefault()
            return
          }
          const first = focusable[0]
          const last = focusable[focusable.length - 1]
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [onClose])

      const choose = async (path) => {
        if (busy) return
        setBusy(true)
        setError(null)
        try {
          await onOpen(path)
          setBusy(false)
          onClose()
        } catch (caught) {
          setBusy(false)
          setError(caught != null && caught.message ? caught.message : String(caught))
        }
      }

      const goUp = () => { if (cwd != null) setCwd(parentDir(cwd)) }
      const goHome = () => { if (homePath != null) setCwd(homePath) }
      const term = query.trim()
      const selected = search.files

      let listBody
      if (term !== '') {
        listBody = search.status === 'loading'
          ? h('div', { className: 'dsw-plaza-tree-note' }, en.openSearching)
          : search.status === 'error'
            ? h('div', { className: 'dsw-plaza-tree-note' }, en.fileDirError + (search.message != null ? ': ' + search.message : ''))
            : selected.length === 0
              ? h('div', { className: 'dsw-plaza-tree-note' }, en.openNoMatch)
              : h('div', null,
                  search.message != null
                    ? h('div', { className: 'dsw-plaza-tree-note' }, search.message)
                    : null,
                  selected.map((file) => h('button', {
                    type: 'button', key: file.path, className: 'dsw-plaza-tree-row', title: file.path,
                    disabled: busy, onClick: () => { void choose(file.path) },
                  },
                    h('span', { className: 'dsw-plaza-tree-caret', 'aria-hidden': true }, ' '),
                    h('span', null, relativeToDir(cwd, file.path)))))
      } else if (entries.status === 'loading') {
        listBody = h('div', { className: 'dsw-plaza-tree-note' }, '…')
      } else if (entries.status === 'error') {
        listBody = h('div', { className: 'dsw-plaza-tree-note' }, en.fileDirError + (entries.message != null ? ': ' + entries.message : ''))
      } else {
        listBody = h('div', null,
          entries.files.some((file) => file.name === 'cards.json')
            ? h('div', { className: 'dsw-plaza-tree-note' }, en.cardHint)
            : null,
          entries.dirs.map((dir) => h('button', {
            type: 'button', key: dir.path, className: 'dsw-plaza-tree-row', onClick: () => setCwd(dir.path),
          },
            h('span', { className: 'dsw-plaza-tree-caret', 'aria-hidden': true }, '▸'),
            h('span', null, dir.name))),
          entries.files.map((file) => h('button', {
            type: 'button', key: file.path, className: 'dsw-plaza-tree-row', title: file.path,
            disabled: busy, onClick: () => { void choose(file.path) },
          },
            h('span', { className: 'dsw-plaza-tree-caret', 'aria-hidden': true }, ' '),
            h('span', null, file.name))),
          entries.dirs.length === 0 && entries.files.length === 0
            ? h('div', { className: 'dsw-plaza-tree-note' }, en.fileEmptyDir)
            : null)
      }

      return h('div', {
        className: 'dsw-plaza-modal-backdrop',
        onPointerDown: (event) => { if (event.target === event.currentTarget) onClose() },
      },
        h('div', {
          className: 'dsw-plaza-open-dialog',
          ref: dialogRef,
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': en.openFile,
        },
          h('div', { className: 'dsw-plaza-open-head' },
            h('div', { className: 'dsw-plaza-open-title' }, en.openFile),
            h('button', {
              type: 'button', className: 'dsw-plaza-iconbtn', title: en.browserClose,
              'aria-label': en.browserClose, onClick: onClose,
            }, '×')),
          h('div', { className: 'dsw-plaza-open-searchrow' },
            h('input', {
              ref: searchRef,
              type: 'search',
              className: 'dsw-plaza-open-search',
              value: query,
              placeholder: en.openSearchPlaceholder,
              'aria-label': en.openSearchPlaceholder,
              spellCheck: false,
              onChange: (event) => setQuery(event.target.value),
            })),
          busy
            ? h('div', { className: 'dsw-plaza-tree-note', role: 'status' }, en.openOpening)
            : null,
          error != null
            ? h('div', { className: 'dsw-plaza-card-notice dsw-plaza-card-notice-error' }, error)
            : null,
          sessionId == null
            ? h('div', { className: 'dsw-plaza-tree-note' }, en.fileNoSession)
            : h('div', { className: 'dsw-plaza-fs' },
                h('div', { className: 'dsw-plaza-fs-toolbar' },
                  h('button', { type: 'button', className: 'dsw-plaza-fs-btn', onClick: goUp, title: en.fileUp, 'aria-label': en.fileUp }, '↑'),
                  h('button', { type: 'button', className: 'dsw-plaza-fs-btn', onClick: goHome, title: en.fileHome, 'aria-label': en.fileHome }, '⌂'),
                  h('span', { className: 'dsw-plaza-fs-path', title: cwd ?? '' }, cwd ?? '')),
                h('div', { className: 'dsw-plaza-fs-list', 'aria-live': 'polite' }, listBody))))
    }

    // ---- Directory picker for the configuration save path ----
    function PathBrowser({ sessionId, initial, onSelect, onClose }) {
      const [cwd, setCwd] = React.useState(initial || '/')
      const [homePath, setHomePath] = React.useState(null)
      const [entries, setEntries] = React.useState({ status: 'loading', dirs: [] })
      const mounted = React.useRef(true)

      React.useEffect(() => {
        mounted.current = true
        if (sessionId == null || remote == null) return () => { mounted.current = false }
        ;(async () => {
          try {
            const home = (await runShell(sessionId, 'echo "$HOME"')).trim()
            if (!mounted.current) return
            setHomePath(home || '/')
            if (initial == null || initial === '') setCwd(home || '/')
          } catch { /* keep the current cwd */ }
        })()
        return () => { mounted.current = false }
      }, [sessionId])

      React.useEffect(() => {
        if (cwd == null || sessionId == null || remote == null) return
        let cancelled = false
        setEntries({ status: 'loading', dirs: [] })
        runShell(sessionId, 'command ls -1p --color=never -- ' + shellQuote(cwd))
          .then((out) => {
            if (cancelled) return
            const dirs = []
            for (const raw of out.split('\n')) {
              const line = raw.trim()
              if (line === '' || line === '.' || line === '..' || !line.endsWith('/')) continue
              const name = line.slice(0, -1)
              dirs.push({ name, path: joinAbs(cwd, name) })
            }
            dirs.sort((a, b) => a.name.localeCompare(b.name))
            setEntries({ status: 'ready', dirs })
          })
          .catch(() => { if (!cancelled) setEntries({ status: 'error', dirs: [] }) })
        return () => { cancelled = true }
      }, [cwd, sessionId])

      const goUp = () => { if (cwd != null) setCwd(parentDir(cwd)) }
      const goHome = () => { if (homePath != null) setCwd(homePath) }

      if (sessionId == null) {
        return h('div', { className: 'dsw-plaza-picker' },
          h('div', { className: 'dsw-plaza-tree-note' }, en.fileNoSession))
      }

      return h('div', { className: 'dsw-plaza-picker' },
        h('div', { className: 'dsw-plaza-fs-toolbar' },
          h('button', { type: 'button', className: 'dsw-plaza-fs-btn', onClick: goUp, title: en.fileUp, 'aria-label': en.fileUp }, '↑'),
          h('button', { type: 'button', className: 'dsw-plaza-fs-btn', onClick: goHome, title: en.fileHome, 'aria-label': en.fileHome }, '⌂'),
          h('span', { className: 'dsw-plaza-fs-path', title: cwd ?? '' }, cwd ?? '')),
        h('div', { className: 'dsw-plaza-fs-list' },
          entries.status === 'loading'
            ? h('div', { className: 'dsw-plaza-tree-note' }, '…')
            : entries.status === 'error'
              ? h('div', { className: 'dsw-plaza-tree-note' }, en.browserError)
              : entries.dirs.length === 0
                ? h('div', { className: 'dsw-plaza-tree-note' }, en.browserEmpty)
                : entries.dirs.map((d) => h('button', { type: 'button', key: d.path, className: 'dsw-plaza-tree-row', onClick: () => setCwd(d.path) },
                    h('span', { className: 'dsw-plaza-tree-caret', 'aria-hidden': true }, '▸'),
                    h('span', null, d.name)))),
        h('div', { className: 'dsw-plaza-picker-foot' },
          h('button', { type: 'button', className: 'dsw-plaza-savecfg-save', onClick: () => onSelect(cwd ?? '/') }, en.browserUseFolder),
          h('button', { type: 'button', className: 'dsw-plaza-savecfg-btn', title: en.browserClose, onClick: onClose }, '×')))
    }

    // ---- PureRef-style infinite pan/zoom board (multiple images) ----
    function makeImage(path, index) {
      const col = index % 6
      const row = Math.floor(index / 6)
      return { id: genId(), path, name: basename(path), x: 60 + col * 48, y: 60 + row * 48, scale: 1 }
    }
    function recordImages(record) {
      if (Array.isArray(record?.images)) return record.images
      if (typeof record?.selectedPath === 'string' && record.selectedPath !== '') {
        return [{
          id: 'legacy',
          path: record.selectedPath,
          name: basename(record.selectedPath),
          x: 0,
          y: 0,
          scale: 1,
        }]
      }
      return []
    }

    function BoardImage({ image, sessionId, selected }) {
      const file = useFileText(sessionId, image.path)
      const url = useObjectUrl(file.data, imageMimeFor(image.path))
      const ready = file.status === 'ready' && url != null
      return h(ready ? 'img' : 'div', {
        className: cx('dsw-plaza-board-img', !ready && 'dsw-plaza-board-img-loading', selected && 'dsw-plaza-board-img-selected'),
        'data-image-id': image.id,
        ...(ready ? { src: url, alt: image.name, draggable: false } : {}),
        style: { transform: 'translate(' + image.x + 'px,' + image.y + 'px) scale(' + image.scale + ')' },
      }, ready ? null : image.name)
    }

    /**
     * One card-model page rendered as an isolated box on the board: page image
     * + OCR text-block boxes anchored by their card-model geometry, dashed
     * sub-picture boxes, and a caption footer. The box stores only its album
     * reference and layout; cards.json remains the source of truth.
     */
    function CardBox({ cardBox, sessionId, selected, showAnnotations, onSelect, onDeleteCard, onNotice }) {
      const [textOpen, setTextOpen] = React.useState(false)
      const [menuOpen, setMenuOpen] = React.useState(false)
      const [menuPos, setMenuPos] = React.useState(null)
      const menuRef = React.useRef(null)
      const menuButtonRef = React.useRef(null)
      const menuId = React.useId()
      const album = useCardAlbum(sessionId, cardBox.albumPath)
      const card = cardBox !== null && album.status === 'ready' && album.doc != null && Array.isArray(album.doc.cards)
        ? (album.doc.cards.find((item) => item !== null && typeof item === 'object' && item.id === cardBox.cardId) ?? null)
        : null
      const relativeImage = card !== null && card.image !== null && typeof card.image === 'object'
        && typeof card.image.path === 'string' && card.image.path !== ''
        ? card.image.path
        : null
      const imagePath = relativeImage != null
        ? resolveFromDir(parentDir(cardBox.albumPath), relativeImage)
        : null
      const file = useFileText(sessionId, imagePath)
      const url = useObjectUrl(file.data, imagePath != null ? imageMimeFor(imagePath) : null)
      const ready = file.status === 'ready' && url != null

      const width = Number.isFinite(card?.image?.width) && card.image.width > 0
        ? card.image.width
        : (Number.isFinite(cardBox.imageWidth) && cardBox.imageWidth > 0 ? cardBox.imageWidth : 1280)
      const height = Number.isFinite(card?.image?.height) && card.image.height > 0
        ? card.image.height
        : (Number.isFinite(cardBox.imageHeight) && cardBox.imageHeight > 0 ? cardBox.imageHeight : 1585)
      const page = Number.isFinite(card?.page) ? card.page : cardBox.page
      const text = card !== null && typeof card.text === 'string' ? card.text : ''

      let stageNote = null
      if (!ready) {
        if (album.status === 'error') stageNote = en.cardAlbumError + (album.error != null && album.error.message ? ': ' + album.error.message : '')
        else if (album.status === 'ready' && card === null) stageNote = en.cardNotFound
        else if (relativeImage == null && album.status === 'ready') stageNote = en.cardNoImage
        else if (file.status === 'error') stageNote = en.cardLoadError
        else stageNote = en.loading
      }

      const titleText = cardBox.cardId + (page != null ? ' [page' + page + ']' : '')

      const closeMenu = (restoreFocus = false) => {
        setMenuOpen(false)
        if (restoreFocus && menuButtonRef.current !== null) menuButtonRef.current.focus({ preventScroll: true })
      }

      React.useEffect(() => {
        if (!menuOpen) return undefined
        const menu = menuRef.current
        if (menu !== null) {
          const first = menu.querySelector('[role="menuitem"]')
          if (first !== null) first.focus()
        }
        const onDown = (event) => {
          if (menuRef.current !== null && menuRef.current.contains(event.target)) return
          if (menuButtonRef.current !== null && menuButtonRef.current.contains(event.target)) return
          setMenuOpen(false)
        }
        const onKey = (event) => {
          if (event.key !== 'Escape') return
          event.preventDefault()
          closeMenu(true)
        }
        const close = () => closeMenu(true)
        document.addEventListener('pointerdown', onDown, true)
        window.addEventListener('keydown', onKey)
        window.addEventListener('resize', close)
        window.addEventListener('wheel', close, { capture: true, passive: true })
        window.addEventListener('scroll', close, true)
        return () => {
          document.removeEventListener('pointerdown', onDown, true)
          window.removeEventListener('keydown', onKey)
          window.removeEventListener('resize', close)
          window.removeEventListener('wheel', close, true)
          window.removeEventListener('scroll', close, true)
        }
      }, [menuOpen])

      React.useLayoutEffect(() => {
        if (!menuOpen || menuPos === null) return
        const menu = menuRef.current
        if (menu === null) return
        const rect = menu.getBoundingClientRect()
        let nextTop = menuPos.top
        let nextRight = menuPos.right
        if (rect.bottom > window.innerHeight - 8) nextTop -= rect.bottom - (window.innerHeight - 8)
        if (rect.top < 8) nextTop += 8 - rect.top
        if (rect.left < 8) nextRight -= 8 - rect.left
        if (rect.right > window.innerWidth - 8) nextRight += rect.right - (window.innerWidth - 8)
        if (nextTop !== menuPos.top || nextRight !== menuPos.right) {
          setMenuPos({ top: nextTop, right: nextRight })
        }
      }, [menuOpen, menuPos])

      const toggleMenu = (event) => {
        event.preventDefault()
        event.stopPropagation()
        if (menuOpen) {
          closeMenu()
          return
        }
        const button = menuButtonRef.current
        if (button === null) return
        const rect = button.getBoundingClientRect()
        const estimatedHeight = 120
        const below = rect.bottom + 6
        const top = below + estimatedHeight > window.innerHeight - 8
          ? Math.max(8, rect.top - 6 - estimatedHeight)
          : below
        setMenuPos({ top, right: Math.max(8, window.innerWidth - rect.right) })
        setMenuOpen(true)
      }

      const copyValue = (value, successMessage) => {
        closeMenu(true)
        if (typeof navigator === 'undefined' || navigator.clipboard == null || typeof navigator.clipboard.writeText !== 'function') {
          if (typeof onNotice === 'function') onNotice(en.copyFailed, true)
          return
        }
        navigator.clipboard.writeText(value)
          .then(() => { if (typeof onNotice === 'function') onNotice(successMessage) })
          .catch(() => { if (typeof onNotice === 'function') onNotice(en.copyFailed, true) })
      }

      const deleteCard = () => {
        closeMenu()
        if (typeof onDeleteCard === 'function') onDeleteCard(cardBox.id)
      }

      const handleMenuKeyDown = (event) => {
        event.stopPropagation()
        const menu = menuRef.current
        if (menu === null) return
        const items = Array.from(menu.querySelectorAll('[role="menuitem"]'))
        if (event.key === 'Escape' || event.key === 'Tab') {
          event.preventDefault()
          closeMenu(true)
          return
        }
        if (items.length === 0) return
        const current = items.indexOf(document.activeElement)
        if (event.key === 'ArrowDown') {
          event.preventDefault()
          items[current < 0 ? 0 : (current + 1) % items.length].focus()
        } else if (event.key === 'ArrowUp') {
          event.preventDefault()
          items[current < 0 ? items.length - 1 : (current - 1 + items.length) % items.length].focus()
        } else if (event.key === 'Home') {
          event.preventDefault()
          items[0].focus()
        } else if (event.key === 'End') {
          event.preventDefault()
          items[items.length - 1].focus()
        }
      }

      return h('div', {
        className: cx('dsw-plaza-card', selected && 'dsw-plaza-card-selected', textOpen && 'dsw-plaza-card-expanded'),
        'data-card-id': cardBox.id,
        style: {
          width: CARD_BOX_WIDTH + 'px',
          transform: 'translate(' + cardBox.x + 'px,' + cardBox.y + 'px) scale(' + (Number.isFinite(cardBox.scale) ? cardBox.scale : 1) + ')',
        },
      },
        h('div', { className: 'dsw-plaza-card-head' },
          h('span', { className: 'dsw-plaza-card-title', title: titleText },
            h('span', { className: 'dsw-plaza-card-id' }, cardBox.cardId),
            page != null ? h('span', { className: 'dsw-plaza-card-provenance' }, ' [page' + page + ']') : null),
          h('button', {
            type: 'button',
            ref: menuButtonRef,
            className: 'dsw-plaza-card-menu-btn',
            'aria-label': en.cardActions,
            'aria-haspopup': 'menu',
            'aria-expanded': menuOpen ? 'true' : 'false',
            'aria-controls': menuId,
            title: en.cardActions,
            onPointerDown: (event) => event.stopPropagation(),
            onClick: toggleMenu,
          }, h('span', { 'aria-hidden': true }, '···'))),
        h('div', { className: 'dsw-plaza-card-stage', style: { aspectRatio: width + ' / ' + height } },
          ready
            ? h('img', { className: 'dsw-plaza-card-img', src: url, alt: cardBox.cardId, draggable: false })
            : h('div', { className: 'dsw-plaza-card-stage-note' }, stageNote),
          showAnnotations && card !== null ? renderCardAnnotations(card, width, height) : null),
        h('div', {
          className: cx('dsw-plaza-card-foot', textOpen && 'is-open'),
          onPointerDown: (event) => { if (textOpen && event.button === 0) event.stopPropagation() },
        },
          text !== ''
            ? h('button', {
                type: 'button',
                className: 'dsw-plaza-card-foot-toggle',
                'aria-expanded': textOpen,
                'aria-label': textOpen ? en.cardTextHide : en.cardTextShow,
                title: textOpen ? en.cardTextHide : en.cardTextShow,
                onPointerDown: (event) => { if (event.button === 0) event.stopPropagation() },
                onClick: (event) => {
                  if (typeof onSelect === 'function') onSelect(cardBox.id, event)
                  if (!(event.shiftKey || event.ctrlKey || event.metaKey)) setTextOpen((value) => !value)
                },
                },
                h('span', { className: 'dsw-plaza-card-foot-caret', 'aria-hidden': true }, textOpen ? '▾' : '▸'),
                h('span', { className: 'dsw-plaza-card-foot-text' }, text))
            : h('div', { className: 'dsw-plaza-card-foot-empty' }, card !== null ? en.cardNoText : '')),
        menuOpen && menuPos !== null
          ? ReactDOM.createPortal(
              h('div', {
                id: menuId,
                className: 'dsw-plaza-menu dsw-plaza-card-menu',
                role: 'menu',
                'aria-label': en.cardActions,
                ref: menuRef,
                tabIndex: -1,
                style: { position: 'fixed', top: `${menuPos.top}px`, right: `${menuPos.right}px` },
                onKeyDown: handleMenuKeyDown,
                onPointerDown: (event) => event.stopPropagation(),
                onClick: (event) => event.stopPropagation(),
              },
                h('button', {
                  type: 'button',
                  role: 'menuitem',
                  className: 'dsw-plaza-menu-item',
                  onClick: () => copyValue(cardBox.cardId, en.cardIdCopied),
                }, en.copyCardId),
                text !== ''
                  ? h('button', {
                      type: 'button',
                      role: 'menuitem',
                      className: 'dsw-plaza-menu-item',
                      onClick: () => copyValue(text, en.cardTextCopied),
                    }, en.copyCardText)
                  : null,
                h('div', { className: 'dsw-plaza-menu-sep', role: 'separator' }),
                h('button', {
                  type: 'button',
                  role: 'menuitem',
                  className: 'dsw-plaza-menu-item dsw-plaza-menu-item-danger',
                  onClick: deleteCard,
                }, en.deleteCard)),
              document.body)
          : null)
    }

    // ---- Workbench selected-node detail panel (the right-side panel body) ----
    function DetailRow({ label, value }) {
      if (value === null || value === undefined || value === '') return null
      return h('div', { className: 'dsw-plaza-detail-row' },
        h('div', { className: 'dsw-plaza-detail-label' }, label),
        h('div', { className: 'dsw-plaza-detail-value' }, value))
    }

    function CollapsibleDetailSection({ title, children }) {
      const [open, setOpen] = React.useState(true)
      return h('div', { className: 'dsw-plaza-detail-section' },
        h('button', {
          type: 'button',
          className: 'dsw-plaza-detail-disclosure',
          'aria-expanded': open ? 'true' : 'false',
          onClick: () => setOpen((value) => !value),
        },
          h('span', { className: 'dsw-plaza-detail-disclosure-caret', 'aria-hidden': true }, open ? '▾' : '▸'),
          title),
        open ? h('div', { className: 'dsw-plaza-detail-disclosure-body' }, children) : null)
    }

    function PureRefDetails({ record, sessionId, focusedId, detailLanguage, onDetailLanguageChange }) {
      const cards = Array.isArray(record?.cards) ? record.cards : []
      const images = recordImages(record)
      const cardBox = cards.find((item) => item !== null && typeof item === 'object' && item.id === focusedId) ?? null
      const image = images.find((item) => item !== null && typeof item === 'object' && item.id === focusedId) ?? null
      const albumPath = cardBox !== null && typeof cardBox.albumPath === 'string' ? cardBox.albumPath : null
      const album = useCardAlbum(sessionId, albumPath)
      const card = cardBox !== null && album.status === 'ready' && album.doc != null && Array.isArray(album.doc.cards)
        ? (album.doc.cards.find((item) => item !== null && typeof item === 'object' && item.id === cardBox.cardId) ?? null)
        : null

      let imagePath = null
      if (image !== null && typeof image.path === 'string') {
        imagePath = image.path
      } else if (card !== null && card.image !== null && typeof card.image === 'object' && typeof card.image.path === 'string') {
        imagePath = resolveFromDir(parentDir(albumPath), card.image.path)
      } else if (cardBox !== null && typeof cardBox.imagePath === 'string') {
        imagePath = resolveFromDir(parentDir(albumPath), cardBox.imagePath)
      }
      const file = useFileText(sessionId, imagePath)
      const url = useObjectUrl(file.data, imagePath != null ? imageMimeFor(imagePath) : null)
      const preview = file.status === 'ready' && url != null
        ? h('img', {
            className: 'dsw-plaza-detail-preview',
            src: url,
            alt: image !== null ? image.name : (cardBox !== null ? cardBox.cardId : 'preview'),
            draggable: false,
          })
        : imagePath != null
          ? h('div', { className: 'dsw-plaza-detail-preview-note' },
              file.status === 'error' ? en.cardLoadError : file.status === 'idle' ? en.cardNoImage : en.loading)
          : null

      if (focusedId == null) {
        return h('div', { className: 'dsw-plaza-detail' },
          h('div', { className: 'dsw-plaza-detail-heading' }, en.detailTitle),
          h('div', { className: 'dsw-plaza-detail-note' }, en.detailSelect))
      }
      if (image === null && cardBox === null) {
        return h('div', { className: 'dsw-plaza-detail' },
          h('div', { className: 'dsw-plaza-detail-heading' }, en.detailTitle),
          h('div', { className: 'dsw-plaza-detail-note' }, en.detailNotFound))
      }
      if (image !== null) {
        return h('div', { className: 'dsw-plaza-detail' },
          h('div', { className: 'dsw-plaza-detail-heading' }, en.detailImage),
          preview !== null ? h('div', { className: 'dsw-plaza-detail-section' }, preview) : null,
          h(CollapsibleDetailSection, { title: en.detailMetadata },
            h(DetailRow, { label: en.detailType, value: en.detailImage }),
            h(DetailRow, { label: en.detailName, value: image.name }),
            h(DetailRow, { label: en.detailPath, value: image.path }),
            h(DetailRow, { label: en.detailPosition, value: `${image.x}, ${image.y}` }),
            h(DetailRow, { label: en.detailScale, value: String(image.scale ?? 1) })))
      }

      const classification = card !== null ? card.classification : cardBox.classification
      const page = card !== null ? card.page : cardBox.page
      const relativeImage = card !== null && card.image !== null && typeof card.image === 'object'
        ? card.image.path
        : cardBox.imagePath
      const imageWidth = card !== null && card.image !== null && typeof card.image === 'object'
        ? card.image.width
        : cardBox.imageWidth
      const imageHeight = card !== null && card.image !== null && typeof card.image === 'object'
        ? card.image.height
        : cardBox.imageHeight
      const language = DETAIL_LANGUAGES.some((item) => item.value === detailLanguage)
        ? detailLanguage
        : DETAIL_DEFAULT_LANGUAGE
      const translations = card !== null && card.translations !== null && typeof card.translations === 'object'
        ? card.translations
        : null
      let shownText = ''
      let showText = false
      let textNote = ''
      if (card === null) {
        if (album.status === 'error') textNote = en.cardAlbumError
        else if (album.status === 'ready') textNote = en.cardNotFound
        else textNote = en.loading
      } else {
        const candidate = translations != null && typeof translations[language] === 'string'
          ? translations[language]
          : null
        const translated = candidate !== null && candidate.trim() !== '' ? candidate : null
        if (translated === null) {
          textNote = en.detailLanguageUnavailable
        } else {
          shownText = translated
          showText = true
        }
      }

      return h('div', { className: 'dsw-plaza-detail' },
        h('div', { className: 'dsw-plaza-detail-heading' }, en.detailCard),
        preview !== null ? h('div', { className: 'dsw-plaza-detail-section' }, preview) : null,
        h(CollapsibleDetailSection, { title: en.detailMetadata },
          h(DetailRow, { label: en.detailType, value: en.detailCard }),
          h(DetailRow, { label: en.detailId, value: cardBox.cardId }),
          h(DetailRow, { label: en.detailPage, value: page != null ? String(page) : null }),
          h(DetailRow, { label: en.detailClassification, value: classification }),
          h(DetailRow, { label: en.detailAlbum, value: albumPath }),
          h(DetailRow, { label: en.detailPath, value: relativeImage }),
          h(DetailRow, {
            label: en.detailImageSize,
            value: Number.isFinite(imageWidth) && Number.isFinite(imageHeight) ? `${imageWidth} × ${imageHeight}` : null,
          }),
          h(DetailRow, { label: en.detailLabel, value: card?.label ?? null }),
          h(DetailRow, { label: en.detailMode, value: card?.mode ?? null }),
          h(DetailRow, { label: en.detailScore, value: card?.score != null ? String(card.score) : null }),
          h(DetailRow, { label: en.detailSamScore, value: card?.sam_score != null ? String(card.sam_score) : null }),
          h(DetailRow, { label: en.detailSourcePage, value: card?.source_page ?? null }),
          h(DetailRow, {
            label: en.detailBBox,
            value: Array.isArray(card?.bbox_px) ? card.bbox_px.join(', ') : null,
          }),
          h(DetailRow, { label: en.detailPosition, value: `${cardBox.x}, ${cardBox.y}` }),
          h(DetailRow, { label: en.detailScale, value: String(cardBox.scale ?? 1) })),
        h('div', { className: 'dsw-plaza-detail-section' },
          h('div', { className: 'dsw-plaza-detail-texthead' },
            h('div', { className: 'dsw-plaza-detail-title' }, en.detailText),
            h('select', {
              className: 'dsw-plaza-detail-langselect',
              value: language,
              'aria-label': en.detailLanguage,
              title: en.detailLanguage,
              onChange: (event) => {
                if (typeof onDetailLanguageChange === 'function') onDetailLanguageChange(event.target.value)
              },
            }, DETAIL_LANGUAGES.map((item) => h('option', { key: item.value, value: item.value }, item.label)))),
          h('div', { 'aria-live': 'polite' },
            showText
              ? h('div', { className: 'dsw-plaza-detail-text' }, shownText)
              : h('div', { className: 'dsw-plaza-detail-note' }, textNote))))
    }

    function InfiniteCanvasView({
      record, status, sessionId, onChange, registerSerialize, registerOpenFile, onFocus,
    }) {
      const viewportRef = React.useRef(null)
      const [view, setView] = React.useState({ scale: 1, ox: 0, oy: 0 })
      const viewRef = React.useRef(view)
      const [selectedId, setSelectedId] = React.useState(null)
      const [selectedIds, setSelectedIds] = React.useState([])
      const [drag, setDrag] = React.useState(null)
      const dragRef = React.useRef(null)
      const [marquee, setMarquee] = React.useState(null)
      const [showAnnotations, setShowAnnotations] = React.useState(true)
      const [boardNotice, setBoardNotice] = React.useState(null)
      const noticeTimerRef = React.useRef(null)
      const recordRef = React.useRef(record)
      recordRef.current = record

      const images = recordImages(record)
      const cards = Array.isArray(record?.cards) ? record.cards : []
      const selectedIdSet = new Set(selectedIds)

      const commit = (next) => { viewRef.current = next; setView(next) }
      const clearSelection = () => {
        setSelectedIds([])
        setSelectedId(null)
      }

      const toggleSelection = (id) => {
        if (selectedIds.includes(id)) {
          const next = selectedIds.filter((item) => item !== id)
          setSelectedIds(next)
          if (selectedId === id) setSelectedId(next[next.length - 1] ?? null)
        } else {
          setSelectedIds([...selectedIds, id])
          setSelectedId(id)
        }
      }

      const basePositions = (ids) => {
        const bases = {}
        for (const id of ids) {
          const image = images.find((item) => item.id === id)
          if (image != null) { bases[id] = { x: image.x, y: image.y }; continue }
          const card = cards.find((item) => item.id === id)
          if (card != null) bases[id] = { x: card.x, y: card.y }
        }
        return bases
      }

      const showBoardNotice = (text, error = false) => {
        setBoardNotice({ text, error })
        if (noticeTimerRef.current != null) clearTimeout(noticeTimerRef.current)
        noticeTimerRef.current = setTimeout(() => {
          noticeTimerRef.current = null
          setBoardNotice(null)
        }, 4000)
      }
      React.useEffect(() => () => {
        if (noticeTimerRef.current != null) clearTimeout(noticeTimerRef.current)
      }, [])
      React.useEffect(() => {
        if (typeof onFocus === 'function') onFocus(selectedId)
      }, [selectedId, onFocus])
      React.useEffect(() => {
        if (typeof onFocus !== 'function') return undefined
        return () => onFocus(null)
      }, [onFocus])

      // Restore the persisted viewport (zoom/pan) once the tab's record is ready.
      const restoredRef = React.useRef(false)
      React.useEffect(() => {
        if (status !== 'ready' || restoredRef.current) return
        restoredRef.current = true
        const saved = record?.view
        if (saved !== null && typeof saved === 'object'
          && Number.isFinite(saved.scale) && Number.isFinite(saved.ox) && Number.isFinite(saved.oy)) {
          const next = { scale: clampScale(saved.scale), ox: saved.ox, oy: saved.oy }
          viewRef.current = next
          setView(next)
        }
      }, [status, record])

      // Persist the viewport (debounced) so it survives a page reload.
      React.useEffect(() => {
        if (status !== 'ready') return
        const timer = setTimeout(() => {
          if (typeof onChange === 'function') onChange({ ...(recordRef.current ?? {}), view: viewRef.current })
        }, 400)
        return () => clearTimeout(timer)
      }, [view, status])

      // Expose the current configuration (images + card boxes + viewport
      // zoom/pan) to Plaza's "Save configuration" button.
      const serializeRef = React.useRef(null)
      serializeRef.current = () => ({ images, cards, view: viewRef.current })
      React.useEffect(() => {
        if (typeof registerSerialize !== 'function') return
        registerSerialize(() => serializeRef.current())
        return () => registerSerialize(null)
      }, [registerSerialize])

      // File-opener for Plaza's top-bar Open button. Uses the same import
      // rules as drag/drop: cards.json reloads/extends the board; images are
      // placed near the visible viewport centre (leaving room for the editor).
      const revealPoint = (x, y) => {
        const vp = viewportRef.current
        if (vp == null) return
        commit({ scale: 1, ox: vp.clientWidth * 0.35 - x, oy: vp.clientHeight * 0.3 - y })
      }
      const openFileRef = React.useRef(null)
      openFileRef.current = async (path) => {
        const latest = recordRef.current ?? {}
        if (/\.json$/i.test(path)) {
          let doc
          try {
            doc = await loadCardAlbum(sessionId, path, { fresh: true })
          } catch (error) {
            const message = error != null && error.message === 'not a card model album'
              ? en.cardImportNotAlbum
              : en.cardImportError + (error != null && error.message ? ': ' + error.message : '')
            throw new Error(message)
          }
          const existingCards = Array.isArray(latest.cards) ? latest.cards : []
          const prepared = prepareCardImport(doc, path, existingCards)
          const origin = prepared.origin ?? nextCardImportOrigin(prepared.cards)
          const additions = layoutNewCardBoxes(doc, path, prepared.cards, origin.x, origin.y)
          clearSelection()
          if (additions.length === 0) {
            if (prepared.replaced) {
              onChange({ ...latest, cards: prepared.cards })
              showBoardNotice(`${en.cardImportReloaded} (${basename(path)})`)
            } else {
              showBoardNotice(en.cardImportNone)
            }
            return
          }
          onChange({ ...latest, cards: [...prepared.cards, ...additions] })
          revealPoint(origin.x, origin.y)
          showBoardNotice(`${additions.length} ${prepared.replaced ? en.cardImportReloaded : en.cardImportDone} (${basename(path)})`)
          return
        }
        if (!IMAGE_EXT_RE.test(path)) {
          throw new Error(en.openUnsupportedFile + ': ' + basename(path))
        }
        const currentImages = Array.isArray(latest.images) ? latest.images : []
        const vp = viewportRef.current
        let x = 60
        let y = 60
        if (vp != null) {
          const v = viewRef.current
          x = (vp.clientWidth * 0.35 - v.ox) / v.scale
          y = (vp.clientHeight * 0.3 - v.oy) / v.scale
        } else {
          const fallback = makeImage(path, currentImages.length)
          x = fallback.x
          y = fallback.y
        }
        clearSelection()
        onChange({ ...latest, images: [...currentImages, { id: genId(), path, name: basename(path), x, y, scale: 1 }] })
        showBoardNotice(`${en.imageAdded} (${basename(path)})`)
      }
      React.useEffect(() => {
        if (typeof registerOpenFile !== 'function') return undefined
        registerOpenFile((path) => openFileRef.current(path))
        return () => registerOpenFile(null)
      }, [registerOpenFile])

      const deleteSelected = () => {
        if (selectedIds.length === 0) return
        const ids = new Set(selectedIds)
        const nextImages = images.filter((img) => !ids.has(img.id))
        const nextCards = cards.filter((card) => !ids.has(card.id))
        onChange({ ...(recordRef.current ?? {}), images: nextImages, cards: nextCards })
        clearSelection()
      }

      const deleteCard = (cardId) => {
        const current = recordRef.current ?? {}
        const currentCards = Array.isArray(current.cards) ? current.cards : []
        onChange({
          ...current,
          images: recordImages(current),
          cards: currentCards.filter((card) => card.id !== cardId),
        })
        const remaining = selectedIds.filter((id) => id !== cardId)
        if (remaining.length !== selectedIds.length) setSelectedIds(remaining)
        setSelectedId((prev) => (prev === cardId ? (remaining[remaining.length - 1] ?? null) : prev))
      }

      // Wheel zoom (non-passive so preventDefault stops page zoom).
      React.useEffect(() => {
        const vp = viewportRef.current
        if (vp == null) return undefined
        const onWheel = (event) => {
          if (event.target != null && typeof event.target.closest === 'function'
            && event.target.closest('.dsw-plaza-card-foot.is-open') != null) return
          event.preventDefault()
          const rect = vp.getBoundingClientRect()
          const cx = event.clientX - rect.left
          const cy = event.clientY - rect.top
          const v = viewRef.current
          let delta = event.deltaY
          if (event.deltaMode === 1) delta *= 33.33
          else if (event.deltaMode === 2) delta *= 300
          const scale = clampScale(v.scale * Math.exp(-delta * 0.002))
          const wx = (cx - v.ox) / v.scale
          const wy = (cy - v.oy) / v.scale
          commit({ ...v, scale, ox: cx - wx * scale, oy: cy - wy * scale })
        }
        vp.addEventListener('wheel', onWheel, { passive: false })
        return () => vp.removeEventListener('wheel', onWheel)
      }, [])

      // Delete / Backspace removes every selected image/card box.
      React.useEffect(() => {
        if (selectedIds.length === 0) return
        const onKey = (event) => {
          if (isTypingTarget(event.target)) return
          if (event.target != null && typeof event.target.closest === 'function'
            && event.target.closest('.dsw-plaza-open-dialog') != null) return
          if (event.key === 'Delete' || event.key === 'Backspace') {
            event.preventDefault()
            deleteSelected()
          }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [selectedIds, images, cards])

      const onPointerDown = (event) => {
        if (event.target != null && typeof event.target.closest === 'function' && event.target.closest('.dsw-plaza-board-toolbar') != null) return
        const vp = viewportRef.current
        if (event.button === 2) {
          event.preventDefault()
          if (vp == null) return
          dragRef.current = {
            mode: 'marquee',
            sx: event.clientX,
            sy: event.clientY,
            boardRect: vp.getBoundingClientRect(),
            additive: event.shiftKey || event.ctrlKey || event.metaKey,
            baseSelection: selectedIds,
            moved: false,
          }
          if (typeof vp.setPointerCapture === 'function') vp.setPointerCapture(event.pointerId)
          return
        }
        if (event.button !== 0) return
        const targetEl = typeof event.target.closest === 'function' ? event.target.closest('[data-image-id],[data-card-id]') : null
        const itemId = targetEl != null
          ? (targetEl.getAttribute('data-image-id') || targetEl.getAttribute('data-card-id'))
          : null
        const item = itemId == null
          ? null
          : (images.find((img) => img.id === itemId) ?? cards.find((card) => card.id === itemId) ?? null)
        if (item != null) {
          const additive = event.shiftKey || event.ctrlKey || event.metaKey
          if (additive) {
            toggleSelection(itemId)
            return
          }
          const nextSelection = selectedIdSet.has(itemId) ? selectedIds : [itemId]
          if (!selectedIdSet.has(itemId)) setSelectedIds([itemId])
          setSelectedId(itemId)
          dragRef.current = {
            mode: 'items',
            sx: event.clientX,
            sy: event.clientY,
            view: { ...viewRef.current },
            ids: nextSelection,
            bases: basePositions(nextSelection),
            live: null,
          }
        } else {
          dragRef.current = {
            mode: 'pan',
            sx: event.clientX,
            sy: event.clientY,
            view: { ...viewRef.current },
            moved: false,
          }
        }
        if (vp != null && typeof vp.setPointerCapture === 'function') vp.setPointerCapture(event.pointerId)
      }

      const onPointerMove = (event) => {
        const d = dragRef.current
        if (d == null) return
        const dx = event.clientX - d.sx
        const dy = event.clientY - d.sy
        if (d.mode === 'pan') {
          if (!d.moved && Math.abs(dx) + Math.abs(dy) > 3) d.moved = true
          commit({ ...d.view, ox: d.view.ox + dx, oy: d.view.oy + dy })
          return
        }
        if (d.mode === 'items') {
          const positions = {}
          for (const id of d.ids) {
            const base = d.bases[id]
            if (base != null) positions[id] = { x: base.x + dx / d.view.scale, y: base.y + dy / d.view.scale }
          }
          d.live = positions
          setDrag(positions)
          return
        }
        if (d.mode === 'marquee') {
          if (!d.moved && Math.abs(dx) + Math.abs(dy) < 4) return
          d.moved = true
          const b = d.boardRect
          const left = Math.min(d.sx, event.clientX) - b.left
          const top = Math.min(d.sy, event.clientY) - b.top
          const right = Math.max(d.sx, event.clientX) - b.left
          const bottom = Math.max(d.sy, event.clientY) - b.top
          setMarquee({ x: left, y: top, width: Math.max(0, right - left), height: Math.max(0, bottom - top) })
          const vp = viewportRef.current
          if (vp == null) return
          const hits = []
          vp.querySelectorAll('[data-image-id],[data-card-id]').forEach((el) => {
            const r = el.getBoundingClientRect()
            if (r.right < b.left + left || r.left > b.left + right
              || r.bottom < b.top + top || r.top > b.top + bottom) return
            const id = el.getAttribute('data-image-id') || el.getAttribute('data-card-id')
            if (id != null) hits.push(id)
          })
          const nextSelection = d.additive ? [...new Set([...d.baseSelection, ...hits])] : hits
          setSelectedIds(nextSelection)
          setSelectedId((prev) => (prev != null && nextSelection.includes(prev)
            ? prev
            : (nextSelection[nextSelection.length - 1] ?? null)))
        }
      }

      const endDrag = (event) => {
        const d = dragRef.current
        dragRef.current = null
        if (d == null) return
        if (d.mode === 'pan' && event != null && event.type === 'pointerup' && !d.moved) clearSelection()
        if (d.mode === 'items' && d.live != null) {
          const moved = d.live
          onChange({
            ...(recordRef.current ?? {}),
            images: images.map((img) => (moved[img.id] != null ? { ...img, x: moved[img.id].x, y: moved[img.id].y } : img)),
            cards: cards.map((card) => (moved[card.id] != null ? { ...card, x: moved[card.id].x, y: moved[card.id].y } : card)),
          })
        }
        if (d.mode === 'marquee') setMarquee(null)
        setDrag(null)
      }

      const zoomBy = (factor) => {
        const vp = viewportRef.current
        if (vp == null) return
        const v = viewRef.current
        const cx = vp.clientWidth / 2
        const cy = vp.clientHeight / 2
        const scale = clampScale(v.scale * factor)
        const wx = (cx - v.ox) / v.scale
        const wy = (cy - v.oy) / v.scale
        commit({ ...v, scale, ox: cx - wx * scale, oy: cy - wy * scale })
      }

      const resetView = () => commit({ scale: 1, ox: 0, oy: 0 })

      const onDragOver = (event) => { event.preventDefault(); event.dataTransfer.dropEffect = 'copy' }
      const onDrop = async (event) => {
        event.preventDefault()
        const path = event.dataTransfer.getData('text/plain')
        if (path === '') return
        const rect = viewportRef.current.getBoundingClientRect()
        const v = viewRef.current
        const wx = (event.clientX - rect.left - v.ox) / v.scale
        const wy = (event.clientY - rect.top - v.oy) / v.scale
        if (/\.json$/i.test(path)) {
          try {
            const doc = await loadCardAlbum(sessionId, path, { fresh: true })
            const latest = recordRef.current ?? {}
            const existingCards = Array.isArray(latest.cards) ? latest.cards : []
            const prepared = prepareCardImport(doc, path, existingCards)
            const additions = layoutNewCardBoxes(doc, path, prepared.cards, wx, wy)
            if (additions.length === 0) {
              if (prepared.replaced) {
                onChange({ ...latest, cards: prepared.cards })
                showBoardNotice(`${en.cardImportReloaded} (${basename(path)})`)
              } else {
                showBoardNotice(en.cardImportNone)
              }
              return
            }
            onChange({ ...latest, cards: [...prepared.cards, ...additions] })
            showBoardNotice(`${additions.length} ${prepared.replaced ? en.cardImportReloaded : en.cardImportDone} (${basename(path)})`)
          } catch (error) {
            const message = error != null && error.message === 'not a card model album'
              ? en.cardImportNotAlbum
              : en.cardImportError + (error != null && error.message ? ': ' + error.message : '')
            showBoardNotice(message, true)
          }
          return
        }
        const latest = recordRef.current ?? {}
        const currentImages = Array.isArray(latest.images) ? latest.images : []
        onChange({ ...latest, images: [...currentImages, { id: genId(), path, name: basename(path), x: wx, y: wy, scale: 1 }] })
      }

      if (images.length === 0 && cards.length === 0) {
        return h('div', { className: 'dsw-plaza-board', ref: viewportRef, onDragOver, onDrop },
          boardNotice != null
            ? h('div', { className: cx('dsw-plaza-board-notice', boardNotice.error && 'dsw-plaza-board-notice-error') }, boardNotice.text)
            : null,
          h('div', { className: 'dsw-plaza-empty' },
            h('div', { className: 'dsw-plaza-empty-body' }, en.canvasEmpty)))
      }

      return h('div', {
        className: 'dsw-plaza-board',
        ref: viewportRef,
        onPointerDown,
        onPointerMove,
        onPointerUp: endDrag,
        onPointerCancel: endDrag,
        onPointerLeave: endDrag,
        onContextMenu: (event) => event.preventDefault(),
        onDragOver,
        onDrop,
      },
        h('div', { className: 'dsw-plaza-board-world', style: { transform: 'translate(' + view.ox + 'px,' + view.oy + 'px) scale(' + view.scale + ')' } },
          images.map((img) => h(BoardImage, {
            key: img.id,
            image: drag != null && drag[img.id] != null ? { ...img, x: drag[img.id].x, y: drag[img.id].y } : img,
            sessionId,
            selected: selectedIdSet.has(img.id),
          })),
          cards.map((card) => h(CardBox, {
            key: card.id,
            cardBox: drag != null && drag[card.id] != null ? { ...card, x: drag[card.id].x, y: drag[card.id].y } : card,
            sessionId,
            selected: selectedIdSet.has(card.id),
            showAnnotations,
            onSelect: (id, event) => {
              const additive = event != null && (event.shiftKey || event.ctrlKey || event.metaKey)
              if (additive) {
                toggleSelection(id)
                return
              }
              if (!selectedIdSet.has(id)) setSelectedIds([card.id])
              setSelectedId(card.id)
            },
            onDeleteCard: deleteCard,
            onNotice: showBoardNotice,
          }))),
        marquee != null
          ? h('div', {
              className: 'dsw-plaza-marquee',
              style: { left: marquee.x + 'px', top: marquee.y + 'px', width: marquee.width + 'px', height: marquee.height + 'px' },
            })
          : null,
        boardNotice != null
          ? h('div', { className: cx('dsw-plaza-board-notice', boardNotice.error && 'dsw-plaza-board-notice-error') }, boardNotice.text)
          : null,
        h('div', { className: 'dsw-plaza-board-hint' }, en.canvasHint),
        h('div', { className: 'dsw-plaza-board-toolbar' },
          h('button', { type: 'button', className: 'dsw-plaza-board-btn', title: en.zoomOut, 'aria-label': en.zoomOut, onClick: () => zoomBy(1 / 1.25) }, '−'),
          h('button', { type: 'button', className: 'dsw-plaza-board-pct', title: en.fitToView, 'aria-label': en.fitToView, onClick: resetView }, Math.round(view.scale * 100) + '%'),
          h('button', { type: 'button', className: 'dsw-plaza-board-btn', title: en.zoomIn, 'aria-label': en.zoomIn, onClick: () => zoomBy(1.25) }, '+'),
          cards.some((card) => card?.classification !== 'picture')
            ? h('button', {
                type: 'button',
                className: cx('dsw-plaza-board-btn', showAnnotations && 'dsw-plaza-board-btn-active'),
                title: showAnnotations ? en.cardAnnotationsHide : en.cardAnnotationsShow,
                'aria-label': showAnnotations ? en.cardAnnotationsHide : en.cardAnnotationsShow,
                'aria-pressed': showAnnotations,
                onClick: () => setShowAnnotations((value) => !value),
              }, 'T')
            : null,
          h('button', { type: 'button', className: 'dsw-plaza-board-btn', title: en.deleteImage, 'aria-label': en.deleteImage, disabled: selectedIds.length === 0, onClick: deleteSelected }, '🗑')))
    }

    // ---- Chat-session integration ---------------------------------------
    // Plaza's tab strip rides in the Conversation View tab row while the full
    // Plaza workspace sits behind the chat content. The tab store is the single
    // source of truth for both views.
    function PlazaViewTabs() {
      return h(React.Fragment, null, styles, h(PlazaTabBar, { addFirst: true }))
    }

    function PlazaHeaderUtilities({ sessionId }) {
      const tabState = usePlazaTabState()
      const available = typeof sessionId === 'string' && tabState.chatAvailableBySession[sessionId] === true
      const chatHidden = available && tabState.chatHiddenBySession[sessionId] === true
      const utilityRef = React.useRef(null)
      const hostRef = React.useCallback((node) => { plazaHeaderActionsHost.set(node) }, [])

      React.useEffect(() => {
        const root = utilityRef.current
        const header = root === null ? null : root.closest('header')
        if (header === null) return undefined
        if (chatHidden) header.dataset.plazaChatHidden = 'true'
        else delete header.dataset.plazaChatHidden
        if (!chatHidden) return () => { delete header.dataset.plazaChatHidden }

        // The chat-only header controls stay visible while Plaza owns the
        // surface, but they cannot act on the hidden Conversation. Disable the
        // Session panel, More actions, and Open right sidebar triggers natively
        // so they also get the shared disabled treatment (and gray labels).
        // The observer reapplies the state if React re-renders a control while
        // the chat remains hidden.
        const disabled = new Set()
        const disable = () => {
          for (const control of header.querySelectorAll(
            '[data-session-panel-toggle], [data-context-menu-trigger], [data-sidebar-right-expand]',
          )) {
            if (!(control instanceof HTMLButtonElement) || control.disabled) continue
            control.disabled = true
            disabled.add(control)
          }
        }
        disable()
        const observer = new MutationObserver(disable)
        observer.observe(header, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['disabled'],
        })
        return () => {
          observer.disconnect()
          for (const control of disabled) control.disabled = false
          delete header.dataset.plazaChatHidden
        }
      }, [chatHidden])

      if (!available) return null

      return h('div', { className: 'dsw-plaza-header-utilities', ref: utilityRef },
        chatHidden
          ? h('span', { className: 'dsw-plaza-header-actions-host', ref: hostRef })
          : null,
        h('button', {
          type: 'button',
          className: 'dsw-plaza-iconbtn',
          'aria-label': en.chatOverlayLabel,
          'aria-pressed': chatHidden ? 'false' : 'true',
          'aria-controls': 'dsw-plaza-chat-surface',
          'aria-keyshortcuts': 'Control+Enter',
          title: chatHidden ? en.chatOverlayShow : en.chatOverlayHide,
          onClick: () => plazaTabStore.setChatHidden(sessionId, !chatHidden),
        }, h(ChatIcon)))
    }

    function PlazaBackdrop({ phase, children }) {
      const providers = usePlazaProviders()
      const tabState = usePlazaTabState()
      const { validTabs } = plazaTabView(tabState.tabs, tabState.activeTabId, providers)
      const sessionId = useCurrentSession()
      const active = phase === 'active' && validTabs.length > 0
      const chatHidden = active && typeof sessionId === 'string' && tabState.chatHiddenBySession[sessionId] === true
      const stageRef = React.useRef(null)

      React.useEffect(() => {
        if (typeof sessionId !== 'string') return undefined
        plazaTabStore.setChatOverlayAvailable(sessionId, active)
        return () => { plazaTabStore.setChatOverlayAvailable(sessionId, false) }
      }, [active, sessionId])

      // Ctrl+Enter toggles the chat overlay from the page. Editable controls and
      // open menus/dialogs keep their own key handling, preserving the chat
      // composer's existing Ctrl+Enter send/steer binding.
      React.useEffect(() => {
        if (!active || typeof sessionId !== 'string') return undefined
        const onKeyDown = (event) => {
          if (event.repeat || event.isComposing || event.defaultPrevented) return
          if (event.key !== 'Enter' || !event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
          const target = event.composedPath().find((node) => node instanceof Element)
          if (target instanceof Element && target.closest(
            'input, textarea, select, [contenteditable="true"], [contenteditable=""], [role="textbox"], [role="menu"], [role="dialog"], [role="alertdialog"], [aria-modal="true"]',
          ) !== null) return
          const state = plazaTabStore.getSnapshot()
          if (state.chatAvailableBySession[sessionId] !== true) return
          event.preventDefault()
          plazaTabStore.setChatHidden(sessionId, state.chatHiddenBySession[sessionId] !== true)
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
      }, [active, sessionId])

      React.useEffect(() => {
        if (!active) return undefined
        const stage = stageRef.current
        const content = stage === null ? null : stage.closest('[data-conversation-content]')
        if (content === null) return undefined
        if (chatHidden) content.dataset.plazaChatHidden = 'true'
        else delete content.dataset.plazaChatHidden
        return () => { delete content.dataset.plazaChatHidden }
      }, [active, chatHidden])

      return h(React.Fragment, null,
        styles,
        h('div', {
          className: 'dsw-plaza-bg-stage',
          'data-background': active ? 'true' : 'false',
          'data-chat-hidden': chatHidden ? 'true' : 'false',
          ref: stageRef,
        },
          active ? h('div', {
            key: 'workspace',
            className: 'dsw-plaza-bg-workspace',
            'aria-hidden': chatHidden ? undefined : 'true',
            inert: chatHidden ? undefined : 'inert',
          }, h(PlazaErrorBoundary, null, h(PlazaView, {
            variant: 'background',
            showChrome: chatHidden,
          }))) : null,
          active && !chatHidden
            ? h('div', { key: 'veil', className: 'dsw-plaza-bg-veil', 'aria-hidden': 'true' })
            : null,
          h('div', {
            key: 'chat',
            id: 'dsw-plaza-chat-surface',
            className: 'dsw-plaza-bg-chat',
            'data-chat-hidden': chatHidden ? 'true' : 'false',
            inert: chatHidden ? 'inert' : undefined,
          }, children)))
    }

    /**
     * Decorative HOC layer around the main Conversation body. Embedded chat
     * widgets pass through untouched; the main occurrence always gets the
     * stable stage wrapper so the chat subtree is never remounted when a
     * Plaza tab appears or the home becomes an active transcript.
     */
    function PlazaBackgroundFrame({ variant, phase, children }) {
      if (variant !== 'main') return children
      return h(PlazaBackdrop, { phase }, children)
    }

    async function fetchJson(url, options = {}) {
      const response = await fetch(url, {
        method: options.method ?? 'GET',
        headers: options.body === undefined ? undefined : { 'content-type': 'application/json' },
        body: options.body === undefined ? undefined : JSON.stringify(options.body),
      })
      if (!response.ok) {
        throw new Error(`plaza request failed: ${response.status}`)
      }
      return response.json()
    }

    return {
      inject: ['slots', 'sessions', 'remote', 'remote.workspaceFiles', 'remote.terminal', 'sidebarRight'],
      apply(ctx) {
        remote = ctx.remote
        sidebarRight = ctx.sidebarRight
        const listeners = new Set()
        const providers = new Map()
        let snapshot = []
        let writeChain = Promise.resolve()

        const refresh = () => {
          snapshot = [...providers.values()]
          for (const listener of listeners) listener()
        }

        // Serialize every write to the Host unit so state and record updates
        // never interleave (the JSON backend's single-unit publishes whole-file).
        const enqueue = (task) => {
          const run = writeChain.then(task)
          writeChain = run.then(() => undefined, () => undefined)
          return run
        }

        const plaza = {
          subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener) },
          getSnapshot() { return snapshot },
          register(provider) {
            if (provider === null || typeof provider !== 'object' || typeof provider.id !== 'string') {
              throw new Error('plaza client: provider requires a string id')
            }
            providers.set(provider.id, provider)
            refresh()
            return () => { if (providers.get(provider.id) === provider) { providers.delete(provider.id); refresh() } }
          },
          getState() { return fetchJson('/api/plaza').then((result) => result.state) },
          putState(state) {
            return enqueue(() => fetchJson('/api/plaza/state', { method: 'PUT', body: state }))
          },
          getTab(id) { return fetchJson(`/api/plaza/tab/${encodeURIComponent(id)}`) },
          putTab(id, record) {
            return enqueue(() => fetchJson(`/api/plaza/tab/${encodeURIComponent(id)}`, { method: 'PUT', body: record }))
          },
          deleteTab(id) {
            return enqueue(() => fetchJson(`/api/plaza/tab/${encodeURIComponent(id)}`, { method: 'DELETE' }))
          },
          transform(id, record) {
            return fetchJson(`/api/plaza/${encodeURIComponent(id)}/transform`, { method: 'POST', body: { record } })
          },
          getSettings() { return fetchJson('/api/plaza/settings') },
          putSettings(settings) {
            return enqueue(() => fetchJson('/api/plaza/settings', { method: 'PUT', body: settings }))
          },
          saveSnapshot(dataUrl) {
            return enqueue(() => fetchJson('/api/plaza/snapshot', { method: 'POST', body: { dataUrl } }))
          },
          getConfigInfo() { return fetchJson('/api/plaza/config') },
          saveConfig(config) {
            return enqueue(() => fetchJson('/api/plaza/config', { method: 'POST', body: config }))
          },
        }

        plazaApi = plaza

        // Provider plugins can disappear while no Plaza tab strip is mounted
        // (blank home, another main panel). Drop stale hidden flags as soon as
        // the global valid-tab set becomes empty, independently of the UI.
        ctx.effect(() => {
          const check = () => {
            const state = plazaTabStore.getSnapshot()
            const providerList = plaza.getSnapshot()
            const hasValidTab = state.tabs.some((tab) => providerList.some((provider) => provider.id === tab.providerId))
            if (!hasValidTab) plazaTabStore.clearChatHidden()
          }
          check()
          return plaza.subscribe(check)
        }, 'plaza: clear hidden chat on empty tab set')

        // Built-in "Workbench" data view — the default tab type.
        plaza.register({
          id: CANVAS_PROVIDER_ID,
          label: 'Workbench',
          canvas: InfiniteCanvasView,
          editor: PureRefDetails,
          openable: true,
        })

        ctx.effect(() => ctx.reflect.provide('plazaClient', plaza), 'plaza: client service')

        ctx.slots.inject('conversation.hero.frame', () => ctx.slots.register({
          name: 'conversation.hero.frame',
          id: 'plaza-background',
        }, PlazaBackgroundFrame))

        ctx.slots.inject('conversation.session.header.views.trailing', () => ctx.slots.register({
          name: 'conversation.session.header.views.trailing',
          id: 'plaza-tabs',
          order: 0,
        }, PlazaViewTabs))

        ctx.slots.inject('conversation.session.header.utilities', () => ctx.slots.register({
          name: 'conversation.session.header.utilities',
          id: 'plaza-utilities',
          order: -11,
        }, PlazaHeaderUtilities))
      },
    }
  },
})
