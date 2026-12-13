const Fastify = require('fastify')

const fastify = Fastify()

const goods = [
  { name: 'Пирог', price: 36, count: 1 },
  { name: 'Блин', price: 22, count: 0 },
  { name: 'Кисель', price: 15, count: 2 }
]

fastify.get('/goods', function (request, reply) {
  reply.send(goods)
})

fastify.get('/one', function (request, reply) {
  const i = Number(request.query.i)
  const item = goods[i]

  if (item === undefined) {
    reply.send({ phrase: 'Нет такого' })
  } else {
    reply.send(item)
  }
})

fastify.listen({ port: 3000, host: '127.0.0.1' }).then(function (address) {
  console.log(address)
}).catch(function (error) {
  console.log(error)
  process.exit(1)
})
