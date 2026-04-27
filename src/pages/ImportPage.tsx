import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { parseGoogleDocText } from '../lib/parser'
import type { ParsedCard, TopicTag } from '../types'
import ImportPreview from '../components/import/ImportPreview'
import Button from '../components/ui/Button'

const DEFAULT_TAGS: TopicTag[] = ['OS', 'Firmware', 'Embedded', 'Networking', 'Software', 'Electronics', 'Hardware', 'General']

export default function ImportPage() {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const [defaultTag, setDefaultTag] = useState<TopicTag>('General')
  const [parsed, setParsed] = useState<ParsedCard[] | null>(null)

  function handleParse() {
    if (!text.trim()) return
    const result = parseGoogleDocText(text, defaultTag)
    setParsed(result)
  }

  if (parsed !== null) {
    if (parsed.length === 0) {
      return (
        <div className="p-6 flex flex-col items-center gap-4 text-center">
          <div className="text-4xl">😕</div>
          <h2 className="text-lg font-bold text-slate-100">Nothing parsed</h2>
          <p className="text-sm text-slate-400">
            The text didn't match any known format. Try the "Term: Definition" format or a "Q: / A:" layout.
          </p>
          <Button onClick={() => setParsed(null)}>Try Again</Button>
        </div>
      )
    }

    return (
      <div className="flex flex-col h-full">
        <ImportPreview
          parsed={parsed}
          onDone={() => navigate('/browse')}
          onBack={() => setParsed(null)}
        />
      </div>
    )
  }

  return (
    <div className="p-4 flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Import Cards</h1>
        <p className="text-sm text-slate-400 mt-1">
          Paste text from your Google Doc below.
        </p>
      </div>

      {/* Format hint */}
      <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Supported formats
        </p>
        <div className="text-xs text-slate-400 space-y-1 font-mono">
          <p className="text-slate-300">Section Header:</p>
          <p>Term: definition text here</p>
          <p className="mt-2 text-slate-300">Q: What is X?</p>
          <p>A: The answer to X</p>
        </div>
      </div>

      {/* Default tag */}
      <div>
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 block">
          Default topic (if none detected)
        </label>
        <div className="flex gap-2 flex-wrap">
          {DEFAULT_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setDefaultTag(tag)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                defaultTag === tag
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Paste area */}
      <div>
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 block">
          Paste text
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your Google Doc content here…"
          rows={12}
          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 resize-none"
        />
      </div>

      <Button
        onClick={handleParse}
        disabled={!text.trim()}
        size="lg"
        className="w-full"
      >
        Parse Cards
      </Button>
    </div>
  )
}
