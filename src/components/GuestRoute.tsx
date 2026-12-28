
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function GuestRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-500">Checking authentication...</p>
      </div>
    )
  }

  // Redirect logged-in users to the dashboard
  if (user) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default GuestRoute
