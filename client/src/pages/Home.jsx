import { useQuery } from '@apollo/client/react'
import { useState } from 'react'
import { GET_MOVIES } from '../graphql/queries'
import MovieCard from '../components/MovieCard'

function Home() {
  const [selectedGenre, setSelectedGenre] = useState('All')

  const { data, loading, error } = useQuery(GET_MOVIES)

  // ── Genre filter ───────────────────────────────────────────
  const allGenres = ['All', 'Action', 'Sci-Fi', 'Comedy', 'Drama']

  const filteredMovies = selectedGenre === 'All'
    ? data?.getMovies
    : data?.getMovies?.filter(m => m.genre === selectedGenre)

  // ── Loading state ──────────────────────────────────────────
  if (loading) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4 animate-spin">⏳</div>
        <p className="text-purple-400 text-lg font-medium">
          GraphQL se data aa raha hai...
        </p>
        <p className="text-gray-500 text-sm mt-2">useQuery chal rahi hai</p>
      </div>
    </div>
  )

  // ── Error state ────────────────────────────────────────────
  if (error) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center bg-red-900/30 border border-red-700 rounded-xl p-8">
        <div className="text-5xl mb-4">❌</div>
        <p className="text-red-400 font-bold text-lg">Server se connect nahi ho paya</p>
        <p className="text-gray-400 text-sm mt-2">
          Check karo: <code className="text-yellow-400">node index.js</code> chala hai?
        </p>
        <p className="text-gray-500 text-xs mt-2">{error.message}</p>
      </div>
    </div>
  )

  // ── Main UI ────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-900 px-6 py-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            🎬 All Movies
          </h1>
        </div>

        {/* Genre Filter */}
        <div className="flex gap-3 mb-8 flex-wrap">
          {allGenres.map(genre => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedGenre === genre
                  ? 'bg-purple-600 text-white scale-105'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Movies Grid */}
        {filteredMovies?.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">Is genre mein koi movie nahi</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredMovies?.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default Home