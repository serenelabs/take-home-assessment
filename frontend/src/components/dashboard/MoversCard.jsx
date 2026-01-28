import { formatCurrency, formatPercent } from '../../utils/formatters'
import { changeTextClass } from '../../utils/ui'

const MoversCard = ({ title, loading, assets }) => {
  return (
    <section className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-4 space-y-3">
        {loading && <div className="text-gray-500">Loading…</div>}

        {!loading && assets.length === 0 && <div className="text-gray-600">No items available.</div>}

        {!loading &&
          assets.map((a) => (
            <div key={a.symbol} className="flex items-center justify-between">
              <div>
                <div className="font-medium">{a.symbol}</div>
                <div className="text-sm text-gray-500">{a.name}</div>
              </div>
              <div className="text-right">
                <div className="font-medium tabular-nums">{formatCurrency(a.currentPrice)}</div>
                <div className={`text-sm tabular-nums ${changeTextClass(a.changePercent)}`}>{formatPercent(a.changePercent)}</div>
              </div>
            </div>
          ))}
      </div>
    </section>
  )
}

export default MoversCard
