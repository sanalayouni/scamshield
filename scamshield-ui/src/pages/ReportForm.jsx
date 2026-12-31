import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../keycloak'
import { CATEGORIES, TARGET_TYPES, getTypeMeta } from '../utils/constants'

export default function ReportForm() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const initialType = getTypeMeta(searchParams.get('type') || 'PHONE').id
  const initialTarget = searchParams.get('target') || ''

  const [targetType, setTargetType] = useState(initialType)
  const [target, setTarget] = useState(initialTarget)
  const [category, setCategory] = useState('FAKE_DELIVERY')
  const [description, setDescription] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const currentType = TARGET_TYPES.find((t) => t.id === targetType) || TARGET_TYPES[0]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const cleanTarget = target.trim()
    const cleanDesc = description.trim()
    if (!cleanTarget || !cleanDesc) {
      setError('Please enter both the target and a description of what happened.')
      return
    }

    setSubmitting(true)
    try {
      await api('/reports', {
        method: 'POST',
        body: JSON.stringify({
          targetType,
          target: cleanTarget,
          category,
          description: cleanDesc,
        }),
      })
      navigate('/my-reports', {
        state: { createdTarget: cleanTarget, createdType: targetType },
      })
    } catch (err) {
      setError(`Failed to submit report (${err.message}). Please try again.`)
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="font-heading text-[28px] sm:text-[32px] font-bold text-[#071E3D]">
          Report a scam
        </h1>
        <p className="text-[14.5px] text-[#475569]">
          Share details about a suspicious contact or website to help protect the community in Tunisia.
        </p>
      </div>

      {/* 2-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Form card */}
        <form onSubmit={handleSubmit} className="lg:col-span-8 ss-card p-6 sm:p-7 space-y-5">
          {/* Type */}
          <div className="space-y-1.5">
            <label htmlFor="report-type" className="block text-[13.5px] font-semibold text-[#1E293B]">
              Type
            </label>
            <select
              id="report-type"
              value={targetType}
              onChange={(e) => setTargetType(e.target.value)}
              className="ss-input"
            >
              {TARGET_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          {/* Target */}
          <div className="space-y-1.5">
            <label htmlFor="report-target" className="block text-[13.5px] font-semibold text-[#1E293B]">
              Target
            </label>
            <input
              id="report-target"
              type="text"
              required
              maxLength={255}
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder={`${currentType.hint} or https://...`}
              className="ss-input font-mono text-[13.5px]"
            />
            <p className="text-[12px] text-[#64748B]">
              Enter the exact phone number, email address, URL, or social handle.
            </p>
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <label htmlFor="report-category" className="block text-[13.5px] font-semibold text-[#1E293B]">
              Category
            </label>
            <select
              id="report-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="ss-input"
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="report-description" className="block text-[13.5px] font-semibold text-[#1E293B]">
                Description
              </label>
              <span className="text-[11.5px] text-[#64748B]">{description.length}/500</span>
            </div>
            <textarea
              id="report-description"
              required
              rows={4}
              maxLength={500}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what happened (e.g., message received, payment requested, impersonated brand)..."
              className="ss-input resize-y min-h-[112px]"
            />
          </div>

          {error && (
            <div className="rounded-[12px] border border-[#FECDCA] bg-[#FEF3F2] px-4 py-3 text-[13px] text-[#9E1B1E] flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] shrink-0">error</span>
              <span>{error}</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="ss-btn-outline px-5"
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="ss-btn-navy px-6"
              disabled={submitting}
            >
              <span className="material-symbols-outlined text-[17px]">send</span>
              <span>{submitting ? 'Submitting…' : 'Submit report'}</span>
            </button>
          </div>
        </form>

        {/* Right: Guidance Sidebar */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Dark Navy Card */}
          <div className="rounded-[16px] bg-[#071E3D] text-white p-6 space-y-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-white/90">
                verified_user
              </span>
              <h2 className="font-heading text-[16px] font-bold">How your report helps</h2>
            </div>

            <ul className="space-y-3 text-[13px] text-white/85 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[17px] text-[#93C5FD] shrink-0 mt-0.5">
                  check_circle
                </span>
                <span>Updates the target&apos;s community risk score immediately.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[17px] text-[#93C5FD] shrink-0 mt-0.5">
                  notifications_active
                </span>
                <span>Targets reaching 3+ reports trigger a public Dangerous alert.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[17px] text-[#93C5FD] shrink-0 mt-0.5">
                  lock
                </span>
                <span>Your username is never displayed on public report cards.</span>
              </li>
            </ul>
          </div>

          {/* Light Tip Card */}
          <div className="ss-card-soft p-5 space-y-2">
            <h3 className="font-heading text-[15px] font-bold text-[#071E3D]">
              Writing a helpful report
            </h3>
            <p className="text-[13px] text-[#475569] leading-relaxed">
              Include the amount requested, impersonated company (e.g., Rapid-Poste, BIAT, Ooredoo),
              and payment method (D17, Flouci, Sobflous) so others can spot the pattern.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
