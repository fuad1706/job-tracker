
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute() {
  const { user, loading } = useAuth()

  // Wait until Supabase finishes checking authentication
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-500">Checking authentication...</p>
      </div>
    )
  }

  // Redirect users who are not logged in
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Allow authenticated users to access the dashboard
  return <Outlet />
}

export default ProtectedRoute
