import React, { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import items from '../content/gallery.json'
import { useLang } from '../i18n/index.jsx'

export default function Gallery() {
  const { t } = useLang()
  const [open, setOpen] = useState(null)
  const go = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [])

  useEffect(() => {
    if (open === null) return
    const key = (e) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', key)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', key) }
  }, [open, go])

  return (
    <div className="wrap">
      <div className="ggrid">
        {items.map((g, i) => (
          <motion.button key={g.full} className="gitem" onClick={() => setOpen(i)} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.6, delay: (i % 5) * 0.05 }} aria-label={`${t('Open photo')} ${i + 1}`}>
            <img src={g.thumb} alt={g.alt} loading="lazy" width="150" height="150" />
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} role="dialog" aria-modal="true">
            <button className="lb-btn lb-x" aria-label={t('Close')} onClick={() => setOpen(null)}>×</button>
            <button className="lb-btn lb-l" aria-label={t('Previous')} onClick={(e) => { e.stopPropagation(); go(-1) }}>‹</button>
            <motion.img key={open} src={items[open].full} alt={items[open].alt} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }} onClick={(e) => e.stopPropagation()} />
            <button className="lb-btn lb-r" aria-label={t('Next')} onClick={(e) => { e.stopPropagation(); go(1) }}>›</button>
            <span className="lb-count num">{open + 1} / {items.length}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
