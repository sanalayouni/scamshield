import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { api } from '../keycloak'
import { formatDate, getCategoryMeta, getRiskMeta, getTypeMeta } from '../utils/constants'

export default function MyReports() {
  const location = useLocation()
  const createdTarget = location.state?.createdTarget

  const [reports, setReports] = useState([])
  const [reputations, setReputations] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadReports = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await api('/reports/mine')
      const list = Array.isArray(data)
        ? [...data].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        : []
      setReports(list)

      // Fetch live risk level for each unique (targetType, target) from reputation-service
      const uniqueKeys = new Map()
      for (const r of list) {
        const key = `${r.targetType}::${r.target}`
        if (!uniqueKeys.has(key)) {
          uniqueKeys.set(key, { type: r.targetType, target: r.target })
        }
      }

      const entries = await Promise.all(
        Array.from(uniqueKeys.entries()).map(async ([key, { type, target }]) => {
          try {
            const rep = await api(
              `/reputations?type=${encodeURIComponent(type)}&target=${encodeURIComponent(target)}`
            )
            return [key, rep]
          } catch {
            return [key, { reportCount: 0, riskLevel: 'NO_REPORTS' }]
          }
        })
      )
      setReputations(Object.fromEntries(entries))
    } catch (err) {
      setError(`Could not load your reports (${err.message}). Make sure the backend services are running.`)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadReports()
  }, [loadReports])

  const stats = useMemo(() => {
    const uniqueTargets = new Set(reports.map((r) => `${r.targetType}::${r.target}`))
    let markedDangerous = 0
    let totalCommunityReports = 0
    for (const key of uniqueTargets) {
      const rep = reputations[key]
      if (rep?.riskLevel === 'DANGEROUS') markedDangerous += 1
      totalCommunityReports += rep?.reportCount || 0
    }
    return {
      submitted: reports.length,
      dangerous: markedDangerous,
      totalCommunityReports,
    }
  }, [reports, reputations])

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-heading text-[28px] sm:text-[32px] font-bold text-[#071E3D]">
            My reports
          </h1>
          <p className="text-[14.5px] text-[#475569]">
            Track the scam reports you submitted and their current community risk status.
          </p>
        </div>

        <Link to="/report" className="ss-btn-navy shrink-0 self-start sm:self-auto">
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>New report</span>
        </Link>
      </div>

      {/* Confirmation Banner after submit */}
      {createdTarget && (
        <div className="rounded-[14px] border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3 text-[13.5px] text-[#166534] flex items-center gap-2.5">
          <span className="material-symbols-outlined text-[20px] shrink-0">check_circle</span>
          <span>
            Report submitted for <strong className="font-mono">{createdTarget}</strong>. Risk levels update automatically within a moment.
          </span>
        </div>
      )}

      {/* KPI Strip (3 cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="ss-card p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-[12px] bg-[#E8EEFB] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px] text-[#1B365D]">
              assignment_turned_in
            </span>
          </div>
          <div>
            <div className="font-heading text-[22px] font-bold text-[#071E3D] leading-tight">
              {loading ? '—' : stats.submitted}
            </div>
            <div className="text-[12.5px] text-[#64748B]">Reports submitted</div>
          </div>
        </div>

        <div className="ss-card p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-[12px] bg-[#FEE4E2] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px] text-[#B42318]">
              cancel
            </span>
          </div>
          <div>
            <div className="font-heading text-[22px] font-bold text-[#071E3D] leading-tight">
              {loading ? '—' : stats.dangerous}
            </div>
            <div className="text-[12.5px] text-[#64748B]">Marked Dangerous</div>
          </div>
        </div>

        <div className="ss-card p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-[12px] bg-[#E8EEFB] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px] text-[#1B365D]">
              visibility
            </span>
          </div>
          <div>
            <div className="font-heading text-[22px] font-bold text-[#071E3D] leading-tight">
              {loading ? '—' : stats.totalCommunityReports}
            </div>
            <div className="text-[12.5px] text-[#64748B]">Community reports matched</div>
          </div>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="rounded-[14px] border border-[#FECDCA] bg-[#FEF3F2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-[13.5px] text-[#9E1B1E]">
            <span className="material-symbols-outlined text-[20px] shrink-0 mt-0.5">error</span>
            <span>{error}</span>
          </div>
          <button type="button" onClick={loadReports} className="ss-btn-outline text-[13px] py-1.5 px-3 shrink-0">
            Retry
          </button>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="ss-card p-5 h-36 bg-[#F8FAFC]" />
          ))}
        </div>
      ) : reports.length === 0 ? (
        /* Empty State */
        <div className="ss-card p-12 text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#EEF2FB] flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-[28px] text-[#1B365D]">article</span>
          </div>
          <h2 className="font-heading text-[18px] font-bold text-[#071E3D]">No reports yet</h2>
          <p className="text-[13.5px] text-[#64748B] max-w-sm mx-auto">
            Submit your first scam report to help warn the Tunisian community.
          </p>
          <div className="pt-2">
            <Link to="/report" className="ss-btn-navy">
              <span className="material-symbols-outlined text-[18px]">add</span>
              <span>New report</span>
            </Link>
          </div>
        </div>
      ) : (
        /* 2-Column Grid of Reports */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reports.map((report, index) => {
            const typeMeta = getTypeMeta(report.targetType)
            const catMeta = getCategoryMeta(report.category)
            const rep = reputations[`${report.targetType}::${report.target}`]
            const riskMeta = getRiskMeta(rep?.riskLevel || 'NO_REPORTS')

            return (
              <Link
                key={`${report.target}-${report.createdAt || index}-${index}`}
                to={`/result?type=${encodeURIComponent(typeMeta.id)}&target=${encodeURIComponent(report.target)}`}
                className="ss-card p-5 flex flex-col gap-3 hover:border-[#CBD5E1] transition-colors group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="material-symbols-outlined text-[18px] text-[#475569] shrink-0">
                      {typeMeta.icon}
                    </span>
                    <span className="font-mono text-[14.5px] font-bold text-[#071E3D] truncate group-hover:text-[#1B365D]">
                      {report.target}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold shrink-0 ${riskMeta.pillClass}`}
                  >
                    <span className="material-symbols-outlined text-[13px]">{riskMeta.icon}</span>
                    {riskMeta.label}
                  </span>
                </div>

                <p className="text-[13.5px] text-[#475569] leading-relaxed line-clamp-2 flex-1">
                  {report.description}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-[#F1F5F9] text-[12px] text-[#64748B]">
                  <span>
                    {catMeta.label} • {typeMeta.label}
                  </span>
                  <span className="font-medium">{formatDate(report.createdAt)}</span>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
