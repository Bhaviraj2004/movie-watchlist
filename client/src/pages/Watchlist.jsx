import { useQuery } from '@apollo/client/react'
import { GET_WATCHLIST } from '../graphql/queries'
import MovieCard from '../components/MovieCard'

function Watchlist() {

  const { data, loading, error } = useQuery(GET_WATCHLIST)

  const watchlist = data?.getWatchlist || []
  const watched = watchlist.filter(m => m.watched)
  const pending = watchlist.filter(m => !m.watched)

  if (loading) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4 animate-spin">⏳</div>
        <p className="text-purple-400 text-lg">Watchlist load ho rahi hai...</p>
      </div>
    </div>
  )

  if (error) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <p className="text-red-400">Error: {error.message}</p>
    </div>
  )

  // ── Empty state ────────────────────────────────────────────
  if (watchlist.length === 0) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="text-7xl mb-6">🎬</div>
        <h2 className="text-white text-2xl font-bold mb-2">Watchlist Khaali Hai!</h2>
        <p className="text-gray-400">Home pe jaao aur movies add karo</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-900 px-6 py-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            📋 Meri Watchlist
          </h1>
          <div className="flex gap-4 text-sm">
            <span className="text-yellow-400">⏳ Pending: {pending.length}</span>
            <span className="text-green-400">✅ Watched: {watched.length}</span>
          </div>
        </div>

        {/* Pending Movies */}
        {pending.length > 0 && (
          <div className="mb-10">
            <h2 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full inline-block"></span>
              Dekhni Hain ({pending.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {pending.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        )}

        {/* Watched Movies */}
        {watched.length > 0 && (
          <div>
            <h2 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full inline-block"></span>
              Dekh Li Hain ({watched.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {watched.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default Watchlist