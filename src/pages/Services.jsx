
import { Link } from 'react-router-dom'
import services from '../data/services'
import ServiceCard from '../components/ServiceCard'

function Services() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <span className="font-bold uppercase tracking-widest text-green-700 dark:text-green-400">
            What We Offer
          </span>

          <h1 className="mt-4 text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            Our Waste Management Services
          </h1>

          <p className="mt-5 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Discover practical waste collection and recycling solutions
            for households, communities, and businesses.
          </p>
        </header>

        <section
          className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          aria-label="Available waste management services"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </section>

        <section className="mt-16 rounded-3xl bg-green-800 px-7 py-12 text-center text-white">
          <h2 className="text-3xl font-extrabold">
            Need a Waste Collection?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-green-100">
            Create a collection request and take the next step
            toward a cleaner environment.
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

export default Services
