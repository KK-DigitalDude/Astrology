import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { LangProvider, bootLang } from './i18n/index.jsx'
import './styles.css'

// Load the saved language first so the page never flashes English before switching.
bootLang().then((initial) => {
  createRoot(document.getElementById('root')).render(
    <LangProvider initial={initial}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </LangProvider>
  )
})
