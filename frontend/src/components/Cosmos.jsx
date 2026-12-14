import React, { useId, useMemo } from 'react'
import { motion } from 'framer-motion'

const SIGNS = '♈♉♊♋♌♍♎♏♐♑♒♓'
const PLANETS = ['☉', '☽', '♂', '☿', '♃', '♀', '♄', '☊', '☋']
const T = (s) => s + '︎' // force text glyph, never emoji

/* Rasi chakra with orbiting grahas */
export function Wheel({ className = '' }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i)
  return (
    <svg className={className} viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="200" cy="200" r="196" strokeWidth="1.4" />
      <circle cx="200" cy="200" r="186" strokeWidth=".6" />
      {ticks.map((i) => {
        const a = (i * 5 * Math.PI) / 180
        const len = i % 6 === 0 ? 9 : 4
        return <line key={i} strokeWidth=".7" x1={200 + Math.cos(a) * 186} y1={200 + Math.sin(a) * 186} x2={200 + Math.cos(a) * (186 - len)} y2={200 + Math.sin(a) * (186 - len)} />
      })}
      <circle cx="200" cy="200" r="150" strokeWidth=".8" />
      <circle cx="200" cy="200" r="104" strokeWidth=".8" strokeDasharray="2 5" />
      <circle cx="200" cy="200" r="62" strokeWidth=".8" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = ((i * 30 - 90) * Math.PI) / 180
        return <line key={i} strokeWidth=".7" x1={200 + Math.cos(a) * 62} y1={200 + Math.sin(a) * 62} x2={200 + Math.cos(a) * 186} y2={200 + Math.sin(a) * 186} />
      })}
      {/* 8-point star in the centre */}
      <path strokeWidth=".9" d="M200 150 L212 188 L250 200 L212 212 L200 250 L188 212 L150 200 L188 188 Z" />
      <path strokeWidth=".9" d="M200 165 L207 193 L235 200 L207 207 L200 235 L193 207 L165 200 L193 193 Z" transform="rotate(45 200 200)" />
      <g fill="currentColor" stroke="none" fontFamily="'Segoe UI Symbol','Noto Sans Symbols 2',serif" fontSize="17" textAnchor="middle" dominantBaseline="central">
        {SIGNS.split('').map((s, i) => {
          const a = ((i * 30 + 15 - 90) * Math.PI) / 180
          return <text key={i} x={200 + Math.cos(a) * 168} y={200 + Math.sin(a) * 168}>{T(s)}</text>
        })}
      </g>
      {/* orbiting planets */}
      {PLANETS.map((p, i) => {
        const r = 36 + i * 13.5
        const dur = 22 + i * 9
        return (
          <g key={p}>
            <circle cx="200" cy="200" r={r} strokeWidth=".3" opacity=".5" />
            <g>
              <animateTransform attributeName="transform" type="rotate" from={`${i * 40} 200 200`} to={`${i * 40 + (i % 2 ? -360 : 360)} 200 200`} dur={`${dur}s`} repeatCount="indefinite" />
              <circle cx={200 + r} cy="200" r="7.5" fill="#0f0820" stroke="currentColor" strokeWidth=".8" />
              <text x={200 + r} y="200.5" fill="currentColor" stroke="none" fontSize="9.5" textAnchor="middle" dominantBaseline="central" fontFamily="'Segoe UI Symbol','Noto Sans Symbols 2',serif">{T(p)}</text>
            </g>
          </g>
        )
      })}
    </svg>
  )
}

/* North-Indian style kundli chart */
export function Kundli({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <rect x="4" y="4" width="192" height="192" />
      <path d="M4 4 L196 196 M196 4 L4 196" />
      <path d="M100 4 L196 100 L100 196 L4 100 Z" />
      <circle cx="100" cy="100" r="3" fill="currentColor" />
    </svg>
  )
}

/* Eight phases of the moon as a divider */
export function MoonDivider() {
  const phases = [0, 0.25, 0.5, 0.75, 1, 0.75, 0.5, 0.25]
  return (
    <div className="moons" aria-hidden="true">
      <span className="moons-line" />
      <svg viewBox="0 0 330 30" width="330" height="30">
        <defs>
          {phases.map((_, i) => <clipPath key={i} id={'mc' + i}><circle cx={15 + i * 43.5} cy="15" r="9" /></clipPath>)}
        </defs>
        {phases.map((p, i) => {
          const cx = 15 + i * 43.5
          const off = i < 4 ? -p * 19 : p * 19 // dark disc slides away to reveal the lit side
          return (
            <g key={i}>
              <circle cx={cx} cy="15" r="9" fill="#e3b64f" />
              <g clipPath={`url(#mc${i})`}><circle cx={cx + off} cy="15" r="9.4" fill="#150a2a" /></g>
              <circle cx={cx} cy="15" r="10" fill="none" stroke="#e3b64f" strokeWidth=".8" />
            </g>
          )
        })}
      </svg>
      <span className="moons-line" />
    </div>
  )
}

/* Twinkling sky */
export function Sky() {
  const stars = useMemo(() => {
    let s = 7
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    return Array.from({ length: 90 }, () => ({ x: rnd() * 100, y: rnd() * 100, r: 0.6 + rnd() * 1.6, d: 2 + rnd() * 5, l: rnd() * 6, g: rnd() > 0.82 }))
  }, [])
  return (
    <div className="sky" aria-hidden="true">
      <div className="nebula" />
      {stars.map((t, i) => (
        <i key={i} className={t.g ? 'gold' : ''} style={{ left: t.x + '%', top: t.y + '%', width: t.r, height: t.r, animationDuration: t.d + 's', animationDelay: t.l + 's' }} />
      ))}
      <b className="shoot s1" /><b className="shoot s2" />
    </div>
  )
}

export function Reveal({ children, delay = 0, y = 36, className = '', as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }} {...rest}>
      {children}
    </M>
  )
}

export function SectionTitle({ children, h = 'h2', kicker }) {
  const H = h
  return (
    <Reveal className="sec-title">
      <div className="sec-star" aria-hidden="true">
        <svg viewBox="0 0 60 60" width="46" height="46"><g fill="none" stroke="#e3b64f" strokeWidth="1"><circle cx="30" cy="30" r="26" /><path d="M30 4v52M4 30h52M12 12l36 36M48 12L12 48" opacity=".6" /><rect x="17" y="17" width="26" height="26" transform="rotate(45 30 30)" fill="#b3122b" /></g></svg>
      </div>
      <H>{children}</H>
      <div className="ornament" aria-hidden="true"><i /></div>
    </Reveal>
  )
}

/* Palm-leaf (olai chuvadi) panel */
export function Leaf({ children, className = '', tilt = 0, ...rest }) {
  return (
    <div className={'leaf ' + className} style={{ '--tilt': tilt + 'deg' }} {...rest}>
      <span className="cord" aria-hidden="true" />
      <div className="in">{children}</div>
    </div>
  )
}

/* Hexagonal gold-framed portrait */
const HEX = '50,0 150,0 200,86.6 150,173.2 50,173.2 0,86.6'
export function HexPortrait({ src, alt, glyph }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className="hex" viewBox="-12 -12 224 214" role="img" aria-label={alt}>
      <defs>
        <linearGradient id={'g' + id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dc8d" /><stop offset=".45" stopColor="#8d6420" /><stop offset=".7" stopColor="#e3b64f" /><stop offset="1" stopColor="#fff1b8" />
        </linearGradient>
        <clipPath id={'c' + id}><polygon points={HEX} transform="translate(100 86.6) scale(.93) translate(-100 -86.6)" /></clipPath>
      </defs>
      <polygon className="hex-glow" points={HEX} transform="translate(100 86.6) scale(1.06) translate(-100 -86.6)" fill="none" stroke="#e3b64f" strokeWidth=".8" strokeDasharray="2 5" />
      <polygon points={HEX} fill={`url(#g${id})`} stroke="#0f0820" strokeWidth="3" />
      <g clipPath={`url(#c${id})`}>
        <rect width="200" height="173.2" fill="#0f0820" />
        <image href={src} x="-4" y="-4" width="208" height="181.2" preserveAspectRatio="xMidYMin slice" />
      </g>
      <polygon points={HEX} transform="translate(100 86.6) scale(.93) translate(-100 -86.6)" fill="none" stroke="#f6dc8d" strokeWidth="1.2" />
      {[[50, 0], [150, 0], [200, 86.6], [150, 173.2], [50, 173.2], [0, 86.6]].map(([x, y], i) => (
        <rect key={i} x={x - 4} y={y - 4} width="8" height="8" transform={`rotate(45 ${x} ${y})`} fill="#b3122b" stroke="#f6dc8d" strokeWidth="1" />
      ))}
      <g transform="translate(100 190)"><circle r="12" fill="#5a1224" stroke="#e3b64f" /><text textAnchor="middle" dominantBaseline="central" fill="#f6dc8d" fontSize="14" fontFamily="'Segoe UI Symbol','Noto Sans Symbols 2',serif">{glyph}&#xFE0E;</text></g>
    </svg>
  )
}
