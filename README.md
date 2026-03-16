# FlashCards

Interview prep flashcard app for OS, firmware, and embedded systems.
Built as a PWA — runs in the browser and installs on your phone for offline use.

## Features
- **Spaced repetition** (SM-2) — cards you struggle with appear more often
- **Shuffle mode** — review all cards randomly
- **Topic filter** — review by OS / Firmware / Embedded / Networking
- **Import** — paste Google Doc text directly to create cards
- **Offline** — works fully without a network connection
- **Dark mode** by default

## Getting Started

### Prerequisites
Install [Node.js](https://nodejs.org/) (v18 or later).

### Run locally
```bash
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173).

### Build for production
```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Change `base` in `vite.config.ts` from `'/'` to `'/FlashCards/'`
2. Run `npm run deploy`

Live at `https://<your-username>.github.io/FlashCards/`

## Adding PWA Icons (optional — enables install prompt)

Add to `public/icons/`: `icon-192x192.png` and `icon-512x512.png` (maskable).
Then update `manifest.icons` in `vite.config.ts`.
Generate icons at [maskable.app](https://maskable.app).

## Importing Cards

**Import** tab → paste Google Doc text. Supported formats:
- `Term: definition` (primary — matches your Google Doc)
- `Section Header:` lines auto-assign topic tags
- `Q: ... / A: ...` blocks
