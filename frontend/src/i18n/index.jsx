import React, { createContext, useCallback, useContext, useMemo, useState } from 'react'

// English is the source text. Every other language is a dictionary { 'English text': 'translation' }
// loaded on demand, so visitors only download the language they pick.
export const LANGS = [
  { code: 'en', native: 'English' },
  { code: 'ta', native: 'தமிழ்' },
  { code: 'te', native: 'తెలుగు' },
  { code: 'kn', native: 'ಕನ್ನಡ' },
  { code: 'hi', native: 'हिन्दी' },
]

const loaders = {
  ta: () => import('./ta.json'),
  te: () => import('./te.json'),
  kn: () => import('./kn.json'),
  hi: () => import('./hi.json'),
}
const KEY = 'nadi-lang'

export function storedLang() {
  try {
    const l = localStorage.getItem(KEY)
    return l && loaders[l] ? l : 'en'
  } catch { return 'en' }
}

export async function loadDict(lang) {
  return lang === 'en' ? null : (await loaders[lang]()).default
}

function applyLang(lang) {
  document.documentElement.lang = lang
}

const norm = (s) => s.replace(/\s+/g, ' ').trim()

// Translate the text nodes of an HTML string (inner-page content) using the dictionary.
function translateHtml(html, dict) {
  const doc = new DOMParser().parseFromString('<body>' + html, 'text/html')
  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) nodes.push(walker.currentNode)
  for (const n of nodes) {
    const key = norm(n.nodeValue)
    const hit = key && dict[key]
    if (hit) {
      const lead = /^\s/.test(n.nodeValue) ? ' ' : ''
      const trail = /\s$/.test(n.nodeValue) ? ' ' : ''
      n.nodeValue = lead + hit + trail
    }
  }
  return doc.body.innerHTML
}

const Ctx = createContext({ lang: 'en', t: (s) => s, th: (h) => h, setLang() {} })
export const useLang = () => useContext(Ctx)

export function LangProvider({ initial, children }) {
  const [state, setState] = useState(initial)

  const setLang = useCallback(async (lang) => {
    const dict = await loadDict(lang)
    applyLang(lang)
    try { localStorage.setItem(KEY, lang) } catch { /* private mode */ }
    setState({ lang, dict })
  }, [])

  const value = useMemo(() => {
    const { lang, dict } = state
    return {
      lang,
      setLang,
      t: (s) => (dict && dict[s]) || s,
      th: (html) => (dict ? translateHtml(html, dict) : html),
    }
  }, [state, setLang])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export async function bootLang() {
  const lang = storedLang()
  applyLang(lang)
  return { lang, dict: await loadDict(lang) }
}
