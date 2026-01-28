import { formatCurrency, formatPercent } from '../../utils/formatters'
import { changeTextClass } from '../../utils/ui'

const PortfolioSummaryCard = ({ loading, portfolio }) => {
  const changeClass = changeTextClass(portfolio?.totalChangePercent)

  return (
    <section className="bg-white p-6 rounded-lg shadow lg:col-span-2">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Portfolio Summary</h2>
        {loading && <span className="text-sm text-gray-500">Loading…</span>}
      </div>

      {!loading && portfolio && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <div className="text-sm text-gray-500">Total Value</div>
            <div className="text-2xl font-bold tabular-nums">{formatCurrency(portfolio.totalValue)}</div>
          </div>

          <div>
            <div className="text-sm text-gray-500">Total Change</div>
            <div className={`text-2xl font-bold tabular-nums ${changeClass}`}>{formatCurrency(portfolio.totalChange)}</div>
          </div>

          <div>
            <div className="text-sm text-gray-500">Change %</div>
            <div className={`text-2xl font-bold tabular-nums ${changeClass}`}>{formatPercent(portfolio.totalChangePercent)}</div>
          </div>
        </div>
      )}

      {!loading && !portfolio && <div className="mt-4 text-gray-600">No portfolio data available.</div>}
    </section>
  )
}

export default PortfolioSummaryCard
