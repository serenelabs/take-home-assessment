import { formatCurrency, formatNumber, formatPercent } from '../../utils/formatters'
import { changeTextClass } from '../../utils/ui'

const HoldingsTable = ({ loading, assets }) => {
  if (loading) return <div className="bg-white p-6 rounded-lg shadow text-gray-500">Loading…</div>
  if (assets.length === 0) return <div className="bg-white p-6 rounded-lg shadow text-gray-600">No holdings.</div>

  return (
    <div className="bg-white rounded-lg shadow overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="text-left px-4 py-3 font-medium">Asset</th>
            <th className="text-right px-4 py-3 font-medium">Qty</th>
            <th className="text-right px-4 py-3 font-medium">Avg Buy</th>
            <th className="text-right px-4 py-3 font-medium">Current</th>
            <th className="text-right px-4 py-3 font-medium">Value</th>
            <th className="text-right px-4 py-3 font-medium">Change %</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((a) => (
            <tr key={a.assetId} className="border-t border-gray-100 hover:bg-gray-50">
              <td className="px-4 py-3 font-medium">{a.assetId}</td>
              <td className="px-4 py-3 text-right tabular-nums">{formatNumber(a.quantity)}</td>
              <td className="px-4 py-3 text-right tabular-nums">{formatCurrency(a.avgBuyPrice)}</td>
              <td className="px-4 py-3 text-right tabular-nums">{formatCurrency(a.currentPrice)}</td>
              <td className="px-4 py-3 text-right tabular-nums">{formatCurrency(a.value)}</td>
              <td className={`px-4 py-3 text-right tabular-nums ${changeTextClass(a.changePercent)}`}>{formatPercent(a.changePercent)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default HoldingsTable
