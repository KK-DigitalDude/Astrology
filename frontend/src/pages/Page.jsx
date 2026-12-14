import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import pages from '../content/pages.json'
import { Wheel, Reveal } from '../components/Cosmos.jsx'
import MessageForm from '../components/MessageForm.jsx'
import Gallery from './Gallery.jsx'
import { useLang } from '../i18n/index.jsx'

const SLOT = '<!--SLOT:contact-form-->'

export function PageHero({ title }) {
  return (
    <div className="phero">
      <Wheel className="phero-wheel" />
      <div className="wrap">
        <Reveal as="h1" y={18}>{title}</Reveal>
        <div className="ornament" aria-hidden="true"><i /></div>
      </div>
    </div>
  )
}

export default function Page({ slug }) {
  const page = pages[slug]
  const { t, th, lang } = useLang()
  const navigate = useNavigate()
  const [slot, setSlot] = useState(null)

  useEffect(() => {
    document.title = `${t(page.title)} | ${t('Sri Agathiya Siva Nadi')}`
    setSlot(document.getElementById('slot-contact-form'))
  }, [page, slug, lang])

  // Links that pointed at the old site now stay inside this one.
  const onClick = (e) => {
    const a = e.target.closest('a[data-internal]')
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    navigate(a.getAttribute('href'))
  }

  const html = th(page.html.replace(SLOT, '<div id="slot-contact-form"></div>'))
  return (
    <>
      <PageHero title={t(page.title)} />
      <section className="inner">
        {slug === 'gallery' ? (
          <Gallery />
        ) : (
          <div className={'prose ' + (page.cls || '')} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
        )}
        {slot && createPortal(<MessageForm variant="contact" source="contact" />, slot)}
      </section>
    </>
  )
}
