import mongoose from 'mongoose'

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, trim: true, lowercase: true, maxlength: 200, default: '' },
    phone: { type: String, trim: true, maxlength: 30, default: '' },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    source: { type: String, enum: ['home', 'contact'], default: 'home' },
    read: { type: Boolean, default: false },
    ip: { type: String, default: '' },
    userAgent: { type: String, default: '', maxlength: 300 },
  },
  { timestamps: true }
)
messageSchema.index({ createdAt: -1 })

export const Message = mongoose.model('Message', messageSchema)
