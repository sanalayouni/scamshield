export const TARGET_TYPES = [
  { id: 'PHONE', label: 'Phone', icon: 'call', hint: 'e.g. +216 24 812 930' },
  { id: 'EMAIL', label: 'Email', icon: 'mail', hint: 'e.g. support@biat-securite.tn' },
  { id: 'LINK', label: 'Link', icon: 'link', hint: 'e.g. poste-tunisie-suivi.com' },
  { id: 'SOCIAL_ACCOUNT', label: 'Social account', icon: 'alternate_email', hint: 'e.g. @tunisia.giveaway.official' },
]

export const CATEGORIES = [
  { id: 'FAKE_DELIVERY', label: 'Fake delivery', icon: 'local_shipping', barColor: '#9E1B1E' },
  { id: 'FAKE_JOB', label: 'Fake job', icon: 'work', barColor: '#B45309' },
  { id: 'FAKE_SELLER', label: 'Fake seller', icon: 'storefront', barColor: '#B45309' },
  { id: 'FAKE_CONTEST', label: 'Fake contest', icon: 'emoji_events', barColor: '#0B2240' },
  { id: 'OTHER', label: 'Other', icon: 'report', barColor: '#475569' },
]

export const POPULAR_LOOKUPS = [
  { type: 'PHONE', value: '+216 24 812 930' },
  { type: 'LINK', value: 'poste-tunisie-suivi.com' },
  { type: 'SOCIAL_ACCOUNT', value: '@tunisia.giveaway.official' },
]

export const RISK_META = {
  NO_REPORTS: {
    key: 'NO_REPORTS',
    label: 'No reports',
    icon: 'verified_user',
    pillClass: 'bg-[#F1F3F5] text-[#4B5563]',
    subtleBg: 'bg-[#F3F4F6]',
    iconColor: 'text-[#4B5563]',
  },
  SUSPICIOUS: {
    key: 'SUSPICIOUS',
    label: 'Suspicious',
    icon: 'warning',
    pillClass: 'bg-[#FFF1E6] text-[#9A3412]',
    subtleBg: 'bg-[#FFF4ED]',
    iconColor: 'text-[#C2410C]',
  },
  DANGEROUS: {
    key: 'DANGEROUS',
    label: 'Dangerous',
    icon: 'cancel',
    pillClass: 'bg-[#FEE4E2] text-[#9E1B1E]',
    subtleBg: 'bg-[#FEF0EF]',
    iconColor: 'text-[#B42318]',
  },
}

export function getTypeMeta(typeId) {
  const normalized = String(typeId || 'PHONE').toUpperCase().replace(/\s+/g, '_')
  return TARGET_TYPES.find((t) => t.id === normalized) || TARGET_TYPES[0]
}

export function getCategoryMeta(categoryId) {
  const normalized = String(categoryId || 'OTHER').toUpperCase().replace(/\s+/g, '_')
  return CATEGORIES.find((c) => c.id === normalized) || CATEGORIES[CATEGORIES.length - 1]
}

export function getRiskMeta(riskLevel) {
  const normalized = String(riskLevel || 'NO_REPORTS').toUpperCase().replace(/\s+/g, '_')
  return RISK_META[normalized] || RISK_META.NO_REPORTS
}

export function formatDate(value) {
  if (!value) return '—'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return String(value)
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  })
}

export function parseReportCountFromMessage(message) {
  if (!message) return null
  const match = String(message).match(/(\d+)\s+report/i)
  return match ? Number(match[1]) : null
}
