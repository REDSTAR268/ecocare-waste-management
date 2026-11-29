
import { useState } from 'react'

function ServiceCard({ service }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900">
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gray-100 dark:bg-slate-800">
        {service.image && !imageFailed ? (
          <img
            src={service.image}
            alt={service.imageAlt || service.title}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-3 text-gray-500 dark:text-gray-400"
            role="img"
            aria-label={`Image unavailable for ${service.title}`}
          >
            <span className="text-5xl" aria-hidden="true">
              ♻️
            </span>
            <span className="text-sm font-medium">
              Image unavailable
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800 dark:bg-green-900 dark:text-green-200">
          {service.category}
        </span>

        <h2 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
          {service.title}
        </h2>

        <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
          {service.description}
        </p>

        <div className="mt-5 border-t border-gray-100 pt-4 dark:border-slate-700">
          <p className="text-sm font-medium text-green-700 dark:text-green-400">
            {service.details}
          </p>
        </div>
      </div>
    </article>
  )
}

export default ServiceCard
