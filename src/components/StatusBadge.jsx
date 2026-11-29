
const statusStyles = {
  'Request Received':
    'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  Scheduled:
    'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
  'Collector Assigned':
    'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  Collected:
    'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  Cancelled:
    'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
}

function StatusBadge({ status = 'Request Received' }) {
  const styles =
    statusStyles[status] ||
    'bg-gray-100 text-gray-700 dark:bg-slate-800 dark:text-gray-300'

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${styles}`}
    >
      <span
        className="mr-2 h-2 w-2 rounded-full bg-current"
        aria-hidden="true"
      />
      {status}
    </span>
  )
}

export default StatusBadge
