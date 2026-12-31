import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { keycloak } from '../keycloak'

/**
 * Renders nested routes only when the user is authenticated with Keycloak.
 * Otherwise redirects to /login (remembering the attempted location).
 */
export default function ProtectedRoute() {
  const location = useLocation()

  if (!keycloak.authenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <Outlet />
}
