import { formatDateTime } from '../../utils/formatters'
import { severityBadgeClass, toTitleCase } from '../../utils/ui'

const AlertsGroup = ({ title, alerts }) => {
  return (
    <section className="bg-white p-6 rounded-lg shadow">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{title}</h2>
        <span className="text-sm text-gray-500 tabular-nums">{alerts.length}</span>
      </div>

      <div className="mt-4 space-y-4">
        {alerts.length === 0 && <div className="text-gray-600">No alerts.</div>}

        {alerts.map((a) => (
          <div key={a.id} className="border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-medium">{a.message}</div>
                <div className="text-sm text-gray-500 mt-1">{formatDateTime(a.timestamp)}</div>
              </div>
              <span className={`shrink-0 px-2 py-1 rounded-md text-xs font-medium ${severityBadgeClass(a.severity)}`}>
                {toTitleCase(a.severity || 'unknown')}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AlertsGroup
