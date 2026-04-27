export type TopicTag =
  | 'OS'
  | 'Firmware'
  | 'Embedded'
  | 'Networking'
  | 'Software'
  | 'Electronics'
  | 'Hardware'
  | 'General'
  | string

export type ReviewGrade = 0 | 1 | 2 | 3 | 4 | 5
// 0 = complete fail (Again), 3 = hard, 4 = good, 5 = easy

export type ReviewMode = 'shuffle' | 'spaced' | 'topic'

export interface Card {
  id: string
  front: string
  back: string
  tags: TopicTag[]
  createdAt: number // epoch ms
  updatedAt: number // epoch ms
}

export interface SM2State {
  cardId: string
  repetitions: number
  easeFactor: number   // starts 2.5, minimum 1.3
  intervalDays: number
  nextReviewAt: number // epoch ms
  lastReviewedAt: number
  totalReviews: number
  correctReviews: number
}

export interface ParsedCard {
  front: string
  back: string
  tags: TopicTag[]
  confidence: 'high' | 'low'
}

export interface ReviewSession {
  mode: ReviewMode
  filterTag: TopicTag | null
  queue: string[]      // ordered card IDs
  currentIndex: number
  isFlipped: boolean
  startedAt: number
  grades: Record<string, ReviewGrade>
}

export interface AppSettings {
  defaultReviewMode: ReviewMode
  dailyGoal: number
  darkMode: boolean
}
