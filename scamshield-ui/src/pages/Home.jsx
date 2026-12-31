import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, keycloak } from '../keycloak'
import { POPULAR_LOOKUPS, TARGET_TYPES } from '../utils/constants'

export default function Home() {
  const navigate = useNavigate()
  const [type, setType] = useState('PHONE')
  const [target, setTarget] = useState('')
  const [alertCount, setAlertCount] = useState(null)

  const currentType = TARGET_TYPES.find((t) => t.id === type) || TARGET_TYPES[0]

  // When authenticated, fetch live active alert count without disrupting public view
  useEffect(() => {
    if (!keycloak.authenticated) return
    let active = true
    api('/alerts')
      .then((data) => {
        if (active && Array.isArray(data)) {
          setAlertCount(data.length)
        }
      })
      .catch(() => {
        // Keep fallback display if alert-service is temporarily unreachable
      })
    return () => {
      active = false
    }
  }, [])

  const goToResult = (lookupType, lookupTarget) => {
    const clean = lookupTarget.trim()
    if (!clean) return
    navigate(`/result?type=${encodeURIComponent(lookupType)}&target=${encodeURIComponent(clean)}`)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    goToResult(type, target)
  }

  return (
    <div className="space-y-12 py-2 sm:py-4">
      {/* ===== Hero Section (2-column) ===== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Copy + Search Card */}
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FB] text-[#1B365D] text-[12px] font-semibold">
            <span className="material-symbols-outlined text-[15px]">verified_user</span>
            <span>Tunisia Community Scam Lookup</span>
          </div>

          <h1 className="font-heading text-[34px] sm:text-[42px] font-bold leading-[1.12] text-[#071E3D] tracking-tight">
            Check before you trust
          </h1>

          <p className="text-[15.5px] text-[#475569] max-w-[520px] leading-relaxed">
            Instantly verify Tunisian phone numbers, emails, payment links, and social
            accounts against community scam reports.
          </p>

          {/* Search Lookup Card */}
          <form onSubmit={handleSubmit} className="ss-card p-5 space-y-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
            {/* Target Type Pills */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Target type">
              {TARGET_TYPES.map((t) => {
                const active = type === t.id
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setType(t.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-semibold transition-colors border ${
                      active
                        ? 'bg-[#071E3D] text-white border-[#071E3D]'
                        : 'bg-white text-[#334155] border-[#E2E8F0] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">{t.icon}</span>
                    <span>{t.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Input + Check Button */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <span className="material-symbols-outlined text-[19px] text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  search
                </span>
                <input
                  type="text"
                  required
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder={currentType.hint}
                  aria-label="Target to check"
                  className="ss-input pl-10 font-mono text-[13.5px]"
                />
              </div>
              <button type="submit" className="ss-btn-navy px-7 shrink-0">
                Check
              </button>
            </div>

            {/* Popular Lookups */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[12px] text-[#475569]">
              <span className="font-medium text-[#64748B]">Popular lookups:</span>
              {POPULAR_LOOKUPS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => {
                    setType(item.type)
                    setTarget(item.value)
                    goToResult(item.type, item.value)
                  }}
                  className="font-mono text-[11.5px] px-2.5 py-1 rounded-md bg-[#F3F4F6] text-[#1F2937] hover:bg-[#DCE5F8] hover:text-[#071E3D] transition-colors"
                >
                  {item.value}
                </button>
              ))}
            </div>
          </form>
        </div>

        {/* Right: Hero Illustration + Stat Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-[20px] overflow-hidden border border-[#E5E7EB] bg-[#F4F6FA] aspect-[4/3] shadow-[0_1px_3px_rgba(16,24,40,0.04)]">
            <img
              src="/hero-shield.jpg"
              alt="ScamShield protecting phone numbers, links, and accounts"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="ss-card p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-[12px] bg-[#E8EEFB] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] text-[#1B365D]">
                  query_stats
                </span>
              </div>
              <div>
                <div className="font-heading text-[20px] font-bold text-[#071E3D] leading-tight">
                  1,840
                </div>
                <div className="text-[12px] text-[#64748B]">Checks today</div>
              </div>
            </div>

            <Link
              to="/alerts"
              className="ss-card p-4 flex items-center gap-3.5 hover:border-[#CBD5E1] transition-colors"
            >
              <div className="w-10 h-10 rounded-[12px] bg-[#FEE4E2] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] text-[#B42318]">
                  warning
                </span>
              </div>
              <div>
                <div className="font-heading text-[20px] font-bold text-[#071E3D] leading-tight">
                  {alertCount !== null ? alertCount : 38}
                </div>
                <div className="text-[12px] text-[#64748B]">Active alerts</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Bottom Section (Trending + Risk Levels) ===== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Trending scams in Tunisia */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-[19px] font-bold text-[#071E3D]">
              Trending scams in Tunisia
            </h2>
            <Link
              to="/alerts"
              className="text-[13px] font-semibold text-[#1B365D] hover:underline"
            >
              View all alerts
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => goToResult('LINK', 'poste-tunisie-suivi.com')}
              className="ss-card p-5 text-left hover:border-[#CBD5E1] transition-colors group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-[10px] bg-[#FEF0EF] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px] text-[#B42318]">
                    local_shipping
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold bg-[#FEE4E2] text-[#9E1B1E]">
                  Dangerous
                </span>
              </div>
              <h3 className="font-heading text-[15px] font-bold text-[#071E3D] mb-1 group-hover:text-[#1B365D]">
                Fake Rapid-Poste SMS
              </h3>
              <p className="text-[13px] text-[#475569] leading-relaxed">
                Asks for 7.500 TND customs fee via phishing link.
              </p>
            </button>

            <button
              type="button"
              onClick={() => goToResult('LINK', 'tunisie-emploi-recrutement.tn')}
              className="ss-card p-5 text-left hover:border-[#CBD5E1] transition-colors group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-[10px] bg-[#FFF4ED] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px] text-[#C2410C]">
                    work
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold bg-[#FFF1E6] text-[#9A3412]">
                  Suspicious
                </span>
              </div>
              <h3 className="font-heading text-[15px] font-bold text-[#071E3D] mb-1 group-hover:text-[#1B365D]">
                Upfront job fee scams
              </h3>
              <p className="text-[13px] text-[#475569] leading-relaxed">
                Requests Flouci or D17 transfer before interviews.
              </p>
            </button>
          </div>
        </div>

        {/* Right: How risk levels work */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-heading text-[19px] font-bold text-[#071E3D]">
            How risk levels work
          </h2>

          <div className="ss-card-soft p-3.5 space-y-2.5">
            <div className="flex items-center gap-3 bg-white border border-[#EAECF0] rounded-[12px] px-3.5 py-2.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] font-semibold bg-[#F1F3F5] text-[#4B5563] shrink-0">
                <span className="material-symbols-outlined text-[14px]">verified_user</span>
                No reports
              </span>
              <span className="text-[12.5px] text-[#475569]">
                Zero community reports found
              </span>
            </div>

            <div className="flex items-center gap-3 bg-white border border-[#EAECF0] rounded-[12px] px-3.5 py-2.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] font-semibold bg-[#FFF1E6] text-[#9A3412] shrink-0">
                <span className="material-symbols-outlined text-[14px]">warning</span>
                Suspicious
              </span>
              <span className="text-[12.5px] text-[#475569]">
                1–2 community reports; proceed carefully
              </span>
            </div>

            <div className="flex items-center gap-3 bg-white border border-[#EAECF0] rounded-[12px] px-3.5 py-2.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] font-semibold bg-[#FEE4E2] text-[#9E1B1E] shrink-0">
                <span className="material-symbols-outlined text-[14px]">cancel</span>
                Dangerous
              </span>
              <span className="text-[12.5px] text-[#475569]">
                3+ confirmed scam reports
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
