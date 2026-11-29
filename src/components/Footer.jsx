
import { Link } from 'react-router-dom'

const footerGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', path: '/' },
      { label: 'Our Services', path: '/services' },
      { label: 'Recycling Guide', path: '/recycling-guide' },
    ],
  },
  {
    title: 'Collection',
    links: [
      { label: 'Request Collection', path: '/request-collection' },
      { label: 'Track Collection', path: '/track-collection' },
      { label: 'My Requests', path: '/my-requests' },
    ],
  },
]

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-xl"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-green-800 text-2xl text-white">
              ♻
            </span>

            <span className="text-2xl font-black tracking-tight text-white">
              Eco<span className="text-green-400">Care</span>
            </span>
          </Link>

          <p className="mt-6 max-w-xs text-sm leading-7 text-gray-400">
            Building cleaner communities through responsible waste
            management, recycling, and sustainable environmental practices.
          </p>

          <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-green-400">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            A cleaner future starts with us.
          </p>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-white">
              {group.title}
            </h3>

            <ul className="space-y-4 text-sm">
              {group.links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex rounded-sm text-gray-400 transition-colors hover:translate-x-1 hover:text-green-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-white">
            About EcoCare
          </h3>

          <p className="text-sm leading-7 text-gray-400">
            A waste-management platform demonstration focused on cleaner
            communities, responsible disposal, and recycling awareness.
          </p>

          <div className="mt-6 rounded-xl border border-green-900 bg-green-950/60 p-4">
            <p className="text-sm font-bold text-green-300">
              Care for the environment.
            </p>
            <p className="mt-2 text-xs leading-6 text-green-100/60">
              Reduce waste. Reuse materials. Recycle responsibly.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-6 text-xs text-gray-500 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} EcoCare. All rights reserved.</p>
          <p>Building a cleaner, greener future.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
