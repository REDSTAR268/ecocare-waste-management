
import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Recycling Guide', path: '/recycling-guide' },
  { name: 'Request Collection', path: '/request-collection' },
  { name: 'Track Collection', path: '/track-collection' },
  { name: 'My Requests', path: '/my-requests' },
]

function EcoDropLogo({ isDark }) {
  return (
    <NavLink
      to="/"
      aria-label="EcoCare Home"
      className={`flex shrink-0 items-center gap-2.5 ${
        isDark ? 'text-white' : 'text-gray-950'
      }`}
    >
      {/* Eco Drop logo */}
      <svg
        viewBox="0 0 48 48"
        className="h-11 w-11 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Blue water drop */}
        <path
          d="M24 3C24 3 8 21 8 30C8 39 15 45 24 45C33 45 40 39 40 30C40 21 24 3 24 3Z"
          fill="#38BDF8"
        />

        {/* Green leaf */}
        <path
          d="M32.5 12C22 11 14 17 14 26C14 31 17 34 22 34C30 34 35 25 32.5 12Z"
          fill="#22C55E"
        />

        {/* Leaf detail */}
        <path
          d="M17 31C21 26 25 22 31 17"
          stroke="#14532D"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {/* Brand name */}
      <span className="text-xl font-black tracking-tight sm:text-2xl">
        Eco<span className="text-green-500">Care</span>
      </span>
    </NavLink>
  )
}

function NavbarContent({ theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isDark = theme === 'dark'

  const linkStyle = ({ isActive }) =>
    `rounded-xl px-3 py-3 text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
      isActive
        ? isDark
          ? 'bg-green-800 text-white'
          : 'bg-green-50 text-green-800'
        : isDark
          ? 'text-green-100 hover:bg-green-900 hover:text-white'
          : 'text-gray-600 hover:bg-green-50 hover:text-green-800'
    }`

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
        isDark
          ? 'border-green-900/80 bg-green-950/95'
          : 'border-gray-200/80 bg-white/95'
      }`}
    >
      <div className="mx-auto flex min-h-[82px] w-full max-w-[1600px] items-center gap-4 px-4 sm:px-6 lg:px-10">

        {/* EcoCare brand logo */}
        <div onClick={() => setMenuOpen(false)}>
          <EcoDropLogo isDark={isDark} />
        </div>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden min-w-0 flex-1 items-center justify-end gap-1 lg:flex xl:gap-2"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={linkStyle}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Right-side controls */}
        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-2">

          {/* Theme toggle */}
          <button
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className={`flex h-11 w-11 items-center justify-center rounded-xl border text-xl transition-colors ${
              isDark
                ? 'border-green-700 bg-green-900 text-yellow-300 hover:bg-green-800'
                : 'border-green-200 bg-green-50 text-amber-500 hover:bg-green-100'
            }`}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? '☀' : '☾'}
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border text-xl lg:hidden ${
              isDark
                ? 'border-green-800 text-white hover:bg-green-900'
                : 'border-gray-200 text-gray-700 hover:bg-green-50'
            }`}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? '×' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`flex flex-col gap-1 border-t p-4 lg:hidden ${
            isDark ? 'border-green-900' : 'border-gray-200'
          }`}
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={() => setMenuOpen(false)}
              className={linkStyle}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

export default function Navbar({ theme, setTheme }) {
  return <NavbarContent theme={theme} setTheme={setTheme} />
}
