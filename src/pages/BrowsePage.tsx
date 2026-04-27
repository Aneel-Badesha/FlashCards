import { useState, useMemo, useCallback, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useCardStore } from '../store/cardStore'
import CardListItem from '../components/cards/CardListItem'
import EmptyState from '../components/ui/EmptyState'
import type { TopicTag } from '../types'

const TOPICS: TopicTag[] = ['OS', 'Firmware', 'Embedded', 'Networking', 'Software', 'Electronics', 'Hardware']

export default function BrowsePage() {
  const { tag: tagParam } = useParams<{ tag?: string }>()
  const [activeTag, setActiveTag] = useState<TopicTag | null>(tagParam ?? null)
  const [search, setSearch] = useState('')
  const cards = useCardStore((s) => s.cards)
  const sm2States = useCardStore((s) => s.sm2States)

  const PAGE_SIZE = 50
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let all = [...cards.values()]
    if (activeTag) {
      all = all.filter((c) => c.tags.includes(activeTag))
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      all = all.filter(
        (c) => c.front.toLowerCase().includes(q) || c.back.toLowerCase().includes(q),
      )
    }
    return all.sort((a, b) => a.front.localeCompare(b.front))
  }, [cards, activeTag, search])

  useEffect(() => { setPage(1) }, [filtered])

  const visible = filtered.slice(0, page * PAGE_SIZE)
  const hasMore = visible.length < filtered.length
  const loadMore = useCallback(() => setPage((p) => p + 1), [])

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-slate-950 border-b border-slate-800 px-4 pt-4 pb-3">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold text-slate-100">Browse</h1>
          <span className="text-xs text-slate-400">{filtered.length} cards</span>
        </div>

        {/* Search */}
        <input
          type="search"
          placeholder="Search…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 mb-3"
        />

        {/* Topic filter pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {(['All', ...TOPICS] as const).map((tag) => {
            const isAll = tag === 'All'
            const isActive = isAll ? activeTag === null : activeTag === tag
            return (
              <button
                key={tag}
                onClick={() => setActiveTag(isAll ? null : (activeTag === tag ? null : tag as TopicTag))}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                  isActive
                    ? 'bg-brand-600 border-brand-600 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                }`}
              >
                {tag}
              </button>
            )
          })}
        </div>
      </div>

      {/* Card list */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
        {filtered.length === 0 ? (
          <EmptyState
            title="No cards found"
            description={search ? 'Try a different search term.' : 'No cards in this topic yet.'}
          />
        ) : (
          <>
            {visible.map((card) => (
              <CardListItem
                key={card.id}
                card={card}
                sm2={sm2States.get(card.id)}
              />
            ))}
            {hasMore && (
              <button
                onClick={loadMore}
                className="mt-2 py-3 rounded-xl border border-slate-700 text-slate-400 text-sm hover:bg-slate-800 hover:text-slate-200 transition-colors"
              >
                Show more ({filtered.length - visible.length} remaining)
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
