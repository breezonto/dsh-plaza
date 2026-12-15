window.__ModuleLoader__.load({
  id: '@local/dsh-plaza',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const PANEL_ID = 'plaza'

    const en = {
      panel: 'Plaza',
      title: 'Plaza',
      addTab: 'Add tab',
      closeTab: 'Close tab',
      renameTab: 'Rename tab',
      tabNameLabel: 'Tab Name',
      snapshot: 'Snapshot',
      settings: 'Settings',
      settingsTitle: 'Plaza settings',
      settingsSubtitle: 'Configure Plaza. New settings can be added here over time.',
      snapshotsSection: 'Snapshots',
      outputPathLabel: 'Output path',
      outputPathDesc: 'Host filesystem directory where snapshot images are saved.',
      back: 'Back to Plaza',
      saved: 'Saved',
      canvasHint: 'Drag to pan · Scroll to zoom · Drop files or cards.json to add',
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
      cardHint: 'Click cards.json to load one node per card (picture albums show cropped illustrations).',
      cardLoadError: 'Could not read card image',
      cardAlbumError: 'Could not load card album',
      cardNotFound: 'Card not found in album',
      cardNoImage: 'No image',
      cardNoText: 'No text',
      cardTextShow: 'Show card text',
      cardTextHide: 'Hide card text',
      fileUp: 'Up',
      fileHome: 'Home',
      fileTreeExpand: 'Show file tree',
      fileTreeCollapse: 'Hide file tree',
      fileDirError: 'Could not list this folder.',
      fileEmptyDir: 'No files here.',
      fileNoSession: 'Open a chat session to browse its files.',
      canvasEmpty: 'Click or drag images from the file explorer to add them to the board.',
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

    // Module-level handle so the page never depends on slot-level inject.
    let plazaApi = null
    // Remote + sidebar services backing the built-in infinite-canvas file explorer.
    let remote = null
    let sidebarRight = null

    function cx(...parts) {
      return parts.filter(Boolean).join(' ')
    }

    /** Sidebar entry glyph: a small plaza / grid mark. */
    function PlazaIcon({ size = 18, active = false }) {
      const s = typeof size === 'number' ? size : 18
      const color = active ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-label-secondary)'
      return h('svg', {
        viewBox: '0 0 18 18', width: s, height: s, 'aria-hidden': true,
        style: { display: 'block' },
      },
        h('rect', { x: 1.5, y: 1.5, width: 6.2, height: 6.2, rx: 1.4, fill: 'none', stroke: color, strokeWidth: 1.4 }),
        h('rect', { x: 10.3, y: 1.5, width: 6.2, height: 6.2, rx: 1.4, fill: 'none', stroke: color, strokeWidth: 1.4 }),
        h('rect', { x: 1.5, y: 10.3, width: 6.2, height: 6.2, rx: 1.4, fill: 'none', stroke: color, strokeWidth: 1.4 }),
        h('rect', { x: 10.3, y: 10.3, width: 6.2, height: 6.2, rx: 1.4, fill: 'none', stroke: color, strokeWidth: 1.4 }),
      )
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
        border-radius: 6px; padding: 0 4px 0 2px; }
      .dsw-plaza-tab:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-tab-active { background: var(--dsw-alias-bg-layer-2); border-color: var(--dsw-alias-border-l1); }
      .dsw-plaza-tab-label { appearance: none; border: 0; background: transparent;
        color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 22px; padding: 2px 4px 2px 8px;
        cursor: pointer; white-space: nowrap; border-radius: 6px; }
      .dsw-plaza-tab-active .dsw-plaza-tab-label { color: var(--dsw-alias-label-primary); }
      .dsw-plaza-tab-close { appearance: none; border: 0; background: transparent; color: var(--dsw-alias-label-secondary);
        width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center;
        border-radius: 4px; cursor: pointer; font-size: 15px; line-height: 1; padding: 0; flex: none; }
      .dsw-plaza-tab-close:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-3, rgba(0,0,0,0.08)); }
      .dsw-plaza-addwrap { flex: none; }
      .dsw-plaza-tab-input { width: 130px; box-sizing: border-box; background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-brand-primary);
        border-radius: 6px; font-size: 13px; line-height: 20px; padding: 1px 6px; }
      .dsw-plaza-menu { min-width: 190px;
        background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        box-shadow: 0 6px 24px rgba(0,0,0,0.18); padding: 4px; z-index: 30; }
      .dsw-plaza-menu-item { appearance: none; width: 100%; border: 0; background: transparent; text-align: left;
        color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 22px; padding: 5px 10px;
        border-radius: 6px; cursor: pointer; white-space: nowrap; }
      .dsw-plaza-menu-item:hover { background: var(--dsw-alias-bg-layer-2); }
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
      .dsw-plaza-editor-rename { width: 100%; box-sizing: border-box; background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px;
        font-size: 13px; line-height: 20px; padding: 4px 8px; }
      .dsw-plaza-editor-rename-wrap { display: flex; flex-direction: column; gap: 4px; width: 100%; }
      .dsw-plaza-editor-rename-label { font-size: 12px; color: var(--dsw-alias-label-secondary); }
      .dsw-plaza-editor-body { flex: 1; min-height: 0; overflow-y: auto; padding: 12px; }
      .dsw-plaza-iconbtn-active { color: var(--dsw-alias-brand-primary); }
      .dsw-plaza-iconbtn:disabled { opacity: 0.45; cursor: default; }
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
      .dsw-plaza-board-hint { position: absolute; left: 12px; bottom: 12px; padding: 3px 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-tertiary); font-size: 11px; line-height: 16px; pointer-events: none; }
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
      .dsw-plaza-card { position: absolute; left: 0; top: 0; transform-origin: 0 0; box-sizing: border-box; background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; box-shadow: 0 6px 20px rgba(0,0,0,0.25); cursor: move; overflow: hidden; user-select: none; }
      .dsw-plaza-card-selected { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; z-index: 2; }
      .dsw-plaza-card-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; height: 28px; padding: 0 8px; box-sizing: border-box; border-bottom: 1px solid var(--dsw-alias-border-l1); font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); }
      .dsw-plaza-card-id { font-weight: 600; color: var(--dsw-alias-label-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .dsw-plaza-card-meta { display: flex; align-items: center; gap: 4px; flex: none; white-space: nowrap; }
      .dsw-plaza-card-badge { font-size: 9px; line-height: 14px; padding: 0 5px; border-radius: 999px; border: 1px solid currentColor; text-transform: lowercase; }
      .dsw-plaza-card-badge-artwork { color: #c084fc; }
      .dsw-plaza-card-badge-captioned { color: #60a5fa; }
      .dsw-plaza-card-badge-text { color: #fbbf24; }
      .dsw-plaza-card-badge-picture { color: #34d399; }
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
      .dsw-plaza-editor-body-flush { padding: 0; overflow: hidden; display: flex; flex-direction: column; }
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
      const count = tabs.filter((tab) => tab.providerId === providerId).length
      const base = provider.label || providerId
      return count === 0 ? base : `${base} ${count + 1}`
    }

    /** Resolve a tab's display label, falling back to its provider label. */
    function resolveTabLabel(tab, providers) {
      const label = typeof tab.label === 'string' ? tab.label.trim() : ''
      if (label !== '') return label
      const provider = providers.find((item) => item.id === tab.providerId)
      return provider?.label || tab.providerId
    }

    function Tab({ tab, label, active, onSelect, onClose, onRename }) {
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

      return h('div', {
        className: cx('dsw-plaza-tab', active && 'dsw-plaza-tab-active'),
        role: 'presentation',
      },
        h('button', {
          type: 'button',
          role: 'tab',
          'aria-selected': active ? 'true' : 'false',
          className: 'dsw-plaza-tab-label',
          title: 'Double-click to rename',
          onClick: () => onSelect(tab.id),
          onDoubleClick: () => { setDraft(label); setEditing(true) },
        }, label),
        h('button', {
          type: 'button',
          className: 'dsw-plaza-tab-close',
          'aria-label': en.closeTab,
          title: en.closeTab,
          onClick: () => onClose(tab.id),
        }, '×'),
      )
    }

    /** A controlled rename field for the right-side editor head. */
    function EditorRename({ value, onRename }) {
      const [draft, setDraft] = React.useState(value)
      const inputRef = React.useRef(null)

      React.useEffect(() => { setDraft(value) }, [value])

      const commit = () => {
        const next = draft.trim()
        if (next !== '' && next !== value) onRename(next)
        else setDraft(value)
      }

      return h('input', {
        ref: inputRef,
        className: 'dsw-plaza-editor-rename',
        value: draft,
        placeholder: 'Tab name',
        'aria-label': en.renameTab,
        onChange: (event) => setDraft(event.target.value),
        onBlur: commit,
        onKeyDown: (event) => {
          if (event.key === 'Enter') event.target.blur()
          else if (event.key === 'Escape') { setDraft(value); event.target.blur() }
        },
      })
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

    function PlazaView({ useSessions }) {
      const api = plazaApi
      const [providers, setProviders] = React.useState(() => (api === null ? [] : api.getSnapshot()))
      const [tabs, setTabs] = React.useState([])
      const [activeTabId, setActiveTabId] = React.useState(null)
      const [booted, setBooted] = React.useState(false)
      // The tab record/status are tagged with the tab id they were loaded for.
      // This lets us derive a *per-active-tab* view below so provider views never
      // observe a stale record (from the previously active tab) during the one
      // render before the new tab's record has finished loading.
      const [tabRecord, setTabRecord] = React.useState({ tabId: null, status: 'idle', record: null })
      const [editorOpen, setEditorOpen] = React.useState(true)
      const [editorWidth, setEditorWidth] = React.useState(340)
      const [menuOpen, setMenuOpen] = React.useState(false)
      const [menuPos, setMenuPos] = React.useState(null)
      const [viewMode, setViewMode] = React.useState('plaza')
      const [settings, setSettings] = React.useState({ outputPath: '' })
      const [snapshotBusy, setSnapshotBusy] = React.useState(false)
      const [notice, setNotice] = React.useState(null)
      const [configPath, setConfigPath] = React.useState('')
      const [configBusy, setConfigBusy] = React.useState(false)
      const [browserOpen, setBrowserOpen] = React.useState(false)
      const resizeRef = React.useRef(null)
      const menuRef = React.useRef(null)
      const addButtonRef = React.useRef(null)
      const canvasRef = React.useRef(null)
      const captureRef = React.useRef(null)
      const serializeRef = React.useRef(null)

      React.useEffect(() => {
        if (api === null) return
        setProviders(api.getSnapshot())
        return api.subscribe(() => setProviders(api.getSnapshot()))
      }, [api])

      // Restore the persisted Tab Manager state once on mount.
      React.useEffect(() => {
        if (api === null) return
        let cancelled = false
        api.getState()
          .then((state) => {
            if (cancelled) return
            setTabs(Array.isArray(state.tabs) ? state.tabs : [])
            setActiveTabId(typeof state.activeTabId === 'string' ? state.activeTabId : null)
            setBooted(true)
          })
          .catch(() => {
            if (!cancelled) setBooted(true)
          })
        return () => { cancelled = true }
      }, [api])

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

      const validTabs = tabs.filter((tab) => providers.some((provider) => provider.id === tab.providerId))
      const displayActiveId = validTabs.some((tab) => tab.id === activeTabId)
        ? activeTabId
        : (validTabs[0]?.id ?? null)
      const activeTab = validTabs.find((tab) => tab.id === displayActiveId) ?? null
      const activeProvider = activeTab === null ? null : (providers.find((provider) => provider.id === activeTab.providerId) ?? null)
      const mountedSession = useCurrentSession()
      const fallbackSession = typeof useSessions === 'function'
        ? useSessions((s) => (s != null && s.ids != null && s.ids.length > 0 ? s.ids[0] : undefined))
        : undefined
      const sessionId = mountedSession ?? fallbackSession

      // The record/status the active tab actually sees. When the loaded record
      // belongs to a different tab (e.g. right after switching tabs, before the
      // new tab's record arrives), present a null record and a 'loading' status
      // so dependent views don't fall back to a default/demo source.
      const record = tabRecord.tabId === displayActiveId ? tabRecord.record : null
      const status = tabRecord.tabId === displayActiveId ? tabRecord.status : 'loading'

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

      const persistState = (nextTabs, nextActive) => {
        if (api === null) return
        void api.putState({ tabs: nextTabs, activeTabId: nextActive }).catch(() => undefined)
      }

      const addTab = (providerId) => {
        const provider = providers.find((item) => item.id === providerId)
        if (provider === undefined) return
        const id = nextTabId(providerId, tabs)
        const tab = { id, providerId, label: tabLabel(provider, providerId, tabs) }
        const nextTabs = [...tabs, tab]
        setTabs(nextTabs)
        setActiveTabId(id)
        setMenuOpen(false)
        persistState(nextTabs, id)
      }

      const removeTab = (tabId) => {
        const index = tabs.findIndex((tab) => tab.id === tabId)
        if (index < 0) return
        const nextTabs = tabs.filter((tab) => tab.id !== tabId)
        let nextActive = activeTabId
        if (activeTabId === tabId) {
          const neighbor = nextTabs[index] ?? nextTabs[index - 1] ?? null
          nextActive = neighbor === null ? null : neighbor.id
        }
        setTabs(nextTabs)
        setActiveTabId(nextActive)
        persistState(nextTabs, nextActive)
        if (api !== null) void api.deleteTab(tabId).catch(() => undefined)
      }

      const activateTab = (tabId) => {
        if (tabId === activeTabId) return
        setActiveTabId(tabId)
        persistState(tabs, tabId)
      }

      const renameTab = (tabId, nextLabel) => {
        const trimmed = String(nextLabel ?? '').trim()
        if (trimmed === '') return
        const nextTabs = tabs.map((tab) => (tab.id === tabId ? { ...tab, label: trimmed } : tab))
        setTabs(nextTabs)
        persistState(nextTabs, activeTabId)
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

      const registerCapture = React.useCallback((fn) => { captureRef.current = fn }, [])
      const registerSerialize = React.useCallback((fn) => { serializeRef.current = fn }, [])

      const toggleSettings = () => setViewMode((mode) => (mode === 'settings' ? 'plaza' : 'settings'))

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

      return h('div', { className: 'dsw-plaza-root' },
        styles,
        h('div', { className: 'dsw-plaza-header' },
          h('div', { className: 'dsw-plaza-title' }, en.title),
          h('div', { className: 'dsw-plaza-tabs', role: 'tablist' },
            validTabs.map((tab) => h(Tab, {
              key: tab.id,
              tab,
              label: resolveTabLabel(tab, providers),
              active: tab.id === displayActiveId,
              onSelect: activateTab,
              onClose: removeTab,
              onRename: renameTab,
            })),
            h('div', { className: 'dsw-plaza-addwrap', ref: menuRef },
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
                : null,
            ),
          ),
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
        ),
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
                  : h('div', { className: 'dsw-plaza-canvas', ref: canvasRef },
                      h(activeProvider.canvas, { key: activeTab.id, record, status, onChange, plaza: api, providerId: activeTab.providerId, registerCapture, registerSerialize, sessionId }))),
          viewMode === 'plaza'
            ? h('div', {
                className: cx('dsw-plaza-editor', !editorOpen && 'dsw-plaza-editor-folded'),
                style: { width: `${editorWidth}px` },
                'aria-hidden': editorOpen ? 'false' : 'true',
                inert: editorOpen ? undefined : '',
              },
                h('div', {
                  className: 'dsw-plaza-resizer',
                  role: 'separator',
                  'aria-orientation': 'vertical',
                  'aria-label': 'Resize editor width',
                  onPointerDown: onResizePointerDown,
                }),
                h('div', { className: 'dsw-plaza-editor-head' },
                  activeTab === null
                    ? h('div', { className: 'dsw-plaza-editor-title' }, en.editor)
                    : h('div', { className: 'dsw-plaza-editor-head-col' },
                        h('label', { className: 'dsw-plaza-editor-rename-wrap' },
                          h('span', { className: 'dsw-plaza-editor-rename-label' }, en.tabNameLabel),
                          h(EditorRename, {
                            value: resolveTabLabel(activeTab, providers),
                            onRename: (next) => renameTab(activeTab.id, next),
                          }),
                        ),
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
                h('div', { className: cx('dsw-plaza-editor-body', activeProvider?.id === CANVAS_PROVIDER_ID && 'dsw-plaza-editor-body-flush') },
                  activeTab === null || activeProvider === null
                    ? null
                    : h(activeProvider.editor, { record, status, onChange, plaza: api, providerId: activeTab.providerId, sessionId })),
              )
            : null,
          notice !== null
            ? h('div', { className: cx('dsw-plaza-toast', notice.kind === 'error' && 'dsw-plaza-toast-error') }, notice.text)
            : null,
        ),
      )
    }

    // =====================================================================
    // Built-in "PureRef" data view (PureRef-style pan/zoom canvas) + file explorer.
    // Ported from dsh-library's pan/zoom canvas and terminal-backed file tree.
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
    function clampScale(s) {
      return Math.min(CANVAS_MAX_SCALE, Math.max(CANVAS_MIN_SCALE, s))
    }
    function imageMimeFor(name) {
      const m = /\.([a-z0-9]+)$/i.exec(String(name || ''))
      return (m != null && IMAGE_MIMES[m[1].toLowerCase()]) || 'application/octet-stream'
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
        return output.slice(si + s.length, ei)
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
    const FOLD_KEY = 'dsh-plaza.fileTreeFolded'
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

    // ---- File explorer (rendered in the right-side editor panel) ----
    function FileTree({ sessionId, onAddFile }) {
      const [cwd, setCwd] = React.useState(null)
      const [homePath, setHomePath] = React.useState(null)
      const [entries, setEntries] = React.useState({ status: 'loading', dirs: [], files: [] })
      const mounted = React.useRef(true)
      const restoredRef = React.useRef(false)
      const [folded, setFolded] = React.useState(() => {
        try { return window.localStorage.getItem(FOLD_KEY) === '1' } catch { return false }
      })
      const toggleFold = () => setFolded((prev) => {
        const next = !prev
        try { window.localStorage.setItem(FOLD_KEY, next ? '1' : '0') } catch { /* noop */ }
        return next
      })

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
        return () => {
          mounted.current = false
          void closeShell()
        }
      }, [sessionId])

      React.useEffect(() => { if (cwd != null) writeLastCwd(cwd) }, [cwd])

      React.useEffect(() => {
        if (folded || cwd == null || sessionId == null || remote == null) return
        let cancelled = false
        setEntries({ status: 'loading', dirs: [], files: [] })
        runShell(sessionId, 'ls -1p --color=never -- ' + shellQuote(cwd))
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
      }, [cwd, sessionId, folded])

      if (sessionId == null) {
        return h('div', { className: 'dsw-plaza-fs' },
          h('div', { className: 'dsw-plaza-tree-note' }, en.fileNoSession))
      }

      const goUp = () => { if (cwd != null) setCwd(parentDir(cwd)) }
      const goHome = () => { if (homePath != null) setCwd(homePath) }

      if (folded) {
        return h('div', { className: 'dsw-plaza-fs' },
          h('div', { className: 'dsw-plaza-fs-toolbar' },
            h('button', { type: 'button', className: 'dsw-plaza-fs-btn', onClick: toggleFold, title: en.fileTreeExpand, 'aria-label': en.fileTreeExpand }, '«')))
      }

      return h('div', { className: 'dsw-plaza-fs' },
        h('div', { className: 'dsw-plaza-fs-toolbar' },
          h('button', { type: 'button', className: 'dsw-plaza-fs-btn', onClick: goUp, title: en.fileUp, 'aria-label': en.fileUp }, '↑'),
          h('button', { type: 'button', className: 'dsw-plaza-fs-btn', onClick: goHome, title: en.fileHome, 'aria-label': en.fileHome }, '⌂'),
          h('span', { className: 'dsw-plaza-fs-path', title: cwd ?? '' }, cwd ?? ''),
          h('button', { type: 'button', className: 'dsw-plaza-fs-btn', onClick: toggleFold, title: en.fileTreeCollapse, 'aria-label': en.fileTreeCollapse }, '»')),
        h('div', { className: 'dsw-plaza-fs-list' },
          entries.status === 'loading'
            ? h('div', { className: 'dsw-plaza-tree-note' }, '…')
            : entries.status === 'error'
              ? h('div', { className: 'dsw-plaza-tree-note' }, en.fileDirError + (entries.message != null ? ': ' + entries.message : ''))
              : h('div', null,
                  entries.files.some((f) => f.name === 'cards.json')
                    ? h('div', { className: 'dsw-plaza-tree-note' }, en.cardHint)
                    : null,
                  entries.dirs.map((d) => h('button', { type: 'button', key: d.path, className: 'dsw-plaza-tree-row', onClick: () => setCwd(d.path) },
                    h('span', { className: 'dsw-plaza-tree-caret', 'aria-hidden': true }, '▸'),
                    h('span', null, d.name))),
                  entries.files.map((f) => h('button', {
                    type: 'button', key: f.path, className: 'dsw-plaza-tree-row',
                    draggable: true,
                    title: f.name,
                    onDragStart: (event) => {
                      event.dataTransfer.setData('text/plain', f.path)
                      event.dataTransfer.effectAllowed = 'copy'
                    },
                    onClick: () => onAddFile(f.path),
                  },
                    h('span', { className: 'dsw-plaza-tree-caret', 'aria-hidden': true }, ' '),
                    h('span', null, f.name))),
                  entries.dirs.length === 0 && entries.files.length === 0
                    ? h('div', { className: 'dsw-plaza-tree-note' }, en.fileEmptyDir)
                    : null)))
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
        runShell(sessionId, 'ls -1p --color=never -- ' + shellQuote(cwd))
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
    function CardBox({ cardBox, sessionId, selected, showAnnotations, onSelect }) {
      const [textOpen, setTextOpen] = React.useState(false)
      const album = useCardAlbum(sessionId, cardBox.albumPath)
      const card = album.status === 'ready' && album.doc != null && Array.isArray(album.doc.cards)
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
      const classification = typeof card?.classification === 'string' && card.classification !== ''
        ? card.classification
        : cardBox.classification
      const text = card !== null && typeof card.text === 'string' ? card.text : ''

      let stageNote = null
      if (!ready) {
        if (album.status === 'error') stageNote = en.cardAlbumError + (album.error != null && album.error.message ? ': ' + album.error.message : '')
        else if (album.status === 'ready' && card === null) stageNote = en.cardNotFound
        else if (relativeImage == null && album.status === 'ready') stageNote = en.cardNoImage
        else if (file.status === 'error') stageNote = en.cardLoadError
        else stageNote = en.loading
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
          h('span', { className: 'dsw-plaza-card-id', title: cardBox.cardId }, cardBox.cardId),
          h('span', { className: 'dsw-plaza-card-meta' },
            page != null ? h('span', null, 'page ' + page) : null,
            classification != null && classification !== ''
              ? h('span', { className: 'dsw-plaza-card-badge dsw-plaza-card-badge-' + String(classification).toLowerCase() }, classification)
              : null)),
        h('div', { className: 'dsw-plaza-card-stage', style: { aspectRatio: width + ' / ' + height } },
          ready
            ? h('img', { className: 'dsw-plaza-card-img', src: url, alt: cardBox.cardId, draggable: false })
            : h('div', { className: 'dsw-plaza-card-stage-note' }, stageNote),
          showAnnotations && card !== null ? renderCardAnnotations(card, width, height) : null),
        h('div', {
          className: cx('dsw-plaza-card-foot', textOpen && 'is-open'),
          onPointerDown: (event) => { if (textOpen) event.stopPropagation() },
        },
          text !== ''
            ? h('button', {
                type: 'button',
                className: 'dsw-plaza-card-foot-toggle',
                'aria-expanded': textOpen,
                'aria-label': textOpen ? en.cardTextHide : en.cardTextShow,
                title: textOpen ? en.cardTextHide : en.cardTextShow,
                onPointerDown: (event) => event.stopPropagation(),
                onClick: () => {
                  if (typeof onSelect === 'function') onSelect(cardBox.id)
                  setTextOpen((value) => !value)
                },
              },
                h('span', { className: 'dsw-plaza-card-foot-caret', 'aria-hidden': true }, textOpen ? '▾' : '▸'),
                h('span', { className: 'dsw-plaza-card-foot-text' }, text))
            : h('div', { className: 'dsw-plaza-card-foot-empty' }, card !== null ? en.cardNoText : '')))
    }

    // ---- Provider: pure-ref board (canvas) + file explorer (editor) ----
    function CanvasFileExplorer({ record, onChange, sessionId }) {
      const [notice, setNotice] = React.useState(null)
      const recordRef = React.useRef(record)
      recordRef.current = record
      const busyRef = React.useRef(false)

      const addFile = async (path) => {
        const current = recordRef.current ?? {}
        if (!/\.json$/i.test(path)) {
          const images = Array.isArray(current.images) ? current.images : []
          onChange({ ...current, images: [...images, makeImage(path, images.length)] })
          return
        }
        if (busyRef.current) return
        busyRef.current = true
        setNotice(null)
        try {
          const doc = await loadCardAlbum(sessionId, path, { fresh: true })
          const latest = recordRef.current ?? {}
          const existingCards = Array.isArray(latest.cards) ? latest.cards : []
          const prepared = prepareCardImport(doc, path, existingCards)
          const origin = prepared.origin ?? nextCardImportOrigin(prepared.cards)
          const additions = layoutNewCardBoxes(doc, path, prepared.cards, origin.x, origin.y)
          if (additions.length === 0) {
            if (prepared.replaced) {
              onChange({ ...latest, cards: prepared.cards })
              setNotice({ kind: 'info', text: `${en.cardImportReloaded} (${basename(path)})` })
            } else {
              setNotice({ kind: 'info', text: en.cardImportNone })
            }
            return
          }
          onChange({ ...latest, cards: [...prepared.cards, ...additions] })
          setNotice({
            kind: 'info',
            text: `${additions.length} ${prepared.replaced ? en.cardImportReloaded : en.cardImportDone} (${basename(path)})`,
          })
        } catch (error) {
          const message = error != null && error.message === 'not a card model album'
            ? en.cardImportNotAlbum
            : en.cardImportError + (error != null && error.message ? ': ' + error.message : '')
          setNotice({ kind: 'error', text: message })
        } finally {
          busyRef.current = false
        }
      }

      return h('div', { className: 'dsw-plaza-fs' },
        notice != null
          ? h('div', { className: cx('dsw-plaza-card-notice', notice.kind === 'error' && 'dsw-plaza-card-notice-error') }, notice.text)
          : null,
        h(FileTree, {
          sessionId,
          onAddFile: addFile,
        }))
    }

    function InfiniteCanvasView({ record, status, sessionId, onChange, registerSerialize }) {
      const viewportRef = React.useRef(null)
      const [view, setView] = React.useState({ scale: 1, ox: 0, oy: 0 })
      const viewRef = React.useRef(view)
      const [selectedId, setSelectedId] = React.useState(null)
      const [drag, setDrag] = React.useState(null)
      const dragRef = React.useRef(null)
      const [showAnnotations, setShowAnnotations] = React.useState(true)
      const [boardNotice, setBoardNotice] = React.useState(null)
      const noticeTimerRef = React.useRef(null)
      const recordRef = React.useRef(record)
      recordRef.current = record

      const rawImages = record?.images
      const images = Array.isArray(rawImages)
        ? rawImages
        : (typeof record?.selectedPath === 'string' && record.selectedPath !== ''
            ? [{ id: 'legacy', path: record.selectedPath, name: basename(record.selectedPath), x: 0, y: 0, scale: 1 }]
            : [])
      const cards = Array.isArray(record?.cards) ? record.cards : []

      const commit = (next) => { viewRef.current = next; setView(next) }
      const patchImages = (next) => onChange({ ...(recordRef.current ?? {}), images: next })
      const patchCards = (next) => onChange({ ...(recordRef.current ?? {}), cards: next })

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

      const removeSelected = () => {
        if (selectedId == null) return
        if (images.some((img) => img.id === selectedId)) {
          patchImages(images.filter((img) => img.id !== selectedId))
        }
        if (cards.some((card) => card.id === selectedId)) {
          patchCards(cards.filter((card) => card.id !== selectedId))
        }
        setSelectedId(null)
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

      // Delete / Backspace removes the selected image or card box.
      React.useEffect(() => {
        if (selectedId == null) return
        const onKey = (event) => {
          if (event.key === 'Delete' || event.key === 'Backspace') {
            event.preventDefault()
            if (images.some((img) => img.id === selectedId)) {
              patchImages(images.filter((img) => img.id !== selectedId))
            }
            if (cards.some((card) => card.id === selectedId)) {
              patchCards(cards.filter((card) => card.id !== selectedId))
            }
            setSelectedId(null)
          }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [selectedId, images, cards])

      const onPointerDown = (event) => {
        if (event.button !== 0) return
        if (event.target != null && typeof event.target.closest === 'function' && event.target.closest('.dsw-plaza-board-toolbar') != null) return
        const targetEl = typeof event.target.closest === 'function' ? event.target.closest('[data-image-id],[data-card-id]') : null
        const imgEl = targetEl != null && targetEl.hasAttribute('data-image-id') ? targetEl : null
        const cardEl = targetEl != null && targetEl.hasAttribute('data-card-id') ? targetEl : null
        if (imgEl != null) {
          const imageId = imgEl.getAttribute('data-image-id')
          const image = images.find((img) => img.id === imageId)
          if (image != null) {
            setSelectedId(imageId)
            dragRef.current = { mode: 'image', itemId: imageId, sx: event.clientX, sy: event.clientY, base: { x: image.x, y: image.y }, view: { ...viewRef.current }, live: null }
          }
        } else if (cardEl != null) {
          const cardId = cardEl.getAttribute('data-card-id')
          const card = cards.find((item) => item.id === cardId)
          if (card != null) {
            setSelectedId(cardId)
            dragRef.current = { mode: 'card', itemId: cardId, sx: event.clientX, sy: event.clientY, base: { x: card.x, y: card.y }, view: { ...viewRef.current }, live: null }
          }
        } else {
          setSelectedId(null)
          dragRef.current = { mode: 'pan', sx: event.clientX, sy: event.clientY, view: { ...viewRef.current } }
        }
        if (typeof viewportRef.current.setPointerCapture === 'function') viewportRef.current.setPointerCapture(event.pointerId)
      }

      const onPointerMove = (event) => {
        const d = dragRef.current
        if (d == null) return
        const dx = event.clientX - d.sx
        const dy = event.clientY - d.sy
        if (d.mode === 'pan') {
          commit({ ...d.view, ox: d.view.ox + dx, oy: d.view.oy + dy })
        } else {
          const live = { x: d.base.x + dx / d.view.scale, y: d.base.y + dy / d.view.scale }
          d.live = live
          setDrag({ mode: d.mode, itemId: d.itemId, x: live.x, y: live.y })
        }
      }

      const endDrag = () => {
        const d = dragRef.current
        dragRef.current = null
        if (d != null && d.mode === 'image' && d.live != null) {
          patchImages(images.map((img) => (img.id === d.itemId ? { ...img, x: d.live.x, y: d.live.y } : img)))
        }
        if (d != null && d.mode === 'card' && d.live != null) {
          patchCards(cards.map((card) => (card.id === d.itemId ? { ...card, x: d.live.x, y: d.live.y } : card)))
        }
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
        onPointerLeave: endDrag,
        onDragOver,
        onDrop,
      },
        h('div', { className: 'dsw-plaza-board-world', style: { transform: 'translate(' + view.ox + 'px,' + view.oy + 'px) scale(' + view.scale + ')' } },
          images.map((img) => h(BoardImage, {
            key: img.id,
            image: (drag != null && drag.mode === 'image' && drag.itemId === img.id ? { ...img, x: drag.x, y: drag.y } : img),
            sessionId,
            selected: img.id === selectedId,
          })),
          cards.map((card) => h(CardBox, {
            key: card.id,
            cardBox: (drag != null && drag.mode === 'card' && drag.itemId === card.id ? { ...card, x: drag.x, y: drag.y } : card),
            sessionId,
            selected: card.id === selectedId,
            showAnnotations,
            onSelect: () => setSelectedId(card.id),
          }))),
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
          h('button', { type: 'button', className: 'dsw-plaza-board-btn', title: en.deleteImage, 'aria-label': en.deleteImage, disabled: selectedId == null, onClick: removeSelected }, '🗑')))
    }

    function PlazaPage(props) {
      return h(PlazaErrorBoundary, null, h(PlazaView, { useSessions: props?.useSessions }))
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
      inject: ['slots', 'remote', 'remote.workspaceFiles', 'remote.terminal', 'sidebarRight'],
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

        // Built-in "PureRef" data view — the default tab type.
        plaza.register({ id: CANVAS_PROVIDER_ID, label: 'PureRef', canvas: InfiniteCanvasView, editor: CanvasFileExplorer })

        ctx.effect(() => ctx.reflect.provide('plazaClient', plaza), 'plaza: client service')

        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
        }, PlazaPage))

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 9,
          label: () => en.panel,
        }, PlazaIcon))
      },
    }
  },
})
