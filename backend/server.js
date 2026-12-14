import { createApp } from './src/app.js'
import { config } from './src/config.js'
import { connectDB, closeDB } from './src/db.js'

const app = createApp()

// Bind 0.0.0.0 and the injected PORT so Render can route traffic to us.
const server = app.listen(config.port, '0.0.0.0', () => console.log(`[server] listening on :${config.port}`))
connectDB()

const shutdown = (sig) => {
  console.log(`[server] ${sig} received, shutting down`)
  server.close(async () => { await closeDB(); process.exit(0) })
  setTimeout(() => process.exit(1), 10000).unref()
}
process.on('SIGTERM', () => shutdown('SIGTERM'))
process.on('SIGINT', () => shutdown('SIGINT'))
