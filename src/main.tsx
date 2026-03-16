import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// Apply saved dark mode preference before first render
const settings = localStorage.getItem('flashcards-settings')
if (settings) {
  try {
    const parsed = JSON.parse(settings) as { state?: { darkMode?: boolean } }
    if (parsed.state?.darkMode === false) {
      document.documentElement.classList.remove('dark')
    }
  } catch {
    // ignore
  }
}

const root = document.getElementById('root')!
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
