import type { ReviewGrade, SM2State } from '../types'

export interface SM2Result {
  repetitions: number
  easeFactor: number
  intervalDays: number
  nextReviewAt: number
}

/**
 * SM-2 algorithm. Takes current state + a quality grade (0–5) and returns
 * the updated scheduling values. Pure function, no side effects.
 *
 * Grade mapping for 4-button UI:
 *   Again = 0 (complete fail)
 *   Hard  = 3 (correct with difficulty)
 *   Good  = 4 (correct)
 *   Easy  = 5 (perfect recall)
 */
export function calculateSM2(
  state: Pick<SM2State, 'repetitions' | 'easeFactor' | 'intervalDays'>,
  grade: ReviewGrade,
): SM2Result {
  const MIN_EF = 1.3
  let { repetitions, easeFactor, intervalDays } = state

  if (grade < 3) {
    // Failed — reset, review again soon
    repetitions = 0
    intervalDays = 1
  } else {
    if (repetitions === 0) {
      intervalDays = 1
    } else if (repetitions === 1) {
      intervalDays = 6
    } else {
      intervalDays = Math.round(intervalDays * easeFactor)
    }
    repetitions += 1
  }

  // EF update happens regardless of pass/fail
  easeFactor = easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02))
  easeFactor = Math.max(MIN_EF, easeFactor)

  const nextReviewAt = Date.now() + intervalDays * 24 * 60 * 60 * 1000

  return { repetitions, easeFactor, intervalDays, nextReviewAt }
}
