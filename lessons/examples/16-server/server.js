const Fastify = require('fastify')

const fastify = Fastify()

fastify.get('/', function (request, reply) {
  reply.send({ hello: 'мир' })
})

fastify.listen({ port: 3000, host: '127.0.0.1' }).then(function (address) {
  console.log(address)
}).catch(function (error) {
  console.log(error)
  process.exit(1)
})
