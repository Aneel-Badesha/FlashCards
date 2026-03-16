import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSettingsStore } from '../store/settingsStore'
import { useCardStore } from '../store/cardStore'
import Button from '../components/ui/Button'
import type { ReviewMode } from '../types'

export default function SettingsPage() {
  const navigate = useNavigate()
  const { darkMode, defaultReviewMode, dailyGoal, setDarkMode, setDefaultReviewMode, setDailyGoal } =
    useSettingsStore()
  const clearAll = useCardStore((s) => s.clearAll)
  const [confirmClear, setConfirmClear] = useState(false)
  const [clearing, setClearing] = useState(false)

  async function handleClear() {
    setClearing(true)
    await clearAll()
    setClearing(false)
    setConfirmClear(false)
    navigate('/review')
  }

  return (
    <div className="p-4 flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-slate-100">Settings</h1>

      {/* Appearance */}
      <Section title="Appearance">
        <Row label="Dark mode">
          <Toggle value={darkMode} onChange={setDarkMode} />
        </Row>
      </Section>

      {/* Review */}
      <Section title="Review">
        <Row label="Default mode">
          <select
            value={defaultReviewMode}
            onChange={(e) => setDefaultReviewMode(e.target.value as ReviewMode)}
            className="bg-slate-700 text-slate-100 text-sm rounded-lg px-3 py-1.5 focus:outline-none"
          >
            <option value="spaced">Spaced (SM-2)</option>
            <option value="shuffle">Shuffle All</option>
          </select>
        </Row>
        <Row label="Daily goal">
          <input
            type="number"
            min={1}
            max={200}
            value={dailyGoal}
            onChange={(e) => setDailyGoal(Number(e.target.value))}
            className="w-20 bg-slate-700 text-slate-100 text-sm rounded-lg px-3 py-1.5 text-center focus:outline-none"
          />
        </Row>
      </Section>

      {/* Danger zone */}
      <Section title="Data">
        <div className="flex flex-col gap-3">
          <p className="text-xs text-slate-400">
            Clearing all data will remove your cards and review history, then reload the default seed cards.
          </p>
          {!confirmClear ? (
            <Button variant="danger" size="sm" onClick={() => setConfirmClear(true)}>
              Clear all data
            </Button>
          ) : (
            <div className="flex gap-3">
              <Button variant="danger" size="sm" onClick={handleClear} disabled={clearing}>
                {clearing ? 'Clearing…' : 'Yes, clear everything'}
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setConfirmClear(false)}>
                Cancel
              </Button>
            </div>
          )}
        </div>
      </Section>

      {/* About */}
      <Section title="About">
        <p className="text-sm text-slate-400">
          FlashCards v0.1 — OS, Firmware &amp; Embedded interview prep.
          <br />
          Spaced repetition powered by the SM-2 algorithm.
        </p>
      </Section>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">{title}</h2>
      <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden divide-y divide-slate-700">
        <div className="p-4">{children}</div>
      </div>
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-slate-200">{label}</span>
      {children}
    </div>
  )
}

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`relative w-11 h-6 rounded-full transition-colors ${value ? 'bg-brand-600' : 'bg-slate-600'}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${value ? 'translate-x-5' : ''}`}
      />
    </button>
  )
}
