import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AppSettings, ReviewMode } from '../types'

interface SettingsStore extends AppSettings {
  setDarkMode: (v: boolean) => void
  setDefaultReviewMode: (v: ReviewMode) => void
  setDailyGoal: (v: number) => void
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      darkMode: true,
      defaultReviewMode: 'spaced',
      dailyGoal: 20,

      setDarkMode(v) {
        set({ darkMode: v })
        // Apply to document immediately
        if (v) {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
      },
      setDefaultReviewMode(v) { set({ defaultReviewMode: v }) },
      setDailyGoal(v) { set({ dailyGoal: v }) },
    }),
    { name: 'flashcards-settings' },
  ),
)
