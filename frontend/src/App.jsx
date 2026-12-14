import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Page, { PageHero } from './pages/Page.jsx'
import pages from './content/pages.json'

function NotFound() {
  return (
    <>
      <PageHero title="Page not found" />
      <section className="inner"><div className="wrap" style={{ textAlign: 'center' }}><Link className="btn" to="/"><span>Back to Home</span></Link></div></section>
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {Object.keys(pages).map((slug) => <Route key={slug} path={slug} element={<Page slug={slug} />} />)}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
