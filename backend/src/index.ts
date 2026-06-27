import Fastify from 'fastify'
import dotenv from 'dotenv'
import mercurius from 'mercurius'
import { typeDefs } from './graphql/schema.js'
import { resolvers } from './graphql/resolvers/resolver.js'
dotenv.config()

const fastify = Fastify({
    logger: true
})

fastify.register(mercurius, {
  schema: typeDefs,
  resolvers,
  graphiql: true,
  path: "/graphql"
});

// Run the server!
const port = Number(process.env.PORT)
fastify.listen({ port: port,host: "0.0.0.0" }, function (err, address) {
    console.log(`Server is running at ${port}`)
    if (err) {
        fastify.log.error(err)
        process.exit(1)
    }
})