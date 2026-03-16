import { useState } from 'react'
import type { Card, SM2State } from '../../types'
import Badge from '../ui/Badge'
import CardEditor from './CardEditor'

interface Props {
  card: Card
  sm2?: SM2State
}

function HealthDot({ sm2 }: { sm2?: SM2State }) {
  if (!sm2 || sm2.totalReviews === 0) {
    return <span className="w-2 h-2 rounded-full bg-slate-600 flex-shrink-0" title="Not reviewed yet" />
  }
  const ef = sm2.easeFactor
  const color = ef >= 2.2 ? 'bg-green-500' : ef >= 1.8 ? 'bg-yellow-500' : 'bg-red-500'
  const label = ef >= 2.2 ? 'Easy' : ef >= 1.8 ? 'Medium' : 'Struggling'
  return <span className={`w-2 h-2 rounded-full flex-shrink-0 ${color}`} title={label} />
}

export default function CardListItem({ card, sm2 }: Props) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="border border-slate-700 rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center gap-3 px-4 py-3 bg-slate-800 hover:bg-slate-750 text-left"
        onClick={() => setExpanded((v) => !v)}
      >
        <HealthDot sm2={sm2} />
        <div className="flex-1 min-w-0">
          <p className="text-slate-100 text-sm font-medium truncate">{card.front}</p>
          {!card.back && (
            <p className="text-xs text-slate-500 italic">No answer</p>
          )}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {card.tags.map((t) => <Badge key={t} tag={t} />)}
          <svg
            className={`w-4 h-4 text-slate-500 transition-transform ${expanded ? 'rotate-180' : ''}`}
            fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {expanded && (
        <div className="bg-slate-900 border-t border-slate-700">
          <CardEditor card={card} onClose={() => setExpanded(false)} />
        </div>
      )}
    </div>
  )
}
