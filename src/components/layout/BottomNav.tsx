import { NavLink } from 'react-router-dom'

const tabs = [
  {
    to: '/review',
    label: 'Review',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-brand-500' : 'text-slate-500'}`} fill="none" stroke="currentColor" strokeWidth={active ? 2.5 : 2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 4H8a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V6a2 2 0 00-2-2z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9h6M9 13h4" />
      </svg>
    ),
  },
  {
    to: '/browse',
    label: 'Browse',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-brand-500' : 'text-slate-500'}`} fill="none" stroke="currentColor" strokeWidth={active ? 2.5 : 2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />
      </svg>
    ),
  },
  {
    to: '/import',
    label: 'Import',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-brand-500' : 'text-slate-500'}`} fill="none" stroke="currentColor" strokeWidth={active ? 2.5 : 2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m-4-4l4 4 4-4M4 20h16" />
      </svg>
    ),
  },
  {
    to: '/stats',
    label: 'Stats',
    icon: (active: boolean) => (
      <svg className={`w-6 h-6 ${active ? 'text-brand-500' : 'text-slate-500'}`} fill="none" stroke="currentColor" strokeWidth={active ? 2.5 : 2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
]

export default function BottomNav() {
  return (
    <nav className="safe-bottom border-t border-slate-800 bg-slate-900">
      <div className="flex">
        {tabs.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className="flex-1 flex flex-col items-center gap-1 py-3 text-xs"
          >
            {({ isActive }) => (
              <>
                {icon(isActive)}
                <span className={isActive ? 'text-brand-500 font-medium' : 'text-slate-500'}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
