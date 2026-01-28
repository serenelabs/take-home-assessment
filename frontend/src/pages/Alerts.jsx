// Alerts Page - TO BE IMPLEMENTED BY CANDIDATE
// This is a basic placeholder structure

import { useCallback, useEffect, useMemo, useState } from 'react'
import { getAlerts } from '../services/api'
import { unwrapPayload } from '../utils/apiPayload'
import PageHeader from '../components/common/PageHeader'
import ErrorBanner from '../components/common/ErrorBanner'
import AlertsGroup from '../components/alerts/AlertsGroup'

const Alerts = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [items, setItems] = useState([])

  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const res = await getAlerts()
      const payload = unwrapPayload(res.data)
      setItems(Array.isArray(payload) ? payload : [])
    } catch (e) {
      setError('Unable to load alerts. Please try again.')
      setItems([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  const grouped = useMemo(() => {
    const groups = {
      critical: [],
      high: [],
      medium: [],
      low: [],
      other: [],
    }

    for (const a of items) {
      const s = String(a.severity || '').toLowerCase()
      if (s === 'critical') groups.critical.push(a)
      else if (s === 'high') groups.high.push(a)
      else if (s === 'medium') groups.medium.push(a)
      else if (s === 'low') groups.low.push(a)
      else groups.other.push(a)
    }

    const byTimeDesc = (x, y) => new Date(y.timestamp) - new Date(x.timestamp)
    Object.values(groups).forEach((arr) => arr.sort(byTimeDesc))

    return groups
  }, [items])

  return (
    <div>
      <PageHeader
        title="Alerts"
        subtitle="Alerts grouped by severity."
        right={
          <button
            type="button"
            onClick={fetchAll}
            className="px-4 py-2 rounded-lg bg-pulse-primary text-white hover:bg-pulse-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-pulse-primary"
          >
            Refresh
          </button>
        }
      />

      <ErrorBanner message={error} onRetry={fetchAll} />

      {loading ? (
        <div className="bg-white p-6 rounded-lg shadow text-gray-500">Loading…</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AlertsGroup title="Critical" alerts={grouped.critical} />
          <AlertsGroup title="High" alerts={grouped.high} />
          <AlertsGroup title="Medium" alerts={grouped.medium} />
          <AlertsGroup title="Low" alerts={grouped.low} />
          {grouped.other.length > 0 && <AlertsGroup title="Other" alerts={grouped.other} />}
        </div>
      )}
    </div>
  )
}

export default Alerts
