// Assets Page - TO BE IMPLEMENTED BY CANDIDATE
// This is a basic placeholder structure

import { useCallback, useEffect, useMemo, useState } from 'react'
import { getCrypto, getStocks } from '../services/api'
import { normalizeAssets } from '../utils/normalize'
import PageHeader from '../components/common/PageHeader'
import AssetsFilterBar from '../components/assets/AssetsFilterBar'
import AssetsTable from '../components/assets/AssetsTable'

const Assets = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [assets, setAssets] = useState([])

  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState('changePercent')
  const [sortDir, setSortDir] = useState('desc')

  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const [stocksRes, cryptoRes] = await Promise.all([getStocks(), getCrypto()])
      setAssets(normalizeAssets(stocksRes.data, cryptoRes.data))
    } catch (e) {
      setError('Unable to load assets. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()

    return assets.filter((a) => {
      if (filter !== 'all' && a.type !== filter) return false
      if (!q) return true
      return String(a.symbol || '').toLowerCase().includes(q) || String(a.name || '').toLowerCase().includes(q)
    })
  }, [assets, filter, search])

  const sorted = useMemo(() => {
    const dir = sortDir === 'asc' ? 1 : -1

    return [...filtered].sort((a, b) => {
      const av = Number(a?.[sortKey])
      const bv = Number(b?.[sortKey])

      if (!Number.isFinite(av) && !Number.isFinite(bv)) return 0
      if (!Number.isFinite(av)) return 1
      if (!Number.isFinite(bv)) return -1

      if (av === bv) return 0
      return av > bv ? dir : -dir
    })
  }, [filtered, sortDir, sortKey])

  return (
    <div>
      <PageHeader
        title="Assets"
        subtitle="All stocks and cryptocurrencies in a single view."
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

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-800">
          <div className="flex items-center justify-between gap-4">
            <span>{error}</span>
            <button
              type="button"
              onClick={fetchAll}
              className="px-3 py-1.5 rounded-md bg-red-600 text-white hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        <AssetsFilterBar
          filter={filter}
          onFilterChange={setFilter}
          search={search}
          onSearchChange={setSearch}
          sortKey={sortKey}
          sortDir={sortDir}
          onSortChange={(key, dir) => {
            setSortKey(key)
            setSortDir(dir)
          }}
        />
        <AssetsTable loading={loading} assets={sorted} />
      </div>
    </div>
  )
}

export default Assets
