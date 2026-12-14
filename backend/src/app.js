import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { config } from './config.js'
import { dbState } from './db.js'
import contactRoutes from './routes/contact.js'
import adminRoutes from './routes/admin.js'

export function createApp() {
  const app = express()
  app.set('trust proxy', 1) // Render sits behind a proxy; needed for correct client IPs / rate limits
  app.disable('x-powered-by')
  app.use(helmet())

  const vercelPreview = /^https:\/\/[a-z0-9-]+\.vercel\.app$/i
  app.use(
    cors({
      origin(origin, cb) {
        if (!origin) return cb(null, true) // curl, health checks, server-to-server
        const o = origin.replace(/\/+$/, '')
        if (config.corsOrigins.includes(o) || (config.allowVercelPreviews && vercelPreview.test(o))) return cb(null, true)
        cb(null, false)
      },
      methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'x-admin-key'],
      maxAge: 86400,
    })
  )
  app.use(express.json({ limit: '20kb' }))

  app.get('/', (_req, res) => res.json({ service: 'nadi-backend', ok: true }))
  app.get('/api/health', (_req, res) => res.json({ status: 'ok', db: dbState(), time: new Date().toISOString() }))
  app.use('/api/contact', contactRoutes)
  app.use('/api/admin', adminRoutes)

  app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }))

  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' })
    if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Request too large' })
    console.error('[error]', err)
    res.status(500).json({ error: 'Something went wrong on our side. Please try again.' })
  })
  return app
}
