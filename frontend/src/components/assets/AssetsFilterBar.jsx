const AssetsFilterBar = ({ filter, onFilterChange, search, onSearchChange, sortKey, sortDir, onSortChange }) => {
  const filterBtn = (key, label) => (
    <button
      type="button"
      onClick={() => onFilterChange(key)}
      className={`px-3 py-2 rounded-lg border text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-pulse-primary ${
        filter === key
          ? 'bg-pulse-primary text-white border-pulse-primary'
          : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
      }`}
    >
      {label}
    </button>
  )

  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-wrap gap-2">
        {filterBtn('all', 'All')}
        {filterBtn('stock', 'Stocks')}
        {filterBtn('crypto', 'Crypto')}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search symbol or name"
          className="w-full sm:w-64 px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pulse-primary"
        />

        <select
          value={`${sortKey}:${sortDir}`}
          onChange={(e) => {
            const [key, dir] = e.target.value.split(':')
            onSortChange(key, dir)
          }}
          className="px-3 py-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-pulse-primary"
        >
          <option value="changePercent:desc">Change % (High → Low)</option>
          <option value="changePercent:asc">Change % (Low → High)</option>
          <option value="currentPrice:desc">Price (High → Low)</option>
          <option value="currentPrice:asc">Price (Low → High)</option>
          <option value="volume:desc">Volume (High → Low)</option>
          <option value="volume:asc">Volume (Low → High)</option>
        </select>
      </div>
    </div>
  )
}

export default AssetsFilterBar
