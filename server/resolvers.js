import { movies } from './data.js'   


export const resolvers = {
  Query: {
    getMovies: () => movies,
    getMovie: (_, { id }) => movies.find((movie) => movie.id === id),
    getWatchlist: () => movies.filter((movie) => movie.inWatchlist === true),
  },
  Mutation: {
    addToWatchlist: (_, { id }) => {
      const movie = movies.find((m) => m.id === id)
      movie.inWatchlist = true
      return movie
    },
    removeFromWatchlist: (_, { id }) => {
      const movie = movies.find((m) => m.id === id)
      movie.inWatchlist = false
      movie.watched = false
      return movie
    },
    markWatched: (_, { id }) => {
      const movie = movies.find((m) => m.id === id)
      movie.watched = true
      return movie
    },
  },
}
