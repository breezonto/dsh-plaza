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
      noProvidersTitle: 'No data providers',
      noProvidersBody: 'Install a dependent plugin such as dsh-babylon or dsh-kgv to add a data view here.',
      noTabsTitle: 'No tab open',
      noTabsBody: 'Click the add button in the top bar to open a data view tab.',
      menuEmpty: 'No data views are registered.',
      loading: 'Loading…',
      fold: 'Hide editor',
      unfold: 'Show editor',
      editor: 'Editor',
    }

    // Module-level handle so the page never depends on slot-level inject.
    let plazaApi = null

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

    /** Editor toggle glyph: a right side-panel mark, filled while the panel is open. */
    function PanelToggleIcon({ open = false, size = 16 }) {
      const s = typeof size === 'number' ? size : 16
      const color = open ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-label-secondary)'
      return h('svg', {
        viewBox: '0 0 18 18', width: s, height: s, 'aria-hidden': true,
        style: { display: 'block' },
      },
        h('rect', { x: 2, y: 3, width: 14, height: 12, rx: 2, fill: 'none', stroke: color, strokeWidth: 1.4 }),
        h('line', { x1: 11, y1: 3, x2: 11, y2: 15, stroke: color, strokeWidth: 1.4 }),
        open ? h('rect', { x: 11, y: 3, width: 5, height: 12, fill: color, opacity: 0.22 }) : null,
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

    function PlazaView() {
      const api = plazaApi
      const [providers, setProviders] = React.useState(() => (api === null ? [] : api.getSnapshot()))
      const [tabs, setTabs] = React.useState([])
      const [activeTabId, setActiveTabId] = React.useState(null)
      const [booted, setBooted] = React.useState(false)
      const [record, setRecord] = React.useState(null)
      const [status, setStatus] = React.useState('idle')
      const [editorOpen, setEditorOpen] = React.useState(true)
      const [editorWidth, setEditorWidth] = React.useState(340)
      const [menuOpen, setMenuOpen] = React.useState(false)
      const [menuPos, setMenuPos] = React.useState(null)
      const resizeRef = React.useRef(null)
      const menuRef = React.useRef(null)
      const addButtonRef = React.useRef(null)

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

      React.useEffect(() => {
        if (api === null || displayActiveId === null) {
          setRecord(null)
          return
        }
        let cancelled = false
        setStatus('loading')
        api.getTab(displayActiveId)
          .then((result) => {
            if (!cancelled) { setRecord(result.record ?? null); setStatus('ready') }
          })
          .catch(() => { if (!cancelled) { setRecord(null); setStatus('error') } })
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

      const onChange = (next) => {
        setRecord(next)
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
            type: 'button', className: 'dsw-plaza-iconbtn',
            'aria-expanded': editorOpen ? 'true' : 'false',
            'aria-label': editorOpen ? en.fold : en.unfold,
            title: editorOpen ? en.fold : en.unfold,
            onClick: () => setEditorOpen((value) => !value),
          }, h(PanelToggleIcon, { open: editorOpen })),
        ),
        h('div', { className: 'dsw-plaza-body' },
          !booted
            ? h('div', { className: 'dsw-plaza-empty' }, h('div', { className: 'dsw-plaza-empty-body' }, en.loading))
            : activeTab === null || activeProvider === null
              ? h('div', { className: 'dsw-plaza-empty' },
                  providers.length === 0
                    ? h('div', { className: 'dsw-plaza-empty-title' }, en.noProvidersTitle)
                    : h('div', { className: 'dsw-plaza-empty-title' }, en.noTabsTitle),
                  h('div', { className: 'dsw-plaza-empty-body' }, providers.length === 0 ? en.noProvidersBody : en.noTabsBody))
              : h('div', { className: 'dsw-plaza-canvas' },
                  h(activeProvider.canvas, { record, status, onChange, plaza: api, providerId: activeTab.providerId })),
          h('div', {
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
                : h('label', { className: 'dsw-plaza-editor-rename-wrap' },
                    h('span', { className: 'dsw-plaza-editor-rename-label' }, en.tabNameLabel),
                    h(EditorRename, {
                      value: resolveTabLabel(activeTab, providers),
                      onRename: (next) => renameTab(activeTab.id, next),
                    }),
                  ),
            ),
            h('div', { className: 'dsw-plaza-editor-body' },
              activeTab === null || activeProvider === null
                ? null
                : h(activeProvider.editor, { record, status, onChange, plaza: api, providerId: activeTab.providerId })),
          ),
        ),
      )
    }

    function PlazaPage() {
      return h(PlazaErrorBoundary, null, h(PlazaView, null))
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
      inject: ['slots'],
      apply(ctx) {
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
        }

        plazaApi = plaza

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
