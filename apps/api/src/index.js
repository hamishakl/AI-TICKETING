import Fastify from 'fastify'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import 'dotenv-safe/config.js'

const app = Fastify({ logger: true })

await app.register(cors, { origin: process.env.WEB_URL })
await app.register(helmet)

// Health check
app.get('/health', async () => ({ status: 'ok' }))

// Register routes (Phase 3+)
// await app.register(import('./routes/tickets.js'))

await app.listen({ port: 4000, host: '0.0.0.0' })
console.log('API running on http://localhost:4000')