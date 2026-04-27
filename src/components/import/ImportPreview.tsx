import { useState } from 'react'
import type { ParsedCard, TopicTag } from '../../types'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { useCardStore } from '../../store/cardStore'

const ALL_TAGS: TopicTag[] = ['OS', 'Firmware', 'Embedded', 'Networking', 'Software', 'Electronics', 'Hardware', 'General']

interface Props {
  parsed: ParsedCard[]
  onDone: () => void
  onBack: () => void
}

export default function ImportPreview({ parsed, onDone, onBack }: Props) {
  const [cards, setCards] = useState(parsed)
  const [saving, setSaving] = useState(false)
  const addCards = useCardStore((s) => s.addCards)

  function updateCard(i: number, patch: Partial<ParsedCard>) {
    setCards((prev) => prev.map((c, idx) => idx === i ? { ...c, ...patch } : c))
  }

  function removeCard(i: number) {
    setCards((prev) => prev.filter((_, idx) => idx !== i))
  }

  async function handleSave() {
    setSaving(true)
    const toSave = cards.map((c) => ({
      id: crypto.randomUUID(),
      front: c.front,
      back: c.back,
      tags: c.tags,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }))
    await addCards(toSave)
    setSaving(false)
    onDone()
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-3 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-100">Review Import</h2>
          <p className="text-xs text-slate-400">{cards.length} cards parsed — tap to edit</p>
        </div>
        <button onClick={onBack} className="text-slate-400 hover:text-slate-200 text-sm">
          ← Back
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {cards.map((card, i) => (
          <EditableCard
            key={i}
            card={card}
            onChange={(patch) => updateCard(i, patch)}
            onRemove={() => removeCard(i)}
          />
        ))}
      </div>

      <div className="p-4 border-t border-slate-800">
        <Button onClick={handleSave} disabled={saving || cards.length === 0} className="w-full" size="lg">
          {saving ? 'Saving…' : `Save ${cards.length} Cards`}
        </Button>
      </div>
    </div>
  )
}

interface EditableCardProps {
  card: ParsedCard
  onChange: (patch: Partial<ParsedCard>) => void
  onRemove: () => void
}

function EditableCard({ card, onChange, onRemove }: EditableCardProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
      <button
        className="w-full flex items-center gap-3 px-4 py-3 text-left"
        onClick={() => setOpen((v) => !v)}
      >
        <div className="flex-1 min-w-0">
          <p className="text-slate-100 text-sm font-medium truncate">{card.front}</p>
          <p className="text-slate-400 text-xs truncate">{card.back || '(no answer)'}</p>
        </div>
        <div className="flex gap-1">
          {card.tags.map((t) => <Badge key={t} tag={t} />)}
        </div>
      </button>

      {open && (
        <div className="px-4 pb-4 flex flex-col gap-3 border-t border-slate-700">
          <input
            value={card.front}
            onChange={(e) => onChange({ front: e.target.value })}
            placeholder="Front (term)"
            className="mt-3 w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-brand-500"
          />
          <textarea
            value={card.back}
            onChange={(e) => onChange({ back: e.target.value })}
            placeholder="Back (answer)"
            rows={4}
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-brand-500 resize-none"
          />
          <div className="flex gap-2 flex-wrap">
            {ALL_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  const has = card.tags.includes(tag)
                  onChange({ tags: has ? card.tags.filter((t) => t !== tag) : [...card.tags, tag] })
                }}
                className={`px-2 py-1 rounded-full text-xs font-medium transition-colors ${
                  card.tags.includes(tag)
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-700 text-slate-400'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
          <button onClick={onRemove} className="text-xs text-red-400 text-left">
            Remove this card
          </button>
        </div>
      )}
    </div>
  )
}
