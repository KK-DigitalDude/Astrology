import React, { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import Nav from './Nav.jsx'
import { Wheel, Kundli, Sky, Reveal } from './Cosmos.jsx'
import { quickLinks, countries, WA_NUMBER } from '../data.js'
import { useLang, LANGS } from '../i18n/index.jsx'

const WA_TEXT = 'Hello, I came across your Sri Agathiya Siva Nadi website and would like to know more about Nadi astrology and how to book a reading. Could you please guide me?'
const Phone = ({ children }) => <span className="num">{children}</span>

export function LangSwitch() {
  const { lang, setLang } = useLang()
  return (
    <div className="langs" role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button key={l.code} type="button" lang={l.code} className={l.code === lang ? 'on' : ''} aria-pressed={l.code === lang} onClick={() => setLang(l.code)}>{l.native}</button>
      ))}
    </div>
  )
}

function Masthead() {
  const { t } = useLang()
  const { scrollY } = useScroll()
  const rot = useTransform(scrollY, [0, 1200], [0, 50])
  return (
    <header className="mast">
      <div className="topbar">
        <a href="tel:919443828187"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.6a1 1 0 01-.25 1z" /></svg> <Phone>+91 94438 28187</Phone></a>
        <a href="mailto:sriagathiyastrology@gmail.com"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm9 7.2L4.5 7v.1L12 12.4 19.5 7.1V7z" /></svg> sriagathiyastrology@gmail.com</a>
        <LangSwitch />
      </div>
      <motion.div className="wheel-bg" style={{ rotate: rot }}><Wheel className="wheel" /></motion.div>
      <div className="mast-in">
        <motion.div className="om" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }}>
          <span className="om-glyph" aria-hidden="true">உ</span>
          <span className="om-text">{t('OM NAMO NARAYANA')}</span>
          <span className="om-rule" aria-hidden="true"><i /></span>
        </motion.div>
        <div className="plates">
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.2, ease: 'easeOut' }}>
            <Link to="/" className="logo"><img src="/img/logo2.png" alt={t('Sivasamy Siva Nadi Astrology Center')} /></Link>
          </motion.div>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  const { t, lang, setLang } = useLang()
  return (
    <>
      <div className="tag">
        <Wheel className="tag-wheel" />
        <div className="wrap"><Reveal as="h3">{t('DESTINY IS NOT UNCHANGABLE ONE. IT IS CHANGEABLE!! NADI ASTROLOGY ONLY CAN DO IT!!')}</Reveal></div>
      </div>
      <footer>
        <Kundli className="kundli k3" />
        <div className="wrap fgrid">
          <div>
            <h3>{t('Quick Links')}</h3>
            <ul className="quick">
              {quickLinks.map((l) => <li key={l.label}><Link to={l.href}>{t(l.label)}</Link></li>)}
              {LANGS.filter((l) => l.code !== lang).map((l) => <li key={l.code}><button type="button" className="linkbtn" lang={l.code} onClick={() => { setLang(l.code); window.scrollTo({ top: 0 }) }}>{l.native}</button></li>)}
            </ul>
          </div>
          <div>
            <h3>{t('History Of Nadi Astrology')}</h3>
            <p>{t('Finding the very exact history of the nadi astrology is very difficult. Because,the period of writing can be know by us.the writing had been created thousand of years back,by the saint. By their enlightment and wisdom,they could know their future world. So, they wrote these writings it is the divine power.')}</p>
            <p>{t('How can we know the period? However, 300 years back, these bundles had arrived in this place by the blessings of god almighty.')}</p>
            <h3 className="h-sub">{t('Countries We Serve')}</h3>
            <ul className="countries">{countries.map((c) => <li key={c}>{t(c)}</li>)}</ul>
          </div>
          <div>
            <h3>{t('Contact Us')}</h3>
            <ul className="contact">
              <li><b>{t('Head Office')}</b><br />{t('Guruji A. Sivasamy,')}<br />{t('SRI AGASTHYA MAHASIVA SUKSHUMA NADI JYOTHIDA NILAYAM,')}<br />{t('18, Milladi Street, Vaitheshwareen Koil, Sirkali (Taluk), Nagai Dist')}<br />{t('Phone')} : <Phone>04364 279 463</Phone><br /><a href="https://goo.gl/maps/iYdwHjWuhNcux5j79" target="_blank" rel="noopener noreferrer">{t('Location')}</a></li>
              <li><b>{t('Branch Office')}</b><br />{t('Mrs.S.iswariya sivasamy M.Sc,')} {t('SRI AGASTHYA MAHASIVA SUKSHUMA NADI JYOTHIDA NILAYAM,')} {t("D.No.10/123, Vimala Nagar, 1st Cross Street, Near Domino's, Medavakkam. Chennai -")} <Phone>600 100</Phone> {t('Tamil Nadu')}<br />{t('Phone')} : <Phone>94438 28187</Phone><br /><a href="https://g.page/nadi-astrology-chennai?share" target="_blank" rel="noopener noreferrer">{t('Location')}</a></li>
              <li>{t('Email')} :<br />sriagathiyastrology@gmail.com</li>
              <li>{t('Mobile')} :<br /><Phone>(+91) 9443828187</Phone><br /><Phone>(+91) 74023 27303</Phone></li>
            </ul>
          </div>
        </div>
      </footer>
      <div className="copy">{t('Copyright @')} <Phone>2025</Phone> {t('Sri Agathiya Siva Nadi. All Rights Reserved. Powered by')} <a href="https://digital-dude.com/" target="_blank" rel="noopener noreferrer">Digital Dude</a></div>
    </>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const { t } = useLang()
  const waLink = 'https://api.whatsapp.com/send?phone=' + WA_NUMBER + '&text=' + encodeURIComponent(t(WA_TEXT))
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' }) }, [pathname])
  return (
    <>
      <Sky />
      <Masthead />
      <Nav />
      <a className="float wa" href={waLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><img src="/img/whatsapp.png" alt="" /></a>
      <a className="float ph" href="tel:919443828187" aria-label={t('Call')}><img src="/img/telephone.png" alt="" /></a>
      <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <Outlet />
      </motion.main>
      <Footer />
    </>
  )
}
