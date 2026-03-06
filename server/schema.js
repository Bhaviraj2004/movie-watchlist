export const typeDefs = `
  # Movie ka structure define karte hain
  type Movie {
    id: ID!
    title: String!
    genre: String!
    rating: Float!
    year: Int!
    poster: String!
    inWatchlist: Boolean!
    watched: Boolean!
  }

  # Kya kya read kar sakte hain
  type Query {
    getMovies: [Movie!]!
    getMovie(id: ID!): Movie
    getWatchlist: [Movie!]!
  }

  # Kya kya change kar sakte hain
  type Mutation {
    addToWatchlist(id: ID!): Movie!
    removeFromWatchlist(id: ID!): Movie!
    markWatched(id: ID!): Movie!
  }
`;

