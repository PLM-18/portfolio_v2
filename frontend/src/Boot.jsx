import { useEffect, useRef, useState } from 'react'

const controller = import.meta.env.BASE_URL + 'models/xbox_elite.glb'
const minimumLoadTime = 1600
const maximumLoadTime = 6500
// Center of the A glyph on the controller in glTF scene coordinates.
const aButtonPosition = '4.188m 0.322m 1.538m'

function Symbol({ name }) {
  return <span className="material-symbols-outlined" aria-hidden="true">{name}</span>
}

export default function Boot({ phase, setPhase, sound, onDone }) {
  const model = useRef(null)
  const prompt = useRef(null)
  const pressTimer = useRef(null)
  const hotspotPointer = useRef(null)
  const [modelReady, setModelReady] = useState(false)

  useEffect(() => {
    const node = model.current
    const started = performance.now()
    let advanceTimer
    function finish() {
      if (advanceTimer !== undefined) return
      const remaining = Math.max(0, minimumLoadTime - (performance.now() - started))
      advanceTimer = setTimeout(() => setPhase(p => (p === 'loading' ? 'controller' : p)), remaining)
    }
    function loaded() { setModelReady(true); finish() }
    node.addEventListener('load', loaded)
    node.addEventListener('error', finish)
    if (node.loaded) loaded()
    const deadline = setTimeout(finish, maximumLoadTime)
    return () => {
      clearTimeout(deadline); clearTimeout(advanceTimer); clearTimeout(pressTimer.current)
      node.removeEventListener('load', loaded); node.removeEventListener('error', finish)
    }
  }, [setPhase])

  useEffect(() => {
    if (phase === 'controller') prompt.current?.focus({ preventScroll: true })
  }, [phase])

  async function powerOn() {
    if (phase !== 'controller' || pressTimer.current !== null) return
    await sound.unlock()
    sound.cue()
    setPhase('pressing')
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 560
    pressTimer.current = setTimeout(() => { pressTimer.current = null; onDone() }, duration)
  }

  useEffect(() => {
    if (phase !== 'controller') return
    function pressA(event) {
      if (event.key.toLowerCase() === 'a' && !event.altKey && !event.ctrlKey && !event.metaKey && !event.repeat) prompt.current?.click()
    }
    window.addEventListener('keydown', pressA)
    return () => window.removeEventListener('keydown', pressA)
  }, [phase])

  return (
    <section className={`boot-scene boot-${phase}`} aria-label="Controller boot sequence">
      <div className="boot-grid" aria-hidden="true" />
      <div className="boot-ring" aria-hidden="true" />
      <div className="boot-brand"><Symbol name="stadia_controller" /> PHILEMON<span>.DEV</span></div>
      <div className={`floating-controller ${modelReady ? 'model-ready' : ''}`}>
        <model-viewer ref={model} aria-label="Xbox Elite controller. Drag to rotate." tabindex="-1" src={controller} loading="eager"
          camera-controls={phase === 'controller' ? '' : undefined} disable-zoom disable-pan touch-action="pan-y"
          interaction-prompt="none" camera-orbit="0deg 87deg auto" field-of-view="33deg"
          environment-image="neutral" exposure="1.45">
          <button slot="hotspot-a-button" data-position={aButtonPosition} data-normal="0 0 1" data-visibility-attribute="visible"
            className="controller-hotspot" aria-label="Press the controller A button" disabled={phase !== 'controller'}
            onPointerDown={e => { hotspotPointer.current = { x: e.clientX, y: e.clientY, dragged: false } }}
            onPointerMove={e => {
              const p = hotspotPointer.current
              if (p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 6) p.dragged = true
            }}
            onClick={e => {
              const dragged = hotspotPointer.current?.dragged
              hotspotPointer.current = null
              if (!e.detail || !dragged) powerOn()
            }}
          />
        </model-viewer>
        <span className="boot-fallback" aria-hidden="true"><Symbol name="sports_esports" /></span>
      </div>
      {phase === 'loading' ? (
        <div className="boot-status" role="status">
          <h1>Loading the setup</h1>
          <progress aria-label="Loading controller model" />
        </div>
      ) : (
        <div className="boot-status">
          <h1>Power on</h1>
          <p>{modelReady ? 'Drag to rotate. Select the highlighted A button or press A to enter the room.' : 'Press A to enter the room.'}</p>
          <button ref={prompt} className="power-key" disabled={phase === 'pressing'} onClick={powerOn}>
            <span className="a-key" aria-hidden="true">A</span> Press A
          </button>
        </div>
      )}
    </section>
  )
}
