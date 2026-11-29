
import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import RecyclingGuide from './pages/RecyclingGuide'
import RequestCollection from './pages/RequestCollection'
import TrackCollection from './pages/TrackCollection'
import MyRequests from './pages/MyRequests'

const THEME_KEY = 'ecocare-theme'

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY)
    return savedTheme === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname])

  return null
}

function PagePlaceholder({ title, description }) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-gray-50 px-5 py-16 dark:bg-green-950">
      <div className="max-w-xl text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-300">
          EcoCare Waste Management
        </p>

        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">
          {title}
        </h1>

        <p className="mt-4 leading-7 text-gray-500 dark:text-green-100">
          {description}
        </p>
      </div>
    </main>
  )
}

function AppContent() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      // The selected theme still works for the current session.
    }
  }, [theme])

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="flex min-h-screen min-w-0 flex-col overflow-x-clip bg-white text-gray-900 transition-colors duration-300 dark:bg-green-950 dark:text-white">
        <Navbar theme={theme} setTheme={setTheme} />

        <div className="min-w-0 flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/recycling-guide" element={<RecyclingGuide />} />
            <Route
              path="/request-collection"
              element={<RequestCollection />}
            />
            <Route path="/track-collection" element={<TrackCollection />} />
            <Route path="/my-requests" element={<MyRequests />} />

            <Route
              path="*"
              element={
                <PagePlaceholder
                  title="Page Not Found"
                  description="The page you are looking for does not exist."
                />
              }
            />
          </Routes>
        </div>

        <Footer />
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  )
}

export default App
