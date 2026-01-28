const ErrorBanner = ({ message, onRetry }) => {
  if (!message) return null

  return (
    <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-800">
      <div className="flex items-center justify-between gap-4">
        <span>{message}</span>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="px-3 py-1.5 rounded-md bg-red-600 text-white hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  )
}

export default ErrorBanner
