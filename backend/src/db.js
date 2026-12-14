import mongoose from 'mongoose'
import { config } from './config.js'

mongoose.set('strictQuery', true)
mongoose.set('bufferCommands', false) // fail fast instead of hanging when the DB is down

let retryTimer

export async function connectDB() {
  if (!config.mongoUri) {
    console.error('[db] MONGODB_URI is not set — the API will run but cannot save messages.')
    return
  }
  try {
    await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 10000 })
    console.log('[db] connected')
  } catch (err) {
    console.error('[db] connection failed:', err.message, '— retrying in 5s')
    clearTimeout(retryTimer)
    retryTimer = setTimeout(connectDB, 5000)
  }
}

export const dbState = () => ['disconnected', 'connected', 'connecting', 'disconnecting'][mongoose.connection.readyState] || 'unknown'
export const dbReady = () => mongoose.connection.readyState === 1
export const closeDB = () => { clearTimeout(retryTimer); return mongoose.disconnect() }
