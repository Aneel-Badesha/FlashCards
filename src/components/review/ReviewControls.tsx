import type { ReviewGrade } from '../../types'

interface Props {
  onGrade: (grade: ReviewGrade) => void
  visible: boolean
}

const buttons: { label: string; grade: ReviewGrade; colors: string }[] = [
  { label: 'Again', grade: 0, colors: 'bg-red-900/50 hover:bg-red-800 text-red-300 border border-red-800' },
  { label: 'Hard',  grade: 3, colors: 'bg-orange-900/50 hover:bg-orange-800 text-orange-300 border border-orange-800' },
  { label: 'Good',  grade: 4, colors: 'bg-green-900/50 hover:bg-green-800 text-green-300 border border-green-800' },
  { label: 'Easy',  grade: 5, colors: 'bg-blue-900/50 hover:bg-blue-800 text-blue-300 border border-blue-800' },
]

export default function ReviewControls({ onGrade, visible }: Props) {
  if (!visible) {
    return (
      <div className="px-4">
        <p className="text-center text-sm text-slate-500">Tap card to reveal answer</p>
      </div>
    )
  }

  return (
    <div className="px-4 grid grid-cols-4 gap-2">
      {buttons.map(({ label, grade, colors }) => (
        <button
          key={label}
          onClick={() => onGrade(grade)}
          className={`py-3 rounded-xl font-semibold text-sm transition-colors ${colors}`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
