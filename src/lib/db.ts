import { openDB, type IDBPDatabase } from 'idb'
import type { Card, SM2State } from '../types'

interface FlashcardsDB {
  cards: {
    key: string
    value: Card
    indexes: { tags: string; createdAt: number }
  }
  sm2States: {
    key: string
    value: SM2State
    indexes: { nextReviewAt: number; repetitions: number }
  }
}

let dbPromise: Promise<IDBPDatabase<FlashcardsDB>> | null = null

export function getDb() {
  if (!dbPromise) {
    dbPromise = openDB<FlashcardsDB>('flashcards-db', 1, {
      upgrade(db) {
        const cards = db.createObjectStore('cards', { keyPath: 'id' })
        cards.createIndex('tags', 'tags', { multiEntry: true })
        cards.createIndex('createdAt', 'createdAt')

        const sm2 = db.createObjectStore('sm2States', { keyPath: 'cardId' })
        sm2.createIndex('nextReviewAt', 'nextReviewAt')
        sm2.createIndex('repetitions', 'repetitions')
      },
    })
  }
  return dbPromise
}

export function defaultSM2State(cardId: string): SM2State {
  return {
    cardId,
    repetitions: 0,
    easeFactor: 2.5,
    intervalDays: 0,
    nextReviewAt: Date.now(),
    lastReviewedAt: 0,
    totalReviews: 0,
    correctReviews: 0,
  }
}
