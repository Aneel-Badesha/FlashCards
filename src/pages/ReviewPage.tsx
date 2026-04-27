import { useParams, useNavigate } from 'react-router-dom'
import { useReviewStore } from '../store/reviewStore'
import { useSettingsStore } from '../store/settingsStore'
import ReviewSession from '../components/review/ReviewSession'
import type { ReviewMode, TopicTag } from '../types'

const MODE_LABELS: Record<ReviewMode, string> = {
  shuffle: 'Shuffle All',
  spaced: 'Due Today',
  topic: 'By Topic',
}

const TOPICS: TopicTag[] = ['OS', 'Firmware', 'Embedded', 'Networking', 'Software', 'Electronics', 'Hardware']

export default function ReviewPage() {
  const { mode: modeParam } = useParams<{ mode?: ReviewMode }>()
  const navigate = useNavigate()
  const session = useReviewStore((s) => s.session)
  const startSession = useReviewStore((s) => s.startSession)
  const endSession = useReviewStore((s) => s.endSession)
  const defaultMode = useSettingsStore((s) => s.defaultReviewMode)

  const mode = (modeParam as ReviewMode) || defaultMode

  // If there's an active session, show it
  if (session) {
    return (
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <h1 className="text-lg font-bold text-slate-100">{MODE_LABELS[session.mode]}</h1>
          <button
            onClick={() => { endSession(); navigate('/review') }}
            className="text-slate-400 hover:text-slate-200 text-sm"
          >
            End
          </button>
        </div>
        <ReviewSession onSessionEnd={() => navigate('/review')} />
      </div>
    )
  }

  return (
    <div className="p-4 flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-slate-100">Review</h1>

      {/* Mode selector */}
      <div className="grid gap-3">
        <ReviewModeCard
          active={mode === 'shuffle'}
          title="Shuffle All"
          description="Review all cards in random order"
          icon="🔀"
          onClick={() => { navigate('/review/shuffle'); startSession('shuffle') }}
        />
      </div>

      {/* Topic filter */}
      <div>
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
          By Topic
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {TOPICS.map((tag) => (
            <button
              key={tag}
              onClick={() => { navigate(`/review/topic`); startSession('topic', tag) }}
              className="p-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-left transition-colors border border-slate-700"
            >
              <p className="font-semibold text-slate-100">{tag}</p>
              <p className="text-xs text-slate-400 mt-0.5">Shuffle</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

interface ModeCardProps {
  active: boolean
  title: string
  description: string
  icon: string
  onClick: () => void
  disabled?: boolean
}

function ReviewModeCard({ title, description, icon, onClick, disabled }: ModeCardProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex items-center gap-4 p-4 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed text-left transition-colors border border-slate-700"
    >
      <span className="text-3xl">{icon}</span>
      <div>
        <p className="font-semibold text-slate-100">{title}</p>
        <p className="text-xs text-slate-400 mt-0.5">{description}</p>
      </div>
    </button>
  )
}
