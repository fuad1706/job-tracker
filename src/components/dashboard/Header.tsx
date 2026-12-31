
import { useNavigate } from 'react-router-dom'
import {
  UserCircle,
  LogOut,
} from 'lucide-react'

import { useAuth } from '../../context/AuthContext'
import { logoutUser } from '../../services/authService'

function Header() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const handleLogout = async () => {
    try {
      await logoutUser()
      navigate('/login')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <header className="border-b border-slate-200 bg-white px-6 py-4">
      <div className="flex items-center justify-between gap-4">

        {/* Welcome Message */}
        <div>
          <h1 className="text-base font-bold text-slate-900 sm:text-xl">
            Welcome to JobTrack
          </h1>

          <p className="hidden text-sm text-slate-500 sm:block">
            Keep track of your job search.
          </p>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-3">

          {/* Search Button */}
          {/* <button
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
            aria-label="Search"
          >
            <Search size={20} />
          </button> */}

          {/* Notification Button */}
          {/* <button
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
            aria-label="Notifications"
          >
            <Bell size={20} />
          </button> */}

          {/* User Information */}
          <div className="hidden items-center gap-2 sm:flex">
            <UserCircle size={24} className="text-slate-500" />

            <div className="max-w-40">
              <p className="truncate text-sm font-medium text-slate-700">
                My Account
              </p>

              <p className="truncate text-xs text-slate-500">
                {user?.email}
              </p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </button>

        </div>
      </div>
    </header>
  )
}

export default Header
