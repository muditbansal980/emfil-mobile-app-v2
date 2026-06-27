export const typeDefs = `
  type User {
    Username:String!
    Password:String!
    Email:String!
  }
type Mutation {
  createUser(
    Username: String!
    Password: String!
    Email:String!
  ): User
  checkuser(
    Username: String!
    Password: String!
  ): User
}
  type Query{
  login:String
  register:String
  }
`

