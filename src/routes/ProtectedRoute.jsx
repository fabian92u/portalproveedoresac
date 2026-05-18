import { Navigate, Outlet } from 'react-router-dom'
import { getStoredUser } from '../utils/storage'

export default function ProtectedRoute({ children }) {
  const user = getStoredUser()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children || <Outlet />
}
