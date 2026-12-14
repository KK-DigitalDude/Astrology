import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { services } from '../data.js'
import { useLang } from '../i18n/index.jsx'

const MLink = motion.create(Link)
const T = (s) => s + '\uFE0E'

export default function Services() {
  const { t } = useLang()
  return (
    <div className="svcs">
      {services.map((s, i) => (
        <MLink
          key={s.title}
          to={s.href}
          className="scard"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: (i % 4) * 0.09, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <span className="sframe">
            <span className="sphoto"><img src={s.img} alt="" loading="lazy" /><span className="snum num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span></span>
            <span className="sbody">
              <h3>{t(s.title)}</h3>
              <span className="cta">{t('Read more')}<svg viewBox="0 0 24 10" width="24" height="10" aria-hidden="true"><path d="M0 5h22M18 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg></span>
            </span>
          </span>
        </MLink>
      ))}
    </div>
  )
}
