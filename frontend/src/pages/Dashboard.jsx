// Dashboard Page - TO BE IMPLEMENTED BY CANDIDATE
// This is a basic placeholder structure

import { useCallback, useEffect, useMemo, useState } from 'react'
import { getDashboard, getPortfolio } from '../services/api'
import { normalizeDashboard, normalizePortfolio } from '../utils/normalize'
import ErrorBanner from '../components/dashboard/ErrorBanner'
import PortfolioSummaryCard from '../components/dashboard/PortfolioSummaryCard'
import MoversCard from '../components/dashboard/MoversCard'
import NewsFeedCard from '../components/dashboard/NewsFeedCard'
import AlertsCard from '../components/dashboard/AlertsCard'

const Dashboard = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [dashboard, setDashboard] = useState(null)
  const [portfolio, setPortfolio] = useState(null)

  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const [dashboardRes, portfolioRes] = await Promise.all([getDashboard(), getPortfolio()])
      setDashboard(normalizeDashboard(dashboardRes.data))
      setPortfolio(normalizePortfolio(portfolioRes.data))
    } catch (e) {
      setError('Unable to load dashboard data. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  const topGainers = useMemo(() => (dashboard?.topGainers || []).slice(0, 3), [dashboard])
  const topLosers = useMemo(() => (dashboard?.topLosers || []).slice(0, 3), [dashboard])
  const recentNews = useMemo(() => (dashboard?.recentNews || []).slice(0, 5), [dashboard])
  const activeAlerts = useMemo(() => (dashboard?.activeAlerts || []).slice(0, 5), [dashboard])

  return (
    <div>
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-600 mt-1">Portfolio snapshot, movers, news, and alerts.</p>
        </div>

        <button
          type="button"
          onClick={fetchAll}
          className="px-4 py-2 rounded-lg bg-pulse-primary text-white hover:bg-pulse-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-pulse-primary"
        >
          Refresh
        </button>
      </div>

      <ErrorBanner message={error} onRetry={fetchAll} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PortfolioSummaryCard loading={loading} portfolio={portfolio} />
        <MoversCard title="Top Gainers" loading={loading} assets={topGainers} />
        <MoversCard title="Top Losers" loading={loading} assets={topLosers} />
        <NewsFeedCard loading={loading} news={recentNews} />
        <AlertsCard loading={loading} alerts={activeAlerts} />
      </div>
    </div>
  )
}

export default Dashboard
