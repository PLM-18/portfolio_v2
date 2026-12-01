import { useCallback, useEffect, useRef, useState } from 'react'
import { createRoom } from '../createRoom.js'
import TvScreen from '../TvScreen.jsx'
import MusicPopup from '../MusicPopup.jsx'
import { TAPES } from './tapes.js'

const controllerUrl = import.meta.env.BASE_URL + 'models/xbox_elite.glb'
const Icon = ({ n }) => <span className="material-symbols-outlined" aria-hidden="true">{n}</span>

export default function Room({ sound, data }) {
  const mount = useRef(null), overlay = useRef(null), api = useRef(null), scroll = useRef(null), timers = useRef([])
  const [view, setView] = useState('room')
  const [screen, setScreen] = useState('idle')
  const [sel, setSel] = useState(0)
  const [glitch, setGlitch] = useState(false)
  const [day, setDay] = useState(false)
  const [lamp, setLamp] = useState(true)
  const [hover, setHover] = useState(null)
  const [toast, setToast] = useState(null)
  const [ready, setReady] = useState(false)
  const live = useRef({})

  const later = useCallback((fn, ms) => { timers.current.push(setTimeout(fn, ms)) }, [])

  const go = useCallback((next) => {
    sound.cue()
    setGlitch(true)
    later(() => setScreen(next), 320)
    later(() => setGlitch(false), 780)
  }, [sound, later])
  const enterTv = useCallback(() => {
    if (view === 'tv') return
    sound.cue(); setView('tv'); api.current?.setFocus(true)
    later(() => go('menu'), 650)
  }, [view, sound, later, go])
  const exitTv = useCallback(() => {
    setView('room'); api.current?.setFocus(false); setScreen('idle')
  }, [])
  const back = useCallback(() => { screen === 'menu' ? exitTv() : go('menu') }, [screen, exitTv, go])
  const pick = useCallback((id) => {
    if (['tv', 'tapes', 'remote', 'controller'].includes(id)) enterTv()
    else if (id === 'radio') sound.play()
    else if (id === 'globe') {
      api.current?.spinGlobe()
      setToast('Pretoria, South Africa · 25.75°S 28.19°E')
      later(() => setToast(null), 3800)
    } else if (id === 'lamp') setLamp(v => !v)
    else if (id === 'window') setDay(v => !v)
  }, [enterTv, sound, later])
  const press = useCallback((key) => {
    if (view !== 'tv') { if (key === 'ok') enterTv(); return }
    if (glitch) return
    if (screen === 'menu') {
      if (key === 'left' || key === 'up') setSel(s => (s + TAPES.length - 1) % TAPES.length)
      if (key === 'right' || key === 'down') setSel(s => (s + 1) % TAPES.length)
      if (key === 'ok') go(TAPES[sel].id)
      if (key === 'back') exitTv()
      return
    }
    if (key === 'back' || key === 'menu') go('menu')
    if (key === 'up') scroll.current?.scrollBy({ top: -120, behavior: 'smooth' })
    if (key === 'down') scroll.current?.scrollBy({ top: 120, behavior: 'smooth' })
  }, [view, enterTv, glitch, screen, setSel, sel, go, exitTv])
  useEffect(() => { live.current = { pick, press, back } }, [pick, press, back])

  useEffect(() => {
    const activeTimers = timers.current
    const r = createRoom({
      container: mount.current, overlay: overlay.current, controllerUrl,
      onPick: id => live.current.pick(id), onHover: setHover, onReady: () => setReady(true),
    })
    api.current = r
    return () => { r.dispose(); api.current = null; activeTimers.forEach(clearTimeout) }
  }, [])

  useEffect(() => { api.current?.setDay(day) }, [day])
  useEffect(() => { api.current?.setLamp(lamp) }, [lamp])
  useEffect(() => { api.current?.setPlaying(sound.playing) }, [sound.playing])

  useEffect(() => {
    const map = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', Enter: 'ok', Escape: 'back', Backspace: 'back', m: 'menu' }
    function onKey(e) {
      if (e.target.closest?.('input')) return
      const k = map[e.key]
      if (!k || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'Enter' && e.target.closest?.('button, a')) return
      e.preventDefault(); live.current.press(k)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const inTv = view === 'tv'
  return (
    <main className={`room3d ${day ? 'is-day' : ''} ${inTv ? 'in-tv' : ''}`}>
      <div ref={mount} className="room-canvas" />
      <div className={`room-curtain ${ready ? 'gone' : ''}`}><span>Loading room…</span></div>

      <div ref={overlay} className={`tv-overlay ${inTv ? 'live' : ''}`}>
        <div className={`tv-stage ${glitch ? 'glitching' : ''}`}>
          <div className="tv-picture">
            <TvScreen screen={screen} sel={sel} setSel={setSel} onSelect={go} data={data} scrollRef={scroll} />
          </div>
          <div className="tv-static" /><div className="tv-track" />
          <div className="tv-crt" />
        </div>
      </div>

      <header className="hud-top">
        <span className="hud-brand"><Icon n="stadia_controller" /> PHILEMON<b>.DEV</b></span>
        <div className="hud-actions">
          {inTv && <button onClick={exitTv}><Icon n="logout" /> Leave TV</button>}
          <button onClick={sound.play} aria-pressed={sound.playing}><Icon n={sound.playing ? 'volume_up' : 'radio'} /> {sound.playing ? 'Music on' : 'Radio'}</button>
          <button onClick={() => setDay(v => !v)} aria-pressed={day}><Icon n={day ? 'light_mode' : 'dark_mode'} /> {day ? 'Day' : 'Night'}</button>
        </div>
      </header>

      {!inTv && <p className="hud-hint">{hover ?? 'Click the TV to start · click the radio, globe, lamp or window'}</p>}
      {toast && <p className="hud-toast" role="status"><Icon n="location_on" /> {toast}</p>}

      {inTv && (
        <div className="remote" role="group" aria-label="TV remote">
          <button className="rb" onClick={() => press('back')} aria-label="Back"><Icon n="arrow_back" /></button>
          <div className="dpad">
            <button onClick={() => press('up')} aria-label="Up" className="u"><Icon n="keyboard_arrow_up" /></button>
            <button onClick={() => press('left')} aria-label="Left" className="l"><Icon n="keyboard_arrow_left" /></button>
            <button onClick={() => press('ok')} aria-label="OK" className="ok">OK</button>
            <button onClick={() => press('right')} aria-label="Right" className="r"><Icon n="keyboard_arrow_right" /></button>
            <button onClick={() => press('down')} aria-label="Down" className="d"><Icon n="keyboard_arrow_down" /></button>
          </div>
          <button className="rb" onClick={() => press('menu')} aria-label="Tape menu"><Icon n="video_library" /></button>
        </div>
      )}

      <MusicPopup sound={sound} />
    </main>
  )
}
