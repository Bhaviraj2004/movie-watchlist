import { useMutation } from '@apollo/client/react'
import { ADD_TO_WATCHLIST, REMOVE_FROM_WATCHLIST, MARK_WATCHED } from '../graphql/mutations/'
import { GET_MOVIES, GET_WATCHLIST } from '../graphql/queries'

function MovieCard({ movie }) {

  
  const [addToWatchlist, { loading: addLoading }] = useMutation(ADD_TO_WATCHLIST, {
    refetchQueries: [{ query: GET_MOVIES }, { query: GET_WATCHLIST }],

  })

  const [removeFromWatchlist, { loading: removeLoading }] = useMutation(REMOVE_FROM_WATCHLIST, {
    refetchQueries: [{ query: GET_MOVIES }, { query: GET_WATCHLIST }],
  })

  const [markWatched, { loading: watchedLoading }] = useMutation(MARK_WATCHED, {
    refetchQueries: [{ query: GET_WATCHLIST }],
  })

  // ── Button handlers ────────────────────────────────────────

  const handleWatchlist = () => {
    if (movie.inWatchlist) {
      removeFromWatchlist({ variables: { id: movie.id } })
    } else {
      addToWatchlist({ variables: { id: movie.id } })
    }
  }

  const handleWatched = () => {
    markWatched({ variables: { id: movie.id } })
  }

  const isLoading = addLoading || removeLoading || watchedLoading

  // ── UI ─────────────────────────────────────────────────────

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
      
      {/* Poster */}
      <div className="relative">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-64 object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster'
          }}
        />

        {/* Watched badge */}
        {movie.watched && (
          <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold">
            ✅ Watched
          </div>
        )}

        {/* Rating badge */}
        <div className="absolute top-2 left-2 bg-yellow-500 text-black text-xs px-2 py-1 rounded-full font-bold">
          ⭐ {movie.rating}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-white font-bold text-lg truncate">{movie.title}</h3>
        
        <div className="flex justify-between items-center mt-1 mb-3">
          <span className="text-purple-400 text-sm">{movie.genre}</span>
          <span className="text-gray-400 text-sm">{movie.year}</span>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-2">
          
          {/* Watchlist button */}
          <button
            onClick={handleWatchlist}
            disabled={isLoading}
            className={`w-full py-2 px-4 rounded-lg text-sm font-semibold transition-colors duration-200 ${
              movie.inWatchlist
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-purple-600 hover:bg-purple-700 text-white'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isLoading ? '⏳ Loading...' : movie.inWatchlist ? '➖ Remove' : '➕ Watchlist'}
          </button>

          {movie.inWatchlist && !movie.watched && (
            <button
              onClick={handleWatched}
              disabled={isLoading}
              className="w-full py-2 px-4 rounded-lg text-sm font-semibold bg-green-600 hover:bg-green-700 text-white transition-colors duration-200 disabled:opacity-50"
            >
              👁️ Mark as Watched
            </button>
          )}

        </div>
      </div>
    </div>
  )
}

export default MovieCard