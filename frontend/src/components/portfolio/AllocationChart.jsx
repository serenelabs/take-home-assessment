import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { formatCurrency } from '../../utils/formatters'

const AllocationChart = ({ loading, allocation }) => {
  if (loading) return <div className="bg-white p-6 rounded-lg shadow text-gray-500">Loading…</div>
  if (!allocation || allocation.length === 0) return <div className="bg-white p-6 rounded-lg shadow text-gray-600">No allocation data.</div>

  const data = allocation.map((a) => ({ name: a.assetId, value: a.value }))

  const colors = ['#6366f1', '#8b5cf6', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4', '#a855f7', '#64748b']

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-semibold">Allocation</h2>
      <div className="mt-4" style={{ height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" outerRadius={100}>
              {data.map((_, idx) => (
                <Cell key={idx} fill={colors[idx % colors.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v) => formatCurrency(v)} />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default AllocationChart
