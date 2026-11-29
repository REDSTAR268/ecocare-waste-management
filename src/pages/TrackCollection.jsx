
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { findRequest } from '../utils/requestStorage'

const progressSteps = [
  'Request Received',
  'Scheduled',
  'Collector Assigned',
  'Collected',
]

function TrackCollection() {
  const location = useLocation()

  const [referenceNumber, setReferenceNumber] = useState(
    () => location.state?.referenceNumber || '',
  )
  const [request, setRequest] = useState(null)
  const [searched, setSearched] = useState(false)

  function handleSearch(event) {
    event.preventDefault()

    const reference = referenceNumber.trim()

    if (!reference) {
      setRequest(null)
      setSearched(false)
      return
    }

    setRequest(findRequest(reference))
    setSearched(true)
  }

  const currentStep = request
    ? progressSteps.indexOf(request.status)
    : -1

  function formatDate(date) {
    if (!date) return 'Not provided'

    const parsedDate = new Date(`${date}T00:00:00`)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Not available'
    }

    return parsedDate.toLocaleDateString()
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-4xl">
        <header className="text-center">
          <span className="font-bold uppercase tracking-widest text-green-700 dark:text-green-400">
            Request Status
          </span>

          <h1 className="mt-4 text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            Track Your Collection
          </h1>

          <p className="mt-5 leading-7 text-gray-600 dark:text-gray-400">
            Enter your reference number to find your saved demo request.
          </p>
        </header>

        <form
          onSubmit={handleSearch}
          className="mt-10 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row"
        >
          <input
            type="text"
            value={referenceNumber}
            onChange={(event) => setReferenceNumber(event.target.value)}
            placeholder="Example: ECO-..."
            aria-label="Collection reference number"
            className="min-w-0 flex-1 rounded-xl border border-gray-300 bg-white px-4 py-4 text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />

          <button
            type="submit"
            className="rounded-xl bg-green-700 px-8 py-4 font-bold text-white transition hover:bg-green-800"
          >
            Search Request
          </button>
        </form>

        {searched && !request && (
          <div
            role="alert"
            className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/40"
          >
            <h2 className="text-xl font-bold text-red-800 dark:text-red-300">
              Request Not Found
            </h2>
            <p className="mt-2 text-red-700 dark:text-red-400">
              We couldn't find that reference number in this browser.
              Check the number and try again.
            </p>
          </div>
        )}

        {request && (
          <section className="mt-10 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-9">
            <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-6 dark:border-slate-800 sm:flex-row">
              <div>
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                  Reference Number
                </p>
                <h2 className="mt-2 break-all text-2xl font-extrabold text-gray-900 dark:text-white">
                  {request.referenceNumber}
                </h2>
              </div>

              <span className="h-fit w-fit rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-800 dark:bg-green-900 dark:text-green-200">
                {request.status || 'Status unavailable'}
              </span>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Customer</p>
                <p className="mt-1 font-bold text-gray-900 dark:text-white">
                  {request.fullName || 'Not provided'}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Waste Category</p>
                <p className="mt-1 font-bold text-gray-900 dark:text-white">
                  {request.wasteCategory || 'Not provided'}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Preferred Date</p>
                <p className="mt-1 font-bold text-gray-900 dark:text-white">
                  {formatDate(request.preferredDate)}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Address</p>
                <p className="mt-1 break-words font-bold text-gray-900 dark:text-white">
                  {request.address || 'Not provided'}
                </p>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-xl font-extrabold text-gray-900 dark:text-white">
                Collection Progress
              </h3>

              {currentStep === -1 ? (
                <p className="mt-5 rounded-xl bg-gray-50 p-4 text-gray-600 dark:bg-slate-950 dark:text-gray-300">
                  The saved request has a status that is not included in the progress steps.
                </p>
              ) : (
                <ol className="mt-7 space-y-6">
                  {progressSteps.map((step, index) => {
                    const isComplete = index <= currentStep
                    const isCurrent = index === currentStep

                    return (
                      <li key={step} className="flex items-start gap-4">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                            isComplete
                              ? 'bg-green-700 text-white'
                              : 'bg-gray-200 text-gray-500 dark:bg-slate-700 dark:text-gray-300'
                          }`}
                        >
                          {isComplete ? '✓' : index + 1}
                        </span>

                        <div>
                          <p
                            className={`font-bold ${
                              isComplete
                                ? 'text-green-800 dark:text-green-300'
                                : 'text-gray-500 dark:text-gray-400'
                            }`}
                          >
                            {step}
                            {isCurrent ? ' — Current Status' : ''}
                          </p>

                          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            {isComplete
                              ? 'This stage has been reached.'
                              : 'Waiting for the previous stage to be completed.'}
                          </p>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              )}
            </div>

            {request.instructions && (
              <div className="mt-8 rounded-xl bg-gray-50 p-5 dark:bg-slate-950">
                <h3 className="font-bold text-gray-900 dark:text-white">
                  Additional Instructions
                </h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  {request.instructions}
                </p>
              </div>
            )}
          </section>
        )}

        <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Demo requests are stored in this browser. Tracking works on the same
          browser where the request was submitted.
        </p>
      </div>
    </main>
  )
}

export default TrackCollection
