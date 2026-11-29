
import { useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import NavIcon from './NavIcon'

const navigation = [
  { name: 'Home', path: '/', icon: 'home' },
  { name: 'Services', path: '/services', icon: 'services' },
  { name: 'Recycling Guide', path: '/recycling-guide', icon: 'recycling' },
  { name: 'Request Collection', path: '/request-collection', icon: 'request' },
  { name: 'Track Collection', path: '/track-collection', icon: 'track' },
  { name: 'My Requests', path: '/my-requests', icon: 'requests' },
]

function NavbarContent({ theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isDark = theme === 'dark'

  const linkClass = ({ isActive }) =>
    `group flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 xl:flex-col xl:justify-center xl:gap-2 xl:px-2 xl:py-4 xl:text-center ${
      isActive
        ? isDark
          ? 'bg-green-800/80 text-white ring-1 ring-green-600/50'
          : 'bg-green-50 text-green-800 ring-1 ring-green-200'
        : isDark
          ? 'text-green-100 hover:bg-green-900/70 hover:text-white'
          : 'text-gray-600 hover:bg-green-50 hover:text-green-800'
    }`

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
        isDark
          ? 'border-green-900/80 bg-green-950/95'
          : 'border-gray-200/80 bg-white/95'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[76px] items-center justify-between gap-4">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3 rounded-xl"
            onClick={() => setMenuOpen(false)}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-green-800 text-2xl text-white shadow-lg shadow-green-900/20">
              ♻
            </div>

            <div>
              <span
                className={`block text-xl font-black tracking-tight ${
                  isDark ? 'text-white' : 'text-gray-950'
                }`}
              >
                Eco<span className="text-green-600">Care</span>
              </span>

              <span
                className={`block text-[10px] font-bold tracking-[0.18em] ${
                  isDark ? 'text-green-300' : 'text-gray-500'
                }`}
              >
                CLEANER COMMUNITIES
              </span>
            </div>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border text-xl transition hover:scale-105 ${
                isDark
                  ? 'border-green-800 bg-green-900 text-yellow-300 hover:bg-green-800'
                  : 'border-gray-200 bg-white text-green-800 hover:bg-green-50'
              }`}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
              {isDark ? '☀' : '☾'}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border transition xl:hidden ${
                isDark
                  ? 'border-green-800 text-white hover:bg-green-900'
                  : 'border-gray-200 text-gray-700 hover:bg-green-50'
              }`}
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="h-6 w-6"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } border-t py-4 flex-col gap-2 xl:flex xl:flex-row xl:gap-2 xl:border-0 xl:py-2`}
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={linkClass}
              onClick={() => setMenuOpen(false)}
            >
              <NavIcon
                name={item.icon}
                className="nav-icon h-8 w-8 shrink-0 xl:h-10 xl:w-10"
              />

              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Navbar({ theme, setTheme }) {
  const location = useLocation()

  return (
    <NavbarContent
      key={location.pathname}
      theme={theme}
      setTheme={setTheme}
    />
  )
}

export default Navbar
