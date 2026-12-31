import { useState } from 'react'
import { Link } from 'react-router-dom'
import { keycloak, api } from '../keycloak'

const TYPES = ['LINK', 'PHONE', 'EMAIL', 'SOCIAL_ACCOUNT']
const CATEGORIES = ['FAKE_DELIVERY', 'FAKE_JOB', 'FAKE_SELLER', 'FAKE_CONTEST', 'OTHER']

/**
 * Protected dashboard (the existing scam-check/report app).
 * Only reachable after signing in through Keycloak.
 */
export default function Dashboard() {
  const [type, setType] = useState('LINK')
  const [category, setCategory] = useState('OTHER')
  const [target, setTarget] = useState('')
  const [description, setDescription] = useState('')
  const [result, setResult] = useState(null)

  const logged = keycloak.authenticated
  const username = keycloak.tokenParsed?.preferred_username || 'User'

  const show = p => p.then(setResult).catch(e => setResult(e.message))
  const check = () =>
    show(api(`/reports/check?type=${type}&target=${encodeURIComponent(target)}`))
  const report = () =>
    show(api('/reports', {
      method: 'POST',
      body: JSON.stringify({ targetType: type, target, category, description }),
    }))

  const text = JSON.stringify(result, null, 2)
  const level = ['DANGEROUS', 'SUSPICIOUS'].find(l => text.includes(`"${l}"`))

  const logout = () => keycloak.logout({ redirectUri: window.location.origin })

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <span className="brand-mark">🛡️</span>
          <span>ScamShield</span>
        </div>
        <div className="dashboard-user">
          <span>Hi, {username}</span>
          <button className="btn btn-outline" onClick={logout}>Logout</button>
        </div>
      </header>

      <p className="dashboard-sub">Check a contact or link before trusting it.</p>

      <div className="check-form">
        <select value={type} onChange={e => setType(e.target.value)}>
          {TYPES.map(t => <option key={t}>{t}</option>)}
        </select>
        <input
          value={target}
          onChange={e => setTarget(e.target.value)}
          placeholder="Number, email, link or account"
        />
        <button className="btn btn-primary" onClick={check} disabled={!target}>
          Check
        </button>
      </div>

      {logged && (
        <section className="report-section">
          <h2>Report it</h2>
          <div className="report-form">
            <select value={category} onChange={e => setCategory(e.target.value)}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
            <input
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="What happened?"
            />
            <button
              className="btn btn-primary"
              onClick={report}
              disabled={!target || !description}
            >
              Report
            </button>
            <button className="btn btn-outline" onClick={() => show(api('/alerts'))}>
              View alerts
            </button>
          </div>
        </section>
      )}

      {level && <h2 className={`level ${level}`}>{level}</h2>}
      {result && <pre className="result-pre">{text}</pre>}
    </main>
  )
}
