import type { Card } from '../../types'
import Badge from '../ui/Badge'

interface Props {
  card: Card
  isFlipped: boolean
  onClick: () => void
}

export default function FlashCard({ card, isFlipped, onClick }: Props) {
  return (
    <div
      className="flip-container relative w-full cursor-pointer select-none"
      onClick={onClick}
      style={{ height: '340px' }}
    >
      <div className={`flip-card w-full h-full ${isFlipped ? 'flipped' : ''}`}>

        {/* Front face */}
        <div className="flip-face absolute inset-0 flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-800 border border-slate-700 shadow-xl">
          <div className="flex flex-wrap gap-2 mb-4">
            {card.tags.map((tag) => (
              <Badge key={tag} tag={tag} />
            ))}
          </div>
          <p className="text-2xl font-bold text-center text-slate-100 leading-tight">
            {card.front}
          </p>
          <p className="mt-6 text-xs text-slate-500">Tap to reveal</p>
        </div>

        {/* Back face */}
        <div className="flip-face flip-face-back absolute inset-0 flex flex-col p-6 rounded-2xl bg-slate-800 border border-brand-700 shadow-xl overflow-y-auto">
          <p className="text-xs text-brand-400 font-semibold mb-3 uppercase tracking-wider">
            {card.front}
          </p>
          {card.back ? (
            <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">
              {card.back}
            </p>
          ) : (
            <p className="text-slate-500 italic text-sm">No answer yet — edit this card to add one.</p>
          )}
        </div>
      </div>
    </div>
  )
}
