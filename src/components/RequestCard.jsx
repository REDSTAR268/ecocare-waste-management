
import { useState } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'

function formatDate(date) {
  if (!date) return 'Date not provided'

  const parsedDate = new Date(`${date}T00:00:00`)

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Date unavailable'
  }

  return parsedDate.toLocaleDateString()
}

function RequestCard({ request }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="break-all text-sm font-semibold text-gray-500 dark:text-gray-400">
            {request?.referenceNumber || 'Reference unavailable'}
          </p>

          <h3 className="mt-2 text-xl font-extrabold text-gray-900 dark:text-white">
            {request?.wasteCategory || 'Category unavailable'}
          </h3>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Preferred date: {formatDate(request?.preferredDate)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={request?.status} />

          <button
            type="button"
            onClick={() => setExpanded((current) => !current)}
            aria-expanded={expanded}
            className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 dark:border-slate-700 dark:text-gray-200 dark:hover:bg-slate-800"
          >
            {expanded ? 'Hide Details' : 'View Details'}
          </button>

          <Link
            to="/track-collection"
            state={{
              referenceNumber: request?.referenceNumber || '',
            }}
            className="rounded-xl bg-green-700 px-4 py-2 text-sm font-bold text-white hover:bg-green-800"
          >
            Track
          </Link>
        </div>
      </div>

      {expanded && (
        <div className="mt-6 grid gap-4 border-t border-gray-100 pt-6 text-sm dark:border-slate-800 sm:grid-cols-2">
          <div>
            <p className="text-gray-500 dark:text-gray-400">Full Name</p>
            <p className="mt-1 font-semibold text-gray-900 dark:text-white">
              {request?.fullName || 'Not provided'}
            </p>
          </div>

          <div>
            <p className="text-gray-500 dark:text-gray-400">Email</p>
            <p className="mt-1 break-all font-semibold text-gray-900 dark:text-white">
              {request?.email || 'Not provided'}
            </p>
          </div>

          <div>
            <p className="text-gray-500 dark:text-gray-400">Phone</p>
            <p className="mt-1 font-semibold text-gray-900 dark:text-white">
              {request?.phone || 'Not provided'}
            </p>
          </div>

          <div>
            <p className="text-gray-500 dark:text-gray-400">Address</p>
            <p className="mt-1 break-words font-semibold text-gray-900 dark:text-white">
              {request?.address || 'Not provided'}
            </p>
          </div>

          <div className="sm:col-span-2">
            <p className="text-gray-500 dark:text-gray-400">
              Additional Instructions
            </p>
            <p className="mt-1 font-semibold text-gray-900 dark:text-white">
              {request?.instructions || 'None provided'}
            </p>
          </div>
        </div>
      )}
    </article>
  )
}

export default RequestCard
