import { Outlet } from 'react-router-dom'
import BottomNav from './BottomNav'

export default function AppShell() {
  return (
    <div className="flex flex-col h-dvh bg-slate-950 text-slate-100">
      {/* Page content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
      {/* Bottom navigation */}
      <BottomNav />
    </div>
  )
}
