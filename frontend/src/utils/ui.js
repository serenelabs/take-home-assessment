export function changeTextClass(changePercent) {
  const num = Number(changePercent)
  if (!Number.isFinite(num) || num === 0) return 'text-gray-600'
  return num > 0 ? 'text-green-600' : 'text-red-600'
}

export function toTitleCase(value) {
  const str = String(value || '').trim()
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function severityBadgeClass(severity) {
  const s = String(severity || '').toLowerCase()
  if (s === 'critical') return 'bg-red-100 text-red-800 border border-red-200'
  if (s === 'high') return 'bg-orange-100 text-orange-800 border border-orange-200'
  if (s === 'medium') return 'bg-yellow-100 text-yellow-800 border border-yellow-200'
  if (s === 'low') return 'bg-blue-100 text-blue-800 border border-blue-200'
  return 'bg-gray-100 text-gray-800 border border-gray-200'
}

export function categoryBadgeClass(category) {
  const c = String(category || '').toLowerCase()
  if (c === 'crypto') return 'bg-purple-100 text-purple-800 border border-purple-200'
  if (c === 'technology') return 'bg-indigo-100 text-indigo-800 border border-indigo-200'
  if (c === 'macro') return 'bg-sky-100 text-sky-800 border border-sky-200'
  if (c === 'earnings') return 'bg-emerald-100 text-emerald-800 border border-emerald-200'
  if (c === 'regulatory') return 'bg-amber-100 text-amber-800 border border-amber-200'
  if (c === 'market') return 'bg-gray-100 text-gray-800 border border-gray-200'
  return 'bg-gray-100 text-gray-800 border border-gray-200'
}
