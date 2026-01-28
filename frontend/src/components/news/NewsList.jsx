import { formatDateTime } from '../../utils/formatters'
import { categoryBadgeClass, toTitleCase } from '../../utils/ui'

const NewsList = ({ loading, items }) => {
  if (loading) return <div className="bg-white p-6 rounded-lg shadow text-gray-500">Loading…</div>
  if (items.length === 0) return <div className="bg-white p-6 rounded-lg shadow text-gray-600">No news found.</div>

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="space-y-4">
        {items.map((n) => (
          <div key={n.id} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-medium">{n.title}</div>
                <div className="text-sm text-gray-500 mt-1">
                  {n.source} · {formatDateTime(n.timestamp)}
                </div>
                {n.summary && <div className="text-sm text-gray-700 mt-2">{n.summary}</div>}
              </div>
              <span className={`shrink-0 px-2 py-1 rounded-md text-xs font-medium ${categoryBadgeClass(n.category)}`}>
                {toTitleCase(n.category || 'market')}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NewsList
