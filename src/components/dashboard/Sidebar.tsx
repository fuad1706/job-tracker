import { NavLink } from 'react-router-dom'

import {
  LayoutDashboard,
  BriefcaseBusiness,
  Settings,
  LogOut,
} from 'lucide-react'

function Sidebar() {
  const navItems = [
    {
      name: 'Dashboard',
      path: '/',
      icon: LayoutDashboard,
    },
    {
      name: 'Applications',
      path: '/applications',
      icon: BriefcaseBusiness,
    },
    {
      name: 'Settings',
      path: '/settings',
      icon: Settings,
    },
  ]

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-slate-200 bg-white md:min-h-screen md:w-64 md:border-b-0 md:border-r">

      {/* Logo */}
      <div className="border-b border-slate-200 px-6 py-5">

        <h1 className="text-2xl font-bold tracking-tight text-indigo-600">
          JobTrack
        </h1>

        <p className="mt-1 text-xs text-slate-500">
          Manage your career journey
        </p>

      </div>

      {/* Navigation */}
      <nav className="flex gap-2 overflow-x-auto p-3 md:flex-1 md:flex-col md:p-4">

        <p className="hidden px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400 md:block">
          Workspace
        </p>

        {navItems.map((item) => {

          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          )
        })}

      </nav>

      {/* Logout */}
      <div className="hidden border-t border-slate-200 p-4 md:block">

        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={19} />
          Logout
        </button>

      </div>

    </aside>
  )
}

export default Sidebar