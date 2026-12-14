import React, { useState } from 'react'
import { sendMessage } from '../lib/api.js'
import { Leaf } from './Cosmos.jsx'
import { WA_NUMBER } from '../data.js'
import { useLang } from '../i18n/index.jsx'

const empty = { name: '', email: '', phone: '', message: '', website: '' }

export default function MessageForm({ variant = 'home', source = 'home' }) {
  const { t } = useLang()
  const star = variant === 'contact' ? ' *' : ''
  const [f, setF] = useState(empty)
  const [state, setState] = useState({ s: 'idle', msg: '' })
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value })

  function submit(e) {
    e.preventDefault()
    // Open WhatsApp straight away (inside the click) so mobile browsers don't block it as a pop-up.
    const lines = [t("Hello, I'm {name}. I found you through your website.").replace('{name}', f.name.trim()), '', f.message.trim()]
    if (f.phone.trim()) lines.push('', `${t('Phone')}: ${f.phone.trim()}`)
    if (f.email.trim()) lines.push(`${t('Email')}: ${f.email.trim()}`)
    const url = `https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encodeURIComponent(lines.join('\n').trim())}`
    window.open(url, '_blank', 'noopener,noreferrer')

    // Keep a copy in the database too — never blocks or breaks the WhatsApp hand-off.
    if (!f.website) sendMessage({ ...f, source }).catch(() => {})
    setF(empty)
    setState({ s: 'ok', msg: t('Opening WhatsApp — just press send to deliver your message.') })
  }

  return (
    <form className={'form ' + variant} onSubmit={submit} noValidate={false}>
      <Leaf>
        <div className="fields">
          <input type="text" name="name" placeholder={t('Name') + star} aria-label={t('Name')} value={f.name} onChange={on('name')} required maxLength={120} autoComplete="name" />
          <input type="email" name="email" placeholder={(variant === 'contact' ? t('Email') : t('E-mail')) + star} aria-label={t('E-mail')} value={f.email} onChange={on('email')} required={variant === 'contact'} maxLength={200} autoComplete="email" />
          <input type="tel" name="phone" placeholder={t('Phone') + star} aria-label={t('Phone')} value={f.phone} onChange={on('phone')} required={variant === 'contact'} maxLength={30} autoComplete="tel" />
          <textarea name="message" placeholder={t('Message') + star} aria-label={t('Message')} value={f.message} onChange={on('message')} required maxLength={2000} />
          {/* honeypot: real visitors never see or fill this */}
          <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={on('website')} />
          <button className="btn" type="submit" ><span>{t('Send Message')}</span></button>
          <p className={'fstatus ' + state.s} role="status" aria-live="polite">
            {state.msg}
          </p>
        </div>
      </Leaf>
    </form>
  )
}
