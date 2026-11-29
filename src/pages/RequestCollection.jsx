
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { saveRequest } from '../utils/requestStorage'

const wasteCategories = [
  'Household Waste',
  'Plastic',
  'Paper',
  'Glass',
  'Metal',
  'Organic Waste',
  'Electronic Waste',
  'Commercial Waste',
  'Other',
]

function getToday() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function createReferenceNumber() {
  return `ECO-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`
}

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  wasteCategory: '',
  preferredDate: '',
  instructions: '',
}

function RequestCollection() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submittedRequest, setSubmittedRequest] = useState(null)
  const [saveError, setSaveError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))

    setErrors((current) => ({
      ...current,
      [name]: '',
    }))

    setSaveError('')
  }

  function validateForm() {
    const nextErrors = {}

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.'
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    const phoneDigits = form.phone.replace(/\D/g, '')

    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.'
    } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      nextErrors.phone = 'Enter a phone number with 7–15 digits.'
    }

    if (!form.address.trim()) {
      nextErrors.address = 'Please enter your collection address.'
    }

    if (!form.wasteCategory) {
      nextErrors.wasteCategory = 'Please select a waste category.'
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a collection date.'
    } else if (form.preferredDate < getToday()) {
      nextErrors.preferredDate = 'The date cannot be in the past.'
    }

    return nextErrors
  }

  function handleSubmit(event) {
    event.preventDefault()

    const validationErrors = validateForm()
    setErrors(validationErrors)
    setSaveError('')

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    const timestamp = new Date().toISOString()

    const newRequest = {
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      instructions: form.instructions.trim(),
      referenceNumber: createReferenceNumber(),
      status: 'Request Received',
      createdAt: timestamp,
      updatedAt: timestamp,
    }

    try {
      saveRequest(newRequest)
      setSubmittedRequest(newRequest)
      setForm(initialForm)
      setErrors({})
    } catch {
      setSaveError(
        'We could not save your request. Check your browser storage and try again.',
      )
    }
  }

  const inputClass =
    'mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-green-900'

  const labelClass =
    'block text-sm font-bold text-gray-800 dark:text-gray-200'

  const errorClass = 'mt-1 text-sm text-red-600 dark:text-red-400'

  if (submittedRequest) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-6 py-16 dark:bg-slate-950">
        <section className="w-full max-w-2xl rounded-3xl border border-green-200 bg-white p-8 text-center shadow-lg dark:border-green-900 dark:bg-slate-900 sm:p-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-800 dark:bg-green-900 dark:text-green-200">
            ✓
          </div>

          <h1 className="mt-7 text-3xl font-extrabold text-gray-900 dark:text-white">
            Request Submitted!
          </h1>

          <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
            Your demo request has been saved in this browser.
          </p>

          <div className="mt-7 rounded-2xl bg-green-50 p-6 dark:bg-green-950">
            <p className="text-sm font-semibold text-green-800 dark:text-green-300">
              Your reference number
            </p>

            <p className="mt-2 break-all text-2xl font-extrabold tracking-wide text-green-900 dark:text-white">
              {submittedRequest.referenceNumber}
            </p>

            <p className="mt-3 text-sm text-green-800 dark:text-green-300">
              Keep this number to find your saved request.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/track-collection"
              state={{ referenceNumber: submittedRequest.referenceNumber }}
              className="rounded-xl bg-green-700 px-6 py-3 font-bold text-white hover:bg-green-800"
            >
              Track Request
            </Link>

            <button
              type="button"
              onClick={() => setSubmittedRequest(null)}
              className="rounded-xl border border-gray-300 px-6 py-3 font-bold text-gray-700 hover:bg-gray-50 dark:border-slate-700 dark:text-gray-200 dark:hover:bg-slate-800"
            >
              Submit Another
            </button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 text-center">
          <span className="font-bold uppercase tracking-widest text-green-700 dark:text-green-400">
            Get Started
          </span>

          <h1 className="mt-4 text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            Request a Collection
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600 dark:text-gray-400">
            Complete the form below to create a demo waste collection request.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-10"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="fullName">
                Full Name *
              </label>
              <input
                id="fullName"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter your full name"
                autoComplete="name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                required
              />
              {errors.fullName && (
                <p id="fullName-error" className={errorClass}>{errors.fullName}</p>
              )}
            </div>

            <div>
              <label className={labelClass} htmlFor="email">
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className={inputClass}
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                required
              />
              {errors.email && (
                <p id="email-error" className={errorClass}>{errors.email}</p>
              )}
            </div>

            <div>
              <label className={labelClass} htmlFor="phone">
                Phone Number *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter a test phone number"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                required
              />
              {errors.phone && (
                <p id="phone-error" className={errorClass}>{errors.phone}</p>
              )}
            </div>

            <div>
              <label className={labelClass} htmlFor="wasteCategory">
                Waste Category *
              </label>
              <select
                id="wasteCategory"
                name="wasteCategory"
                value={form.wasteCategory}
                onChange={handleChange}
                className={inputClass}
                aria-invalid={Boolean(errors.wasteCategory)}
                aria-describedby={errors.wasteCategory ? 'category-error' : undefined}
                required
              >
                <option value="">Select a category</option>
                {wasteCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.wasteCategory && (
                <p id="category-error" className={errorClass}>
                  {errors.wasteCategory}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="address">
                Collection Address *
              </label>
              <textarea
                id="address"
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={3}
                className={inputClass}
                placeholder="Enter a test collection address"
                autoComplete="street-address"
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? 'address-error' : undefined}
                required
              />
              {errors.address && (
                <p id="address-error" className={errorClass}>{errors.address}</p>
              )}
            </div>

            <div>
              <label className={labelClass} htmlFor="preferredDate">
                Preferred Collection Date *
              </label>
              <input
                id="preferredDate"
                name="preferredDate"
                type="date"
                min={getToday()}
                value={form.preferredDate}
                onChange={handleChange}
                className={inputClass}
                aria-invalid={Boolean(errors.preferredDate)}
                aria-describedby={errors.preferredDate ? 'date-error' : undefined}
                required
              />
              {errors.preferredDate && (
                <p id="date-error" className={errorClass}>
                  {errors.preferredDate}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="instructions">
                Additional Instructions
              </label>
              <textarea
                id="instructions"
                name="instructions"
                value={form.instructions}
                onChange={handleChange}
                rows={4}
                className={inputClass}
                placeholder="Any additional information?"
              />
            </div>
          </div>

          {saveError && (
            <p
              role="alert"
              className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
            >
              {saveError}
            </p>
          )}

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-gray-100 pt-6 dark:border-slate-800 sm:flex-row sm:items-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              * Required fields
            </p>

            <button
              type="submit"
              className="rounded-xl bg-green-700 px-8 py-4 font-bold text-white transition hover:bg-green-800"
            >
              Submit Collection Request →
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}

export default RequestCollection
