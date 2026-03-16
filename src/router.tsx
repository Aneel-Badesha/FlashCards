import { createHashRouter, Navigate } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import ReviewPage from './pages/ReviewPage'
import BrowsePage from './pages/BrowsePage'
import ImportPage from './pages/ImportPage'
import StatsPage from './pages/StatsPage'
import SettingsPage from './pages/SettingsPage'

export const router = createHashRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/review" replace /> },
      { path: 'review', element: <ReviewPage /> },
      { path: 'review/:mode', element: <ReviewPage /> },
      { path: 'browse', element: <BrowsePage /> },
      { path: 'browse/:tag', element: <BrowsePage /> },
      { path: 'import', element: <ImportPage /> },
      { path: 'stats', element: <StatsPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
])
