import { useState } from 'react'
import { Link } from 'react-router-dom'
import { keycloak } from '../keycloak'
import { useTheme } from '../utils/theme'

export default function SignUp() {
  const { isDark, toggleTheme } = useTheme()
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const options = { redirectUri: window.location.origin }
      if (username.trim()) {
        options.loginHint = username.trim()
      }
      await keycloak.register(options)
    } catch (err) {
      setError(
        err?.message ||
          'Unable to open registration. Make sure User registration is enabled in Keycloak (Realm settings → Login).'
      )
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      {/* ===== Left Panel: Deep Navy Gradient Showcase ===== */}
      <div
        className="lg:w-1/2 flex flex-col justify-between text-white px-7 py-7 sm:px-12 sm:py-9 relative overflow-hidden"
        style={{
          background: 'linear-gradient(155deg, #0D2D6E 0%, #071E45 48%, #031229 100%)',
        }}
      >
        {/* Top Brand Row */}
        <div className="flex items-center justify-between gap-4 relative z-10">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-[10px] bg-white/95 flex items-center justify-center p-1 shadow-sm transition-transform group-hover:scale-105">
              <img
                src="/logo.png"
                alt="ScamShield Tunisia"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-heading font-bold text-[17px] tracking-tight text-white">
              ScamShield Tunisia
            </span>
          </Link>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[12px] font-semibold tracking-wide">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E70013] inline-flex items-center justify-center ring-1 ring-white/40" />
            <span>TN</span>
          </span>
        </div>

        {/* Center Showcase Content */}
        <div className="my-10 lg:my-8 space-y-6 max-w-[500px] mx-auto w-full relative z-10">
          {/* Glowing Cyber Shield Illustration */}
          <div className="rounded-[18px] overflow-hidden border border-white/10 bg-[#031126] shadow-2xl aspect-[16/9]">
            <img
              src="/login-shield.jpg"
              alt="Digital shield protecting a smartphone"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2.5">
            <h1 className="font-heading text-[26px] sm:text-[31px] font-bold leading-[1.2] tracking-tight text-white">
              Join the community protecting Tunisia
            </h1>
            <p className="text-[14px] text-[#CBD5E1] leading-relaxed">
              Create an account to report suspicious <span className="font-mono text-white/90">+216</span>{' '}
              numbers, track your submissions, and receive live Dangerous alerts.
            </p>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 gap-3.5 pt-1">
            <div className="rounded-[14px] bg-white/[0.08] border border-white/[0.12] px-4 py-4 backdrop-blur-sm">
              <div className="font-heading text-[22px] font-bold text-white leading-tight">
                12,480+
              </div>
              <div className="text-[12px] text-[#CBD5E1] mt-1">
                Verified community reports
              </div>
            </div>

            <div className="rounded-[14px] bg-white/[0.08] border border-white/[0.12] px-4 py-4 backdrop-blur-sm">
              <div className="font-heading text-[22px] font-bold text-white leading-tight">
                24/7
              </div>
              <div className="text-[12px] text-[#CBD5E1] mt-1">
                Live Dangerous target alerts
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Caption */}
        <p className="text-[12.5px] text-white/60 relative z-10">
          Built for citizens, shoppers, and businesses across Tunisia.
        </p>
      </div>

      {/* ===== Right Panel: Sign Up Form ===== */}
      <div className="lg:w-1/2 flex items-center justify-center bg-white px-6 py-12 sm:px-12 relative">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
          className="absolute top-5 right-5 inline-flex items-center justify-center w-9 h-9 rounded-[10px] border border-[#D6DAE2] bg-white text-[#334155] hover:bg-[#F8FAFC] transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        <div className="w-full max-w-[420px] space-y-5">
          <div className="space-y-1.5">
            <h2 className="font-heading text-[30px] font-bold text-[#071E3D] tracking-tight">
              Create an account
            </h2>
            <p className="text-[14px] text-[#475569]">
              Join ScamShield Tunisia to report scams and track community risk alerts.
            </p>
          </div>

          {/* Form Card */}
          <form
            onSubmit={handleSubmit}
            className="rounded-[16px] border border-[#E5E7EB] bg-white p-6 space-y-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
          >
            <div className="space-y-1.5">
              <label htmlFor="signup-username" className="block text-[13px] font-semibold text-[#1E293B]">
                Preferred username <span className="text-[#64748B] font-normal">(optional)</span>
              </label>
              <div className="relative">
                <span className="material-symbols-outlined text-[19px] text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  person
                </span>
                <input
                  id="signup-username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="amine.benali"
                  disabled={loading}
                  className="ss-input pl-10"
                />
              </div>
            </div>

            <p className="text-[12.5px] text-[#64748B] leading-relaxed">
              You will be redirected to Keycloak to securely complete your account registration.
            </p>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              aria-busy={loading}
              className="ss-btn-navy w-full py-3"
            >
              <span className="material-symbols-outlined text-[18px]">person_add</span>
              <span>{loading ? 'Opening registration…' : 'Create account'}</span>
              {!loading && <span className="material-symbols-outlined text-[18px]">arrow_forward</span>}
            </button>
          </form>

          {/* Privacy Note */}
          <div className="rounded-[12px] bg-[#F5F7FA] border border-[#EAECF0] px-4 py-3.5 flex items-start gap-2.5">
            <span className="material-symbols-outlined text-[18px] text-[#475569] shrink-0 mt-0.5">
              verified_user
            </span>
            <p className="text-[12.5px] text-[#475569] leading-relaxed">
              Your reports remain anonymous to the public while helping protect the community.
            </p>
          </div>

          {error && (
            <div className="rounded-[12px] border border-[#FECDCA] bg-[#FEF3F2] px-4 py-3 text-[13px] text-[#9E1B1E]">
              {error}
            </div>
          )}

          <p className="text-center text-[13.5px] text-[#64748B] pt-1">
            Already have an account?{' '}
            <Link to="/login" className="text-[#071E3D] font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
