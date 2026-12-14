import { Router } from 'express'
import crypto from 'node:crypto'
import mongoose from 'mongoose'
import { config } from '../config.js'
import { Message } from '../models/Message.js'
import { dbReady } from '../db.js'

const router = Router()

// Admin endpoints stay switched off unless ADMIN_KEY is configured.
router.use((req, res, next) => {
  if (!config.adminKey) return res.status(404).json({ error: 'Not found' })
  const given = Buffer.from(String(req.get('x-admin-key') || ''))
  const want = Buffer.from(config.adminKey)
  if (given.length !== want.length || !crypto.timingSafeEqual(given, want)) return res.status(401).json({ error: 'Unauthorized' })
  if (!dbReady()) return res.status(503).json({ error: 'Database unavailable' })
  next()
})

router.get('/messages', async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1)
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20))
    const filter = req.query.unread === 'true' ? { read: false } : {}
    const [items, total] = await Promise.all([
      Message.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Message.countDocuments(filter),
    ])
    res.json({ page, limit, total, items })
  } catch (err) { next(err) }
})

const validId = (req, res, next) => (mongoose.isValidObjectId(req.params.id) ? next() : res.status(400).json({ error: 'Invalid id' }))

router.patch('/messages/:id/read', validId, async (req, res, next) => {
  try {
    const doc = await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true })
    doc ? res.json(doc) : res.status(404).json({ error: 'Not found' })
  } catch (err) { next(err) }
})

router.delete('/messages/:id', validId, async (req, res, next) => {
  try {
    const doc = await Message.findByIdAndDelete(req.params.id)
    doc ? res.json({ ok: true }) : res.status(404).json({ error: 'Not found' })
  } catch (err) { next(err) }
})

export default router
