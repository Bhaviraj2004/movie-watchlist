import { Link, useLocation } from 'react-router-dom'
import { useQuery } from "@apollo/client/react"
import { GET_WATCHLIST } from '../graphql/queries'

function Navbar() {

  const { data } = useQuery(GET_WATCHLIST)
  const watchlistCount = data?.getWatchlist?.length || 0

  const location = useLocation()


  return (
    <nav className="bg-gray-900 border-b border-gray-700 px-6 py-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-white font-bold text-xl">
          🎬 <span className="text-purple-400">Movie</span>Watchlist
        </Link>

        {/* Links */}
        <div className="flex gap-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors ${
              location.pathname === '/'
                ? 'text-purple-400 border-b-2 border-purple-400 pb-1'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            🏠 Home
          </Link>

          <Link
            to="/watchlist"
            className={`text-sm font-medium transition-colors flex items-center gap-1 ${
              location.pathname === '/watchlist'
                ? 'text-purple-400 border-b-2 border-purple-400 pb-1'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            📋 Watchlist
            {/* Count badge */}
            {watchlistCount > 0 && (
              <span className="bg-purple-600 text-white text-xs px-2 py-0.5 rounded-full">
                {watchlistCount}
              </span>
            )}
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar