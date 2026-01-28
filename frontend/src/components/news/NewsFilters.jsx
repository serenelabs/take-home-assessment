import { toTitleCase } from '../../utils/ui'

const NewsFilters = ({ category, onCategoryChange }) => {
  const categories = ['all', 'macro', 'technology', 'crypto', 'earnings', 'regulatory', 'market']

  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-sm text-gray-600">Filter by category</div>
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="px-3 py-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-pulse-primary"
      >
        {categories.map((c) => (
          <option key={c} value={c}>
            {c === 'all' ? 'All' : toTitleCase(c)}
          </option>
        ))}
      </select>
    </div>
  )
}

export default NewsFilters
