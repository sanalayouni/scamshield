import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { keycloak } from '../keycloak'

/**
 * Sign In page.
 *
 * The "Sign in" button redirects the browser to Keycloak's hosted login page
 * (standard OIDC flow). After the user enters their credentials on Keycloak,
 * Keycloak redirects back to the app and the session is restored.
 *
 * No backend changes are required — keycloak.js already points at your
 * Keycloak server (http://localhost:8180, realm "scamshield").
 */
export default function SignIn() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const signIn = async () => {
    setLoading(true)
    setError('')
    try {
      await keycloak.login({
        redirectUri: window.location.origin,
      })
    } catch (err) {
      setError(err.message || 'Sign in failed. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <span className="brand-mark">🛡️</span>
          <div>
            <h2>Welcome back</h2>
            <p>Sign in to your ScamShield account</p>
          </div>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <button className="btn btn-primary" onClick={signIn} disabled={loading}>
          {loading ? 'Signing in…' : 'Sign in'}
        </button>

        <p className="auth-footer">
          Don't have an account?{' '}
          <Link to="/signup" className="auth-link">Create account</Link>
        </p>
      </div>
    </div>
  )
}
