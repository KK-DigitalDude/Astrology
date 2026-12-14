import 'dotenv/config'

const list = (v) => (v || '').split(',').map((s) => s.trim().replace(/\/+$/, '')).filter(Boolean)

export const config = {
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGODB_URI || '',
  corsOrigins: list(process.env.CORS_ORIGINS || 'http://localhost:5173'),
  allowVercelPreviews: process.env.ALLOW_VERCEL_PREVIEWS === 'true',
  adminKey: process.env.ADMIN_KEY || '',
  isProd: process.env.NODE_ENV === 'production',
}
