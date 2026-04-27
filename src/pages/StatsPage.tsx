import { useMemo } from 'react'
import { useCardStore } from '../store/cardStore'
import { useSettingsStore } from '../store/settingsStore'
import type { TopicTag } from '../types'
import Badge from '../components/ui/Badge'

const TOPICS: TopicTag[] = ['OS', 'Firmware', 'Embedded', 'Networking', 'Software', 'Electronics', 'Hardware']

const startOfToday = () => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

export default function StatsPage() {
  const cards = useCardStore((s) => s.cards)
  const sm2States = useCardStore((s) => s.sm2States)
  const dailyGoal = useSettingsStore((s) => s.dailyGoal)

  const stats = useMemo(() => {
    const now = Date.now()
    const todayStart = startOfToday()
    const allSM2 = [...sm2States.values()]

    const totalCards = cards.size
    const dueNow = allSM2.filter((s) => s.nextReviewAt <= now).length
    const reviewedToday = allSM2.filter((s) => s.lastReviewedAt >= todayStart).length
    const mastered = allSM2.filter((s) => s.repetitions >= 5 && s.easeFactor >= 2.0).length
    const notStarted = totalCards - allSM2.filter((s) => s.totalReviews > 0).length

    const byTopic = TOPICS.map((tag) => {
      const tagCards = [...cards.values()].filter((c) => c.tags.includes(tag))
      const tagSM2 = tagCards
        .map((c) => sm2States.get(c.id))
        .filter(Boolean)
      const avgEF = tagSM2.length
        ? tagSM2.reduce((sum, s) => sum + (s?.easeFactor ?? 2.5), 0) / tagSM2.length
        : 2.5
      return { tag, count: tagCards.length, avgEF }
    })

    return { totalCards, dueNow, reviewedToday, mastered, notStarted, byTopic }
  }, [cards, sm2States])

  const goalPct = Math.min(100, Math.round((stats.reviewedToday / dailyGoal) * 100))

  return (
    <div className="p-4 flex flex-col gap-5">
      <h1 className="text-2xl font-bold text-slate-100">Stats</h1>

      {/* Daily goal */}
      <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-slate-300">Today's goal</span>
          <span className="text-sm text-slate-400">
            {stats.reviewedToday} / {dailyGoal}
          </span>
        </div>
        <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-500 rounded-full transition-all duration-500"
            style={{ width: `${goalPct}%` }}
          />
        </div>
        {goalPct >= 100 && (
          <p className="text-xs text-green-400 mt-2">🎉 Goal reached!</p>
        )}
      </div>

      {/* Summary grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard value={stats.totalCards} label="Total cards" />
        <StatCard value={stats.dueNow} label="Due now" accent={stats.dueNow > 0 ? 'yellow' : 'default'} />
        <StatCard value={stats.mastered} label="Mastered" accent="green" />
        <StatCard value={stats.notStarted} label="Not started" />
      </div>

      {/* By topic */}
      <div>
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
          By Topic
        </h2>
        <div className="flex flex-col gap-2">
          {stats.byTopic.map(({ tag, count, avgEF }) => {
            const health = avgEF >= 2.2 ? 'Easy' : avgEF >= 1.8 ? 'Medium' : 'Struggling'
            const barColor = avgEF >= 2.2 ? 'bg-green-500' : avgEF >= 1.8 ? 'bg-yellow-500' : 'bg-red-500'
            const maxCards = Math.max(...stats.byTopic.map((t) => t.count), 1)
            const pct = Math.round((count / maxCards) * 100)
            return (
              <div key={tag} className="bg-slate-800 rounded-xl p-3 border border-slate-700">
                <div className="flex items-center justify-between mb-2">
                  <Badge tag={tag} />
                  <span className="text-xs text-slate-400">{count} cards · {health}</span>
                </div>
                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div className={`h-full ${barColor} rounded-full`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function StatCard({
  value,
  label,
  accent = 'default',
}: {
  value: number
  label: string
  accent?: 'default' | 'green' | 'yellow'
}) {
  const valueColor =
    accent === 'green' ? 'text-green-400' :
    accent === 'yellow' ? 'text-yellow-400' :
    'text-slate-100'

  return (
    <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
      <p className={`text-3xl font-bold ${valueColor}`}>{value}</p>
      <p className="text-xs text-slate-400 mt-1">{label}</p>
    </div>
  )
}
