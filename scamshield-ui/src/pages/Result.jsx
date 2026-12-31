import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../keycloak'
import { formatDate, getCategoryMeta, getRiskMeta, getTypeMeta } from '../utils/constants'

export default function Result() {
  const [searchParams] = useSearchParams()
  const rawType = searchParams.get('type') || 'PHONE'
  const target = (searchParams.get('target') || '').trim()
  const typeMeta = getTypeMeta(rawType)

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadCheck = useCallback(async () => {
    if (!target) {
      setLoading(false)
      setData(null)
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await api(
        `/reports/check?type=${encodeURIComponent(typeMeta.id)}&target=${encodeURIComponent(target)}`
      )
      setData(res)
    } catch (err) {
      setError(`Could not reach the backend service (${err.message}). Make sure the gateway and services are running.`)
    } finally {
      setLoading(false)
    }
  }, [typeMeta.id, target])

  useEffect(() => {
    loadCheck()
  }, [loadCheck])

  const reports = useMemo(() => {
    const list = Array.isArray(data?.reports) ? [...data.reports] : []
    return list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
  }, [data])

  const breakdown = useMemo(() => {
    const counts = new Map()
    for (const r of reports) {
      const key = r.category || 'OTHER'
      counts.set(key, (counts.get(key) || 0) + 1)
    }
    return Array.from(counts.entries())
      .map(([catId, count]) => ({ ...getCategoryMeta(catId), count }))
      .sort((a, b) => b.count - a.count)
  }, [reports])

  const firstReported = useMemo(() => {
    if (reports.length === 0) return null
    const oldest = reports.reduce((min, cur) =>
      new Date(cur.createdAt || 0) < new Date(min.createdAt || 0) ? cur : min
    )
    return oldest?.createdAt || null
  }, [reports])

  const riskMeta = getRiskMeta(data?.riskLevel)
  const reportCount = data?.reportCount ?? reports.length

  const summaryText =
    riskMeta.key === 'DANGEROUS'
      ? 'Multiple users in Tunisia reported suspicious or fraudulent activity linked to this target.'
      : riskMeta.key === 'SUSPICIOUS'
        ? 'A small number of community reports have been submitted for this target. Proceed with caution.'
        : 'No community scam reports have been submitted for this target yet.'

  const reportHref = `/report?type=${encodeURIComponent(typeMeta.id)}&target=${encodeURIComponent(target)}`

  if (!target) {
    return (
      <div className="max-w-xl mx-auto text-center py-16 space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-[#EEF2FB] flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-[28px] text-[#071E3D]">search</span>
        </div>
        <h1 className="font-heading text-2xl font-bold text-[#071E3D]">No target specified</h1>
        <p className="text-sm text-[#475569]">
          Enter a phone number, email, link, or social account on the home page to check its risk level.
        </p>
        <Link to="/" className="ss-btn-navy">
          Back to search
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Back link */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1B365D] hover:text-[#071E3D] transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>Back to search</span>
        </Link>
      </div>

      {/* Error state */}
      {error && (
        <div className="rounded-[14px] border border-[#FECDCA] bg-[#FEF3F2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-[13.5px] text-[#9E1B1E]">
            <span className="material-symbols-outlined text-[20px] shrink-0 mt-0.5">error</span>
            <span>{error}</span>
          </div>
          <button type="button" onClick={loadCheck} className="ss-btn-outline text-[13px] py-1.5 px-3 shrink-0">
            Retry
          </button>
        </div>
      )}

      {/* Loading skeleton */}
      {loading ? (
        <div className="space-y-6 animate-pulse">
          <div className="ss-card p-6 h-36 bg-[#F8FAFC]" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-4">
              <div className="ss-card p-6 h-48 bg-[#F8FAFC]" />
              <div className="rounded-[16px] h-32 bg-[#E2E8F0]" />
            </div>
            <div className="lg:col-span-8 space-y-4">
              <div className="ss-card p-6 h-24 bg-[#F8FAFC]" />
              <div className="ss-card p-6 h-24 bg-[#F8FAFC]" />
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* ===== Target Summary Card ===== */}
          <section className="ss-card p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF2FB] text-[#1B365D] text-[12px] font-semibold">
                  <span className="material-symbols-outlined text-[14px]">{typeMeta.icon}</span>
                  {typeMeta.label}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F1F3F5] text-[#475569] text-[12px] font-semibold">
                  <span className="material-symbols-outlined text-[14px]">group</span>
                  {reportCount} {reportCount === 1 ? 'report' : 'reports'}
                </span>
              </div>

              <h1 className="font-mono text-[26px] sm:text-[32px] font-bold text-[#071E3D] tracking-tight break-all leading-tight">
                {data?.target || target}
              </h1>

              <p className="text-[14px] text-[#475569] max-w-[600px]">
                {summaryText}
              </p>
            </div>

            <div className="flex flex-row md:flex-col items-center md:items-end gap-3 shrink-0">
              <span
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[15px] font-bold ${riskMeta.pillClass}`}
              >
                <span className="material-symbols-outlined text-[19px]">{riskMeta.icon}</span>
                {riskMeta.label}
              </span>

              <Link to={reportHref} className="ss-btn-danger px-5">
                <span className="material-symbols-outlined text-[17px]">flag</span>
                <span>Report this</span>
              </Link>
            </div>
          </section>

          {/* ===== Threat Intelligence Dossier (2-column) ===== */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar */}
            <div className="lg:col-span-4 space-y-5">
              {/* Report breakdown */}
              <div className="ss-card p-5 space-y-4">
                <h2 className="font-heading text-[16px] font-bold text-[#071E3D]">
                  Report breakdown
                </h2>

                {breakdown.length === 0 ? (
                  <p className="text-[13px] text-[#64748B]">
                    No category breakdown yet. If this target looks suspicious, submit a report.
                  </p>
                ) : (
                  <div className="space-y-3.5">
                    {breakdown.map((item) => {
                      const pct = reports.length > 0 ? Math.round((item.count / reports.length) * 100) : 0
                      return (
                        <div key={item.id} className="space-y-1.5">
                          <div className="flex items-center justify-between text-[13px]">
                            <span className="font-semibold text-[#1E293B]">{item.label}</span>
                            <span className="text-[#475569]">
                              {item.count} {item.count === 1 ? 'report' : 'reports'}
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-[#ECEEF2] overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{ width: `${pct}%`, backgroundColor: item.barColor }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}

                <div className="pt-3 border-t border-[#EAECF0] flex items-center justify-between text-[12.5px]">
                  <span className="text-[#64748B]">First reported</span>
                  <span className="font-semibold text-[#071E3D]">
                    {firstReported ? formatDate(firstReported) : 'Never'}
                  </span>
                </div>
              </div>

              {/* Dark Navy Safety Advice Card */}
              <div className="rounded-[16px] bg-[#071E3D] text-white p-5 space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[19px] text-white/90">
                    verified_user
                  </span>
                  <h2 className="font-heading text-[15px] font-bold">Safety advice</h2>
                </div>
                <p className="text-[13px] text-white/85 leading-relaxed">
                  Do not send money via D17, Flouci, or Sobflous, and never share one-time
                  verification codes with callers or unverified links.
                </p>
              </div>
            </div>

            {/* Right: Community reports */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-heading text-[18px] font-bold text-[#071E3D]">
                  Community reports
                </h2>
                <span className="text-[12.5px] text-[#64748B]">
                  Showing {reports.length} {reports.length === 1 ? 'report' : 'reports'}
                  {reportCount > reports.length ? ` of ${reportCount}` : ''}
                </span>
              </div>

              {reports.length === 0 ? (
                <div className="ss-card p-10 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#F1F3F5] flex items-center justify-center mx-auto">
                    <span className="material-symbols-outlined text-[24px] text-[#64748B]">
                      check_circle
                    </span>
                  </div>
                  <h3 className="font-heading text-[16px] font-bold text-[#071E3D]">
                    No reports found
                  </h3>
                  <p className="text-[13.5px] text-[#64748B] max-w-sm mx-auto">
                    Nobody has reported this target yet. Stay vigilant and report it if you experienced a scam.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {reports.map((report, index) => {
                    const cat = getCategoryMeta(report.category)
                    return (
                      <article
                        key={`${report.createdAt || index}-${index}`}
                        className="ss-card p-5 space-y-2.5 hover:border-[#CBD5E1] transition-colors"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EEF2FB] text-[#1B365D] text-[12px] font-semibold">
                            <span className="material-symbols-outlined text-[14px]">{cat.icon}</span>
                            {cat.label}
                          </span>
                          <span className="text-[12px] font-medium text-[#64748B]">
                            {formatDate(report.createdAt)}
                          </span>
                        </div>
                        <p className="text-[14px] text-[#1E293B] leading-relaxed">
                          {report.description}
                        </p>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
