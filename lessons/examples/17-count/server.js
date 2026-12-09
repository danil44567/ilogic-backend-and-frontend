const Fastify = require('fastify')

const fastify = Fastify()

function count(a, b, action) {
  if (action === 'plus') {
    return a + b
  } else if (action === 'minus') {
    return a - b
  } else if (action === 'multiply') {
    return a * b
  } else if (action === 'divide') {
    if (b === 0) {
      return
    }
    return a / b
  }
}

fastify.get('/count', function (request, reply) {
  const a = Number(request.query.a)
  const b = Number(request.query.b)
  const result = count(a, b, request.query.action)

  if (result === undefined) {
    reply.send({ phrase: 'Не считаю' })
  } else {
    reply.send({ result: result })
  }
})

fastify.listen({ port: 3000, host: '127.0.0.1' }).then(function (address) {
  console.log(address)
}).catch(function (error) {
  console.log(error)
  process.exit(1)
})
