import type { TopicTag } from '../../types'

const TAG_COLORS: Record<string, string> = {
  OS:          'bg-blue-900 text-blue-300',
  Firmware:    'bg-orange-900 text-orange-300',
  Embedded:    'bg-violet-900 text-violet-300',
  Networking:  'bg-teal-900 text-teal-300',
  Software:    'bg-emerald-900 text-emerald-300',
  Electronics: 'bg-rose-900 text-rose-300',
  Hardware:    'bg-amber-900 text-amber-300',
  General:     'bg-slate-700 text-slate-300',
}

interface Props {
  tag: TopicTag
  size?: 'sm' | 'md'
}

export default function Badge({ tag, size = 'sm' }: Props) {
  const colors = TAG_COLORS[tag] ?? 'bg-slate-700 text-slate-300'
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1'
  return (
    <span className={`inline-flex items-center rounded-full font-medium ${colors} ${sizeClass}`}>
      {tag}
    </span>
  )
}
