import { Link, Outlet, useLocation } from 'react-router-dom'
import { keycloak } from '../keycloak'
import { useTheme } from '../utils/theme'

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: 'search' },
  { to: '/report', label: 'Report', icon: 'flag' },
  { to: '/my-reports', label: 'My reports', icon: 'article' },
  { to: '/alerts', label: 'Alerts', icon: 'notifications', dot: true },
]

export default function Layout() {
  const location = useLocation()
  const logged = keycloak.authenticated
  const { isDark, toggleTheme } = useTheme()

  const isActive = (to) => {
    if (to === '/') return location.pathname === '/' || location.pathname === '/result'
    return location.pathname.startsWith(to)
  }

  const handleLogout = () => {
    keycloak.logout({ redirectUri: window.location.origin })
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Top navigation bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#EAECF0]">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <img
              src="/logo.png"
              alt="ScamShield"
              className="ss-logo-badge w-8 h-8 object-contain transition-transform group-hover:scale-105"
            />
            <span className="font-heading font-bold text-[18px] tracking-tight text-[#071E3D]">
              ScamShield
            </span>
          </Link>

          {/* Center nav pills */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[14px] font-medium transition-colors ${
                    active
                      ? 'bg-[#DCE5F8] text-[#071E3D] font-semibold'
                      : 'text-[#334155] hover:bg-[#F3F4F6] hover:text-[#071E3D]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                  <span>{item.label}</span>
                  {item.dot && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#C62828] ml-0.5"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Right auth action + dark mode toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] border border-[#D6DAE2] bg-white text-[#334155] hover:bg-[#F8FAFC] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {logged ? (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[10px] border border-[#D6DAE2] bg-white text-[13px] font-medium text-[#1F2937] hover:bg-[#F8FAFC] transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">logout</span>
                <span>Sign out</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[10px] border border-[#D6DAE2] bg-white text-[13px] font-medium text-[#1F2937] hover:bg-[#F8FAFC] transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">login</span>
                <span>Sign in</span>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile navigation row */}
        <nav
          className="flex md:hidden items-center justify-around px-3 py-2 border-t border-[#F1F5F9] overflow-x-auto gap-1"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.to)
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] text-[13px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#DCE5F8] text-[#071E3D] font-semibold'
                    : 'text-[#475569] hover:bg-[#F3F4F6]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">{item.icon}</span>
                <span>{item.label}</span>
                {item.dot && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C62828]" aria-hidden="true" />
                )}
              </Link>
            )
          })}
        </nav>
      </header>

      {/* Main page content */}
      <main className="flex-1 w-full max-w-[1120px] mx-auto px-5 sm:px-8 py-8 sm:py-10">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-[#EAECF0] bg-white mt-auto">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-[#475569]">
          <span className="font-medium text-[#334155]">
            ScamShield Tunisia — Community Scam Verification
          </span>
          <span>
            Verify phone numbers, links, emails, and social accounts before sending money.
          </span>
        </div>
      </footer>
    </div>
  )
}
