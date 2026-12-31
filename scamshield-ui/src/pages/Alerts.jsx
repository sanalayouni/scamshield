import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../keycloak'
import { formatDate, getTypeMeta, parseReportCountFromMessage } from '../utils/constants'

export default function Alerts() {
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadAlerts = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await api('/alerts')
      const list = Array.isArray(data)
        ? [...data].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        : []
      setAlerts(list)
    } catch (err) {
      setError(`Could not load alerts (${err.message}). Make sure the backend services are running.`)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadAlerts()
  }, [loadAlerts])

  const recentWeekCount = useMemo(() => {
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
    return alerts.filter((a) => {
      if (!a.createdAt) return false
      const t = new Date(a.createdAt).getTime()
      return !Number.isNaN(t) && t >= sevenDaysAgo
    }).length
  }, [alerts])

  const featured = alerts[0] || null
  const featuredTypeMeta = featured ? getTypeMeta(featured.targetType) : null

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="font-heading text-[28px] sm:text-[32px] font-bold text-[#071E3D]">
            Dangerous alerts
          </h1>
          <p className="text-[14.5px] text-[#475569]">
            Targets recently marked Dangerous across Tunisia based on community reports.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FEE4E2] text-[#9E1B1E] text-[12.5px] font-semibold self-start sm:self-auto shrink-0">
          <span className="material-symbols-outlined text-[16px]">notifications_active</span>
          {loading
            ? 'Loading…'
            : `${recentWeekCount || alerts.length} ${
                recentWeekCount === 1 || (recentWeekCount === 0 && alerts.length === 1)
                  ? 'alert'
                  : 'alerts'
              } ${recentWeekCount > 0 ? 'this week' : 'active'}`}
        </span>
      </div>

      {/* Featured Dark Navy Banner */}
      <section className="rounded-[18px] bg-[#071E3D] text-white px-6 py-5 sm:px-7 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-11 h-11 rounded-[12px] bg-white/15 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px] text-white">campaign</span>
          </div>
          <div className="space-y-1">
            <h2 className="font-heading text-[17px] sm:text-[18px] font-bold leading-snug">
              {featured
                ? `Active alert: ${featured.target}`
                : 'Active wave monitoring across Tunisia'}
            </h2>
            <p className="text-[13px] text-white/80 leading-relaxed max-w-2xl">
              {featured
                ? featured.message || `Marked Dangerous after multiple community reports (${featuredTypeMeta.label}).`
                : 'Whenever a phone number, email, link, or social account reaches 3+ community reports, it appears here automatically.'}
            </p>
          </div>
        </div>

        {featured ? (
          <Link
            to={`/result?type=${encodeURIComponent(featuredTypeMeta.id)}&target=${encodeURIComponent(featured.target)}`}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-[10px] bg-white text-[#071E3D] text-[13.5px] font-bold hover:bg-[#DCE5F8] transition-colors shrink-0"
          >
            <span>Inspect wave</span>
            <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
          </Link>
        ) : (
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-[10px] bg-white text-[#071E3D] text-[13.5px] font-bold hover:bg-[#DCE5F8] transition-colors shrink-0"
          >
            <span>Check a target</span>
            <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
          </Link>
        )}
      </section>

      {/* Error State */}
      {error && (
        <div className="rounded-[14px] border border-[#FECDCA] bg-[#FEF3F2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-[13.5px] text-[#9E1B1E]">
            <span className="material-symbols-outlined text-[20px] shrink-0 mt-0.5">error</span>
            <span>{error}</span>
          </div>
          <button type="button" onClick={loadAlerts} className="ss-btn-outline text-[13px] py-1.5 px-3 shrink-0">
            Retry
          </button>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="ss-card p-5 h-32 bg-[#F8FAFC]" />
          ))}
        </div>
      ) : alerts.length === 0 ? (
        /* Empty State */
        <div className="ss-card p-12 text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#F1F3F5] flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-[28px] text-[#4B5563]">
              verified_user
            </span>
          </div>
          <h2 className="font-heading text-[18px] font-bold text-[#071E3D]">
            No dangerous alerts yet
          </h2>
          <p className="text-[13.5px] text-[#64748B] max-w-sm mx-auto">
            Targets that receive 3 or more community reports will automatically trigger an alert here.
          </p>
        </div>
      ) : (
        /* 2-Column Grid of Alerts */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {alerts.map((alert) => {
            const typeMeta = getTypeMeta(alert.targetType)
            const countFromMsg = parseReportCountFromMessage(alert.message)

            return (
              <Link
                key={alert.id || `${alert.targetType}-${alert.target}-${alert.createdAt}`}
                to={`/result?type=${encodeURIComponent(typeMeta.id)}&target=${encodeURIComponent(alert.target)}`}
                className="ss-card p-5 flex flex-col gap-4 hover:border-[#CBD5E1] transition-colors group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-[12px] bg-[#FEF0EF] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[19px] text-[#B42318]">
                        {typeMeta.icon}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[14.5px] font-bold text-[#071E3D] truncate group-hover:text-[#1B365D]">
                        {alert.target}
                      </div>
                      <div className="text-[12.5px] text-[#64748B] truncate">
                        {typeMeta.label}
                        {alert.message ? ` • ${alert.message}` : ''}
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold bg-[#FEE4E2] text-[#9E1B1E] shrink-0">
                    <span className="material-symbols-outlined text-[13px]">cancel</span>
                    Dangerous
                  </span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#F1F5F9] text-[12px] text-[#64748B]">
                  <span>
                    {countFromMsg !== null ? `${countFromMsg} reports • ` : ''}
                    Marked {formatDate(alert.createdAt)}
                  </span>
                  <span className="material-symbols-outlined text-[18px] text-[#94A3B8] group-hover:text-[#071E3D] group-hover:translate-x-0.5 transition-all">
                    chevron_right
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
