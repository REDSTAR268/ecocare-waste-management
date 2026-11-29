
import { Link } from 'react-router-dom'

const statistics = [
  { number: '1,250+', label: 'Collections Completed', icon: '🚛' },
  { number: '850+', label: 'Households Reached', icon: '🏡' },
  { number: '12 Tons', label: 'Waste Recycled', icon: '♻️' },
  { number: '6', label: 'Recycling Categories', icon: '🌱' },
]

const featuredServices = [
  {
    title: 'Household Waste Collection',
    description:
      'Convenient collection services to help keep homes and neighborhoods clean.',
    icon: '🏠',
    color: 'bg-emerald-100 dark:bg-emerald-950',
  },
  {
    title: 'Plastic Recycling',
    description:
      'Reduce plastic pollution by sorting and recycling reusable plastic materials.',
    icon: '♻️',
    color: 'bg-green-100 dark:bg-green-950',
  },
  {
    title: 'Electronic Waste Disposal',
    description:
      'Learn about responsible disposal and recycling of old electronic devices.',
    icon: '💻',
    color: 'bg-teal-100 dark:bg-teal-950',
  },
]

function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 dark:bg-slate-950 dark:text-white">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-emerald-700 px-6 py-24 text-white sm:py-32">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-green-400/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-40 -left-32 h-[30rem] w-[30rem] rounded-full bg-emerald-300/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-300/30 bg-green-300/10 px-4 py-2 text-sm font-semibold text-green-200">
              <span className="h-2 w-2 rounded-full bg-green-300" />
              A Cleaner Future Starts Here
            </span>

            <h1 className="mt-8 max-w-2xl text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Make Your Community
              <span className="mt-2 block text-green-300">
                Cleaner and Greener.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-green-50/80 sm:text-lg">
              EcoCare makes waste collection and recycling easier.
              Together, we can reduce pollution, protect our environment,
              and build healthier communities.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/request-collection"
                className="inline-flex items-center justify-center rounded-xl bg-white px-7 py-4 font-extrabold text-green-950 shadow-xl shadow-green-950/20 transition duration-200 hover:-translate-y-1 hover:bg-green-50"
              >
                Request Collection
                <span className="ml-2" aria-hidden="true">→</span>
              </Link>

              <Link
                to="/recycling-guide"
                className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/5 px-7 py-4 font-bold text-white transition duration-200 hover:-translate-y-1 hover:bg-white/15"
              >
                Explore Recycling Guide
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-green-100/80">
              <span className="inline-flex items-center gap-2">
                <span className="text-lg text-green-300">✓</span>
                Simple requests
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-lg text-green-300">✓</span>
                Recycling awareness
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-lg text-green-300">✓</span>
                Easy tracking
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[2rem] bg-green-300/10 blur-2xl" />

            <div className="relative rounded-[2rem] border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-md sm:p-6">
              <div className="rounded-3xl bg-gradient-to-br from-green-50 to-emerald-100 p-8 text-center text-green-950 sm:p-12">
                <div className="text-8xl sm:text-9xl" aria-hidden="true">
                  🌍
                </div>

                <h2 className="mt-6 text-3xl font-black tracking-tight">
                  Small Actions.
                  <br />
                  Big Impact.
                </h2>

                <p className="mx-auto mt-4 max-w-xs leading-7 text-green-800">
                  Every responsible choice can make a difference.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                  <span className="text-3xl" aria-hidden="true">♻️</span>
                  <p className="mt-3 font-bold text-white">Recycle More</p>
                  <p className="mt-1 text-xs text-green-100/70">
                    Give materials another purpose.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                  <span className="text-3xl" aria-hidden="true">🌱</span>
                  <p className="mt-3 font-bold text-white">Waste Less</p>
                  <p className="mt-1 text-xs text-green-100/70">
                    Make thoughtful daily choices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section
        className="mx-auto max-w-7xl px-6 py-16 lg:px-8"
        aria-label="Illustrative project statistics"
      >
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700 dark:text-green-400">
            EcoCare at a glance
          </p>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Illustrative figures for this demonstration project
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statistics.map((stat) => (
            <article
              key={stat.label}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 sm:p-7"
            >
              <span className="text-3xl" aria-hidden="true">
                {stat.icon}
              </span>

              <p className="mt-4 text-2xl font-black tracking-tight text-green-700 dark:text-green-400 sm:text-3xl">
                {stat.number}
              </p>

              <p className="mt-2 text-sm font-medium leading-6 text-gray-600 dark:text-gray-400">
                {stat.label}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl bg-green-50 p-8 dark:bg-green-950/40 sm:p-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-green-700 dark:text-green-400">
              About EcoCare
            </span>

            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
              Making Waste Management Simple
            </h2>

            <p className="mt-5 leading-8 text-gray-600 dark:text-gray-300">
              Proper waste management is everyone's responsibility.
              EcoCare is a demonstration platform that brings together
              collection-request tools and practical recycling information.
            </p>

            <Link
              to="/recycling-guide"
              className="mt-7 inline-flex items-center font-bold text-green-800 transition hover:gap-3 dark:text-green-400"
            >
              Learn how to recycle
              <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-900">
              <span className="text-4xl" aria-hidden="true">🌳</span>
              <h3 className="mt-4 font-extrabold">Protect Nature</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                Understand responsible waste practices.
              </p>
            </div>

            <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-900">
              <span className="text-4xl" aria-hidden="true">♻️</span>
              <h3 className="mt-4 font-extrabold">Recycle Better</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                Learn how different materials are sorted.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white px-6 py-20 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-green-700 dark:text-green-400">
                What We Do
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Explore Our Services
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-gray-600 dark:text-gray-400">
                Discover practical ways to manage different types of waste.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex font-bold text-green-700 transition hover:gap-3 dark:text-green-400"
            >
              Explore All Services
              <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredServices.map((service) => (
              <article
                key={service.title}
                className="group rounded-3xl border border-gray-200 bg-gray-50 p-7 transition duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl dark:border-slate-700 dark:bg-slate-950 dark:hover:border-green-800"
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl text-4xl ${service.color}`}
                  aria-hidden="true"
                >
                  {service.icon}
                </div>

                <h3 className="mt-7 text-xl font-extrabold tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-20 leading-7 text-gray-600 dark:text-gray-400">
                  {service.description}
                </p>

                <Link
                  to="/services"
                  className="mt-5 inline-flex items-center font-bold text-green-700 transition group-hover:gap-3 dark:text-green-400"
                >
                  Learn More
                  <span className="ml-2" aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="px-6 py-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-green-900 to-emerald-700 px-7 py-16 text-center text-white shadow-xl sm:px-14 sm:py-20">
          <div
            className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-green-300/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-green-200">
              Take the First Step
            </span>

            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">
              Ready to Make a Difference?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-green-100/80">
              Explore recycling information and try the EcoCare collection
              request demonstration.
            </p>

            <Link
              to="/request-collection"
              className="mt-9 inline-flex items-center rounded-xl bg-white px-8 py-4 font-extrabold text-green-950 shadow-lg transition duration-200 hover:-translate-y-1 hover:bg-green-50"
            >
              Get Started
              <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
