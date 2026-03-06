import { gql } from '@apollo/client'

export const GET_MOVIES = gql`
  query GetMovies {
    getMovies {
      id
      title
      genre
      rating
      year
      poster
      inWatchlist
      watched
    }
  }
`

export const GET_WATCHLIST = gql`
  query GetWatchlist {
    getWatchlist {
      id
      title
      genre
      rating
      year
      poster
      watched
    }
  }
`