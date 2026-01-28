// News Page - TO BE IMPLEMENTED BY CANDIDATE
// This is a basic placeholder structure

import { useCallback, useEffect, useMemo, useState } from 'react'
import { getNews } from '../services/api'
import { unwrapPayload } from '../utils/apiPayload'
import PageHeader from '../components/common/PageHeader'
import ErrorBanner from '../components/common/ErrorBanner'
import NewsFilters from '../components/news/NewsFilters'
import NewsList from '../components/news/NewsList'

const News = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [items, setItems] = useState([])
  const [category, setCategory] = useState('all')

  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const params = category === 'all' ? undefined : { category }
      const res = await getNews(params)
      const payload = unwrapPayload(res.data)
      setItems(Array.isArray(payload) ? payload : [])
    } catch (e) {
      setError('Unable to load news. Please try again.')
      setItems([])
    } finally {
      setLoading(false)
    }
  }, [category])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  }, [items])

  return (
    <div>
      <PageHeader
        title="News"
        subtitle="Browse market news and filter by category."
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

      <div className="space-y-4">
        <NewsFilters category={category} onCategoryChange={setCategory} />
        <NewsList loading={loading} items={sortedItems} />
      </div>
    </div>
  )
}

export default News
