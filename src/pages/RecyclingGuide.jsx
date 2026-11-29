
import { useState } from 'react'
import { Link } from 'react-router-dom'
import recyclingCategories from '../data/recycling'

function RecyclingGuide() {
  const [activeCategory, setActiveCategory] = useState('all')

  const visibleCategories =
    activeCategory === 'all'
      ? recyclingCategories
      : recyclingCategories.filter(
          (category) => category.id === activeCategory,
        )

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <span className="font-bold uppercase tracking-widest text-green-700 dark:text-green-400">
            Learn and Take Action
          </span>

          <h1 className="mt-4 text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            Recycling Guide
          </h1>

          <p className="mt-5 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Learn how to identify, separate, and prepare different waste
            materials for responsible recycling and disposal.
          </p>
        </header>

        <section className="mt-12" aria-label="Filter recycling categories">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              aria-pressed={activeCategory === 'all'}
              className={`rounded-full px-5 py-3 text-sm font-bold transition ${
                activeCategory === 'all'
                  ? 'bg-green-700 text-white'
                  : 'bg-white text-gray-700 hover:bg-green-50 dark:bg-slate-900 dark:text-gray-200 dark:hover:bg-slate-800'
              }`}
            >
              All Categories
            </button>

            {recyclingCategories.map((category) => (
              <button
                type="button"
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={activeCategory === category.id}
                className={`rounded-full px-5 py-3 text-sm font-bold transition ${
                  activeCategory === category.id
                    ? 'bg-green-700 text-white'
                    : 'bg-white text-gray-700 hover:bg-green-50 dark:bg-slate-900 dark:text-gray-200 dark:hover:bg-slate-800'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </section>

        <section
          className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
          aria-live="polite"
        >
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-4">
                <span className="text-5xl" aria-hidden="true">
                  {category.icon}
                </span>

                <div>
                  <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">
                    {category.name}
                  </h2>

                  <p className="mt-1 text-sm text-green-700 dark:text-green-400">
                    {category.examples}
                  </p>
                </div>
              </div>

              <p className="mt-5 leading-7 text-gray-600 dark:text-gray-400">
                {category.description}
              </p>

              <h3 className="mt-6 font-bold text-gray-900 dark:text-white">
                How to prepare it
              </h3>

              <ol className="mt-3 space-y-3">
                {category.instructions.map((instruction, index) => (
                  <li
                    key={`${category.id}-${index}`}
                    className="flex gap-3 text-sm leading-6 text-gray-600 dark:text-gray-400"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-800 dark:bg-green-900 dark:text-green-200">
                      {index + 1}
                    </span>

                    <span>{instruction}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-6 rounded-xl bg-green-50 p-4 dark:bg-green-950/60">
                <p className="text-sm font-semibold text-green-900 dark:text-green-200">
                  EcoCare Tip
                </p>

                <p className="mt-2 text-sm leading-6 text-green-800 dark:text-green-300">
                  {category.tip}
                </p>
              </div>
            </article>
          ))}
        </section>

        {visibleCategories.length === 0 && (
          <p className="mt-12 text-center text-gray-500">
            No recycling categories found.
          </p>
        )}

        <section className="mt-16 rounded-3xl bg-green-800 px-7 py-12 text-center text-white">
          <h2 className="text-3xl font-extrabold">
            Not Sure How to Dispose of Your Waste?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-green-100">
            Create a collection request and provide details about the
            waste you need help managing.
          </p>

          <Link
            to="/request-collection"
            className="mt-7 inline-block rounded-xl bg-white px-7 py-4 font-bold text-green-900 transition hover:bg-green-100"
          >
            Request Collection →
          </Link>
        </section>
      </div>
    </main>
  )
}

export default RecyclingGuide
