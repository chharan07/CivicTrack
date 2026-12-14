
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AdminRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="loading-screen">
        Checking your session...
      </div>
    )
  }

  if (user?.role !== 'admin') {
    return (
      <Navigate
        to={user ? '/dashboard' : '/login'}
        replace
      />
    )
  }

  return <Outlet />
}
