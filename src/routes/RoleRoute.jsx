import { Navigate } from 'react-router-dom'
import { getStoredUser } from '../utils/storage'

export default function RoleRoute({ role, children }) {
  const user = getStoredUser()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (user.rol !== role) {
    return <Navigate to={`/${user.rol}/dashboard`} replace />
  }

  return children
}
