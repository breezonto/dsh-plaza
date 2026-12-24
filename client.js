window.__ModuleLoader__.load({
  id: '@local/dsh-plaza',
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement

    const en = {
      title: 'Plaza',
      openPlaza: 'Open Plaza',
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
      settingsSubtitle: 'Configure Plaza, including the workspace shared by its data views.',
      workspaceSection: 'Workspace',
      workspaceLabel: 'Workspace path',
      workspaceDesc: 'Host filesystem directory shared by Plaza data views. Ontology Documents use it as their documents workspace, Workbench saves card configurations there, and Knowledge Graph reads its graph configurations and source links from it.',
      workspacePlaceholder: '/absolute/path/to/workspace',
      appearanceSection: 'Appearance',
      fontSizeLabel: 'Font size (px)',
      fontSizeDesc: 'Scales Plaza and all dependent plugins. 13 is the default.',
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
      detailCardData: 'Card data',
      detailImageData: 'Image data',
      detailRelationships: 'Relationships & properties',
      detailNoRelationships: 'No relationships yet.',
      detailCardId: 'Card ID',
      detailAlbumCardId: 'Album card ID',
      detailExternalIds: 'External IDs',
      detailProperties: 'Properties',
      fileUp: 'Up',
      fileHome: 'Home',
      fileDirError: 'Could not list this folder.',
      fileEmptyDir: 'No files here.',
      fileNoSession: 'Open a chat session to browse its files.',
      fileWorkspace: 'Workspace',
      canvasEmpty: 'Use Open to search for files, or drag images and cards.json onto the board.',
      sharedSearchTitle: 'Search entities and cards',
      sharedSearchPlaceholder: 'Search entities and cards…',
      sharedSearchAll: 'All',
      sharedSearchEntities: 'Entities',
      sharedSearchCards: 'Cards',
      sharedSearchClasses: 'Classes',
      sharedSearchEmpty: 'No matching entities or cards.',
      sharedSearchHint: '↑↓ navigate · Enter select · Esc close',
      sharedSearchEntityKind: 'Entity',
      sharedSearchCardKind: 'Card',
      sharedSearchClassKind: 'Class',
      sharedSearchSectionEntities: 'Entities',
      sharedSearchSectionCards: 'Cards',
      sharedSearchSectionClasses: 'Classes',
      noProvidersTitle: 'No data providers',
      noProvidersBody: 'Install a dependent plugin such as dsh-babylon or dsh-kgv to add a data view here.',
      noTabsTitle: 'No tab open',
      noTabsBody: 'Click the add button in the top bar to open a data view tab.',
      menuEmpty: 'No data views are registered.',
      loading: 'Loading…',
      fold: 'Hide panel',
      unfold: 'Show panel',
      showEditorPanel: 'Show Editor panel',
      editor: 'Editor',
      saveConfig: 'Save',
      saveConfigTitle: 'Save configuration',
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
    const PLAZA_EDITOR_RAIL_WIDTH = 34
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

    // ---------------------------------------------------------------------
    // Card model and Plaza-wide shared context
    //
    // A Card is the common data envelope used by Plaza views. Workbench card
    // instances and Ontology Documents are both Cards. Every Card has:
    //   id            CD + numeric serial (generated by Plaza)
    //   metadata      machine-readable fields (type, label, timestamps,
    //                 content hash, source ids, TODO external ids)
    //   relationships links to other Cards or entities
    //   data          plugin-specific custom data (picture/caption, markdown)
    //
    // The shared context is a reactive, session-scoped index of registered
    // Cards and entities. Views register their data under a stable source id
    // and Plaza prunes sources when their tab closes. Plaza's search palette
    // searches this index; each view adapts the selected result itself.
    // ---------------------------------------------------------------------
    const CARD_SCHEMA_VERSION = 1
    const CARD_ID_PATTERN = /^CD\d+$/
    const CARD_ID_DIGITS = 8
    const generatedCardIds = new Set()

    function createCardId() {
      for (let attempt = 0; attempt < 1000; attempt += 1) {
        let number = null
        if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
          const view = new Uint32Array(1)
          crypto.getRandomValues(view)
          number = view[0] % (10 ** CARD_ID_DIGITS)
        } else {
          number = Math.floor(Math.random() * (10 ** CARD_ID_DIGITS))
        }
        const id = `CD${String(number).padStart(CARD_ID_DIGITS, '0')}`
        if (!generatedCardIds.has(id)) {
          generatedCardIds.add(id)
          return id
        }
      }
      // Extremely unlikely; keep the id format valid even if the random
      // source was pathological.
      const fallback = `CD${String(Date.now() % (10 ** CARD_ID_DIGITS)).padStart(CARD_ID_DIGITS, '0')}`
      generatedCardIds.add(fallback)
      return fallback
    }

    function isPlainObject(value) {
      return value !== null && typeof value === 'object' && !Array.isArray(value)
    }

    function stableStringify(value) {
      if (value === null || typeof value !== 'object') return JSON.stringify(value)
      if (Array.isArray(value)) return `[${value.map((item) => stableStringify(item)).join(',')}]`
      const keys = Object.keys(value).filter((key) => value[key] !== undefined).sort()
      return `{${keys.map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(',')}}`
    }

    function hashText(value) {
      let hash = 0x811c9dc5
      const text = String(value ?? '')
      for (let index = 0; index < text.length; index += 1) {
        hash ^= text.charCodeAt(index)
        hash = Math.imul(hash, 0x01000193)
      }
      return (hash >>> 0).toString(16).padStart(8, '0')
    }

    function cardHash(metadata, relationships, data) {
      const stableMetadata = { ...metadata }
      delete stableMetadata.hash
      delete stableMetadata.createdAt
      delete stableMetadata.updatedAt
      return `fnv1a:${hashText(stableStringify({ metadata: stableMetadata, relationships, data }))}`
    }

    function normalizeCardRelationship(value) {
      if (!isPlainObject(value)) return null
      const targetInput = isPlainObject(value.target) ? value.target : { id: value.target }
      const targetId = targetInput.id === undefined || targetInput.id === null ? '' : String(targetInput.id)
      if (targetId === '') return null
      const target = {
        kind: targetInput.kind === 'card' ? 'card' : 'entity',
        id: targetId,
      }
      if (typeof targetInput.label === 'string' && targetInput.label !== '') target.label = targetInput.label
      const relationship = {
        predicate: String(value.predicate ?? value.type ?? value.kind ?? 'related'),
        target,
      }
      if (typeof value.id === 'string' && value.id !== '') relationship.id = value.id
      if (typeof value.label === 'string' && value.label !== '') relationship.label = value.label
      return relationship
    }

    function normalizeCard(value, options = {}) {
      if (!isPlainObject(value)) return null
      const metadataInput = isPlainObject(value.metadata) ? value.metadata : {}
      const id = typeof value.id === 'string' && CARD_ID_PATTERN.test(value.id)
        ? value.id
        : (typeof options.id === 'string' && CARD_ID_PATTERN.test(options.id) ? options.id : createCardId())
      const now = typeof options.now === 'string' ? options.now : new Date().toISOString()
      const metadata = { ...metadataInput }
      if (metadata.schemaVersion === undefined) metadata.schemaVersion = CARD_SCHEMA_VERSION
      if (typeof metadata.cardType !== 'string' || metadata.cardType === '') metadata.cardType = 'card'
      if (typeof metadata.label !== 'string' || metadata.label === '') {
        metadata.label = typeof metadata.title === 'string' && metadata.title !== ''
          ? metadata.title
          : (typeof value.label === 'string' && value.label !== '' ? value.label : id)
      }
      if (typeof metadata.createdAt !== 'string' || metadata.createdAt === '') metadata.createdAt = now
      if (typeof metadata.updatedAt !== 'string' || metadata.updatedAt === '') metadata.updatedAt = metadata.createdAt
      // TODO(external reconciliation): metadata.externalIds is reserved for
      // provider-specific ids (for example a Wikidata Q id). The current model
      // stores them and can search them as plain text, but no reconciliation
      // workflow is implemented yet.
      metadata.externalIds = isPlainObject(metadata.externalIds) ? metadata.externalIds : {}
      const relationships = []
      for (const item of Array.isArray(value.relationships) ? value.relationships : []) {
        const relationship = normalizeCardRelationship(item)
        if (relationship !== null) relationships.push(relationship)
      }
      const data = isPlainObject(value.data) ? value.data : {}
      metadata.hash = cardHash(metadata, relationships, data)
      return { id, metadata, relationships, data }
    }

    function cardLabel(card) {
      if (card === null || card === undefined) return ''
      return typeof card.metadata?.label === 'string' && card.metadata.label !== ''
        ? card.metadata.label
        : (typeof card.id === 'string' ? card.id : '')
    }

    function collectSearchStrings(value, out, depth = 0) {
      if (depth > 3 || out.length > 200) return
      if (typeof value === 'string' || typeof value === 'number') {
        const text = String(value)
        if (text !== '') out.push(text)
        return
      }
      if (Array.isArray(value)) {
        for (const item of value.slice(0, 20)) collectSearchStrings(item, out, depth + 1)
        return
      }
      if (!isPlainObject(value)) return
      for (const key of Object.keys(value)) {
        if (key === 'hash' || key === 'createdAt' || key === 'updatedAt' || key === 'markdown' || key === 'translations') continue
        collectSearchStrings(value[key], out, depth + 1)
      }
    }

    function cardSearchText(card) {
      const parts = []
      collectSearchStrings(card.metadata, parts)
      for (const relationship of card.relationships) {
        parts.push(relationship.predicate, relationship.label ?? '', relationship.target.id, relationship.target.label ?? '')
      }
      if (isPlainObject(card.data)) {
        if (typeof card.data.caption === 'string') parts.push(card.data.caption)
        else if (isPlainObject(card.data.caption)) collectSearchStrings(card.data.caption, parts, 1)
      }
      return parts.join(' ').toLowerCase()
    }

    function normalizeSharedEntity(value) {
      if (!isPlainObject(value)) return null
      const id = value.id === undefined || value.id === null ? '' : String(value.id)
      if (id === '') return null
      const entity = {
        id,
        kind: value.kind === 'class' ? 'class' : 'entity',
        label: typeof value.label === 'string' && value.label !== '' ? value.label : id,
        description: typeof value.description === 'string' ? value.description : '',
        iri: typeof value.iri === 'string' ? value.iri : (/^https?:\/\//i.test(id) ? id : ''),
        aliases: Array.isArray(value.aliases) ? value.aliases.filter((item) => typeof item === 'string') : [],
        classIds: Array.isArray(value.classIds) ? value.classIds.filter((item) => typeof item === 'string') : [],
        props: Array.isArray(value.props) ? value.props : [],
      }
      return entity
    }

    function entitySearchText(entity) {
      const parts = [entity.id, entity.label, entity.description, entity.iri, ...entity.aliases, ...entity.classIds]
      for (const prop of entity.props) {
        if (isPlainObject(prop)) {
          parts.push(prop.label ?? '', prop.value ?? '')
        }
      }
      return parts.join(' ').toLowerCase()
    }

    function searchScore(query, label, text) {
      if (query === '') return 1
      const q = query.toLowerCase()
      const normalizedLabel = label.toLowerCase()
      if (normalizedLabel === q) return 100
      if (normalizedLabel.startsWith(q)) return 80
      if (normalizedLabel.includes(q)) return 60
      const tokens = q.split(/\s+/).filter((token) => token !== '')
      if (tokens.length > 1 && tokens.every((token) => text.includes(token))) return 40
      return text.includes(q) ? 20 : 0
    }

    function createPlazaSharedContext() {
      const sources = new Map()
      const listeners = new Set()
      let snapshot = { revision: 0, cards: [], entities: [] }
      let cardsById = new Map()
      let entitiesById = new Map()

      function rebuild() {
        const cards = []
        const entities = []
        const nextCards = new Map()
        const nextEntities = new Map()
        for (const source of sources.values()) {
          for (const card of source.cards) {
            if (nextCards.has(card.id)) continue
            nextCards.set(card.id, { card, source: { providerId: source.providerId, tabId: source.tabId } })
          }
          for (const entity of source.entities) {
            if (nextEntities.has(entity.id)) continue
            nextEntities.set(entity.id, { entity, source: { providerId: source.providerId, tabId: source.tabId } })
          }
        }
        cardsById = nextCards
        entitiesById = nextEntities
        for (const entry of cardsById.values()) cards.push(entry)
        for (const entry of entitiesById.values()) entities.push(entry)
        snapshot = { revision: snapshot.revision + 1, cards, entities }
        for (const listener of listeners) listener()
      }

      function register(sourceId, payload = {}) {
        const cards = []
        for (const card of Array.isArray(payload.cards) ? payload.cards : []) {
          const normalized = normalizeCard(card)
          if (normalized !== null) cards.push(normalized)
        }
        const entities = []
        for (const entity of Array.isArray(payload.entities) ? payload.entities : []) {
          const normalized = normalizeSharedEntity(entity)
          if (normalized !== null) entities.push(normalized)
        }
        const entry = {
          providerId: typeof payload.providerId === 'string' ? payload.providerId : '',
          tabId: typeof payload.tabId === 'string' ? payload.tabId : null,
          cards,
          entities,
        }
        sources.set(sourceId, entry)
        rebuild()
        return () => {
          if (sources.get(sourceId) === entry) {
            sources.delete(sourceId)
            rebuild()
          }
        }
      }

      function pruneTabs(tabIds) {
        const keep = tabIds instanceof Set ? tabIds : new Set(tabIds)
        let changed = false
        for (const [sourceId, source] of sources) {
          if (source.tabId === null || keep.has(source.tabId)) continue
          sources.delete(sourceId)
          changed = true
        }
        if (changed) rebuild()
      }

      function search(query, options = {}) {
        const q = String(query ?? '').trim().toLowerCase()
        const allowed = Array.isArray(options.kinds) && options.kinds.length > 0
          ? new Set(options.kinds)
          : new Set(['all'])
        const allow = (kind) => allowed.has('all') || allowed.has(kind)
        const limit = Number.isFinite(options.limit) && options.limit > 0 ? options.limit : 50
        const results = []
        for (const entry of snapshot.entities) {
          const entity = entry.entity
          if (!allow(entity.kind)) continue
          const score = searchScore(q, entity.label, entitySearchText(entity))
          if (score === 0) continue
          results.push({
            score,
            kind: entity.kind,
            id: entity.id,
            label: entity.label,
            description: entity.description,
            iri: entity.iri,
            entity,
            source: entry.source,
          })
        }
        for (const entry of snapshot.cards) {
          if (!allow('card')) continue
          const card = entry.card
          const label = cardLabel(card)
          const score = searchScore(q, label, cardSearchText(card))
          if (score === 0) continue
          results.push({
            score,
            kind: 'card',
            id: card.id,
            label,
            description: typeof card.metadata.description === 'string' ? card.metadata.description : '',
            iri: typeof card.metadata.iri === 'string' ? card.metadata.iri : '',
            card,
            source: entry.source,
          })
        }
        const kindOrder = { entity: 0, card: 1, class: 2 }
        results.sort((left, right) => {
          const kindDelta = (kindOrder[left.kind] ?? 9) - (kindOrder[right.kind] ?? 9)
          if (kindDelta !== 0) return kindDelta
          if (right.score !== left.score) return right.score - left.score
          return left.label.localeCompare(right.label)
        })
        return results.slice(0, limit)
      }

      function subscribe(listener) {
        listeners.add(listener)
        return () => { listeners.delete(listener) }
      }

      return {
        subscribe,
        getSnapshot() { return snapshot },
        register,
        pruneTabs,
        search,
        getCard(id) { const entry = cardsById.get(id); return entry === undefined ? null : entry.card },
        getEntity(id) { const entry = entitiesById.get(id); return entry === undefined ? null : entry.entity },
      }
    }

    function createPlazaSearchController() {
      let state = { open: false, anchor: null, onSelect: null }
      let returnFocus = null
      const listeners = new Set()
      const set = (next) => {
        state = next
        for (const listener of listeners) listener()
      }
      return {
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        getSnapshot() { return state },
        open(options = {}) {
          const anchor = isPlainObject(options.anchor)
            && Number.isFinite(options.anchor.left)
            && Number.isFinite(options.anchor.top)
            ? { left: options.anchor.left, top: options.anchor.top }
            : null
          returnFocus = typeof document !== 'undefined' ? document.activeElement : null
          set({
            open: true,
            anchor,
            onSelect: typeof options.onSelect === 'function' ? options.onSelect : null,
          })
        },
        close(options = {}) {
          if (!state.open) return
          const focusTarget = options.restoreFocus === true ? returnFocus : null
          returnFocus = null
          set({ open: false, anchor: null, onSelect: null })
          if (focusTarget instanceof HTMLElement && focusTarget.isConnected) {
            setTimeout(() => {
              if (focusTarget.isConnected) focusTarget.focus()
            }, 0)
          }
        },
      }
    }

    const plazaShared = createPlazaSharedContext()
    const plazaSearch = createPlazaSearchController()

    function usePlazaSearchState() {
      const [state, setState] = React.useState(() => plazaSearch.getSnapshot())
      React.useEffect(() => plazaSearch.subscribe(() => setState(plazaSearch.getSnapshot())), [])
      return state
    }

    function usePlazaSharedSnapshot() {
      const [snapshot, setSnapshot] = React.useState(() => plazaShared.getSnapshot())
      React.useEffect(() => plazaShared.subscribe(() => setSnapshot(plazaShared.getSnapshot())), [])
      return snapshot
    }

    function PlazaSearchPalette() {
      const state = usePlazaSearchState()
      const sharedSnapshot = usePlazaSharedSnapshot()
      const [query, setQuery] = React.useState('')
      const [filter, setFilter] = React.useState('all')
      const [activeIndex, setActiveIndex] = React.useState(0)
      const inputRef = React.useRef(null)
      const paletteRef = React.useRef(null)
      const activeRowRef = React.useRef(null)

      React.useEffect(() => {
        if (!state.open) return
        setQuery('')
        setFilter('all')
        setActiveIndex(0)
      }, [state.open])

      React.useEffect(() => {
        if (state.open && inputRef.current !== null) {
          try { inputRef.current.focus() } catch { /* noop */ }
        }
      }, [state.open])

      React.useEffect(() => {
        setActiveIndex(0)
      }, [query, filter])

      React.useEffect(() => {
        if (state.open) return undefined
        setQuery('')
        setFilter('all')
        setActiveIndex(0)
        return undefined
      }, [state.open])

      React.useEffect(() => {
        if (!state.open || typeof document === 'undefined') return undefined
        const onPointerDown = (event) => {
          if (paletteRef.current === null) return
          if (event.target instanceof Node && paletteRef.current.contains(event.target)) return
          plazaSearch.close()
        }
        document.addEventListener('mousedown', onPointerDown, true)
        return () => document.removeEventListener('mousedown', onPointerDown, true)
      }, [state.open])

      const results = React.useMemo(
        () => plazaShared.search(query, {
          kinds: filter === 'all' ? ['all'] : [filter],
          limit: 50,
        }),
        [query, filter, sharedSnapshot.revision],
      )

      React.useEffect(() => {
        setActiveIndex((value) => (
          results.length === 0 ? 0 : Math.min(value, results.length - 1)
        ))
      }, [results.length])

      React.useEffect(() => {
        if (activeRowRef.current !== null) {
          try { activeRowRef.current.scrollIntoView({ block: 'nearest' }) } catch { /* noop */ }
        }
      }, [activeIndex, query, filter])

      if (!state.open) return null

      const selectResult = (result) => {
        const callback = state.onSelect
        plazaSearch.close({ restoreFocus: true })
        if (callback !== null) callback(result)
      }

      const onInputKeyDown = (event) => {
        if (event.nativeEvent?.isComposing || event.isComposing) return
        if (event.key === 'ArrowDown') {
          event.preventDefault()
          if (results.length > 0) setActiveIndex((value) => (value + 1) % results.length)
          return
        }
        if (event.key === 'ArrowUp') {
          event.preventDefault()
          if (results.length > 0) setActiveIndex((value) => (value - 1 + results.length) % results.length)
          return
        }
        if (event.key === 'Enter') {
          event.preventDefault()
          event.stopPropagation()
          if (event.ctrlKey || event.metaKey) return
          const result = results[activeIndex]
          if (result !== undefined) selectResult(result)
          return
        }
        if (event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          plazaSearch.close({ restoreFocus: true })
        }
      }

      const rows = []
      let lastKind = null
      results.forEach((result, index) => {
        if (result.kind !== lastKind) {
          lastKind = result.kind
          const sectionLabel = result.kind === 'class'
            ? en.sharedSearchSectionClasses
            : result.kind === 'card'
              ? en.sharedSearchSectionCards
              : en.sharedSearchSectionEntities
          rows.push(h('div', {
            key: `section-${result.kind}`,
            className: 'dsw-plaza-search-section',
          }, sectionLabel))
        }
        const kindLabel = result.kind === 'class'
          ? en.sharedSearchClassKind
          : result.kind === 'card'
            ? en.sharedSearchCardKind
            : en.sharedSearchEntityKind
        const sourceLabel = result.source?.providerId ? String(result.source.providerId).toUpperCase() : ''
        let meta = ''
        if (result.kind === 'card') {
          const cardType = result.card?.metadata?.cardType
          meta = [typeof cardType === 'string' ? cardType : '', result.id, sourceLabel].filter(Boolean).join(' · ')
        } else {
          meta = [result.iri, sourceLabel].filter(Boolean).join(' · ')
        }
        rows.push(h('button', {
          key: `${result.kind}-${result.id}`,
          type: 'button',
          role: 'option',
          ref: index === activeIndex ? activeRowRef : undefined,
          'aria-selected': index === activeIndex ? 'true' : 'false',
          className: cx('dsw-plaza-search-row', index === activeIndex && 'dsw-plaza-search-row-active'),
          onMouseEnter: () => setActiveIndex(index),
          onClick: () => selectResult(result),
        },
          h('span', { className: 'dsw-plaza-search-kind' }, kindLabel),
          h('span', { className: 'dsw-plaza-search-body' },
            h('span', { className: 'dsw-plaza-search-label' }, result.label),
            meta !== '' ? h('span', { className: 'dsw-plaza-search-meta' }, meta) : null)))
      })

      const viewportWidth = typeof window === 'undefined' ? 0 : window.innerWidth
      const viewportHeight = typeof window === 'undefined' ? 0 : window.innerHeight
      const style = state.anchor !== null && viewportWidth > 0
        ? {
            left: `${Math.max(8, Math.min(state.anchor.left, viewportWidth - 428))}px`,
            top: `${Math.max(8, Math.min(state.anchor.top, viewportHeight - 398))}px`,
          }
        : { left: '50%', top: '120px', transform: 'translateX(-50%)' }

      return h('div', {
        ref: paletteRef,
        className: 'dsw-plaza-search',
        role: 'dialog',
        'aria-label': en.sharedSearchTitle,
        style,
      },
        h('div', { className: 'dsw-plaza-search-head' },
          h('span', { className: 'dsw-plaza-search-icon', 'aria-hidden': 'true' }, '⌕'),
          h('input', {
            ref: inputRef,
            type: 'text',
            className: 'dsw-plaza-search-input',
            value: query,
            placeholder: en.sharedSearchPlaceholder,
            'aria-label': en.sharedSearchTitle,
            role: 'combobox',
            'aria-expanded': 'true',
            'aria-controls': 'dsw-plaza-search-results',
            spellCheck: false,
            onChange: (event) => setQuery(event.target.value),
            onKeyDown: onInputKeyDown,
          })),
        h('div', { className: 'dsw-plaza-search-tabs', role: 'tablist', 'aria-label': 'Search scope' },
          [['all', en.sharedSearchAll], ['entity', en.sharedSearchEntities], ['card', en.sharedSearchCards], ['class', en.sharedSearchClasses]].map(([value, label]) =>
            h('button', {
              key: value,
              type: 'button',
              role: 'tab',
              'aria-selected': filter === value ? 'true' : 'false',
              className: cx('dsw-plaza-search-tab', filter === value && 'dsw-plaza-search-tab-active'),
              onMouseDown: (event) => event.preventDefault(),
              onClick: () => setFilter(value),
            }, label))),
        h('div', { id: 'dsw-plaza-search-results', className: 'dsw-plaza-search-list', role: 'listbox' },
          rows.length > 0 ? rows : h('div', { className: 'dsw-plaza-search-empty' }, en.sharedSearchEmpty)),
        h('div', { className: 'dsw-plaza-search-foot' }, en.sharedSearchHint))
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

    /** Plaza glyph: a window split into the workspace's preview and tab regions. */
    function OpenPlazaIcon({ size = 16 }) {
      const s = typeof size === 'number' ? size : 16
      return h('svg', {
        viewBox: '0 0 18 18', width: s, height: s, 'aria-hidden': true,
        style: { display: 'block' },
      },
        h('rect', { x: 2, y: 3, width: 14, height: 12, rx: 2, fill: 'none', stroke: 'currentColor', strokeWidth: 1.4 }),
        h('line', { x1: 2, y1: 6.2, x2: 16, y2: 6.2, stroke: 'currentColor', strokeWidth: 1.4 }),
        h('line', { x1: 2, y1: 10.2, x2: 16, y2: 10.2, stroke: 'currentColor', strokeWidth: 1.1, opacity: 0.75 }),
        h('line', { x1: 11.5, y1: 6.2, x2: 11.5, y2: 15, stroke: 'currentColor', strokeWidth: 1.1, opacity: 0.75 }),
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
      .dsw-plaza-root { --dsw-plaza-editor-rail-width: ${PLAZA_EDITOR_RAIL_WIDTH}px; position: relative; display: flex;
        flex-direction: column; flex: 1; min-height: 0; width: 100%; height: 100%;
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); overflow: hidden; }
      html[data-plaza-surface] [data-plaza-frame] { grid-template-columns: 0px minmax(0px, 1fr) 0px !important; }
      html[data-plaza-surface] [data-plaza-sidebar-col] { display: none !important; }
      html[data-plaza-surface] [data-sidebar-mask],
      html[data-plaza-surface] [data-shell-leading],
      html[data-plaza-surface] [data-side="sidebar"] { display: none !important; }
      .dsw-plaza-header { display: flex; align-items: center; gap: 8px; padding: 8px 12px;
        border-bottom: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); flex: none; }
      .dsw-plaza-title { font-size: calc(15px * var(--dsw-plaza-font-scale, 1)); font-weight: 600; line-height: calc(24px * var(--dsw-plaza-font-scale, 1)); margin-right: 4px; flex: none; }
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
        color: var(--dsw-alias-label-secondary); font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); line-height: calc(22px * var(--dsw-plaza-font-scale, 1)); padding: 2px 4px 2px 8px;
        cursor: grab; white-space: nowrap; border-radius: 6px; }
      .dsw-plaza-tab-label:active, .dsw-plaza-tab-dragging .dsw-plaza-tab-label { cursor: grabbing; }
      .dsw-plaza-tab-label:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .dsw-plaza-tab-active .dsw-plaza-tab-label { color: var(--dsw-alias-label-primary); }
      .dsw-plaza-tab-active .dsw-plaza-tab-close { color: var(--dsw-alias-label-primary); }
      .dsw-plaza-tab-close { appearance: none; border: 0; background: transparent; color: var(--dsw-alias-label-secondary);
        width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center;
        border-radius: 4px; cursor: pointer; font-size: calc(15px * var(--dsw-plaza-font-scale, 1)); line-height: 1; padding: 0; flex: none; }
      .dsw-plaza-tab-close:hover { background: var(--dsw-alias-bg-layer-3, rgba(0,0,0,0.08)); }
      .dsw-plaza-addwrap { flex: none; }
      .dsw-plaza-tab-input { width: 130px; box-sizing: border-box; background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-brand-primary);
        border-radius: 6px; font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); line-height: calc(20px * var(--dsw-plaza-font-scale, 1)); padding: 1px 6px; user-select: text; }
      .dsw-plaza-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
        overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
      .dsw-plaza-menu { min-width: 190px;
        background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        box-shadow: 0 6px 24px rgba(0,0,0,0.18); padding: 4px; z-index: 30; }
      .dsw-plaza-menu-item { appearance: none; width: 100%; border: 0; background: transparent; text-align: left;
        color: var(--dsw-alias-label-primary); font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); line-height: calc(22px * var(--dsw-plaza-font-scale, 1)); padding: 5px 10px;
        border-radius: 6px; cursor: pointer; white-space: nowrap; }
      .dsw-plaza-menu-item:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-menu-item-danger { color: var(--dsw-alias-state-error-primary); }
      .dsw-plaza-menu-sep { height: 1px; margin: 4px 2px; background: var(--dsw-alias-border-l1); }
      .dsw-plaza-card-menu { z-index: 1200; }
      .dsw-plaza-menu-empty { padding: 6px 10px; font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-label-secondary); white-space: normal; }
      .dsw-plaza-search { position: fixed; z-index: 1300; width: min(440px, calc(100vw - 16px));
        max-height: min(460px, calc(100vh - 16px)); display: flex; flex-direction: column;
        overflow: hidden; border: 0; border-radius: var(--dsw-radius-lg, 12px);
        --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
        --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
        --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
        background: var(--dsw-menu-surface-fill, var(--dsw-alias-bg-overlay));
        backdrop-filter: var(--dsw-menu-backdrop-filter, none);
        color: var(--dsw-alias-label-primary);
        box-shadow: var(--dsw-elevation-prominent, 0 10px 32px rgba(0, 0, 0, 0.28));
        font-family: inherit; font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); line-height: calc(20px * var(--dsw-plaza-font-scale, 1)); }
      .dsw-plaza-search-head { flex: none; display: flex; align-items: center; gap: 6px;
        padding: 7px 10px 7px 12px; border-bottom: 0.5px solid var(--dsw-alias-border-l2);
        color: var(--dsw-alias-label-tertiary); }
      .dsw-plaza-search-icon { flex: none; display: inline-flex; width: 14px; height: 14px;
        align-items: center; justify-content: center; color: var(--dsw-alias-label-tertiary); }
      .dsw-plaza-search-input { flex: 1; min-width: 0; width: auto; box-sizing: border-box;
        border: 0; background: transparent; color: var(--dsw-alias-label-primary);
        padding: 0; font: inherit; font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); line-height: calc(20px * var(--dsw-plaza-font-scale, 1)); outline: none; }
      .dsw-plaza-search-input::placeholder { color: var(--dsw-alias-label-tertiary); }
      .dsw-plaza-search-tabs { flex: none; display: flex; gap: 2px; margin: 8px 8px 0;
        padding: 4px; border-radius: var(--dsw-radius-md, 8px);
        background: var(--dsw-alias-interactive-bg-hover); }
      .dsw-plaza-search-tab { appearance: none; -webkit-appearance: none; flex: 1; min-width: 0;
        height: 26px; border: 0; border-radius: var(--dsw-radius-sm, 6px); background: transparent;
        color: var(--dsw-alias-label-secondary); font: inherit; font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); line-height: calc(18px * var(--dsw-plaza-font-scale, 1));
        font-weight: 500; cursor: pointer; white-space: nowrap;
        transition: color 120ms ease, background-color 120ms ease, box-shadow 120ms ease; }
      .dsw-plaza-search-tab:hover { color: var(--dsw-alias-label-primary); }
      .dsw-plaza-search-tab-active { color: var(--dsw-alias-label-primary);
        background: var(--dsw-alias-bg-layer-1); box-shadow: var(--dsw-elevation-soft); }
      .dsw-plaza-search-tab:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: -2px; }
      .dsw-plaza-search-list { min-height: 0; overflow-y: auto; padding: 6px; margin-top: 4px; }
      .dsw-plaza-search-section { padding: 6px 6px 3px; font-size: calc(10px * var(--dsw-plaza-font-scale, 1)); font-weight: 600;
        letter-spacing: 0.06em; text-transform: uppercase; color: var(--dsw-alias-label-tertiary); }
      .dsw-plaza-search-row { appearance: none; -webkit-appearance: none; display: flex; align-items: flex-start;
        gap: 8px; width: 100%; box-sizing: border-box; border: 0;
        border-radius: var(--dsw-radius-md, 8px); background: transparent;
        color: var(--dsw-alias-label-primary); text-align: left; padding: 7px 8px; cursor: pointer; }
      .dsw-plaza-search-row:hover, .dsw-plaza-search-row-active {
        background: var(--dsw-alias-interactive-bg-hover); }
      .dsw-plaza-search-row:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: -2px; }
      .dsw-plaza-search-kind { flex: none; margin-top: 1px; padding: 0 6px; border-radius: 999px;
        border: 0.5px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2);
        font-size: calc(10px * var(--dsw-plaza-font-scale, 1)); line-height: calc(16px * var(--dsw-plaza-font-scale, 1));
        color: var(--dsw-alias-label-secondary); }
      .dsw-plaza-search-body { min-width: 0; display: flex; flex-direction: column; }
      .dsw-plaza-search-label { font-weight: 500; line-height: calc(20px * var(--dsw-plaza-font-scale, 1)); overflow-wrap: anywhere; }
      .dsw-plaza-search-meta { margin-top: 1px; font-size: calc(11px * var(--dsw-plaza-font-scale, 1)); line-height: calc(15px * var(--dsw-plaza-font-scale, 1));
        color: var(--dsw-alias-label-tertiary); overflow-wrap: anywhere; }
      .dsw-plaza-search-empty { padding: 16px 12px; color: var(--dsw-alias-label-tertiary);
        text-align: center; }
      .dsw-plaza-search-foot { flex: none; border-top: 0.5px solid var(--dsw-alias-border-l2);
        padding: 6px 10px; color: var(--dsw-alias-label-tertiary); font-size: calc(10.5px * var(--dsw-plaza-font-scale, 1));
        line-height: calc(15px * var(--dsw-plaza-font-scale, 1)); }
      .dsw-plaza-iconbtn { appearance: none; border: 1px solid transparent; background: transparent;
        color: var(--dsw-alias-label-secondary); width: 28px; height: 28px; display: inline-flex;
        align-items: center; justify-content: center; border-radius: 6px; cursor: pointer; flex: none; }
      .dsw-plaza-iconbtn:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-body { position: relative; flex: 1; min-height: 0; }
      .dsw-plaza-canvas { position: absolute; inset: 0; }
      .dsw-plaza-empty { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center;
        justify-content: center; gap: 6px; text-align: center; padding: 24px; }
      .dsw-plaza-empty-title { font-size: calc(15px * var(--dsw-plaza-font-scale, 1)); font-weight: 600; color: var(--dsw-alias-label-primary); }
      .dsw-plaza-empty-body { font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-label-secondary); max-width: 340px; }
      .dsw-plaza-error { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center;
        justify-content: center; gap: 8px; padding: 24px; text-align: center; }
      .dsw-plaza-error-title { font-size: calc(15px * var(--dsw-plaza-font-scale, 1)); font-weight: 600; color: var(--dsw-alias-state-error-primary); }
      .dsw-plaza-error-body { font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-label-secondary); max-width: 480px;
        white-space: pre-wrap; word-break: break-word; }
      .dsw-plaza-editor { position: absolute; top: 0; right: 0; bottom: 0; max-width: 92%;
        box-sizing: border-box; background: var(--dsw-alias-bg-layer-1); border-left: 1px solid var(--dsw-alias-border-l1);
        box-shadow: 0 0 24px rgba(0,0,0,0.18); display: flex; flex-direction: column; z-index: 2;
        transition: transform 0.16s ease; }
      .dsw-plaza-editor-folded { transform: translateX(100%); box-shadow: none; }
      .dsw-plaza-editor-rail { appearance: none; -webkit-appearance: none; position: absolute;
        top: 0; right: 0; bottom: 0; width: var(--dsw-plaza-editor-rail-width); z-index: 3;
        display: flex; flex-direction: column;
        align-items: center; gap: 8px; padding: 8px 0; box-sizing: border-box; border: 0;
        border-left: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-secondary); cursor: pointer; font: inherit;
        box-shadow: 0 0 12px rgba(0,0,0,0.12); }
      .dsw-plaza-editor-rail:hover { color: var(--dsw-alias-label-primary);
        background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-editor-rail:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: -2px; }
      .dsw-plaza-editor-rail-label { writing-mode: vertical-rl; font-size: calc(11px * var(--dsw-plaza-font-scale, 1)); line-height: 1;
        letter-spacing: 0.02em; user-select: none; }
      .dsw-plaza-resizer { position: absolute; left: -4px; top: 0; bottom: 0; width: 9px;
        cursor: col-resize; touch-action: none; z-index: 3; }
      .dsw-plaza-resizer::after { content: ''; position: absolute; left: 3px; top: 0; bottom: 0; width: 2px;
        border-radius: 1px; background: transparent; transition: background 0.12s ease; }
      .dsw-plaza-resizer:hover::after { background: var(--dsw-alias-brand-primary); }
      .dsw-plaza-editor-head { display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 8px 12px; border-bottom: 1px solid var(--dsw-alias-border-l1); flex: none; }
      .dsw-plaza-editor-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis;
        white-space: nowrap; font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); font-weight: 600; color: var(--dsw-alias-label-primary); }
      .dsw-plaza-editor-body { flex: 1; min-height: 0; overflow-y: auto; padding: 12px; }
      .dsw-plaza-iconbtn-active { color: var(--dsw-alias-brand-primary); }
      .dsw-plaza-iconbtn:disabled { opacity: 0.45; cursor: default; }
      .dsw-plaza-sidebar-open { appearance: none; -webkit-appearance: none; flex: none;
        display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px;
        box-sizing: border-box; padding: 0; border: 0.5px solid var(--dsw-alias-border-l3);
        border-radius: 999px; background: transparent; color: var(--dsw-alias-label-primary);
        font: inherit; line-height: 1; cursor: pointer; }
      .dsw-plaza-sidebar-open:hover { background: var(--dsw-alias-interactive-bg-hover); }
      .dsw-plaza-sidebar-open:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px; }
      .dsw-plaza-sidebar-open-rail { width: 36px; height: 36px; padding: 0; border-color: transparent;
        background: transparent; }
      .dsw-plaza-openbtn { appearance: none; border: 1px solid transparent; background: transparent;
        color: var(--dsw-alias-label-secondary); height: 28px; padding: 0 8px; display: inline-flex;
        align-items: center; justify-content: center; gap: 4px; border-radius: 6px; cursor: pointer;
        font: inherit; font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); flex: none; }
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
        color: var(--dsw-alias-label-secondary); font-size: calc(11px * var(--dsw-plaza-font-scale, 1)); line-height: calc(18px * var(--dsw-plaza-font-scale, 1)); }
      .dsw-plaza-chat-session-label { flex: none; }
      .dsw-plaza-chat-session-select { max-width: 260px; min-width: 0; height: 24px; box-sizing: border-box;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary); font: inherit; font-size: calc(11px * var(--dsw-plaza-font-scale, 1)); line-height: calc(18px * var(--dsw-plaza-font-scale, 1)); padding: 0 6px; }
      .dsw-plaza-chat-dock-btn { appearance: none; border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px;
        background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: calc(11px * var(--dsw-plaza-font-scale, 1));
        line-height: calc(18px * var(--dsw-plaza-font-scale, 1)); padding: 2px 8px; cursor: pointer; white-space: nowrap; }
      .dsw-plaza-chat-dock-btn:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-composer-toggle { position: absolute; left: 12px; bottom: 12px; z-index: 4; width: 32px; height: 32px;
        padding: 0; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 50%; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
        box-shadow: 0 6px 20px rgba(0,0,0,0.25); cursor: pointer; }
      .dsw-plaza-composer-toggle:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-composer-toggle-active { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
      .dsw-plaza-composer-toggle:disabled { opacity: 0.45; cursor: default; }
      .dsw-plaza-modal-backdrop { position: absolute; inset: 0; z-index: 50; display: flex; align-items: center;
        justify-content: center; padding: 24px; box-sizing: border-box; background: rgba(0,0,0,0.35); }
      .dsw-plaza-open-dialog { width: min(720px, 92%); height: min(72vh, 600px); max-height: 92%; display: flex;
        flex-direction: column; background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 10px; box-shadow: 0 12px 40px rgba(0,0,0,0.3); overflow: hidden; }
      .dsw-plaza-open-head { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 8px 10px 8px 14px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
      .dsw-plaza-open-title { font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); font-weight: 600; color: var(--dsw-alias-label-primary); }
      .dsw-plaza-open-searchrow { flex: none; padding: 10px 12px 6px; }
      .dsw-plaza-open-search { width: 100%; box-sizing: border-box; background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px;
        font: inherit; font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); line-height: calc(20px * var(--dsw-plaza-font-scale, 1)); padding: 6px 10px; }
      .dsw-plaza-open-search:focus { outline: none; border-color: var(--dsw-alias-brand-primary); }
      .dsw-plaza-detail { display: flex; flex-direction: column; gap: 12px; }
      .dsw-plaza-detail-heading { font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); font-weight: 600; color: var(--dsw-alias-label-primary); }
      .dsw-plaza-detail-note { font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); line-height: calc(18px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-label-secondary); }
      .dsw-plaza-detail-preview { display: block; width: 100%; max-height: 220px; object-fit: contain;
        background: var(--dsw-alias-bg-layer-2); border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; }
      .dsw-plaza-detail-preview-note { display: flex; align-items: center; justify-content: center; min-height: 100px;
        padding: 8px; box-sizing: border-box; background: var(--dsw-alias-bg-layer-2);
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; font-size: calc(11px * var(--dsw-plaza-font-scale, 1));
        color: var(--dsw-alias-label-tertiary); text-align: center; }
      .dsw-plaza-detail-section { display: flex; flex-direction: column; gap: 6px; }
      .dsw-plaza-detail-title { font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); font-weight: 600; color: var(--dsw-alias-label-primary); }
      .dsw-plaza-detail-texthead { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .dsw-plaza-detail-langselect { max-width: 58%; background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px;
        font: inherit; font-size: calc(11px * var(--dsw-plaza-font-scale, 1)); line-height: calc(16px * var(--dsw-plaza-font-scale, 1)); padding: 2px 4px; }
      .dsw-plaza-detail-disclosure { appearance: none; border: 0; background: transparent; color: var(--dsw-alias-label-primary);
        display: flex; align-items: center; gap: 4px; width: 100%; padding: 2px 0; font: inherit; font-size: calc(12px * var(--dsw-plaza-font-scale, 1));
        font-weight: 600; text-align: left; cursor: pointer; }
      .dsw-plaza-detail-disclosure:hover { color: var(--dsw-alias-brand-primary); }
      .dsw-plaza-detail-disclosure:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; border-radius: 4px; }
      .dsw-plaza-detail-disclosure-caret { flex: none; width: 12px; color: var(--dsw-alias-label-secondary); font-size: calc(10px * var(--dsw-plaza-font-scale, 1)); }
      .dsw-plaza-detail-disclosure-body { display: flex; flex-direction: column; gap: 6px; }
      .dsw-plaza-detail-row { display: grid; grid-template-columns: 86px minmax(0, 1fr); gap: 6px;
        font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); line-height: calc(17px * var(--dsw-plaza-font-scale, 1)); }
      .dsw-plaza-detail-label { color: var(--dsw-alias-label-secondary); }
      .dsw-plaza-detail-value { color: var(--dsw-alias-label-primary); word-break: break-word; white-space: pre-wrap; }
      .dsw-plaza-detail-text { max-height: 220px; overflow: auto; padding: 8px; box-sizing: border-box;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary); font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); line-height: calc(17px * var(--dsw-plaza-font-scale, 1));
        white-space: pre-wrap; word-break: break-word; }
      .dsw-plaza-settings { position: absolute; inset: 0; overflow-y: auto; padding: 20px 24px; box-sizing: border-box; }
      .dsw-plaza-settings-title { font-size: calc(16px * var(--dsw-plaza-font-scale, 1)); font-weight: 600; color: var(--dsw-alias-label-primary); margin-bottom: 4px; }
      .dsw-plaza-settings-subtitle { font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-label-secondary); margin-bottom: 20px; max-width: 560px; }
      .dsw-plaza-settings-section { margin-bottom: 24px; }
      .dsw-plaza-settings-section-title { font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); font-weight: 600; color: var(--dsw-alias-label-primary); margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
      .dsw-plaza-setting-field { margin-bottom: 16px; max-width: 640px; }
      .dsw-plaza-setting-label { display: block; font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-label-secondary); margin-bottom: 4px; }
      .dsw-plaza-setting-row { display: flex; align-items: center; gap: 6px; }
      .dsw-plaza-setting-row .dsw-plaza-setting-input { flex: 1; min-width: 0; width: auto; }
      .dsw-plaza-setting-input { width: 100%; box-sizing: border-box; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); line-height: calc(20px * var(--dsw-plaza-font-scale, 1)); padding: 6px 10px; }
      .dsw-plaza-setting-desc { font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-label-secondary); margin-top: 4px; }
      .dsw-plaza-setting-saved { font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-state-success-primary); margin-top: 4px; }
      .dsw-plaza-settings-back { appearance: none; border: 1px solid var(--dsw-alias-border-l1); background: transparent; color: var(--dsw-alias-label-secondary); font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); line-height: calc(24px * var(--dsw-plaza-font-scale, 1)); padding: 2px 12px; border-radius: 6px; cursor: pointer; margin-bottom: 16px; }
      .dsw-plaza-settings-back:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-toast { position: absolute; top: 12px; right: 12px; max-width: 440px; z-index: 20; font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); line-height: calc(18px * var(--dsw-plaza-font-scale, 1)); padding: 8px 12px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); border: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-primary); box-shadow: 0 4px 16px rgba(0,0,0,0.18); word-break: break-word; }
      .dsw-plaza-toast-error { border-color: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); }
      .dsw-plaza-board { position: absolute; inset: 0; overflow: hidden; background-color: var(--dsw-alias-bg-base); touch-action: none; cursor: grab; user-select: none; }
      .dsw-plaza-board:active { cursor: grabbing; }
      .dsw-plaza-board-world { position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform; }
      .dsw-plaza-board-img { position: absolute; left: 0; top: 0; transform-origin: 0 0; max-width: none; max-height: none; cursor: move; box-shadow: 0 0 0 1px var(--dsw-alias-border-l1), 0 6px 20px rgba(0,0,0,0.25); user-select: none; -webkit-user-drag: none; }
      .dsw-plaza-board-hint { position: absolute; left: 52px; bottom: 12px; max-width: calc(100% - 230px); box-sizing: border-box;
        padding: 3px 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-tertiary); font-size: calc(11px * var(--dsw-plaza-font-scale, 1)); line-height: calc(16px * var(--dsw-plaza-font-scale, 1)); pointer-events: none; }
      .dsw-plaza-board-toolbar { position: absolute; right: 12px; bottom: 12px; display: flex; align-items: center; gap: 2px; padding: 3px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); box-shadow: 0 6px 20px rgba(0,0,0,0.25); }
      .dsw-plaza-board-btn { width: 26px; height: 26px; padding: 0; border: none; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-primary); font-size: calc(15px * var(--dsw-plaza-font-scale, 1)); line-height: 1; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
      .dsw-plaza-board-btn:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-board-pct { min-width: 46px; height: 26px; padding: 0 8px; border: none; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); line-height: 1; cursor: pointer; }
      .dsw-plaza-board-pct:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-board-img-selected { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .dsw-plaza-board-img-loading { min-width: 84px; min-height: 60px; background: var(--dsw-alias-bg-layer-2); display: flex; align-items: center; justify-content: center; font-size: calc(11px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-label-tertiary); padding: 6px 10px; box-sizing: border-box; }
      .dsw-plaza-board-btn-danger:hover { background: var(--dsw-alias-state-error-primary); color: #fff; }
      .dsw-plaza-board-btn-active { color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-board-notice { position: absolute; left: 12px; top: 12px; z-index: 5; max-width: 440px; font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); line-height: calc(18px * var(--dsw-plaza-font-scale, 1)); padding: 6px 10px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); border: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-primary); box-shadow: 0 4px 16px rgba(0,0,0,0.18); word-break: break-word; pointer-events: none; }
      .dsw-plaza-board-notice-error { border-color: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); }
      .dsw-plaza-marquee { position: absolute; z-index: 4; box-sizing: border-box; border: 1px dashed var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent); pointer-events: none; }
      .dsw-plaza-card { position: absolute; left: 0; top: 0; transform-origin: 0 0; box-sizing: border-box; background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; box-shadow: 0 6px 20px rgba(0,0,0,0.25); cursor: move; overflow: hidden; user-select: none; }
      .dsw-plaza-card-selected { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; z-index: 2; }
      .dsw-plaza-card-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; height: 28px; padding: 0 6px 0 8px; box-sizing: border-box; border-bottom: 1px solid var(--dsw-alias-border-l1); font-size: calc(11px * var(--dsw-plaza-font-scale, 1)); line-height: calc(16px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-label-secondary); }
      .dsw-plaza-card-title { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
      .dsw-plaza-card-id { font-weight: 600; color: var(--dsw-alias-label-primary); }
      .dsw-plaza-card-provenance { color: var(--dsw-alias-label-secondary); }
      .dsw-plaza-card-menu-btn { appearance: none; flex: none; width: 22px; height: 22px; padding: 0; border: 0; border-radius: 4px; background: transparent; color: var(--dsw-alias-label-secondary); font-size: calc(16px * var(--dsw-plaza-font-scale, 1)); line-height: 1; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
      .dsw-plaza-card-menu-btn:hover, .dsw-plaza-card-menu-btn[aria-expanded="true"] { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-card-menu-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
      .dsw-plaza-card-stage { position: relative; width: 100%; overflow: hidden; background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-card-img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: contain; user-select: none; -webkit-user-drag: none; }
      .dsw-plaza-card-stage-note { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 8px; box-sizing: border-box; text-align: center; font-size: calc(11px * var(--dsw-plaza-font-scale, 1)); line-height: calc(16px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-label-tertiary); word-break: break-word; }
      .dsw-plaza-card-overlays { position: absolute; inset: 0; pointer-events: none; }
      .dsw-plaza-card-block { position: absolute; box-sizing: border-box; overflow: hidden; pointer-events: auto; border: 1px solid; border-radius: 2px; font-size: calc(9px * var(--dsw-plaza-font-scale, 1)); line-height: 1.1; padding: 1px 2px; white-space: pre-wrap; word-break: break-word; color: rgba(255,255,255,0.92); text-shadow: 0 1px 2px rgba(0,0,0,0.85); background: rgba(0,0,0,0.35); cursor: move; }
      .dsw-plaza-card-block-top { border-color: rgba(96,165,250,0.95); background: rgba(37,99,235,0.22); }
      .dsw-plaza-card-block-bottom { border-color: rgba(74,222,128,0.95); background: rgba(22,163,74,0.22); }
      .dsw-plaza-card-block-left { border-color: rgba(251,191,36,0.95); background: rgba(217,119,6,0.22); }
      .dsw-plaza-card-block-right { border-color: rgba(196,181,253,0.95); background: rgba(124,58,237,0.22); }
      .dsw-plaza-card-block-center { border-color: rgba(203,213,225,0.95); background: rgba(100,116,139,0.22); }
      .dsw-plaza-card-picture { position: absolute; box-sizing: border-box; overflow: hidden; pointer-events: auto; border: 1px dashed rgba(244,114,182,0.95); background: rgba(236,72,153,0.08); border-radius: 2px; cursor: move; }
      .dsw-plaza-card-picture-sam2 { border-color: rgba(45,212,191,0.95); background: rgba(20,184,166,0.10); }
      .dsw-plaza-card-picture-label { display: inline-block; font-size: calc(8px * var(--dsw-plaza-font-scale, 1)); line-height: calc(11px * var(--dsw-plaza-font-scale, 1)); padding: 0 3px; background: rgba(0,0,0,0.55); color: #fff; white-space: nowrap; }
      .dsw-plaza-card-expanded { z-index: 3; }
      .dsw-plaza-card-selected.dsw-plaza-card-expanded { z-index: 4; }
      .dsw-plaza-card-foot { height: 38px; box-sizing: border-box; border-top: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); overflow: hidden; }
      .dsw-plaza-card-foot.is-open { height: auto; max-height: 240px; overflow-y: auto; overscroll-behavior: contain; }
      .dsw-plaza-card-foot-toggle { display: flex; align-items: flex-start; gap: 4px; width: 100%; height: 100%; padding: 3px 8px; box-sizing: border-box; border: 0; background: transparent; color: inherit; font-family: inherit; font-size: calc(10px * var(--dsw-plaza-font-scale, 1)); line-height: calc(14px * var(--dsw-plaza-font-scale, 1)); text-align: left; cursor: pointer; overflow: hidden; }
      .dsw-plaza-card-foot-toggle:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-card-foot.is-open .dsw-plaza-card-foot-toggle { height: auto; align-items: flex-start; }
      .dsw-plaza-card-foot-caret { flex: none; width: 12px; color: var(--dsw-alias-label-secondary); }
      .dsw-plaza-card-foot-text { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; white-space: pre-wrap; word-break: break-word; }
      .dsw-plaza-card-foot.is-open .dsw-plaza-card-foot-text { display: block; -webkit-line-clamp: unset; overflow: visible; }
      .dsw-plaza-card-foot-empty { padding: 3px 8px; font-size: calc(10px * var(--dsw-plaza-font-scale, 1)); line-height: calc(14px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-label-tertiary); }
      .dsw-plaza-card-notice { flex: none; padding: 4px 6px; border-bottom: 1px solid var(--dsw-alias-border-l1); font-size: calc(11px * var(--dsw-plaza-font-scale, 1)); line-height: calc(16px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-label-secondary); white-space: pre-wrap; word-break: break-word; }
      .dsw-plaza-card-notice-error { color: var(--dsw-alias-state-error-primary); }
      .dsw-plaza-editor-head-col { display: flex; flex-direction: column; gap: 8px; flex: 1; min-width: 0; }
      .dsw-plaza-savecfg { display: flex; align-items: center; gap: 6px; width: 100%; }
      .dsw-plaza-savecfg-workspace { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        color: var(--dsw-alias-label-tertiary); font-size: calc(12px * var(--dsw-plaza-font-scale, 1));
        line-height: calc(20px * var(--dsw-plaza-font-scale, 1)); }
      .dsw-plaza-savecfg-btn { appearance: none; border: 1px solid var(--dsw-alias-border-l1); background: transparent;
        color: var(--dsw-alias-label-secondary); font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); line-height: calc(20px * var(--dsw-plaza-font-scale, 1)); padding: 2px 10px;
        border-radius: 6px; cursor: pointer; white-space: nowrap; }
      .dsw-plaza-savecfg-btn:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-savecfg-save { appearance: none; border: 1px solid var(--dsw-alias-brand-primary);
        background: var(--dsw-alias-brand-primary); color: #fff; font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); line-height: calc(20px * var(--dsw-plaza-font-scale, 1));
        padding: 2px 12px; border-radius: 6px; cursor: pointer; white-space: nowrap; }
      .dsw-plaza-savecfg-save:hover { filter: brightness(1.06); }
      .dsw-plaza-savecfg-save:disabled { opacity: 0.55; cursor: default; }
      .dsw-plaza-picker { display: flex; flex-direction: column; gap: 4px; width: 100%; max-height: 220px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); overflow: hidden; }
      .dsw-plaza-picker-foot { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding: 4px 6px; border-top: 1px solid var(--dsw-alias-border-l1); }
      .dsw-plaza-fs { flex: 1; min-height: 0; display: flex; flex-direction: column; }
      .dsw-plaza-fs-toolbar { flex: none; display: flex; align-items: center; gap: 4px; padding: 4px 6px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
      .dsw-plaza-fs-btn { flex: none; width: 24px; height: 24px; padding: 0; border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); line-height: 1; cursor: pointer; }
      .dsw-plaza-fs-btn-wide { width: auto; padding: 0 6px; font-size: calc(11px * var(--dsw-plaza-font-scale, 1)); }
      .dsw-plaza-fs-btn:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-fs-path { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: calc(11px * var(--dsw-plaza-font-scale, 1)); line-height: calc(16px * var(--dsw-plaza-font-scale, 1)); color: var(--dsw-alias-label-tertiary); }
      .dsw-plaza-fs-list { flex: 1; min-height: 0; overflow: auto; padding: 4px 6px; }
      .dsw-plaza-tree-row { display: flex; align-items: center; gap: 6px; box-sizing: border-box; width: 100%; padding: 2px 6px; border: none; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: calc(13px * var(--dsw-plaza-font-scale, 1)); text-align: left; cursor: pointer; }
      .dsw-plaza-tree-row:hover { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-tree-selected { background: var(--dsw-alias-bg-layer-2); }
      .dsw-plaza-tree-caret { flex: none; width: 12px; color: var(--dsw-alias-label-tertiary); font-family: ui-monospace, monospace; font-size: calc(10px * var(--dsw-plaza-font-scale, 1)); }
      .dsw-plaza-tree-note { padding: 2px 6px; color: var(--dsw-alias-label-tertiary); font-size: calc(12px * var(--dsw-plaza-font-scale, 1)); }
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

    const PLAZA_BROWSER_TITLE = 'DSH Plaza'

    /** Browser tab title for the currently active Plaza data-view tab. */
    function plazaBrowserTitle(tab, providers) {
      if (tab === null) return PLAZA_BROWSER_TITLE
      return `${PLAZA_BROWSER_TITLE} | ${resolveTabLabel(tab, providers)}`
    }

    // ---- Plaza tab state -------------------------------------------------
    // The standalone Plaza Surface edits one persisted tab set. The store is
    // module-level so every Plaza mount in this browser tab shares it.
    function createPlazaTabStore() {
      let state = {
        tabs: [],
        activeTabId: null,
        booted: false,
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

    /** The Plaza tab strip mounted in the standalone Plaza header. */
    function PlazaTabBar() {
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

      return h(React.Fragment, null, tabList, addControl, status)
    }

    // -------------------------------------------------------------------
    // Settings page — extensible: add sections/fields to SETTINGS_SCHEMA
    // -------------------------------------------------------------------
    const SETTINGS_SCHEMA = [
      {
        id: 'workspace',
        title: en.workspaceSection,
        fields: [
          {
            key: 'workspace',
            label: en.workspaceLabel,
            description: en.workspaceDesc,
            kind: 'text',
            placeholder: en.workspacePlaceholder,
            browse: true,
          },
        ],
      },
      {
        id: 'appearance',
        title: en.appearanceSection,
        fields: [
          {
            key: 'fontSize',
            label: en.fontSizeLabel,
            description: en.fontSizeDesc,
            kind: 'number',
            min: 10,
            max: 18,
            step: 1,
            placeholder: '13',
          },
        ],
      },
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

    function SettingField({
      field, value, onSave, sessionId, renderFactorySlot, listDirectory, createDirectory,
    }) {
      const format = (next) => (next === undefined || next === null ? '' : String(next))
      const [draft, setDraft] = React.useState(format(value))
      const [saved, setSaved] = React.useState(false)
      const [browserOpen, setBrowserOpen] = React.useState(false)

      React.useEffect(() => { setDraft(format(value)) }, [value])

      const commit = () => {
        const trimmed = draft.trim()
        if (trimmed === '') { setDraft(format(value)); return }
        if (field.kind === 'number') {
          const parsed = Number(trimmed)
          if (!Number.isFinite(parsed)) { setDraft(format(value)); return }
          const next = Math.min(field.max ?? parsed, Math.max(field.min ?? parsed, Math.round(parsed)))
          if (next === value) { setDraft(format(value)); return }
          onSave(next)
          setSaved(true)
          return
        }
        if (trimmed === value) { setDraft(format(value)); return }
        onSave(trimmed)
        setSaved(true)
      }

      const inputProps = {
        type: field.kind === 'number' ? 'number' : 'text',
        className: 'dsw-plaza-setting-input',
        value: draft,
        placeholder: field.placeholder,
        spellCheck: false,
        onChange: (event) => { setDraft(event.target.value); setSaved(false) },
        onBlur: commit,
        onKeyDown: (event) => {
          if (event.key === 'Enter') event.target.blur()
          else if (event.key === 'Escape') { setDraft(format(value)); event.target.blur() }
        },
      }
      if (field.kind === 'number') {
        inputProps.min = field.min
        inputProps.max = field.max
        inputProps.step = field.step ?? 1
      }
      const selectDirectory = (directory) => {
        setDraft(directory)
        setBrowserOpen(false)
        if (directory !== value) {
          onSave(directory)
          setSaved(true)
        }
      }
      const closeBrowser = () => setBrowserOpen(false)
      const initialDirectory = draft.trim()
      const browseListDirectory = (path, signal) => listDirectory(
        path === undefined && initialDirectory !== '' ? initialDirectory : path,
        signal,
      )
      const fallbackBrowser = browserOpen
        ? h(PathBrowser, {
            sessionId,
            initial: draft,
            onSelect: selectDirectory,
            onClose: closeBrowser,
          })
        : null
      const browser = typeof renderFactorySlot === 'function' && typeof listDirectory === 'function'
        ? renderFactorySlot('directory.browser.dialog', {
            open: browserOpen,
            busy: false,
            listDirectory: browseListDirectory,
            createDirectory: typeof createDirectory === 'function' ? createDirectory : undefined,
            onOpen: selectDirectory,
            onClose: closeBrowser,
          }, { fallback: fallbackBrowser })
        : fallbackBrowser

      return h('div', { className: 'dsw-plaza-setting-field' },
        h('label', { className: 'dsw-plaza-setting-label' }, field.label),
        field.browse === true
          ? h('div', { className: 'dsw-plaza-setting-row' },
              h('input', inputProps),
              h('button', {
                type: 'button',
                className: 'dsw-plaza-savecfg-btn',
                title: en.browsePath,
                onClick: () => setBrowserOpen((open) => !open),
              }, en.browsePath))
          : h('input', inputProps),
        browser,
        field.description ? h('div', { className: 'dsw-plaza-setting-desc' }, field.description) : null,
        saved ? h('div', { className: 'dsw-plaza-setting-saved' }, en.saved) : null,
      )
    }

    function SettingsPage({
      settings, onSave, onBack, sessionId, renderFactorySlot, listDirectory, createDirectory,
    }) {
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
            sessionId,
            renderFactorySlot,
            listDirectory,
            createDirectory,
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

    function PlazaView({
      useSessions, SessionProvider, renderSlot, renderFactorySlot, retainSession, listDirectory, createDirectory,
    }) {
      const api = plazaApi
      const providers = usePlazaProviders()
      const tabState = usePlazaTabState()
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
      const [panelTopInset, setPanelTopInset] = React.useState(0)
      const [viewMode, setViewMode] = React.useState('plaza')
      const [settings, setSettings] = React.useState({ workspace: '', outputPath: '', fontSize: 13 })
      const [snapshotBusy, setSnapshotBusy] = React.useState(false)
      const [notice, setNotice] = React.useState(null)
      const [focusedId, setFocusedId] = React.useState(null)
      const [openDialog, setOpenDialog] = React.useState(false)
      const [detailLanguage, setDetailLanguage] = React.useState(() => readDetailLanguage())
      const [chatOpen, setChatOpen] = React.useState(false)
      const [messagesCollapsed, setMessagesCollapsed] = React.useState(false)
      const [chatSessionChoice, setChatSessionChoice] = React.useState(undefined)
      const [chatReference, setChatReference] = React.useState(null)
      const [configBusy, setConfigBusy] = React.useState(false)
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

      // Load persisted settings once on mount.
      React.useEffect(() => {
        if (api === null) return
        let cancelled = false
        api.getSettings()
          .then((result) => { if (!cancelled) setSettings(result.settings ?? { workspace: '', outputPath: '', fontSize: 13 }) })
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
      const editorOverlap = editorOpen ? Math.max(0, editorWidth - PLAZA_EDITOR_RAIL_WIDTH) : 0

      // The shell's DocumentTitle projects the product title while a global
      // main panel is selected, so Plaza owns the browser title while its page
      // is mounted. Watch for the shell overwriting it on panel transitions.
      const browserTitle = plazaBrowserTitle(activeTab, providers)
      React.useEffect(() => {
        let fallback = document.title === browserTitle ? null : document.title
        let observer = null
        const apply = () => {
          if (document.title === browserTitle) return
          fallback = document.title
          document.title = browserTitle
        }
        apply()
        if (typeof MutationObserver === 'function') {
          observer = new MutationObserver(apply)
          observer.observe(document.head, { childList: true, subtree: true, characterData: true })
        }
        return () => {
          if (observer !== null) observer.disconnect()
          // Leave the shell's own title in place when it already replaced
          // Plaza's; otherwise restore the title observed before Plaza.
          if (document.title === browserTitle && fallback !== null) document.title = fallback
        }
      }, [browserTitle])

      React.useEffect(() => {
        plazaShared.pruneTabs(tabs.map((tab) => tab.id))
      }, [tabs])
      React.useEffect(() => {
        plazaSearch.close()
      }, [activeTabId])
      const fontSize = Number.isFinite(Number(settings.fontSize))
        ? Math.min(18, Math.max(10, Math.round(Number(settings.fontSize))))
        : 13
      const fontScale = fontSize / 13
      React.useEffect(() => {
        document.documentElement.style.setProperty('--dsw-plaza-font-scale', String(fontScale))
        document.documentElement.style.setProperty('--dsw-plaza-font-size', `${fontSize}px`)
      }, [fontScale, fontSize])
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
        if (!chatOpen || viewMode !== 'plaza' || chatSessionId == null) setChatReference(null)
      }, [chatOpen, viewMode, chatSessionId])

      React.useEffect(() => {
        if (!chatOpen || viewMode !== 'plaza' || chatSessionId == null) return
        if (chatReference != null && chatReference.id === chatSessionId) return
        if (typeof retainSessionRef.current !== 'function') return
        let reference
        try {
          reference = retainSessionRef.current(chatSessionId)
        } catch (error) {
          return
        }
        setChatReference({ id: chatSessionId, reference })
      }, [chatOpen, viewMode, chatSessionId, chatReference])

      const activeChatReference = chatOpen && viewMode === 'plaza' && chatSessionId != null && chatReference != null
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
            return api.saveConfig({ config })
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
          'aria-controls': 'dsw-plaza-editor-panel',
          'aria-label': editorOpen ? en.fold : en.unfold,
          title: editorOpen ? en.fold : en.unfold,
          onClick: () => setEditorOpen((value) => !value),
        }, h(PanelToggleIcon, { open: editorOpen })),
      )

      const editorRailVisible = viewMode === 'plaza' && !editorOpen

      return h('div', {
        className: 'dsw-plaza-root',
        style: {
          '--dsw-plaza-font-scale': String(fontScale),
          '--dsw-plaza-font-size': `${fontSize}px`,
        },
      },
        styles,
        h('div', { className: 'dsw-plaza-header' },
          h('div', { className: 'dsw-plaza-title' }, en.title),
          h(PlazaTabBar),
          headerActions,
        ),
        h('div', { className: 'dsw-plaza-body' },
          viewMode === 'settings'
            ? h(SettingsPage, {
                settings,
                onSave: saveSetting,
                onBack: () => setViewMode('plaza'),
                sessionId,
                renderFactorySlot,
                listDirectory,
                createDirectory,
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
                      // Always reserve the rail gutter so the provider canvas
                      // keeps a stable width while the editor folds and
                      // unfolds; providers adapt through the overlap variable.
                      style: {
                        right: 'var(--dsw-plaza-editor-rail-width)',
                        '--dsw-plaza-editor-overlap': `${editorOverlap}px`,
                      },
                      inert: chatOverlayActive && !messagesCollapsed ? 'inert' : undefined,
                    },
                      h(activeProvider.canvas, {
                        key: activeTab.id,
                        tabId: activeTab.id,
                        record,
                        status,
                        onChange,
                        plaza: api,
                        providerId: activeTab.providerId,
                        registerCapture,
                        registerSerialize,
                        registerOpenFile,
                        registerPanelInset: setPanelTopInset,
                        onFocus: setFocusedId,
                        sessionId,
                        workspace: settings.workspace,
                      }))),
          chatOverlayActive
            ? h('div', {
                id: 'dsw-plaza-chat-layer',
                className: 'dsw-plaza-chat',
                role: 'region',
                'aria-label': en.chat,
                'data-messages-collapsed': messagesCollapsed ? 'true' : 'false',
                ref: chatLayerRef,
                style: {
                  right: editorOpen
                    ? `${editorWidth}px`
                    : (editorRailVisible ? 'var(--dsw-plaza-editor-rail-width)' : '0px'),
                },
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
          viewMode === 'plaza'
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
                id: 'dsw-plaza-editor-panel',
                className: cx('dsw-plaza-editor', !editorOpen && 'dsw-plaza-editor-folded'),
                style: { width: `${editorWidth}px`, top: `${panelTopInset}px` },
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
                h('div', { className: 'dsw-plaza-editor-head' },
                  activeTab === null
                    ? h('div', { className: 'dsw-plaza-editor-title' }, en.editor)
                    : hideConfigSave
                      ? h('div', { className: 'dsw-plaza-editor-title' },
                          activeProvider?.label ?? en.editor)
                      : h('div', { className: 'dsw-plaza-editor-head-col' },
                          h('div', { className: 'dsw-plaza-savecfg' },
                            h('span', {
                              className: 'dsw-plaza-savecfg-workspace',
                              title: settings.workspace,
                            }, settings.workspace || en.workspaceLabel),
                            h('button', {
                              type: 'button',
                              className: 'dsw-plaza-savecfg-save',
                              title: en.saveConfigTitle,
                              disabled: configBusy || settings.workspace.trim() === '',
                              onClick: saveConfig,
                            }, en.saveConfig),
                          )),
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
                        workspace: settings.workspace,
                        focusedId,
                        detailLanguage,
                        onDetailLanguageChange: setDetailLanguage,
                      })),
              )
            : null,
          editorRailVisible
            ? h('button', {
                type: 'button',
                className: 'dsw-plaza-editor-rail',
                style: { top: `${panelTopInset}px` },
                'aria-label': en.showEditorPanel,
                'aria-expanded': 'false',
                'aria-controls': 'dsw-plaza-editor-panel',
                title: en.showEditorPanel,
                onClick: () => {
                  setEditorOpen(true)
                },
              },
                h(PanelToggleIcon, { open: false }),
                h('span', { className: 'dsw-plaza-editor-rail-label' }, en.editor))
            : null,
          notice !== null
            ? h('div', { className: cx('dsw-plaza-toast', notice.kind === 'error' && 'dsw-plaza-toast-error') }, notice.text)
            : null,
          openDialog
            ? h(FileOpenDialog, {
                sessionId,
                workspace: settings.workspace,
                onOpen: async (path) => {
                  const opener = openFileRef.current
                  if (typeof opener !== 'function') throw new Error(en.openUnsupported)
                  await opener(path)
                },
                onClose: () => setOpenDialog(false),
              })
            : null,
          h(PlazaSearchPalette),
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

    const workbenchCardMigrationCache = new Map()

    function isWorkbenchCardObject(value) {
      return isPlainObject(value)
        && typeof value.id === 'string'
        && CARD_ID_PATTERN.test(value.id)
        && isPlainObject(value.metadata)
        && Array.isArray(value.relationships)
        && isPlainObject(value.data)
    }

    function normalizeWorkbenchCardBox(value) {
      if (isWorkbenchCardObject(value)) return value
      if (!isPlainObject(value)) return null
      const legacyId = typeof value.id === 'string' ? value.id : ''
      const key = legacyId !== '' ? legacyId : JSON.stringify(value)
      const cached = workbenchCardMigrationCache.get(key)
      if (cached !== undefined) return cached
      const id = CARD_ID_PATTERN.test(legacyId) ? legacyId : createCardId()
      const layout = isPlainObject(value.data?.layout)
        ? value.data.layout
        : { x: value.x, y: value.y, scale: value.scale }
      const card = normalizeCard({
        id,
        metadata: {
          cardType: 'workbench-card',
          label: value.cardId ?? legacyId ?? id,
          albumPath: value.albumPath,
          albumCardId: value.cardId,
          page: value.page,
          classification: value.classification,
          imagePath: value.imagePath,
          imageWidth: value.imageWidth,
          imageHeight: value.imageHeight,
        },
        relationships: Array.isArray(value.relationships) ? value.relationships : [],
        data: {
          layout: {
            x: Number.isFinite(layout?.x) ? layout.x : 0,
            y: Number.isFinite(layout?.y) ? layout.y : 0,
            scale: Number.isFinite(layout?.scale) ? layout.scale : 1,
          },
          picture: isPlainObject(value.data?.picture) ? value.data.picture : {
            path: value.imagePath,
            width: value.imageWidth,
            height: value.imageHeight,
          },
          caption: isPlainObject(value.data?.caption) ? value.data.caption : {},
        },
      })
      workbenchCardMigrationCache.set(key, card)
      return card
    }

    function workbenchCardLayout(card) {
      const layout = isPlainObject(card?.data?.layout) ? card.data.layout : {}
      return {
        x: Number.isFinite(layout.x) ? layout.x : 0,
        y: Number.isFinite(layout.y) ? layout.y : 0,
        scale: Number.isFinite(layout.scale) ? layout.scale : 1,
      }
    }

    function withWorkbenchCardLayout(card, x, y) {
      const layout = workbenchCardLayout(card)
      return {
        ...card,
        data: {
          ...card.data,
          layout: { ...layout, x, y },
        },
      }
    }

    function updateWorkbenchCardLayout(card, x, y) {
      const now = new Date().toISOString()
      return normalizeCard({
        ...card,
        metadata: { ...card.metadata, updatedAt: now },
        data: {
          ...card.data,
          layout: { ...workbenchCardLayout(card), x, y },
        },
      })
    }

    function workbenchCardView(card) {
      if (!isWorkbenchCardObject(card)) return card
      const layout = workbenchCardLayout(card)
      const metadata = card.metadata
      return {
        ...card,
        albumPath: metadata.albumPath,
        cardId: metadata.albumCardId,
        page: metadata.page,
        classification: metadata.classification,
        imagePath: metadata.imagePath,
        imageWidth: metadata.imageWidth,
        imageHeight: metadata.imageHeight,
        x: layout.x,
        y: layout.y,
        scale: layout.scale,
      }
    }

    function workbenchCardAlbumPath(card) {
      return isWorkbenchCardObject(card) ? card.metadata.albumPath : (card?.albumPath ?? null)
    }

    function workbenchCardAlbumCardId(card) {
      return isWorkbenchCardObject(card) ? card.metadata.albumCardId : (card?.cardId ?? null)
    }

    function workbenchCardLabelFromAlbumCard(card) {
      if (!isPlainObject(card)) return ''
      if (typeof card.label === 'string' && card.label.trim() !== '') return card.label.trim()
      if (isPlainObject(card.translations)) {
        for (const value of Object.values(card.translations)) {
          if (typeof value === 'string' && value.trim() !== '') return value.trim().split(/\r?\n/)[0].slice(0, 120)
        }
      }
      if (typeof card.text === 'string' && card.text.trim() !== '') return card.text.trim().split(/\r?\n/)[0].slice(0, 120)
      return typeof card.id === 'string' ? card.id : ''
    }

    function workbenchCardFromAlbumCard(albumPath, card, x, y) {
      const image = isPlainObject(card?.image) ? card.image : {}
      const page = Number.isFinite(card?.page) ? card.page : null
      const classification = typeof card?.classification === 'string' ? card.classification : null
      const imagePath = typeof image.path === 'string' ? image.path : null
      const imageWidth = Number.isFinite(image.width) && image.width > 0 ? image.width : null
      const imageHeight = Number.isFinite(image.height) && image.height > 0 ? image.height : null
      return normalizeCard({
        id: createCardId(),
        metadata: {
          cardType: 'workbench-card',
          label: workbenchCardLabelFromAlbumCard(card),
          albumPath,
          albumCardId: card.id,
          page,
          classification,
          imagePath,
          imageWidth,
          imageHeight,
        },
        relationships: [],
        data: {
          layout: { x, y, scale: 1 },
          picture: { path: imagePath, width: imageWidth, height: imageHeight },
          caption: {
            text: typeof card?.text === 'string' ? card.text : null,
            translations: isPlainObject(card?.translations) ? card.translations : null,
          },
        },
      })
    }

    function cardBoxHeight(card) {
      const imageWidth = isWorkbenchCardObject(card) ? card.metadata.imageWidth : card?.imageWidth
      const imageHeight = isWorkbenchCardObject(card) ? card.metadata.imageHeight : card?.imageHeight
      const width = Number(imageWidth)
      const height = Number(imageHeight)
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
      const seen = new Set(existing.map((card) => cardDedupeKey(
        workbenchCardAlbumPath(card),
        workbenchCardAlbumCardId(card),
      )))
      const additions = []
      let col = 0
      let rowY = startY
      let rowHeight = 0
      for (const card of cards) {
        if (card === null || typeof card !== 'object' || typeof card.id !== 'string' || card.id === '') continue
        const key = cardDedupeKey(albumPath, card.id)
        if (seen.has(key)) continue
        seen.add(key)
        const box = workbenchCardFromAlbumCard(
          albumPath,
          card,
          startX + col * (CARD_BOX_WIDTH + CARD_BOX_GAP),
          rowY,
        )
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
      for (const card of cards) {
        const layout = workbenchCardLayout(card)
        if (!Number.isFinite(layout.x) || !Number.isFinite(layout.y)) continue
        if (layout.x > maxX) maxX = layout.x
        if (layout.y < minY) minY = layout.y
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
      const existing = cards.filter((card) => workbenchCardAlbumPath(card) === albumPath)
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
        const card = byId.get(workbenchCardAlbumCardId(box))
        if (card === undefined) return false
        const image = card.image !== null && typeof card.image === 'object' ? card.image : {}
        const imagePath = typeof image.path === 'string' ? image.path : null
        const imageWidth = Number.isFinite(image.width) && image.width > 0 ? image.width : null
        const imageHeight = Number.isFinite(image.height) && image.height > 0 ? image.height : null
        const classification = typeof card.classification === 'string' ? card.classification : null
        return box.metadata?.imagePath === imagePath
          && box.metadata?.imageWidth === imageWidth
          && box.metadata?.imageHeight === imageHeight
          && box.metadata?.classification === classification
      })
      if (same) return { cards, replaced: false }
      const positioned = existing.filter((box) => {
        const layout = workbenchCardLayout(box)
        return Number.isFinite(layout.x) && Number.isFinite(layout.y)
      })
      const origin = positioned.length > 0
        ? {
            x: Math.min(...positioned.map((box) => workbenchCardLayout(box).x)),
            y: Math.min(...positioned.map((box) => workbenchCardLayout(box).y)),
          }
        : null
      return { cards: cards.filter((box) => workbenchCardAlbumPath(box) !== albumPath), replaced: true, origin }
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

    // ---- Last browsed directory (localStorage, best-effort) ----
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
    function FileOpenDialog({ sessionId, workspace, onOpen, onClose }) {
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
            const preferred = typeof workspace === 'string' && workspace.trim() !== '' ? workspace.trim() : null
            setHomePath(homeDir)
            restoredRef.current = preferred === null && saved != null
            setCwd(preferred ?? (saved != null ? saved : homeDir))
          } catch (error) {
            if (mounted.current) setEntries({ status: 'error', dirs: [], files: [], message: (error && error.message) || String(error) })
          }
        })()
        return () => { mounted.current = false }
      }, [sessionId, workspace])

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
      const goWorkspace = () => {
        if (typeof workspace === 'string' && workspace.trim() !== '') setCwd(workspace.trim())
      }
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
                  typeof workspace === 'string' && workspace.trim() !== ''
                    ? h('button', {
                        type: 'button',
                        className: 'dsw-plaza-fs-btn dsw-plaza-fs-btn-wide',
                        title: workspace.trim(),
                        onClick: goWorkspace,
                      }, en.fileWorkspace)
                    : null,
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

      const titleText = cardBox.id + (page != null ? ' [page' + page + ']' : '')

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
            h('span', { className: 'dsw-plaza-card-id' }, cardBox.id),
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
                  onClick: () => copyValue(cardBox.id, en.cardIdCopied),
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
      const rawCards = Array.isArray(record?.cards) ? record.cards : []
      const cards = rawCards.map(normalizeWorkbenchCardBox).filter((card) => card !== null)
      const cardRecord = cards.find((card) => card.id === focusedId) ?? null
      const cardBox = cardRecord !== null ? workbenchCardView(cardRecord) : null
      const images = recordImages(record)
      const image = images.find((item) => item !== null && typeof item === 'object' && item.id === focusedId) ?? null
      const albumPath = cardBox !== null && typeof cardBox.albumPath === 'string' ? cardBox.albumPath : null
      const album = useCardAlbum(sessionId, albumPath)
      const albumCard = cardBox !== null && album.status === 'ready' && album.doc != null && Array.isArray(album.doc.cards)
        ? (album.doc.cards.find((item) => item !== null && typeof item === 'object' && item.id === cardBox.cardId) ?? null)
        : null

      let imagePath = null
      if (image !== null && typeof image.path === 'string') {
        imagePath = image.path
      } else if (albumCard !== null && albumCard.image !== null && typeof albumCard.image === 'object' && typeof albumCard.image.path === 'string') {
        imagePath = resolveFromDir(parentDir(albumPath), albumCard.image.path)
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
          h('div', { className: 'dsw-plaza-detail-heading' }, en.detailImageData),
          preview !== null ? h('div', { className: 'dsw-plaza-detail-section' }, preview) : null,
          h(CollapsibleDetailSection, { title: en.detailMetadata },
            h(DetailRow, { label: en.detailType, value: en.detailImage }),
            h(DetailRow, { label: en.detailName, value: image.name }),
            h(DetailRow, { label: en.detailPath, value: image.path })),
          h(CollapsibleDetailSection, { title: en.detailRelationships },
            h('div', { className: 'dsw-plaza-detail-note' }, en.detailNoRelationships),
            h('div', { className: 'dsw-plaza-detail-title' }, en.detailProperties),
            h(DetailRow, { label: en.detailPosition, value: `${image.x}, ${image.y}` }),
            h(DetailRow, { label: en.detailScale, value: String(image.scale ?? 1) })))
      }

      const classification = albumCard !== null ? albumCard.classification : cardBox.classification
      const page = albumCard !== null ? albumCard.page : cardBox.page
      const relativeImage = albumCard !== null && albumCard.image !== null && typeof albumCard.image === 'object'
        ? albumCard.image.path
        : cardBox.imagePath
      const imageWidth = albumCard !== null && albumCard.image !== null && typeof albumCard.image === 'object'
        ? albumCard.image.width
        : cardBox.imageWidth
      const imageHeight = albumCard !== null && albumCard.image !== null && typeof albumCard.image === 'object'
        ? albumCard.image.height
        : cardBox.imageHeight
      const language = DETAIL_LANGUAGES.some((item) => item.value === detailLanguage)
        ? detailLanguage
        : DETAIL_DEFAULT_LANGUAGE
      const translations = albumCard !== null && albumCard.translations !== null && typeof albumCard.translations === 'object'
        ? albumCard.translations
        : null
      let shownText = ''
      let showText = false
      let textNote = ''
      if (albumCard === null) {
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

      const relationships = Array.isArray(cardRecord?.relationships) ? cardRecord.relationships : []
      const externalIds = isPlainObject(cardRecord?.metadata?.externalIds) ? cardRecord.metadata.externalIds : {}
      const externalIdText = Object.keys(externalIds).length > 0 ? JSON.stringify(externalIds) : '—'
      const layout = workbenchCardLayout(cardRecord)

      return h('div', { className: 'dsw-plaza-detail' },
        h('div', { className: 'dsw-plaza-detail-heading' }, en.detailCardData),
        preview !== null ? h('div', { className: 'dsw-plaza-detail-section' }, preview) : null,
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
              : h('div', { className: 'dsw-plaza-detail-note' }, textNote))),
        h(CollapsibleDetailSection, { title: en.detailMetadata },
          h(DetailRow, { label: en.detailType, value: en.detailCard }),
          h(DetailRow, { label: en.detailCardId, value: cardRecord.id }),
          h(DetailRow, { label: en.detailAlbumCardId, value: cardBox.cardId }),
          h(DetailRow, { label: en.detailPage, value: page != null ? String(page) : null }),
          h(DetailRow, { label: en.detailClassification, value: classification }),
          h(DetailRow, { label: en.detailAlbum, value: albumPath }),
          h(DetailRow, { label: en.detailPath, value: relativeImage }),
          h(DetailRow, {
            label: en.detailImageSize,
            value: Number.isFinite(imageWidth) && Number.isFinite(imageHeight) ? `${imageWidth} × ${imageHeight}` : null,
          }),
          h(DetailRow, { label: en.detailPosition, value: `${layout.x}, ${layout.y}` }),
          h(DetailRow, { label: en.detailScale, value: String(layout.scale) })),
        h(CollapsibleDetailSection, { title: en.detailRelationships },
          relationships.length > 0
            ? relationships.map((relationship, index) => h(DetailRow, {
                key: relationship.id ?? `${relationship.predicate}-${index}`,
                label: relationship.predicate,
                value: `${relationship.target.kind}:${relationship.target.label ?? relationship.target.id}`,
              }))
            : h('div', { className: 'dsw-plaza-detail-note' }, en.detailNoRelationships),
          h('div', { className: 'dsw-plaza-detail-title' }, en.detailProperties),
          h(DetailRow, { label: en.detailLabel, value: albumCard?.label ?? cardRecord?.metadata?.label }),
          h(DetailRow, { label: en.detailMode, value: albumCard?.mode ?? null }),
          h(DetailRow, { label: en.detailScore, value: albumCard?.score != null ? String(albumCard.score) : null }),
          h(DetailRow, { label: en.detailSamScore, value: albumCard?.sam_score != null ? String(albumCard.sam_score) : null }),
          h(DetailRow, { label: en.detailSourcePage, value: albumCard?.source_page ?? null }),
          h(DetailRow, {
            label: en.detailBBox,
            value: Array.isArray(albumCard?.bbox_px) ? albumCard.bbox_px.join(', ') : null,
          }),
          h(DetailRow, { label: en.detailExternalIds, value: externalIdText })))
    }

    function InfiniteCanvasView({
      record, status, sessionId, tabId, plaza, onChange, registerSerialize, registerOpenFile, onFocus,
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
      const cards = (Array.isArray(record?.cards) ? record.cards : [])
        .map(normalizeWorkbenchCardBox)
        .filter((card) => card !== null)
      const selectedIdSet = new Set(selectedIds)

      React.useEffect(() => {
        const raw = Array.isArray(record?.cards) ? record.cards : []
        const normalized = raw.map(normalizeWorkbenchCardBox).filter((card) => card !== null)
        const changed = normalized.length !== raw.length
          || normalized.some((card, index) => card !== raw[index])
        if (changed) onChange({ ...record, cards: normalized })
      }, [record])

      React.useEffect(() => {
        if (plaza === null || plaza === undefined || typeof plaza.shared?.register !== 'function') return
        const source = `canvas:${typeof tabId === 'string' && tabId !== '' ? tabId : 'default'}`
        plaza.shared.register(source, {
          providerId: CANVAS_PROVIDER_ID,
          tabId: typeof tabId === 'string' ? tabId : null,
          cards,
          entities: [],
        })
      }, [plaza, tabId, record?.cards])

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
          if (card != null) {
            const layout = workbenchCardLayout(card)
            bases[id] = { x: layout.x, y: layout.y }
          }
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
          const existingCards = (Array.isArray(latest.cards) ? latest.cards : [])
            .map(normalizeWorkbenchCardBox)
            .filter((card) => card !== null)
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

      // Ctrl+Enter opens Plaza's shared entity/Card search. Selecting a card
      // already on this board selects it; other results are reported in a
      // notice until cross-view Card insertion is designed.
      React.useEffect(() => {
        if (typeof window === 'undefined') return undefined
        if (plaza === null || plaza === undefined || typeof plaza.search?.open !== 'function') return undefined
        const onKey = (event) => {
          if (event.key !== 'Enter' || event.isComposing || event.repeat) return
          if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return
          if (isTypingTarget(event.target)) return
          if (event.target != null && typeof event.target.closest === 'function'
            && event.target.closest('.dsw-plaza-open-dialog') != null) return
          event.preventDefault()
          event.stopPropagation()
          plaza.search.open({
            onSelect: (result) => {
              if (result === null || result === undefined) return
              if (result.kind === 'card') {
                const card = cards.find((item) => item.id === result.id)
                if (card !== undefined) {
                  setSelectedId(card.id)
                  setSelectedIds([card.id])
                  return
                }
                showBoardNotice(`${en.sharedSearchCardKind}: ${result.label}`)
                return
              }
              showBoardNotice(
                `${result.kind === 'class' ? en.sharedSearchClassKind : en.sharedSearchEntityKind}: ${result.label}`,
              )
            },
          })
        }
        window.addEventListener('keydown', onKey, true)
        return () => window.removeEventListener('keydown', onKey, true)
      }, [plaza, cards])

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
            cards: cards.map((card) => (
              moved[card.id] != null
                ? updateWorkbenchCardLayout(card, moved[card.id].x, moved[card.id].y)
                : card
            )),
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
            const existingCards = (Array.isArray(latest.cards) ? latest.cards : [])
              .map(normalizeWorkbenchCardBox)
              .filter((card) => card !== null)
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
            cardBox: workbenchCardView(
              drag != null && drag[card.id] != null
                ? withWorkbenchCardLayout(card, drag[card.id].x, drag[card.id].y)
                : card,
            ),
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
          cards.some((card) => workbenchCardView(card)?.classification !== 'picture')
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

    // ---- Standalone Plaza surface ---------------------------------------
    const PLAZA_PANEL_ID = 'plaza'
    const PLAZA_SURFACE_QUERY = 'plaza'
    const NOOP_WORKSPACE_SELECTED = async () => {}

    /** URL of the Plaza browser tab: this page plus the surface selector. */
    function plazaPageUrl() {
      const url = new URL(window.location.href)
      url.searchParams.set(PLAZA_SURFACE_QUERY, '1')
      url.hash = ''
      return url.toString()
    }

    /** The `plaza=1` query opens this browser tab on the Plaza main panel. */
    function wantsPlazaSurface() {
      const params = new URLSearchParams(window.location.search)
      return params.get(PLAZA_SURFACE_QUERY) === '1'
    }

    /** Opens the standalone Plaza surface in a new browser tab. */
    function OpenPlazaAction({ wide, children }) {
      const openPlaza = () => {
        window.open(plazaPageUrl(), '_blank', 'noopener,noreferrer')
      }
      return h(React.Fragment, null,
        styles,
        children,
        h('button', {
          type: 'button',
          className: cx('dsw-plaza-sidebar-open', !wide && 'dsw-plaza-sidebar-open-rail'),
          'aria-label': en.openPlaza,
          title: en.openPlaza,
          onClick: openPlaza,
        },
          h(OpenPlazaIcon, { size: wide ? 16 : 18 })),
      )
    }

    // ---- Plaza Conversation overlay (reuses the shipped chat scroll and composer) ----
    function PlazaChatViews({ renderSlot }) {
      return renderSlot('conversation.session', { view: 'chat' })
    }

    function PlazaChatConversation({ renderFactorySlot }) {
      return renderFactorySlot('conversation.content', {
        variant: 'embedded',
        phase: 'active',
        hero: false,
        onWorkspaceSelected: NOOP_WORKSPACE_SELECTED,
      }, { slots: { views: PlazaChatViews } })
    }

    /**
     * Mark the AppFrame column wrappers so the Plaza stylesheet can remove
     * the left panel while Plaza is the selected main panel. The sidebar
     * content stays mounted; only its column is hidden.
     */
    function markPlazaSurfaceChrome() {
      const slot = document.querySelector('[data-slot="sidebar"]')
      const column = slot === null ? null : slot.parentElement
      const frame = column === null ? null : column.parentElement
      if (column instanceof HTMLElement) column.dataset.plazaSidebarCol = ''
      if (frame instanceof HTMLElement) frame.dataset.plazaFrame = ''
      return () => {
        if (column instanceof HTMLElement) delete column.dataset.plazaSidebarCol
        if (frame instanceof HTMLElement) delete frame.dataset.plazaFrame
      }
    }

    function PlazaPage(props) {
      React.useLayoutEffect(() => markPlazaSurfaceChrome(), [])
      return h(PlazaErrorBoundary, null, h(PlazaView, {
        useSessions: props?.useSessions,
        SessionProvider: props?.SessionProvider,
        renderSlot: props?.renderSlot,
        renderFactorySlot: props?.renderFactorySlot,
        retainSession: props?.retainSession,
        listDirectory: props?.listDirectory,
        createDirectory: props?.createDirectory,
      }))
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
      inject: ['slots', 'layout', 'sessions', 'remote', 'remote.workspaceFiles', 'remote.terminal', 'sidebarRight', 'uiWorkspace'],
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
          cards: {
            createId: createCardId,
            create(value) { return normalizeCard(value) },
            normalize(value) { return normalizeCard(value) },
            hash(value) {
              if (!isPlainObject(value)) return ''
              return cardHash(
                isPlainObject(value.metadata) ? value.metadata : {},
                Array.isArray(value.relationships) ? value.relationships : [],
                isPlainObject(value.data) ? value.data : {},
              )
            },
            isCard(value) {
              return isPlainObject(value)
                && typeof value.id === 'string'
                && CARD_ID_PATTERN.test(value.id)
                && isPlainObject(value.metadata)
                && Array.isArray(value.relationships)
                && isPlainObject(value.data)
            },
          },
          shared: plazaShared,
          search: {
            open(options = {}) { plazaSearch.open(options) },
            close() { plazaSearch.close() },
            subscribe(listener) { return plazaSearch.subscribe(listener) },
            getSnapshot() { return plazaSearch.getSnapshot() },
          },
          createCardId() { return createCardId() },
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

        // Built-in "Workbench" data view — the default tab type.
        plaza.register({
          id: CANVAS_PROVIDER_ID,
          label: 'Workbench',
          canvas: InfiniteCanvasView,
          editor: PureRefDetails,
          openable: true,
        })

        ctx.effect(() => ctx.reflect.provide('plazaClient', plaza), 'plaza: client service')

        ctx.slots.inject('main', () => {
          const dispose = ctx.slots.register({
            name: 'main',
            key: PLAZA_PANEL_ID,
            children: { 'plaza.chat.conversation': { kind: 'single', scope: 'session' } },
            inject: () => ({
              retainSession: (sessionId) => ctx.sessions.retain(sessionId, {
                source: 'plaza',
                facets: { conversation: true },
              }),
              listDirectory: (path, signal) => ctx.uiWorkspace.listDirectory(path, signal),
              createDirectory: (path, name) => ctx.uiWorkspace.createDirectory(path, name),
            }),
          }, PlazaPage)
          // A Plaza browser tab opens this page with `?plaza=1`; select the
          // standalone Plaza main panel as soon as its registration is live.
          if (wantsPlazaSurface()) {
            try {
              ctx.layout.selectPanel(PLAZA_PANEL_ID)
            } catch (error) {
              console.error('dsh-plaza: could not select the Plaza main panel', error)
            }
          }
          return dispose
        })

        ctx.slots.inject('plaza.chat.conversation', () => ctx.slots.register({
          name: 'plaza.chat.conversation',
        }, PlazaChatConversation))

        // Plaza is a dedicated, full-width workspace: while its main panel is
        // selected, hide the shell's left sidebar column.
        ctx.effect(() => {
          const sync = () => {
            const active = ctx.layout.panelInfo.getSnapshot().activePanelId === PLAZA_PANEL_ID
            if (active) document.documentElement.dataset.plazaSurface = 'true'
            else delete document.documentElement.dataset.plazaSurface
          }
          sync()
          return ctx.layout.panelInfo.subscribe(sync)
        }, 'plaza: hide the left sidebar on the Plaza page')

        ctx.slots.inject('sidebar.session.action', () => ctx.slots.register({
          name: 'sidebar.session.action',
          id: 'plaza-open',
          order: 0,
        }, OpenPlazaAction))
      },
    }
  },
})
