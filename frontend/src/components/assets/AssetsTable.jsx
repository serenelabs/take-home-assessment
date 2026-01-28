import { formatCurrency, formatNumber, formatPercent } from '../../utils/formatters'
import { changeTextClass, toTitleCase } from '../../utils/ui'

const AssetsTable = ({ loading, assets }) => {
  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow text-gray-500">Loading…</div>
    )
  }

  if (assets.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow text-gray-600">No assets found.</div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="text-left px-4 py-3 font-medium">Symbol</th>
            <th className="text-left px-4 py-3 font-medium">Name</th>
            <th className="text-left px-4 py-3 font-medium">Type</th>
            <th className="text-right px-4 py-3 font-medium">Price</th>
            <th className="text-right px-4 py-3 font-medium">Change %</th>
            <th className="text-right px-4 py-3 font-medium">Volume</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((a) => (
            <tr key={`${a.type}:${a.symbol}`} className="border-t border-gray-100 hover:bg-gray-50">
              <td className="px-4 py-3 font-medium">{a.symbol}</td>
              <td className="px-4 py-3 text-gray-700">{a.name}</td>
              <td className="px-4 py-3">
                <span className="px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">
                  {toTitleCase(a.type)}
                </span>
              </td>
              <td className="px-4 py-3 text-right tabular-nums">{formatCurrency(a.currentPrice)}</td>
              <td className={`px-4 py-3 text-right tabular-nums ${changeTextClass(a.changePercent)}`}>
                {formatPercent(a.changePercent)}
              </td>
              <td className="px-4 py-3 text-right tabular-nums">{formatNumber(a.volume)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AssetsTable
