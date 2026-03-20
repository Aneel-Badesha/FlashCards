import { create } from 'zustand'
import { getDb, defaultSM2State } from '../lib/db'
import { calculateSM2 } from '../lib/sm2'
import { seedCards } from '../lib/seedCards'
import type { Card, SM2State, ReviewGrade } from '../types'

interface CardStore {
  cards: Map<string, Card>
  sm2States: Map<string, SM2State>
  initialized: boolean
  init: () => Promise<void>
  addCards: (cards: Card[]) => Promise<void>
  updateCard: (id: string, patch: Partial<Pick<Card, 'front' | 'back' | 'tags'>>) => Promise<void>
  deleteCard: (id: string) => Promise<void>
  updateSM2: (cardId: string, grade: ReviewGrade) => Promise<void>
  clearAll: () => Promise<void>
}

export const useCardStore = create<CardStore>((set, get) => ({
  cards: new Map(),
  sm2States: new Map(),
  initialized: false,

  async init() {
    if (get().initialized) return
    const db = await getDb()

    const [allCards, allSM2] = await Promise.all([
      db.getAll('cards'),
      db.getAll('sm2States'),
    ])

    const existingIds = new Set(allCards.map((c) => c.id))
    const newSeedCards = seedCards.filter((c) => !existingIds.has(c.id))

    if (newSeedCards.length > 0) {
      const tx = db.transaction(['cards', 'sm2States'], 'readwrite')
      for (const card of newSeedCards) {
        await tx.objectStore('cards').put(card)
        await tx.objectStore('sm2States').put(defaultSM2State(card.id))
      }
      await tx.done
    }

    const allCardsUpdated = [...allCards, ...newSeedCards]
    const allSM2Updated = [...allSM2, ...newSeedCards.map((c) => defaultSM2State(c.id))]
    const cards = new Map(allCardsUpdated.map((c) => [c.id, c]))
    const sm2 = new Map(allSM2Updated.map((s) => [s.cardId, s]))
    set({ cards, sm2States: sm2, initialized: true })
  },

  async addCards(newCards) {
    const db = await getDb()
    const now = Date.now()
    const tx = db.transaction(['cards', 'sm2States'], 'readwrite')

    const updatedCards = new Map(get().cards)
    const updatedSM2 = new Map(get().sm2States)

    for (const card of newCards) {
      const c: Card = { ...card, createdAt: now, updatedAt: now }
      await tx.objectStore('cards').put(c)
      const sm2 = defaultSM2State(c.id)
      await tx.objectStore('sm2States').put(sm2)
      updatedCards.set(c.id, c)
      updatedSM2.set(c.id, sm2)
    }

    await tx.done
    set({ cards: updatedCards, sm2States: updatedSM2 })
  },

  async updateCard(id, patch) {
    const existing = get().cards.get(id)
    if (!existing) return

    const updated: Card = { ...existing, ...patch, updatedAt: Date.now() }
    const db = await getDb()
    await db.put('cards', updated)

    const cards = new Map(get().cards)
    cards.set(id, updated)
    set({ cards })
  },

  async deleteCard(id) {
    const db = await getDb()
    const tx = db.transaction(['cards', 'sm2States'], 'readwrite')
    await tx.objectStore('cards').delete(id)
    await tx.objectStore('sm2States').delete(id)
    await tx.done

    const cards = new Map(get().cards)
    const sm2 = new Map(get().sm2States)
    cards.delete(id)
    sm2.delete(id)
    set({ cards, sm2States: sm2 })
  },

  async updateSM2(cardId, grade) {
    const existing = get().sm2States.get(cardId) ?? defaultSM2State(cardId)
    const result = calculateSM2(existing, grade)
    const updated: SM2State = {
      ...existing,
      ...result,
      lastReviewedAt: Date.now(),
      totalReviews: existing.totalReviews + 1,
      correctReviews: existing.correctReviews + (grade >= 3 ? 1 : 0),
    }

    const db = await getDb()
    await db.put('sm2States', updated)

    const sm2 = new Map(get().sm2States)
    sm2.set(cardId, updated)
    set({ sm2States: sm2 })
  },

  async clearAll() {
    const db = await getDb()
    const tx = db.transaction(['cards', 'sm2States'], 'readwrite')
    await tx.objectStore('cards').clear()
    await tx.objectStore('sm2States').clear()
    await tx.done
    set({ cards: new Map(), sm2States: new Map(), initialized: false })
    // Re-init with seed data
    await get().init()
  },
}))
