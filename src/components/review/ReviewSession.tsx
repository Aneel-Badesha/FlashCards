import { useReviewStore } from '../../store/reviewStore'
import { useCardStore } from '../../store/cardStore'
import FlashCard from '../cards/FlashCard'
import ReviewProgress from './ReviewProgress'
import ReviewControls from './ReviewControls'
import SessionSummary from './SessionSummary'
import type { ReviewGrade } from '../../types'

interface Props {
  onSessionEnd: () => void
}

export default function ReviewSession({ onSessionEnd }: Props) {
  const session = useReviewStore((s) => s.session)
  const flipCard = useReviewStore((s) => s.flipCard)
  const gradeCard = useReviewStore((s) => s.gradeCard)
  const endSession = useReviewStore((s) => s.endSession)
  const startSession = useReviewStore((s) => s.startSession)
  const cards = useCardStore((s) => s.cards)

  if (!session) return null

  const isDone = session.currentIndex >= session.queue.length

  if (isDone) {
    return (
      <SessionSummary
        grades={session.grades}
        onRestart={() => startSession(session.mode, session.filterTag)}
        onDone={() => { endSession(); onSessionEnd() }}
      />
    )
  }

  const cardId = session.queue[session.currentIndex]
  const card = cardId ? cards.get(cardId) : undefined

  if (!card) {
    endSession()
    return null
  }

  async function handleGrade(grade: ReviewGrade) {
    await gradeCard(grade)
  }

  return (
    <div className="flex flex-col gap-4 p-4 h-full">
      <ReviewProgress
        current={session.currentIndex}
        total={session.queue.length}
      />

      {/* Card area */}
      <FlashCard
        card={card}
        isFlipped={session.isFlipped}
        onClick={flipCard}
      />

      <ReviewControls
        visible={session.isFlipped}
        onGrade={handleGrade}
      />
    </div>
  )
}
