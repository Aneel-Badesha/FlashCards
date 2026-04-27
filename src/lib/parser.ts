import type { ParsedCard, TopicTag } from '../types'

// Section header keywords → topic tags
const SECTION_TAG_MAP: Record<string, TopicTag> = {
  'communication protocols': 'Embedded',
  'testing': 'Firmware',
  'networking': 'Networking',
  'memory': 'OS',
  'operating systems': 'OS',
  'os': 'OS',
  'firmware': 'Firmware',
  'embedded': 'Embedded',
  'software': 'Software',
  'c language': 'Software',
  'c++': 'Software',
  'cpp': 'Software',
  'data structures': 'Software',
  'algorithms': 'Software',
  'electronics': 'Electronics',
  'analog': 'Electronics',
  'circuits': 'Electronics',
  'hardware': 'Hardware',
  'cpu architecture': 'Hardware',
  'computer architecture': 'Hardware',
}

// Keyword → tag fallback scan
const TAG_KEYWORDS: Array<{ tag: TopicTag; words: string[] }> = [
  {
    tag: 'OS',
    words: ['process', 'thread', 'kernel', 'scheduler', 'interrupt', 'semaphore',
            'mutex', 'deadlock', 'page fault', 'virtual memory', 'syscall', 'fork',
            'mesi', 'cache coherency', 'tlb', 'numa', 'page table'],
  },
  {
    tag: 'Firmware',
    words: ['bootloader', 'hal', 'jtag', 'eeprom',
            'bare-metal', 'linker', 'gdb', 'debugger', 'tap controller', 'tck', 'tdi', 'tdo'],
  },
  {
    tag: 'Embedded',
    words: ['rtos', 'dma', 'spi', 'i2c', 'uart', 'gpio',
            'microcontroller', 'isr', 'baud', 'can bus', 'i2s', 'csi', 'dsi',
            'displayport', 'hdmi', 'miso', 'mosi', 'sclk'],
  },
  {
    tag: 'Networking',
    words: ['tcp', 'udp', 'ip address', 'mac address', 'osi model', 'ethernet',
            'http', 'dns', 'router', 'subnet', 'nic', 'server', 'data center',
            'azure', 'cloud', 'dpu', 'mqtt', 'tls', 'arp', 'dhcp'],
  },
  {
    tag: 'Software',
    words: ['pointer', 'malloc', 'struct', 'enum', 'typedef', 'const ',
            'volatile', 'static', 'header file', 'preprocessor', 'compiler',
            'gcc', 'llvm', 'clang', 'c++', 'cpp', 'stl', 'std::', 'lambda',
            'template', 'rtti', 'inheritance', 'polymorphism',
            'array', 'linked list', 'hash table', 'binary tree', 'big o',
            'sorting', 'recursion'],
  },
  {
    tag: 'Electronics',
    words: ['resistor', 'capacitor', 'inductor', 'op-amp', 'transistor',
            'mosfet', 'bjt', 'ohm', 'voltage divider', 'rc filter', 'low-pass',
            'high-pass', 'band-pass', 'schmitt', 'diode', 'led', 'relay',
            'oscilloscope', 'multimeter', 'breadboard', 'pcb'],
  },
  {
    tag: 'Hardware',
    words: ['soc', 'asic', 'fpga', 'ddr', 'sram', 'dram', 'flash memory',
            'rom', 'cortex-m', 'risc-v', 'mmu', 'alu', 'pipeline', 'superscalar',
            'cache', 'branch prediction', 'memory bus', 'usb', 'pcie', 'phy',
            'multiplexer', 'mux', 'register transfer', 'verilog', 'vhdl',
            'logic gate', 'flip-flop', 'datasheet'],
  },
]

function detectTag(text: string, defaultTag: TopicTag): TopicTag {
  const lower = text.toLowerCase()
  for (const { tag, words } of TAG_KEYWORDS) {
    if (words.some((w) => lower.includes(w))) return tag
  }
  return defaultTag
}

function normalize(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    // Replace smart quotes
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    // Remove zero-width spaces
    .replace(/\u200b/g, '')
}

function isSectionHeader(line: string): string | null {
  // A section header is a non-indented line that ends with ':' and has nothing after it
  // e.g. "Communication Protocols:" or "Memory:"
  const match = line.match(/^([A-Za-z][A-Za-z\s/()-]{1,50}):?\s*$/)
  if (match && !line.match(/^\s/)) {
    return match[1].trim()
  }
  return null
}

function isTermLine(line: string): { term: string; def: string } | null {
  // "Term: definition" — no leading whitespace, colon in middle, definition after colon
  if (line.match(/^\s/)) return null
  const colonIdx = line.indexOf(':')
  if (colonIdx < 2 || colonIdx > 60) return null
  const term = line.slice(0, colonIdx).trim()
  const def = line.slice(colonIdx + 1).trim()
  if (!def || def.length < 3) return null
  // Reject if term looks like a section header (no content after colon)
  return { term, def }
}

function isDetailLine(line: string): boolean {
  return /^\s/.test(line) && line.trim().length > 0
}

/**
 * Parse Google Doc–style text into flashcards.
 *
 * Supports the user's format:
 *   Section Header:
 *   Term: Short definition
 *       Features:
 *           - bullet detail
 *
 * Also handles Q:/A: blocks and blank-line-separated pairs as fallbacks.
 */
export function parseGoogleDocText(rawText: string, defaultTag: TopicTag): ParsedCard[] {
  const text = normalize(rawText)
  const lines = text.split('\n')

  const cards: ParsedCard[] = []
  let currentTag: TopicTag = defaultTag
  let currentTerm: string | null = null
  let currentDef = ''
  let detailLines: string[] = []

  function flushCard() {
    if (!currentTerm) return
    const back = detailLines.length > 0
      ? `${currentDef}\n\n${detailLines.join('\n')}`.trim()
      : currentDef.trim()
    const tag = detectTag(`${currentTerm} ${back}`, currentTag)
    cards.push({
      front: currentTerm,
      back,
      tags: [tag],
      confidence: 'high',
    })
    currentTerm = null
    currentDef = ''
    detailLines = []
  }

  for (const rawLine of lines) {
    const line = rawLine.trimEnd()

    // Check for section header
    const section = isSectionHeader(line)
    if (section !== null) {
      flushCard()
      const sectionKey = section.toLowerCase()
      currentTag = SECTION_TAG_MAP[sectionKey] ?? defaultTag
      continue
    }

    // Check for term definition line
    const termMatch = isTermLine(line)
    if (termMatch) {
      flushCard()
      currentTerm = termMatch.term
      currentDef = termMatch.def
      continue
    }

    // Detail / bullet line
    if (isDetailLine(line) && currentTerm) {
      // Normalize the indented line: trim leading whitespace, preserve dashes
      const trimmed = line.trim()
      if (trimmed && trimmed !== 'Features:' && trimmed !== 'Steps:' && trimmed !== 'Commands:') {
        // Indent sub-bullets visually
        const depth = line.match(/^(\t| {2,})/)?.[0].length ?? 0
        const prefix = depth > 4 ? '    ' : depth > 2 ? '  ' : ''
        detailLines.push(`${prefix}${trimmed}`)
      }
      continue
    }
  }

  // Flush last card
  flushCard()

  // If primary parser found nothing, try Q:/A: format
  if (cards.length === 0) {
    return parseQAFormat(text, defaultTag)
  }

  return cards
}

function parseQAFormat(text: string, defaultTag: TopicTag): ParsedCard[] {
  const cards: ParsedCard[] = []
  const blocks = text.split(/\n{2,}/)

  let pending: string | null = null
  for (const block of blocks) {
    const trimmed = block.trim()
    if (trimmed.startsWith('Q:')) {
      pending = trimmed.replace(/^Q:\s*/, '')
    } else if (trimmed.startsWith('A:') && pending) {
      const back = trimmed.replace(/^A:\s*/, '')
      cards.push({
        front: pending,
        back,
        tags: [detectTag(`${pending} ${back}`, defaultTag)],
        confidence: 'high',
      })
      pending = null
    } else if (pending) {
      // Blank-line pair: first block = front, second = back
      cards.push({
        front: pending,
        back: trimmed,
        tags: [detectTag(`${pending} ${trimmed}`, defaultTag)],
        confidence: 'low',
      })
      pending = null
    } else if (trimmed) {
      pending = trimmed
    }
  }

  return cards
}
