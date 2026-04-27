import { useState } from 'react'
import type { Card, TopicTag } from '../../types'
import { useCardStore } from '../../store/cardStore'
import Button from '../ui/Button'
import Badge from '../ui/Badge'

const ALL_TAGS: TopicTag[] = ['OS', 'Firmware', 'Embedded', 'Networking', 'Software', 'Electronics', 'Hardware', 'General']

interface Props {
  card: Card
  onClose: () => void
}

export default function CardEditor({ card, onClose }: Props) {
  const [front, setFront] = useState(card.front)
  const [back, setBack] = useState(card.back)
  const [tags, setTags] = useState<TopicTag[]>(card.tags)
  const [saving, setSaving] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const updateCard = useCardStore((s) => s.updateCard)
  const deleteCard = useCardStore((s) => s.deleteCard)

  async function handleSave() {
    setSaving(true)
    await updateCard(card.id, { front, back, tags })
    setSaving(false)
    onClose()
  }

  async function handleDelete() {
    await deleteCard(card.id)
    onClose()
  }

  function toggleTag(tag: TopicTag) {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  return (
    <div className="p-4 flex flex-col gap-4">
      {/* Front */}
      <div>
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 block">
          Front (term / question)
        </label>
        <input
          value={front}
          onChange={(e) => setFront(e.target.value)}
          className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 text-sm focus:outline-none focus:border-brand-500"
        />
      </div>

      {/* Back */}
      <div>
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 block">
          Back (answer / definition)
        </label>
        <textarea
          value={back}
          onChange={(e) => setBack(e.target.value)}
          rows={6}
          className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 text-sm focus:outline-none focus:border-brand-500 resize-none"
        />
      </div>

      {/* Tags */}
      <div>
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 block">
          Tags
        </label>
        <div className="flex flex-wrap gap-2">
          {ALL_TAGS.map((tag) => (
            <button key={tag} onClick={() => toggleTag(tag)}>
              <Badge
                tag={tag}
                size="md"
              />
              {!tags.includes(tag) && (
                <span className="sr-only"> (inactive)</span>
              )}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-1">Selected: {tags.join(', ') || 'none'}</p>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Button onClick={handleSave} disabled={saving} className="flex-1">
          {saving ? 'Saving…' : 'Save'}
        </Button>
        <Button variant="secondary" onClick={onClose} className="flex-1">
          Cancel
        </Button>
      </div>

      {/* Delete */}
      <div className="border-t border-slate-700 pt-3">
        {!confirmDelete ? (
          <button
            onClick={() => setConfirmDelete(true)}
            className="text-xs text-red-400 hover:text-red-300"
          >
            Delete card
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400">Are you sure?</span>
            <button onClick={handleDelete} className="text-xs text-red-400 font-semibold">
              Yes, delete
            </button>
            <button onClick={() => setConfirmDelete(false)} className="text-xs text-slate-400">
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
