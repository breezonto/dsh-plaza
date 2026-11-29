window.__ModuleLoader__.load({
  id: '@local/dsh-plaza',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const PANEL_ID = 'plaza'

    const en = {
      panel: 'Plaza',
      title: 'Plaza',
      emptyTitle: 'No data providers',
      emptyBody: 'Install a dependent plugin such as dsh-babylon to add a data view here.',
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

    const styles = h('style', null, `
      .dsw-plaza-root { position: relative; display: flex; flex-direction: column; flex: 1; min-height: 0;
        width: 100%; height: 100%; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); overflow: hidden; }
      .dsw-plaza-header { display: flex; align-items: center; gap: 8px; padding: 8px 12px;
        border-bottom: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); flex: none; }
      .dsw-plaza-title { font-size: 15px; font-weight: 600; line-height: 24px; margin-right: 4px; }
      .dsw-plaza-tabs { display: flex; gap: 2px; flex: 1; overflow-x: auto; }
      .dsw-plaza-tab { appearance: none; border: 1px solid transparent; background: transparent;
        color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 22px; padding: 2px 10px;
        border-radius: 6px; cursor: pointer; white-space: nowrap; }
      .dsw-plaza-tab:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-tab-active { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2);
        border-color: var(--dsw-alias-border-l1); }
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
    `)

    function Tab({ provider, active, onSelect }) {
      return h('button', {
        type: 'button',
        role: 'tab',
        'aria-selected': active ? 'true' : 'false',
        className: cx('dsw-plaza-tab', active && 'dsw-plaza-tab-active'),
        onClick: () => onSelect(provider.id),
      }, provider.label || provider.id)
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
      const [activeId, setActiveId] = React.useState(null)
      const [editorOpen, setEditorOpen] = React.useState(true)
      const [record, setRecord] = React.useState(null)
      const [status, setStatus] = React.useState('idle')
      const [editorWidth, setEditorWidth] = React.useState(340)
      const resizeRef = React.useRef(null)

      React.useEffect(() => {
        if (api === null) return
        setProviders(api.getSnapshot())
        return api.subscribe(() => setProviders(api.getSnapshot()))
      }, [api])

      const active = providers.find((provider) => provider.id === activeId) ?? null

      React.useEffect(() => {
        if (providers.length === 0) {
          if (activeId !== null) setActiveId(null)
          return
        }
        if (activeId === null || !providers.some((provider) => provider.id === activeId)) {
          setActiveId(providers[0].id)
        }
      }, [providers, activeId])

      React.useEffect(() => {
        if (api === null || activeId === null) {
          setRecord(null)
          return
        }
        let cancelled = false
        setStatus('loading')
        api.get(activeId)
          .then((result) => {
            if (!cancelled) { setRecord(result.record ?? null); setStatus('ready') }
          })
          .catch(() => { if (!cancelled) { setRecord(null); setStatus('error') } })
        return () => { cancelled = true }
      }, [activeId, api])

      const onChange = (next) => {
        setRecord(next)
        if (api !== null && activeId !== null) void api.put(activeId, next).catch(() => undefined)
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
            providers.map((provider) => h(Tab, {
              key: provider.id, provider, active: provider.id === activeId, onSelect: setActiveId,
            })),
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
          active === null
            ? h('div', { className: 'dsw-plaza-empty' },
                h('div', { className: 'dsw-plaza-empty-title' }, en.emptyTitle),
                h('div', { className: 'dsw-plaza-empty-body' }, en.emptyBody))
            : h('div', { className: 'dsw-plaza-canvas' },
                h(active.canvas, { record, status, onChange, plaza: api, providerId: active.id })),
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
              h('div', { className: 'dsw-plaza-editor-title' }, en.editor),
            ),
            h('div', { className: 'dsw-plaza-editor-body' },
              active === null
                ? null
                : h(active.editor, { record, status, onChange, plaza: api, providerId: active.id })),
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
        const writeChains = new Map()

        const refresh = () => {
          snapshot = [...providers.values()]
          for (const listener of listeners) listener()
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
          list() { return fetchJson('/api/plaza') },
          get(id) { return fetchJson(`/api/plaza/${encodeURIComponent(id)}`) },
          put(id, record) {
            const previous = writeChains.get(id) ?? Promise.resolve()
            const next = previous
              .then(() => fetchJson(`/api/plaza/${encodeURIComponent(id)}`, { method: 'PUT', body: record }))
            writeChains.set(id, next.catch(() => undefined))
            return next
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
