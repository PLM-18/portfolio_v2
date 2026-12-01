import { useEffect, useRef, useState } from 'react'
import { TAPES } from './room/tapes.js'

// Mock hobby photos. Set `src` to a real image path to replace the placeholder.
const HOBBIES = [
  { id: 1, label: 'Motorsport', emoji: '🏎️', hue: 8, x: 60, y: 70, r: -6 },
  { id: 2, label: 'Photography', emoji: '📷', hue: 210, x: 330, y: 40, r: 4 },
  { id: 3, label: 'Gaming', emoji: '🎮', hue: 270, x: 590, y: 90, r: -3 },
  { id: 4, label: 'Hiking', emoji: '🥾', hue: 130, x: 150, y: 330, r: 5 },
  { id: 5, label: 'Music', emoji: '🎧', hue: 330, x: 430, y: 300, r: -5 },
  { id: 6, label: 'Cooking', emoji: '🍳', hue: 40, x: 760, y: 340, r: 3 },
  { id: 7, label: 'Football', emoji: '⚽', hue: 95, x: 980, y: 120, r: -4 },
  { id: 8, label: 'Travel', emoji: '✈️', hue: 190, x: 1000, y: 380, r: 6 },
]

const pick = (o, ...keys) => { for (const k of keys) if (o?.[k] != null && o[k] !== '') return o[k] }
const names = list => (Array.isArray(list) ? list : []).map(s => (typeof s === 'string' ? s : pick(s, 'name', 'title', 'label'))).filter(Boolean)

function Osd({ label }) {
  const [s, setS] = useState(0)
  useEffect(() => { const id = setInterval(() => setS(v => v + 1), 1000); return () => clearInterval(id) }, [])
  const t = `0:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
  return <>
    <div className="osd osd-tl">PLAY ►</div>
    <div className="osd osd-tr">{label}</div>
    <div className="osd osd-bl">SP {t}</div>
  </>
}

function Idle() {
  return <div className="tv-idle">
    <div className="bars" aria-hidden="true">{['#d8d8d8', '#d8d800', '#00d8d8', '#00d800', '#d800d8', '#d80000', '#0000d8'].map(c => <i key={c} style={{ background: c }} />)}</div>
    <div className="idle-card"><b>PLAY ►</b><span>Click the TV to start</span></div>
  </div>
}

function Menu({ sel, setSel, onSelect }) {
  return <div className="tv-menu">
    <p className="menu-kicker">Philemon Muleya</p>
    <h2>Pick a tape</h2>
    <div className="tapes">
      {TAPES.map((t, i) => (
        <button key={t.id} className={`tape ${i === sel ? 'sel' : ''}`} style={{ '--tape': t.color }}
          onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} onClick={() => onSelect(t.id)}>
          <span className="reel l" /><span className="tape-label"><b>{t.label}</b><i>{t.sub}</i></span><span className="reel r" />
        </button>
      ))}
    </div>
    <p className="menu-hint">Arrow keys + Enter, or use the remote</p>
  </div>
}

function About({ data }) {
  const { profile = {}, skillCategories = [], education = [], certifications = [] } = data
  const bio = pick(profile, 'summary', 'about', 'bio', 'description', 'objective')
    ?? 'Aspiring software engineer who likes building things that are fast, accessible and a little bit fun.'
  return <div className="tv-page about">
    <h2>{pick(profile, 'name', 'fullName') ?? 'Philemon Muleya'}</h2>
    <p className="role">{pick(profile, 'title', 'role', 'headline') ?? 'Aspiring software engineer'} · {pick(profile, 'location') ?? 'Pretoria, South Africa'}</p>
    <p>{bio}</p>
    {skillCategories.length > 0 && <section><h3>Skills</h3>
      {skillCategories.map((c, i) => <div key={i} className="skill-row">
        <span>{pick(c, 'title', 'name', 'category', 'label')}</span>
        <ul className="chips">{names(pick(c, 'skills', 'items', 'technologies')).map(s => <li key={s}>{s}</li>)}</ul>
      </div>)}
    </section>}
    {education.length > 0 && <section><h3>Education</h3>
      {education.map((e, i) => <p key={i}><b>{pick(e, 'degree', 'qualification', 'title', 'name')}</b><br />{pick(e, 'institution', 'school', 'university')} {pick(e, 'period', 'years', 'year', 'date')}</p>)}
    </section>}
    {certifications.length > 0 && <section><h3>Certifications</h3>
      <ul className="chips">{certifications.map((c, i) => <li key={i}>{pick(c, 'name', 'title')}</li>)}</ul>
    </section>}
  </div>
}

function Projects({ data }) {
  const { projects = [] } = data
  return <div className="tv-page projects">
    <h2>Projects</h2>
    {projects.length === 0 && <p>No projects yet. Add some to portfolioData.</p>}
    {projects.map((p, i) => {
      const repo = pick(p, 'github', 'repo', 'githubUrl', 'repoUrl', 'source')
      const live = pick(p, 'live', 'demo', 'url', 'link', 'liveUrl', 'website')
      return <article key={i}>
        <h3>{pick(p, 'title', 'name')}</h3>
        <p>{pick(p, 'description', 'summary')}</p>
        <ul className="chips">{names(pick(p, 'technologies', 'tech', 'tags', 'stack')).map(s => <li key={s}>{s}</li>)}</ul>
        <div className="links">
          {repo && <a href={repo} target="_blank" rel="noreferrer">Code</a>}
          {live && <a href={live} target="_blank" rel="noreferrer">Live demo</a>}
        </div>
      </article>
    })}
  </div>
}

function Hobbies() {
  const [items, setItems] = useState(HOBBIES.map(h => ({ ...h, z: h.id })))
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const top = useRef(100)
  const root = useRef(null)
  const scale = () => (root.current ? root.current.getBoundingClientRect().width / root.current.offsetWidth : 1)

  function drag(e, apply) {
    e.preventDefault()
    const el = e.currentTarget
    el.setPointerCapture(e.pointerId)
    let lx = e.clientX, ly = e.clientY
    const move = ev => { const k = scale(); apply((ev.clientX - lx) / k, (ev.clientY - ly) / k); lx = ev.clientX; ly = ev.clientY }
    const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up) }
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
  }

  return <div ref={root} className="hobbies" onPointerDown={e => { if (e.target === e.currentTarget || e.target.classList.contains('board')) drag(e, (dx, dy) => setPan(p => ({ x: p.x + dx, y: p.y + dy }))) }}>
    <div className="board" style={{ transform: `translate(${pan.x}px, ${pan.y}px)`, backgroundPosition: `${pan.x}px ${pan.y}px` }}>
      {items.map(h => (
        <figure key={h.id} className="polaroid" style={{ left: h.x, top: h.y, zIndex: h.z, transform: `rotate(${h.r}deg)` }}
          onPointerDown={e => {
            e.stopPropagation()
            const z = ++top.current
            setItems(list => list.map(i => (i.id === h.id ? { ...i, z } : i)))
            drag(e, (dx, dy) => setItems(list => list.map(i => (i.id === h.id ? { ...i, x: i.x + dx, y: i.y + dy } : i))))
          }}>
          <div className="photo" style={{ '--h': h.hue }}>
            {h.src ? <img src={h.src} alt={h.label} draggable="false" /> : <span aria-hidden="true">{h.emoji}</span>}
          </div>
          <figcaption>{h.label}</figcaption>
        </figure>
      ))}
    </div>
    <p className="board-hint">Drag photos around · drag the background to pan</p>
  </div>
}

export default function TvScreen({ screen, sel, setSel, onSelect, data, scrollRef }) {
  const label = TAPES.find(t => t.id === screen)?.label.toUpperCase() ?? 'MENU'
  if (screen === 'idle') return <Idle />
  return <div className="tv-screen">
    <Osd label={label} />
    {screen === 'menu' && <Menu sel={sel} setSel={setSel} onSelect={onSelect} />}
    {screen === 'about' && <div className="tv-scroll" ref={scrollRef}><About data={data} /></div>}
    {screen === 'projects' && <div className="tv-scroll" ref={scrollRef}><Projects data={data} /></div>}
    {screen === 'hobbies' && <Hobbies />}
  </div>
}
