import { useState, useEffect } from 'react'
import Home from './Home'

const Dashboard = ({ user, onLogout, page, setPage }) => {
  const [fact, setFact] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchFact = async () => {
    setLoading(true)
    try {
      const res = await fetch('https://catfact.ninja/fact')
      const data = await res.json()
      setFact(data.fact)
    } catch {
      setFact('Failed to fetch cat fact. Try again.')
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchFact()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
        <div className="flex gap-4">
          <button
            onClick={() => setPage('dashboard')}
            className={`font-medium px-4 py-2 rounded-lg transition ${page === 'dashboard' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setPage('home')}
            className={`font-medium px-4 py-2 rounded-lg transition ${page === 'home' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Countries
          </button>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-700 font-medium">👤 {user}</span>
          <button
            onClick={onLogout}
            className="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition text-sm font-medium"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Content */}
      {page === 'dashboard' && (
        <div className="flex items-center justify-center p-10">
          <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-1">Welcome back, {user}! 👋</h1>
            <p className="text-gray-500 mb-6">Here's your daily cat fact</p>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4">
              <h2 className="text-sm font-semibold text-gray-500 uppercase mb-2">🐱 Cat Fact</h2>
              {loading ? (
                <p className="text-gray-400 text-sm">Loading...</p>
              ) : (
                <p className="text-gray-700 text-sm leading-relaxed">{fact}</p>
              )}
            </div>
            <button
              onClick={fetchFact}
              className="bg-blue-600 text-white py-2 px-5 rounded-lg hover:bg-blue-700 transition font-medium w-full"
            >
              New Fact
            </button>
          </div>
        </div>
      )}

      {page === 'home' && <Home />}
    </div>
  )
}

export default Dashboard
