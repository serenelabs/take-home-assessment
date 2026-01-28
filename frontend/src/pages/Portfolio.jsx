// Portfolio Page - TO BE IMPLEMENTED BY CANDIDATE
// This is a basic placeholder structure

import { useCallback, useEffect, useMemo, useState } from 'react'
import { getPortfolio, getPortfolioPerformance } from '../services/api'
import { unwrapPayload } from '../utils/apiPayload'
import { normalizePortfolio } from '../utils/normalize'
import PageHeader from '../components/common/PageHeader'
import ErrorBanner from '../components/common/ErrorBanner'
import PortfolioSummary from '../components/portfolio/PortfolioSummary'
import HoldingsTable from '../components/portfolio/HoldingsTable'
import AllocationChart from '../components/portfolio/AllocationChart'

const Portfolio = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [portfolio, setPortfolio] = useState(null)
  const [performance, setPerformance] = useState(null)

  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const [portfolioRes, perfRes] = await Promise.all([getPortfolio(), getPortfolioPerformance()])

      setPortfolio(normalizePortfolio(portfolioRes.data))
      setPerformance(unwrapPayload(perfRes.data) || null)
    } catch (e) {
      setError('Unable to load portfolio. Please try again.')
      setPortfolio(null)
      setPerformance(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  const holdings = useMemo(() => (portfolio?.assets || []), [portfolio])
  const allocation = useMemo(() => (performance?.assetAllocation || []), [performance])

  return (
    <div>
      <PageHeader
        title="Portfolio"
        subtitle="Holdings overview and allocation."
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3">
          <PortfolioSummary loading={loading} portfolio={portfolio} />
        </div>

        <div className="lg:col-span-2">
          <HoldingsTable loading={loading} assets={holdings} />
        </div>

        <div className="lg:col-span-1">
          <AllocationChart loading={loading} allocation={allocation} />
        </div>
      </div>
    </div>
  )
}

export default Portfolio
