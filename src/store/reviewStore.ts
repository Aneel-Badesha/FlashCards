import { create } from 'zustand'
import type { ReviewGrade, ReviewMode, ReviewSession, TopicTag } from '../types'
import { useCardStore } from './cardStore'

interface ReviewStore {
  session: ReviewSession | null
  startSession: (mode: ReviewMode, filterTag?: TopicTag | null) => void
  flipCard: () => void
  gradeCard: (grade: ReviewGrade) => Promise<void>
  endSession: () => void
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]] as [T, T]
  }
  return a
}

export const useReviewStore = create<ReviewStore>((set, get) => ({
  session: null,

  startSession(mode, filterTag = null) {
    const { cards, sm2States } = useCardStore.getState()
    let queue: string[] = []

    if (mode === 'spaced') {
      const now = Date.now()
      const due = [...sm2States.values()]
        .filter((s) => s.nextReviewAt <= now)
        .sort((a, b) => a.nextReviewAt - b.nextReviewAt)
        .map((s) => s.cardId)
        .filter((id) => cards.has(id))
      queue = due
    } else {
      // shuffle or topic
      let ids = [...cards.keys()]
      if (filterTag) {
        ids = ids.filter((id) => {
          const card = cards.get(id)
          return card?.tags.includes(filterTag)
        })
      }
      queue = shuffle(ids)
    }

    if (queue.length === 0) {
      set({ session: null })
      return
    }

    set({
      session: {
        mode,
        filterTag: filterTag ?? null,
        queue,
        currentIndex: 0,
        isFlipped: false,
        startedAt: Date.now(),
        grades: {},
      },
    })
  },

  flipCard() {
    const { session } = get()
    if (!session) return
    set({ session: { ...session, isFlipped: !session.isFlipped } })
  },

  async gradeCard(grade) {
    const { session } = get()
    if (!session) return

    const cardId = session.queue[session.currentIndex]
    if (!cardId) return

    // Update SM-2 state
    await useCardStore.getState().updateSM2(cardId, grade)

    const grades = { ...session.grades, [cardId]: grade }
    const nextIndex = session.currentIndex + 1

    if (nextIndex >= session.queue.length) {
      // Session complete
      set({
        session: {
          ...session,
          currentIndex: nextIndex,
          isFlipped: false,
          grades,
        },
      })
    } else {
      set({
        session: {
          ...session,
          currentIndex: nextIndex,
          isFlipped: false,
          grades,
        },
      })
    }
  },

  endSession() {
    set({ session: null })
  },
}))
