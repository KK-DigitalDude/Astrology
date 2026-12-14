import React, { useEffect, useRef } from 'react'
import { visitors } from '../data.js'

const SIGNS = '♈♉♊♋♌♍♎♏♐♑♒♓'
const SPEED = 38 // px per second of idle drift

/*
  Endless, draggable strip. Drag (mouse or finger) in either direction, flick to throw it;
  it keeps drifting on its own and loops forever. Hover / touch pauses the drift.
*/
export default function Visitors() {
  const view = useRef(null)
  const track = useRef(null)
  const half = useRef(null)
  const s = useRef({ x: 0, vel: 0, dir: -1, down: false, hover: false, lastX: 0, lastT: 0, w: 1, moved: 0 })

  useEffect(() => {
    const st = s.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const measure = () => { st.w = half.current.offsetWidth || 1 }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(half.current)
    let raf, last = performance.now(), visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 })
    io.observe(view.current)

    const loop = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000)
      last = t
      if (visible) {
        if (!st.down) {
          if (Math.abs(st.vel) > 6) { st.x += st.vel * dt; st.vel *= Math.pow(0.06, dt) }
          else { st.vel = 0; if (!reduce && !st.hover) st.x += st.dir * SPEED * dt }
        }
        while (st.x <= -st.w) st.x += st.w
        while (st.x > 0) st.x -= st.w
        track.current.style.transform = `translate3d(${st.x}px,0,0)`
        const tilt = Math.max(-5, Math.min(5, st.vel / 220))
        track.current.style.setProperty('--tilt', tilt.toFixed(2) + 'deg')
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [])

  const down = (e) => {
    const st = s.current
    if (e.pointerType === 'mouse' && e.button !== 0) return
    st.down = true; st.vel = 0; st.moved = 0
    st.lastX = e.clientX; st.lastT = performance.now()
    view.current.setPointerCapture(e.pointerId)
    view.current.classList.add('grabbing')
  }
  const move = (e) => {
    const st = s.current
    if (!st.down) return
    const now = performance.now()
    const dx = e.clientX - st.lastX
    st.x += dx
    st.moved += Math.abs(dx)
    const dt = Math.max(1, now - st.lastT) / 1000
    st.vel = st.vel * 0.6 + (dx / dt) * 0.4 // smoothed release velocity
    st.lastX = e.clientX; st.lastT = now
  }
  const up = (e) => {
    const st = s.current
    if (!st.down) return
    st.down = false
    if (performance.now() - st.lastT > 90) st.vel = 0 // held still before release
    if (Math.abs(st.vel) > 60) st.dir = st.vel > 0 ? 1 : -1 // keep drifting the way it was thrown
    st.vel = Math.max(-2600, Math.min(2600, st.vel))
    view.current.classList.remove('grabbing')
    try { view.current.releasePointerCapture(e.pointerId) } catch { /* already released */ }
  }
  const nudge = (d) => { const st = s.current; st.dir = d; st.vel = d * 900 }

  const group = (hidden) => (
    <div className="vgroup" ref={hidden ? null : half} aria-hidden={hidden || undefined}>
      {visitors.map((v, i) => (
        <figure key={v.img} className="vcard">
          <div className="vframe">
            <span className="vglyph" aria-hidden="true">{SIGNS[i % 12]}&#xFE0E;</span>
            <div className="vphoto"><img src={v.img} alt={hidden ? '' : v.name} loading="lazy" draggable={false} /></div>
            <figcaption>{v.name}</figcaption>
          </div>
        </figure>
      ))}
    </div>
  )

  return (
    <div className="vwrap">
      <div
        className="vview"
        ref={view}
        tabIndex={0}
        role="region"
        aria-label="Our visitors — drag to move"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') s.current.hover = true }}
        onPointerLeave={() => { s.current.hover = false }}
        onKeyDown={(e) => { if (e.key === 'ArrowLeft') nudge(1); if (e.key === 'ArrowRight') nudge(-1) }}
      >
        <div className="vtrack" ref={track}>
          {group(false)}
          {group(true)}
        </div>
      </div>
      <div className="vctrl">
        <button aria-label="Move cards right" onClick={() => nudge(1)}><span>‹</span></button>
        <span className="vhint" aria-hidden="true"><svg viewBox="0 0 64 20" width="64" height="20"><path d="M2 10h60M10 3L2 10l8 7M54 3l8 7-8 7" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></span>
        <button aria-label="Move cards left" onClick={() => nudge(-1)}><span>›</span></button>
      </div>
    </div>
  )
}
