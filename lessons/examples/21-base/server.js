const Fastify = require('fastify')
const { DatabaseSync } = require('node:sqlite')

const fastify = Fastify()
const database = new DatabaseSync('shop.db')

function readCart() {
  const places = database.prepare('SELECT good_id FROM cart ORDER BY position').all()
  const items = []
  let total = 0

  for (let i = 0; i < places.length; i++) {
    const item = database.prepare('SELECT name, price FROM goods WHERE id = ?').get(places[i].good_id)

    items.push(item)
    total = total + item.price
  }

  return {
    items: items,
    total: total
  }
}

function totalCost(goods) {
  let total = 0

  for (let i = 0; i < goods.length; i++) {
    total = total + goods[i].price * goods[i].count
  }

  return total
}

fastify.get('/goods', function (request, reply) {
  const rows = database.prepare('SELECT id, name, price, count FROM goods ORDER BY id').all()
  reply.send(rows)
})

fastify.get('/one', function (request, reply) {
  const i = Number(request.query.i)
  const item = database.prepare('SELECT id, name, price, count FROM goods WHERE id = ?').get(i)

  if (item === undefined) {
    reply.send({ phrase: 'Нет такого' })
  } else {
    reply.send(item)
  }
})

fastify.get('/set', function (request, reply) {
  const i = Number(request.query.i)
  const item = database.prepare('SELECT id, name, price, count FROM goods WHERE id = ?').get(i)

  if (item === undefined) {
    reply.send({ phrase: 'Нет такого' })
  } else if (request.query.count === undefined) {
    reply.send({ phrase: 'Нет числа' })
  } else {
    database.prepare('UPDATE goods SET count = ? WHERE id = ?').run(Number(request.query.count), i)
    const next = database.prepare('SELECT id, name, price, count FROM goods WHERE id = ?').get(i)
    reply.send(next)
  }
})

fastify.get('/cities', function (request, reply) {
  const rows = database.prepare('SELECT id, name FROM cities ORDER BY id').all()
  reply.send(rows)
})

fastify.get('/city', function (request, reply) {
  if (request.query.name === undefined) {
    reply.send({ phrase: 'Нет имени' })
  } else {
    database.prepare('INSERT INTO cities (name) VALUES (?)').run(request.query.name)
    const rows = database.prepare('SELECT id, name FROM cities ORDER BY id').all()
    reply.send(rows)
  }
})

fastify.get('/find', function (request, reply) {
  if (request.query.name === undefined) {
    reply.send({ phrase: 'Нет такого имени' })
  } else {
    const item = database.prepare('SELECT id, name, price, count FROM goods WHERE name = ?').get(request.query.name)

    if (item === undefined) {
      reply.send({ phrase: 'Нет такого имени' })
    } else {
      reply.send(item)
    }
  }
})

fastify.get('/total', function (request, reply) {
  const rows = database.prepare('SELECT price, count FROM goods').all()
  reply.send({ total: totalCost(rows) })
})

fastify.get('/cart', function (request, reply) {
  reply.send(readCart())
})

fastify.get('/add', function (request, reply) {
  const i = Number(request.query.i)
  const item = database.prepare('SELECT id, name, price, count FROM goods WHERE id = ?').get(i)

  if (item === undefined) {
    reply.send({ phrase: 'Не беру' })
  } else {
    database.prepare('INSERT INTO cart (good_id) VALUES (?)').run(i)
    reply.send(readCart())
  }
})

fastify.get('/new', function (request, reply) {
  if (request.query.name === undefined) {
    reply.send({ phrase: 'Нет названия' })
  } else {
    database.prepare('INSERT INTO goods (name, price, count) VALUES (?, ?, ?)').run(
      request.query.name,
      Number(request.query.price),
      Number(request.query.count)
    )
    const rows = database.prepare('SELECT id, name, price, count FROM goods ORDER BY id').all()
    reply.send(rows)
  }
})

fastify.listen({ port: 3000, host: '127.0.0.1' }).then(function (address) {
  console.log(address)
}).catch(function (error) {
  console.log(error)
  process.exit(1)
})
