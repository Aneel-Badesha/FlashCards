import type { ReviewGrade } from '../../types'
import Button from '../ui/Button'

interface Props {
  grades: Record<string, ReviewGrade>
  onRestart: () => void
  onDone: () => void
}

export default function SessionSummary({ grades, onRestart, onDone }: Props) {
  const total = Object.keys(grades).length
  const correct = Object.values(grades).filter((g) => g >= 3).length
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0

  return (
    <div className="flex flex-col items-center justify-center gap-6 py-16 px-6 text-center">
      <div className="text-5xl">{pct >= 80 ? '🎉' : pct >= 50 ? '💪' : '📚'}</div>

      <div>
        <h2 className="text-2xl font-bold text-slate-100 mb-1">Session Complete</h2>
        <p className="text-slate-400 text-sm">{total} cards reviewed</p>
      </div>

      {/* Score */}
      <div className="w-full max-w-xs bg-slate-800 rounded-2xl p-5">
        <p className="text-4xl font-bold text-slate-100">{pct}%</p>
        <p className="text-slate-400 text-sm mt-1">{correct} / {total} correct</p>

        <div className="mt-4 h-2 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="flex gap-3 w-full max-w-xs">
        <Button variant="secondary" className="flex-1" onClick={onRestart}>
          Again
        </Button>
        <Button variant="primary" className="flex-1" onClick={onDone}>
          Done
        </Button>
      </div>
    </div>
  )
}
