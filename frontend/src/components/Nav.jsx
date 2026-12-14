import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { nav } from '../data.js'
import { useLang } from '../i18n/index.jsx'

export default function Nav() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(false)
  const [stuck, setStuck] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); setSub(false) }, [pathname])
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })

  useEffect(() => {
    const on = () => setStuck(window.scrollY > 160)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <nav className={'nav' + (stuck ? ' stuck' : '')}>
      <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>
        <b className="bars"><i /><i /><i /></b><em>{t('Menu')}</em>
      </button>
      <ul className={open ? 'open' : ''}>
        {nav.map((n) =>
          n.children ? (
            <li key={n.label} className="has" onMouseEnter={() => setSub(true)} onMouseLeave={() => setSub(false)}>
              <button className="navlink" aria-haspopup="true" aria-expanded={sub} onClick={() => setSub(!sub)}>
                {t(n.label)}<svg viewBox="0 0 10 6" width="9" height="6"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
              </button>
              <AnimatePresence>
                {sub && (
                  <motion.div className="sub" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.22 }}>
                    {n.children.map((c) => <Link key={c.label} to={c.href}>{t(c.label)}</Link>)}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ) : (
            <li key={n.label}><NavLink className={({ isActive }) => 'navlink' + (isActive ? ' on' : '')} to={n.href} end={n.end}>{t(n.label)}</NavLink></li>
          )
        )}
      </ul>
      <motion.span className="progress" style={{ scaleX: progress }} />
    </nav>
  )
}
