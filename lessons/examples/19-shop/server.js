const Fastify = require('fastify')

const fastify = Fastify()

const goods = [
  { name: 'Пирог', price: 36, count: 1 },
  { name: 'Блин', price: 22, count: 0 },
  { name: 'Кисель', price: 15, count: 2 }
]

const cities = [
  { name: 'Псков' },
  { name: 'Тула' },
  { name: 'Омск' }
]

const cart = [0, 2]

function totalCost() {
  let total = 0

  for (let i = 0; i < goods.length; i++) {
    total = total + goods[i].price * goods[i].count
  }

  return total
}

function basket() {
  const items = []
  let total = 0

  for (let i = 0; i < cart.length; i++) {
    const item = goods[cart[i]]

    items.push({
      name: item.name,
      price: item.price
    })
    total = total + item.price
  }

  return {
    items: items,
    total: total
  }
}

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

fastify.get('/set', function (request, reply) {
  const i = Number(request.query.i)
  const item = goods[i]

  if (item === undefined) {
    reply.send({ phrase: 'Нет такого' })
  } else if (request.query.count === undefined) {
    reply.send({ phrase: 'Нет числа' })
  } else {
    item.count = Number(request.query.count)
    reply.send(item)
  }
})

fastify.get('/cities', function (request, reply) {
  reply.send(cities)
})

fastify.get('/city', function (request, reply) {
  const name = request.query.name

  if (name === undefined) {
    reply.send({ phrase: 'Нет имени' })
  } else {
    cities.push({ name: name })
    reply.send(cities)
  }
})

fastify.get('/total', function (request, reply) {
  reply.send({ total: totalCost() })
})

fastify.get('/cart', function (request, reply) {
  reply.send(basket())
})

fastify.get('/add', function (request, reply) {
  const i = Number(request.query.i)
  const item = goods[i]

  if (item === undefined) {
    reply.send({ phrase: 'Не беру' })
  } else {
    cart.push(i)
    reply.send(basket())
  }
})

fastify.listen({ port: 3000, host: '127.0.0.1' }).then(function (address) {
  console.log(address)
}).catch(function (error) {
  console.log(error)
  process.exit(1)
})
