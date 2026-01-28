import { formatDateTime } from '../../utils/formatters'
import { categoryBadgeClass, toTitleCase } from '../../utils/ui'

const NewsFeedCard = ({ loading, news }) => {
  return (
    <section className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-semibold">Recent News</h2>
      <div className="mt-4 space-y-4">
        {loading && <div className="text-gray-500">Loading…</div>}

        {!loading && news.length === 0 && <div className="text-gray-600">No news available.</div>}

        {!loading &&
          news.map((n) => (
            <div key={n.id} className="border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-medium">{n.title}</div>
                  <div className="text-sm text-gray-500 mt-1">
                    {n.source} · {formatDateTime(n.timestamp)}
                  </div>
                </div>
                <span className={`shrink-0 px-2 py-1 rounded-md text-xs font-medium ${categoryBadgeClass(n.category)}`}>
                  {toTitleCase(n.category || 'market')}
                </span>
              </div>
            </div>
          ))}
      </div>
    </section>
  )
}

export default NewsFeedCard
