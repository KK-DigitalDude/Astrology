import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { Message } from '../models/Message.js'
import { dbReady } from '../db.js'

const router = Router()

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many messages sent. Please try again in a few minutes.' },
})

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\d][\d\s().+-]{5,24}$/
const str = (v) => (typeof v === 'string' ? v.trim() : '')

router.post('/', limiter, async (req, res, next) => {
  try {
    const b = req.body || {}

    // Honeypot: bots fill the hidden "website" field. Pretend success, save nothing.
    if (str(b.website)) return res.status(201).json({ ok: true })

    const data = { name: str(b.name), email: str(b.email), phone: str(b.phone), message: str(b.message) }
    const source = b.source === 'contact' ? 'contact' : 'home'

    if (data.name.length < 2 || data.name.length > 120) return res.status(400).json({ error: 'Please enter your name.' })
    if (data.email && !EMAIL.test(data.email)) return res.status(400).json({ error: 'Please enter a valid email address.' })
    if (data.phone && !PHONE.test(data.phone)) return res.status(400).json({ error: 'Please enter a valid phone number.' })
    if (!data.email && !data.phone) return res.status(400).json({ error: 'Please give an email address or a phone number so we can reach you.' })
    if (data.message.length < 5 || data.message.length > 2000) return res.status(400).json({ error: 'Please write a message (5–2000 characters).' })

    if (!dbReady()) return res.status(503).json({ error: 'We could not save your message right now. Please try again shortly or call us.' })

    const doc = await Message.create({ ...data, source, ip: req.ip || '', userAgent: str(req.get('user-agent')).slice(0, 300) })
    res.status(201).json({ ok: true, id: doc._id })
  } catch (err) {
    next(err)
  }
})

export default router
