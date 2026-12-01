import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import * as m from './models.js'

const LABELS = {
  tv: 'TV · start here', tapes: 'VHS tapes', remote: 'Remote', controller: 'Controller',
  radio: 'Radio · play music', globe: 'Globe · where I live', lamp: 'Lamp · on / off', window: 'Window · day / night',
}
const HOVER_SCALE = new Set(['radio', 'globe', 'remote', 'tapes', 'controller'])
const NIGHT_SUN = new THREE.Color(0x8fb4ff), DAY_SUN = new THREE.Color(0xfff0cf)

export function createRoom({ container, overlay, controllerUrl, onPick, onHover, onReady }) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0b1112)
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  container.appendChild(renderer.domElement)
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60)

  /* ----- world ----- */
  scene.add(m.buildShell(), m.buildWindow(), m.buildPoster(), m.buildStringLights(), m.buildDesk(), m.buildChair(), m.buildShelf(), m.buildPlant())
  const skyNight = m.buildSky(false), skyDay = m.buildSky(true)
  scene.add(skyNight, skyDay)

  const tv = m.buildTV(); tv.position.set(0.45, 0.8, -2.45)
  const radio = m.buildRadio(); radio.position.set(-1.35, 0.8, -2.4); radio.rotation.y = 0.12
  const globe = m.buildGlobe(); globe.position.set(2.85, 0.8, -2.35)
  const lamp = m.buildLamp(), remote = m.buildRemote(), tapes = m.buildTapes()
  scene.add(tv, radio, globe, lamp, remote, tapes)
  const win = scene.children.find(o => o.userData.id === 'window')
  const interactive = [tv, radio, globe, lamp, remote, tapes, win]

  new GLTFLoader().load(controllerUrl, gltf => {
    const c = m.fitController(gltf.scene)
    scene.add(c); interactive.push(c)
  }, undefined, () => {})

  /* ----- lights ----- */
  const hemi = new THREE.HemisphereLight(0x9bb8ff, 0x2a1d14, 0.4); scene.add(hemi)
  const sun = new THREE.DirectionalLight(0x8fb4ff, 1.2)
  sun.position.set(-5.5, 5, -10); sun.target.position.set(-1.5, 0.3, 0)
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 0.5, far: 30 })
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03
  scene.add(sun, sun.target)
  const lampLight = new THREE.PointLight(0xffb36b, 10, 10, 2); lampLight.position.set(4.0, 2.0, -2.2); scene.add(lampLight)
  const tvLight = new THREE.PointLight(0x8dffc0, 3, 4.5, 2); tvLight.position.set(0.3, 1.5, -1.3); scene.add(tvLight)
  const fill = new THREE.PointLight(0xffd29a, 3, 8, 2); fill.position.set(0, 3.5, -1.8); scene.add(fill)

  /* ----- state ----- */
  const state = { focus: false, day: false, lamp: true, playing: false }
  const mouse = { x: 0, y: 0 }
  const lookNow = new THREE.Vector3(0, 1.45, -2), look = new THREE.Vector3()
  const screen = tv.userData.screen, [SW, SH] = tv.userData.size
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => new THREE.Vector3((x * SW) / 2, (y * SH) / 2, 0))
  const tmp = new THREE.Vector3()
  let W = 1, H = 1, hovered = null, globeHold = 0, globeTarget = null, raf = 0
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

  function size() {
    W = container.clientWidth || 1; H = container.clientHeight || 1
    renderer.setSize(W, H); camera.aspect = W / H
    camera.fov = W / H < 1 ? 62 : 42
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(size); ro.observe(container); size()

  function frame() {
    const aspect = W / H
    if (state.focus) {
      screen.getWorldPosition(tmp)
      const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
      const d = Math.max(SH / 0.68 / (2 * t), SW / 0.8 / (2 * t * aspect)) + 0.05
      look.copy(tmp)
      return { pos: new THREE.Vector3(tmp.x + mouse.x * 0.05, tmp.y + 0.02 - mouse.y * 0.03, tmp.z + d), look }
    }
    const z = 5.4 + Math.max(0, 1.5 - aspect) * 4.5
    look.set(0.1 + mouse.x * 0.25, 1.45, -2)
    return { pos: new THREE.Vector3(mouse.x * 0.5, 1.85 - mouse.y * 0.2, z), look }
  }

  function projectScreen() {
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9
    corners.forEach(c => {
      tmp.copy(c); screen.localToWorld(tmp); tmp.project(camera)
      const x = ((tmp.x + 1) / 2) * W, y = ((1 - tmp.y) / 2) * H
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y)
    })
    const w = maxX - minX, cx = (minX + maxX) / 2, cy = (minY + maxY) / 2
    const s = overlay.style
    s.width = w + 'px'; s.height = w * 0.75 + 'px'
    s.transform = `translate(${cx - w / 2}px, ${cy - w * 0.375}px)`
    s.setProperty('--k', w / 800)
  }

  const clock = new THREE.Clock()
  let first = true
  function loop() {
    raf = requestAnimationFrame(loop)
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime
    const k = 1 - Math.exp(-dt * (reduce ? 20 : 3.5)), kc = 1 - Math.exp(-dt * (reduce ? 20 : 2.6))

    const target = frame()
    camera.position.lerp(target.pos, kc)
    lookNow.lerp(target.look, kc)
    camera.lookAt(lookNow)
    camera.updateMatrixWorld()

    hemi.intensity += ((state.day ? 1.0 : 0.4) - hemi.intensity) * k
    sun.intensity += ((state.day ? 3.2 : 1.2) - sun.intensity) * k
    sun.color.lerp(state.day ? DAY_SUN : NIGHT_SUN, k)
    lampLight.intensity += ((state.lamp ? 10 : 0) - lampLight.intensity) * k
    lamp.userData.shade.emissiveIntensity = (lampLight.intensity / 10) * 1.6
    skyDay.material.opacity += ((state.day ? 1 : 0) - skyDay.material.opacity) * k
    tvLight.intensity = 2.6 + Math.sin(t * 9) * 0.15 + (state.focus ? 1.2 : 0)

    const sp = radio.userData.speakers
    sp.forEach((s, i) => s.scale.setScalar(1 + (state.playing ? 0.05 * Math.abs(Math.sin(t * 9 + i * 1.3)) : 0)))
    radio.userData.led.emissiveIntensity = state.playing ? 2.2 : 0.1

    const spin = globe.userData.spin
    if (globeTarget !== null) {
      let diff = globeTarget - spin.rotation.y
      diff = Math.atan2(Math.sin(diff), Math.cos(diff))
      spin.rotation.y += diff * Math.min(1, dt * 4)
      globeHold -= dt
      if (globeHold <= 0) globeTarget = null
    } else spin.rotation.y += dt * 0.25
    const ph = (t * 1.2) % 1, ring = globe.userData.ring
    ring.scale.setScalar(1 + ph * 1.8); ring.material.opacity = 1 - ph

    interactive.forEach(o => {
      if (!HOVER_SCALE.has(o.userData.id)) return
      const base = o.userData.base ?? 1
      o.scale.setScalar(THREE.MathUtils.lerp(o.scale.x, hovered === o ? base * 1.05 : base, k))
    })

    projectScreen()
    renderer.render(scene, camera)
    if (first) { first = false; onReady?.() }
  }
  loop()

  /* ----- picking ----- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2()
  function pick(e) {
    const r = renderer.domElement.getBoundingClientRect()
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(ndc, camera)
    for (const h of ray.intersectObjects(interactive, true)) {
      let o = h.object
      while (o) { if (o.userData.id) return o; o = o.parent }
    }
    return null
  }
  let down = null
  const el = renderer.domElement
  const move = e => {
    const r = el.getBoundingClientRect()
    mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1; mouse.y = ((e.clientY - r.top) / r.height) * 2 - 1
    const o = pick(e)
    if (o !== hovered) { hovered = o; el.style.cursor = o ? 'pointer' : 'default'; onHover?.(o ? LABELS[o.userData.id] : null) }
  }
  const pd = e => { down = { x: e.clientX, y: e.clientY } }
  const pu = e => {
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6) { const o = pick(e); if (o) onPick?.(o.userData.id) }
    down = null
  }
  el.addEventListener('pointermove', move); el.addEventListener('pointerdown', pd); el.addEventListener('pointerup', pu)

  return {
    setFocus: v => { state.focus = v },
    setDay: v => { state.day = v },
    setLamp: v => { state.lamp = v },
    setPlaying: v => { state.playing = v },
    spinGlobe() { globeTarget = globe.userData.faceAngle; globeHold = 3.5 },
    dispose() {
      cancelAnimationFrame(raf); ro.disconnect()
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', pd); el.removeEventListener('pointerup', pu)
      scene.traverse(o => { o.geometry?.dispose(); const mt = o.material; (Array.isArray(mt) ? mt : mt ? [mt] : []).forEach(x => { x.map?.dispose(); x.dispose() }) })
      renderer.dispose(); el.remove()
    },
  }
}
