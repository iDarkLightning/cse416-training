import { Hono } from 'hono'
import { Log } from './db'

export const app = new Hono().basePath('/api')

app.get('/logs', async (ctx) => {
  const logs = await Log.find().then((result) =>
    result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
  )

  return ctx.json(logs)
})

app.get('/:query', async (ctx) => {
  await Log.insertOne({
    query: ctx.req.param('query'),
  })

  return ctx.json({
    message: `Responding from the backend t query: [${ctx.req.param('query')}]!`,
    time: new Date().toISOString(),
  })
})
