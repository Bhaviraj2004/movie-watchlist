import { gql } from '@apollo/client'

export const ADD_TO_WATCHLIST = gql`
  mutation AddToWatchlist($id: ID!) {
    addToWatchlist(id: $id) {
      id
      inWatchlist
    }
  }
`

export const REMOVE_FROM_WATCHLIST = gql`
  mutation RemoveFromWatchlist($id: ID!) {
    removeFromWatchlist(id: $id) {
      id
      inWatchlist
      watched
    }
  }
`

export const MARK_WATCHED = gql`
  mutation MarkWatched($id: ID!) {
    markWatched(id: $id) {
      id
      watched
    }
  }
`