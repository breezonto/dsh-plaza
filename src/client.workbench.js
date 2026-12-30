/**
 * dsh-plaza — `client.workbench.js` (package-local chunk).
 *
 * Pure Workbench/card-album data logic. The chunk is deliberately React-free
 * and never calls `require` or dynamic `import()`: the entry injects the Card
 * helpers and layout constants through `createWorkbenchDomain(deps)`, and the
 * same factories can be exercised from Node tests. It also exposes the
 * Blob-aware workspace byte decoder used by the entry's card-album reads.
 */

window.__ModuleLoader__.load({
  id: '@local/dsh-plaza',
  chunk: 'client.workbench.js',
  factory(require) {
    /**
     * Whether a value is a Blob-like binary carrier. DSH's browser Remote
     * returns workspace file bytes as a Blob; Host-side and Node callers can
     * pass a Uint8Array/ArrayBuffer instead.
     * @param {unknown} value
     * @returns {boolean}
     */
    function isBlobLike(value) {
      return value !== null && typeof value === 'object'
        && typeof value.arrayBuffer === 'function'
        && typeof value.text === 'function'
    }

    /**
     * Decode workspace file bytes into UTF-8 text. The browser Remote returns
     * `readBytes(...).value.data` as a Blob, while the Host and tests may hand
     * over a Uint8Array/ArrayBuffer. `TextDecoder.decode(blob)` throws a
     * TypeError, so the Blob branch must be handled explicitly.
     * @param {Blob|ArrayBuffer|ArrayBufferView|string|null|undefined} data
     * @returns {Promise<string>}
     */
    async function decodeWorkspaceText(data) {
      if (data == null) return ''
      if (typeof data === 'string') return data
      if (isBlobLike(data)) return await data.text()
      return new TextDecoder('utf-8', { fatal: false }).decode(data)
    }

    /**
     * Build the Workbench domain with Plaza's Card helpers and layout constants.
     * @param {object} deps
     * @returns {object} pure Workbench helpers used by the canvas and detail panel
     */
    function createWorkbenchDomain(deps) {
      const {
        isPlainObject,
        createCardId,
        normalizeCard,
        CARD_ID_PATTERN,
        CARD_BOX_WIDTH,
        CARD_BOX_GAP,
        CARD_COLUMNS,
        CARD_HEADER_HEIGHT,
        CARD_FOOTER_HEIGHT,
      } = deps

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

      return {
        cardDedupeKey,
        isWorkbenchCardObject,
        normalizeWorkbenchCardBox,
        workbenchCardLayout,
        withWorkbenchCardLayout,
        updateWorkbenchCardLayout,
        workbenchCardView,
        workbenchCardAlbumPath,
        workbenchCardAlbumCardId,
        workbenchCardLabelFromAlbumCard,
        workbenchCardFromAlbumCard,
        cardBoxHeight,
        layoutNewCardBoxes,
        nextCardImportOrigin,
        prepareCardImport,
      }
    }

    return { createWorkbenchDomain, decodeWorkspaceText }
  },
})
