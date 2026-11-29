
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import RequestCard from '../components/RequestCard'
import { getRequests } from '../utils/requestStorage'

const statusOptions = [
  'All',
  'Request Received',
  'Scheduled',
  'Collector Assigned',
  'Collected',
  'Cancelled',
]

function MyRequests() {
  const [requests, setRequests] = useState(() => getRequests())
  const [activeStatus, setActiveStatus] = useState('All')

  useEffect(() => {
    function refreshRequests() {
      setRequests(getRequests())
    }

    window.addEventListener('focus', refreshRequests)
    window.addEventListener('storage', refreshRequests)

    return () => {
      window.removeEventListener('focus', refreshRequests)
      window.removeEventListener('storage', refreshRequests)
    }
  }, [])

  const filteredRequests =
    activeStatus === 'All'
      ? requests
      : requests.filter((request) => request?.status === activeStatus)

  function countStatus(status) {
    return requests.filter((request) => request?.status === status).length
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <header>
          <span className="font-bold uppercase tracking-widest text-green-700 dark:text-green-400">
            Your Activity
          </span>

          <h1 className="mt-4 text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            My Collection Requests
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-gray-600 dark:text-gray-400">
            View the demo collection requests saved in this browser.
          </p>
        </header>

        <section
          className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
          aria-label="Request statistics"
        >
          <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total Requests
            </p>

            <p className="mt-2 text-3xl font-extrabold text-green-700 dark:text-green-400">
              {requests.length}
            </p>
          </div>

          {statusOptions.slice(1).map((status) => (
            <div
              key={status}
              className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900"
            >
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {status}
              </p>

              <p className="mt-2 text-3xl font-extrabold text-gray-900 dark:text-white">
                {countStatus(status)}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">
              Saved Requests
            </h2>

            <Link
              to="/request-collection"
              className="rounded-xl bg-green-700 px-5 py-3 font-bold text-white hover:bg-green-800"
            >
              + New Request
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {statusOptions.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setActiveStatus(status)}
                aria-pressed={activeStatus === status}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                  activeStatus === status
                    ? 'bg-green-700 text-white'
                    : 'bg-white text-gray-700 hover:bg-green-50 dark:bg-slate-900 dark:text-gray-300 dark:hover:bg-slate-800'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {filteredRequests.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
              <div className="text-5xl" aria-hidden="true">
                📋
              </div>

              <h3 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">
                No Requests Found
              </h3>

              <p className="mt-3 text-gray-600 dark:text-gray-400">
                {requests.length === 0
                  ? 'You have not submitted a collection request yet.'
                  : 'There are no requests with this status.'}
              </p>

              {requests.length === 0 && (
                <Link
                  to="/request-collection"
                  className="mt-6 inline-block rounded-xl bg-green-700 px-6 py-3 font-bold text-white hover:bg-green-800"
                >
                  Create Your First Request
                </Link>
              )}
            </div>
          ) : (
            <div className="mt-7 space-y-5">
              {filteredRequests.map((request, index) => (
                <RequestCard
                  key={request?.referenceNumber || `request-${index}`}
                  request={request}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default MyRequests
