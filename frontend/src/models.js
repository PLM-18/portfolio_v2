import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import * as tex from './textures.js'

const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.65, metalness: 0, ...o })
const RB = (w, h, d, r = 0.03) => new RoundedBoxGeometry(w, h, d, 3, r)
const cyl = (rt, rb, h, s = 28) => new THREE.CylinderGeometry(rt, rb, h, s)
function add(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat)
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz)
  m.castShadow = true; m.receiveShadow = true
  parent.add(m)
  return m
}
const tag = (g, id) => { g.userData.id = id; return g }

/* ---------- room shell, window, poster, rug, string lights ---------- */
export function buildShell() {
  const g = new THREE.Group()
  const wall = M(0x3f6661, { roughness: 0.92 })
  const trim = M(0xe8e1cf, { roughness: 0.7 })
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 9), M(0xffffff, { map: tex.wood(), roughness: 0.5 }))
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 1.5); floor.receiveShadow = true
  g.add(floor)
  const seg = (x0, x1, y0, y1) => add(g, new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.2), wall, (x0 + x1) / 2, (y0 + y1) / 2, -3.1)
  seg(-4.7, -3.9, 0, 4.2); seg(-2.1, 4.7, 0, 4.2); seg(-3.9, -2.1, 0, 1.2); seg(-3.9, -2.1, 3.0, 4.2)
  add(g, new THREE.BoxGeometry(0.2, 4.2, 9), wall, -4.6, 2.1, 1.5)
  add(g, new THREE.BoxGeometry(0.2, 4.2, 9), wall, 4.6, 2.1, 1.5)
  add(g, new THREE.BoxGeometry(9.4, 0.2, 9), M(0x20302e), 0, 4.2, 1.5)
  add(g, new THREE.BoxGeometry(9, 0.14, 0.05), trim, 0, 0.07, -2.975)
  add(g, new THREE.BoxGeometry(0.05, 0.14, 9), trim, -4.475, 0.07, 1.5)
  add(g, new THREE.BoxGeometry(0.05, 0.14, 9), trim, 4.475, 0.07, 1.5)
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3), M(0xffffff, { map: tex.rug(), roughness: 1 }))
  rug.rotation.x = -Math.PI / 2; rug.position.set(0.3, 0.008, 0.2); rug.receiveShadow = true
  g.add(rug)
  return g
}

export function buildWindow() {
  const g = tag(new THREE.Group(), 'window')
  g.position.set(-3, 2.1, -3)
  const frame = M(0xe9e4d6, { roughness: 0.5 })
  add(g, new THREE.BoxGeometry(2.0, 0.1, 0.16), frame, 0, 0.95, 0)
  add(g, new THREE.BoxGeometry(2.0, 0.1, 0.16), frame, 0, -0.95, 0)
  add(g, new THREE.BoxGeometry(0.1, 1.9, 0.16), frame, -0.95, 0, 0)
  add(g, new THREE.BoxGeometry(0.1, 1.9, 0.16), frame, 0.95, 0, 0)
  add(g, new THREE.BoxGeometry(0.05, 1.8, 0.08), frame, 0, 0, 0)
  add(g, new THREE.BoxGeometry(1.8, 0.05, 0.08), frame, 0, 0.1, 0)
  add(g, new THREE.BoxGeometry(2.25, 0.07, 0.34), frame, 0, -1.02, 0.12)
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.8), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.07, roughness: 0.05, metalness: 0 }))
  g.add(glass)
  const fabric = M(0xb0553a, { roughness: 1 })
  ;[-1, 1].forEach(side => {
    for (let i = 0; i < 6; i++) add(g, cyl(0.045, 0.045, 2.35, 10), fabric, side * (1.0 + i * 0.075), -0.05, 0.12 + (i % 2) * 0.05)
  })
  add(g, cyl(0.02, 0.02, 2.9, 12), M(0x222222, { metalness: 0.8 }), 0, 1.2, 0.14, 0, 0, Math.PI / 2)
  return g
}

export function buildSky(day) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(14, 10.5), new THREE.MeshBasicMaterial({ map: tex.sky(day), transparent: true, opacity: day ? 0 : 1, toneMapped: false }))
  m.position.set(-3, 2.4, day ? -8.9 : -9)
  return m
}

export function buildPoster() {
  const g = new THREE.Group()
  g.position.set(-0.95, 2.75, -2.97)
  add(g, new THREE.BoxGeometry(0.97, 1.27, 0.04), M(0x111111), 0, 0, 0)
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.15), new THREE.MeshStandardMaterial({ map: tex.poster(), roughness: 0.6, emissive: 0xffffff, emissiveMap: tex.poster(), emissiveIntensity: 0.12 }))
  p.position.z = 0.025; g.add(p)
  return g
}

export function buildStringLights() {
  const g = new THREE.Group()
  const pts = []
  const swags = 5, y0 = 3.75
  for (let s = 0; s < swags; s++) for (let i = 0; i <= 12; i++) {
    const t = i / 12
    pts.push(new THREE.Vector3(-4.3 + ((s + t) / swags) * 8.6, y0 - Math.sin(t * Math.PI) * 0.28, -2.9))
  }
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.006, 4), M(0x111111)))
  const bulb = new THREE.SphereGeometry(0.035, 10, 10)
  const cols = [0xffd9a0, 0xffb066, 0xfff1d0]
  for (let s = 0; s < swags; s++) for (let i = 1; i < 12; i += 2) {
    const t = i / 12
    const m = new THREE.Mesh(bulb, new THREE.MeshBasicMaterial({ color: cols[(s + i) % 3], toneMapped: false }))
    m.position.set(-4.3 + ((s + t) / swags) * 8.6, y0 - Math.sin(t * Math.PI) * 0.28 - 0.04, -2.9)
    g.add(m)
  }
  return g
}

/* ---------- furniture ---------- */
export function buildDesk() {
  const g = new THREE.Group()
  const top = M(0x7a4b2a, { roughness: 0.5 }), leg = M(0x1d1b19, { metalness: 0.4, roughness: 0.5 })
  add(g, RB(5.8, 0.1, 1.3, 0.03), top, 0.6, 0.75, -2.3)
  ;[[-2.2, -2.85], [3.4, -2.85], [-2.2, -1.75]].forEach(([x, z]) => add(g, new THREE.BoxGeometry(0.08, 0.75, 0.08), leg, x, 0.375, z))
  add(g, RB(0.95, 0.72, 1.15, 0.03), M(0x5f391f), 2.9, 0.4, -2.3)
  for (let i = 0; i < 2; i++) {
    add(g, RB(0.85, 0.3, 0.04, 0.01), M(0x8a5731), 2.9, 0.58 - i * 0.34, -1.71)
    add(g, new THREE.BoxGeometry(0.22, 0.03, 0.04), M(0xd0b377, { metalness: 0.8 }), 2.9, 0.58 - i * 0.34, -1.67)
  }
  add(g, new THREE.BoxGeometry(5.3, 0.04, 0.5), M(0x2a1d12), 0.35, 0.28, -2.65)
  return g
}

export function buildChair() {
  const g = new THREE.Group()
  const seat = M(0xc4572e, { roughness: 0.55 }), dark = M(0x1b1b1b, { metalness: 0.5 })
  add(g, RB(0.6, 0.1, 0.58, 0.04), seat, 0, 0.55, 0)
  add(g, RB(0.55, 0.62, 0.09, 0.04), seat, 0, 0.95, -0.27, -0.1)
  add(g, cyl(0.03, 0.03, 0.42), dark, 0, 0.3, 0)
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2
    const arm = add(g, new THREE.BoxGeometry(0.34, 0.03, 0.05), dark, Math.cos(a) * 0.17, 0.08, Math.sin(a) * 0.17, 0, -a)
    add(g, new THREE.SphereGeometry(0.035, 8, 8), dark, Math.cos(a) * 0.33, 0.04, Math.sin(a) * 0.33)
    arm.castShadow = true
  }
  g.position.set(-0.45, 0, -0.65); g.rotation.y = 0.35
  return g
}

export function buildLamp() {
  const g = tag(new THREE.Group(), 'lamp')
  g.position.set(4.0, 0, -2.4)
  const metal = M(0x1c1c1c, { metalness: 0.7, roughness: 0.4 })
  add(g, cyl(0.2, 0.22, 0.04), metal, 0, 0.02, 0)
  add(g, cyl(0.018, 0.018, 1.75), metal, 0, 0.9, 0)
  const shadeMat = new THREE.MeshStandardMaterial({ color: 0xffe2b0, emissive: 0xffb25e, emissiveIntensity: 1.6, roughness: 0.9, side: THREE.DoubleSide })
  const shade = add(g, new THREE.CylinderGeometry(0.17, 0.3, 0.38, 32, 1, true), shadeMat, 0, 1.95, 0)
  shade.castShadow = false
  g.userData.shade = shadeMat
  return g
}

export function buildShelf() {
  const g = new THREE.Group()
  const board = M(0x2a1d12), spines = [0xc4572e, 0x2f6f68, 0xe8d9b5, 0x8d3b52, 0x37507a, 0xd9a441]
  const rows = [{ y: 2.55, x: 2.55, len: 2.5 }, { y: 3.2, x: 2.1, len: 1.7 }]
  rows.forEach(({ y, x, len }, r) => {
    add(g, RB(len, 0.05, 0.3, 0.01), board, x, y, -2.84)
    ;[-1, 1].forEach(s => add(g, new THREE.BoxGeometry(0.03, 0.18, 0.2), M(0x111111), x + s * (len / 2 - 0.2), y - 0.11, -2.9))
    let cx = x - len / 2 + 0.15
    for (let i = 0; i < (r ? 5 : 7); i++) {
      const w = 0.04 + ((i * 37) % 5) * 0.012, h = 0.26 + ((i * 53) % 4) * 0.05
      add(g, new THREE.BoxGeometry(w, h, 0.2), M(spines[(i + r) % 6], { roughness: 0.8 }), cx + w / 2, y + 0.025 + h / 2, -2.84, 0, 0, i === (r ? 4 : 6) ? -0.25 : 0)
      cx += w + 0.005
    }
  })
  add(g, RB(0.3, 0.38, 0.03, 0.01), M(0x111111), 3.3, 2.77, -2.86, -0.1)
  add(g, new THREE.PlaneGeometry(0.24, 0.32), new THREE.MeshStandardMaterial({ map: tex.globe(), roughness: 0.6 }), 3.3, 2.77, -2.835, -0.1)
  add(g, cyl(0.05, 0.04, 0.09), M(0xe8e1cf), 3.0, 2.62, -2.8)
  add(g, cyl(0.1, 0.07, 0.1), M(0xb5532e), 2.45, 3.27, -2.82)
  for (let i = 0; i < 6; i++) add(g, new THREE.SphereGeometry(0.07, 8, 6), M(0x3e8e4f), 2.45 + Math.cos(i) * 0.06, 3.37 + (i % 3) * 0.03, -2.82 + Math.sin(i) * 0.05).scale.set(1, 1.6, 0.4)
  return g
}

export function buildPlant() {
  const g = new THREE.Group()
  g.position.set(-4.0, 0, -2.45)
  add(g, cyl(0.24, 0.17, 0.42), M(0xb5532e, { roughness: 0.9 }), 0, 0.21, 0)
  add(g, cyl(0.23, 0.23, 0.02), M(0x2b1a10), 0, 0.41, 0)
  const leaf = M(0x2f7d46, { roughness: 0.7 })
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, tilt = 0.45 + (i % 3) * 0.2
    const m = add(g, new THREE.SphereGeometry(0.12, 10, 8), leaf, Math.cos(a) * 0.17 * (tilt + 0.3), 0.75 + (i % 3) * 0.18, Math.sin(a) * 0.17 * (tilt + 0.3))
    m.scale.set(0.45, 2.4 + (i % 3) * 0.5, 0.12)
    m.rotation.set(Math.sin(a) * tilt, 0, -Math.cos(a) * tilt)
  }
  return g
}

/* ---------- desk objects ---------- */
export function buildTV() {
  const g = tag(new THREE.Group(), 'tv')
  const shell = M(0x3b3a37, { roughness: 0.45 }), black = M(0x0d0d0d, { roughness: 0.4 })
  const wood = M(0x7a4b2a, { roughness: 0.5 })
  add(g, RB(1.9, 1.5, 0.9, 0.1), shell, 0, 0.8, 0)
  add(g, RB(1.4, 1.1, 0.7, 0.16), shell, 0, 0.8, -0.75)
  add(g, RB(1.5, 1.14, 0.08, 0.05), black, -0.18, 0.82, 0.45)
  add(g, RB(0.5, 1.3, 0.04, 0.02), wood, 0.72, 0.8, 0.455)
  ;[[-0.8, -0.35], [0.8, -0.35], [-0.8, 0.35], [0.8, 0.35]].forEach(([x, z]) => add(g, cyl(0.06, 0.05, 0.06), black, x, 0.03, z))
  ;[1.12, 0.9].forEach(y => {
    add(g, cyl(0.09, 0.09, 0.07), M(0xd0b377, { metalness: 0.7, roughness: 0.3 }), 0.72, y, 0.5, Math.PI / 2)
    add(g, new THREE.BoxGeometry(0.015, 0.07, 0.02), black, 0.72, y + 0.03, 0.54)
  })
  for (let i = 0; i < 6; i++) add(g, new THREE.BoxGeometry(0.3, 0.018, 0.02), black, 0.72, 0.62 - i * 0.065, 0.475)
  const led = new THREE.MeshStandardMaterial({ color: 0x330000, emissive: 0xff2a1a, emissiveIntensity: 2 })
  add(g, new THREE.SphereGeometry(0.02, 10, 10), led, 0.72, 0.18, 0.48)
  add(g, new THREE.SphereGeometry(0.14, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), black, 0, 1.55, -0.2)
  const rod = M(0xbdbdbd, { metalness: 0.9, roughness: 0.25 })
  ;[-1, 1].forEach(s => {
    add(g, cyl(0.012, 0.012, 1.1, 8), rod, s * 0.26, 2.05, -0.2, 0, 0, -s * 0.5)
    add(g, new THREE.SphereGeometry(0.03, 8, 8), rod, s * 0.53, 2.58, -0.2)
  })
  const SW = 1.28, SH = 0.96
  const geo = new THREE.PlaneGeometry(SW, SH, 24, 18)
  const p = geo.attributes.position
  for (let i = 0; i < p.count; i++) {
    const nx = p.getX(i) / (SW / 2), ny = p.getY(i) / (SH / 2)
    p.setZ(i, 0.035 * (1 - nx * nx * 0.7) * (1 - ny * ny * 0.7))
  }
  geo.computeVertexNormals()
  const screen = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x0d2018 }))
  screen.position.set(-0.18, 0.82, 0.485)
  g.add(screen)
  g.userData.screen = screen; g.userData.size = [SW, SH]; g.userData.led = led
  return g
}

export function buildRadio() {
  const g = tag(new THREE.Group(), 'radio')
  const body = M(0x1f1f24, { roughness: 0.35, metalness: 0.2 }), chrome = M(0xc9c9cf, { metalness: 0.9, roughness: 0.25 })
  const cone = M(0x0a0a0a, { roughness: 0.9 })
  add(g, RB(1.3, 0.62, 0.4, 0.06), body, 0, 0.33, 0)
  add(g, new THREE.BoxGeometry(1.32, 0.03, 0.42), M(0xc4572e), 0, 0.64, 0)
  const speakers = []
  ;[-0.4, 0.4].forEach(x => {
    const s = new THREE.Group(); s.position.set(x, 0.3, 0.2); g.add(s)
    add(s, new THREE.TorusGeometry(0.2, 0.018, 8, 36), chrome, 0, 0, 0.012)
    add(s, cyl(0.19, 0.19, 0.03, 32), cone, 0, 0, 0, Math.PI / 2)
    add(s, new THREE.TorusGeometry(0.12, 0.01, 8, 28), M(0x2a2a2a), 0, 0, 0.02)
    add(s, new THREE.SphereGeometry(0.06, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(0x151515), 0, 0, 0.02, Math.PI / 2)
    speakers.push(s)
  })
  const disp = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.1), new THREE.MeshStandardMaterial({ map: tex.tuner('FM 98.7'), emissive: 0xffffff, emissiveMap: tex.tuner('FM 98.7'), emissiveIntensity: 0.9 }))
  disp.position.set(0, 0.5, 0.202); g.add(disp)
  add(g, RB(0.34, 0.15, 0.02, 0.01), M(0x111418, { roughness: 0.15, metalness: 0.3 }), 0, 0.3, 0.205)
  ;[-0.14, 0, 0.14].forEach(x => add(g, cyl(0.03, 0.03, 0.03), chrome, x, 0.14, 0.205, Math.PI / 2))
  const led = new THREE.MeshStandardMaterial({ color: 0x113311, emissive: 0x7bff5a, emissiveIntensity: 0.1 })
  add(g, new THREE.SphereGeometry(0.018, 8, 8), led, 0.2, 0.5, 0.205)
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.02, 8, 28, Math.PI), chrome)
  handle.position.y = 0.65; handle.castShadow = true; g.add(handle)
  add(g, cyl(0.008, 0.008, 0.8, 8), chrome, 0.5, 0.95, -0.12, 0, 0, -0.35)
  g.userData.speakers = speakers; g.userData.led = led
  return g
}

export function buildGlobe() {
  const g = tag(new THREE.Group(), 'globe')
  const metal = M(0xb08a4a, { metalness: 0.85, roughness: 0.3 })
  add(g, cyl(0.2, 0.24, 0.04), metal, 0, 0.02, 0)
  add(g, cyl(0.025, 0.035, 0.3), metal, 0, 0.2, 0)
  const tilt = new THREE.Group(); tilt.position.y = 0.62; tilt.rotation.z = 0.4; g.add(tilt)
  add(tilt, new THREE.TorusGeometry(0.34, 0.011, 8, 56), metal, 0, 0, 0)
  const spin = new THREE.Group(); tilt.add(spin)
  const map = tex.globe()
  const ball = add(spin, new THREE.SphereGeometry(0.3, 48, 32), new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: 0x6a8f6a, emissiveIntensity: 0.4, roughness: 0.45 }))
  ball.castShadow = true
  const lat = THREE.MathUtils.degToRad(-25.75), lon = THREE.MathUtils.degToRad(28.19)
  const n = new THREE.Vector3(Math.cos(lat) * Math.cos(lon), Math.sin(lat), -Math.cos(lat) * Math.sin(lon))
  const pin = new THREE.Group(); pin.position.copy(n).multiplyScalar(0.3)
  pin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n)
  add(pin, cyl(0.004, 0.004, 0.09, 6), M(0xdddddd), 0, 0.045, 0)
  add(pin, new THREE.SphereGeometry(0.025, 12, 10), new THREE.MeshBasicMaterial({ color: 0xff3366 }), 0, 0.095, 0)
  spin.add(pin)
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.02, 0.028, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: THREE.DoubleSide }))
  ring.position.copy(n).multiplyScalar(0.302)
  ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n)
  spin.add(ring)
  g.userData.spin = spin; g.userData.ring = ring
  g.userData.faceAngle = Math.atan2(-Math.cos(lon), -Math.sin(lon))
  return g
}

export function buildRemote() {
  const g = tag(new THREE.Group(), 'remote')
  const body = M(0x26272b, { roughness: 0.4 })
  add(g, RB(0.16, 0.035, 0.46, 0.02), body, 0, 0.0175, 0)
  const rub = M(0x8b8d94, { roughness: 0.8 })
  add(g, new THREE.BoxGeometry(0.05, 0.012, 0.016), rub, 0, 0.04, -0.1)
  add(g, new THREE.BoxGeometry(0.016, 0.012, 0.05), rub, 0, 0.04, -0.1)
  ;[[0xff5a4d, 0.04, -0.01], [0x7bd88f, -0.04, -0.01], [0x5aa9ff, 0.04, 0.04], [0xffd25a, -0.04, 0.04]].forEach(([c, x, z]) => add(g, cyl(0.014, 0.014, 0.012, 14), M(c), x, 0.04, z))
  add(g, cyl(0.016, 0.016, 0.012, 14), M(0xff2a3a), 0.05, 0.04, -0.2)
  for (let i = 0; i < 6; i++) add(g, new THREE.BoxGeometry(0.1, 0.008, 0.014), rub, 0, 0.038, 0.11 + i * 0.02)
  g.position.set(1.35, 0.8, -1.9); g.rotation.y = 0.5
  return g
}

export function buildTapes() {
  const g = tag(new THREE.Group(), 'tapes')
  g.position.set(2.05, 0.8, -2.0); g.rotation.y = -0.3
  ;[['#ffb86b', 0], ['#7bd88f', 0.05], ['#ff7a9c', -0.04]].forEach(([c, off], i) => {
    const t = new THREE.Group(); t.position.set(off, 0.0225 + i * 0.047, 0); t.rotation.y = off * 3
    add(t, RB(0.38, 0.045, 0.21, 0.008), M(0x121212, { roughness: 0.5 }), 0, 0, 0)
    const label = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.1), new THREE.MeshStandardMaterial({ map: tex.tapeLabel(c) }))
    label.rotation.x = -Math.PI / 2; label.position.y = 0.0232; t.add(label)
    g.add(t)
  })
  return g
}

/* ---------- optional: real controller model dropped on the desk ---------- */
export function fitController(root) {
  const wrap = tag(new THREE.Group(), 'controller')
  const inner = new THREE.Group()
  inner.rotation.x = -Math.PI / 2
  inner.add(root)
  wrap.add(inner)
  wrap.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(wrap)
  const size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3())
  inner.position.set(-c.x, -box.min.y, -c.z)
  const s = 0.55 / Math.max(size.x, size.z)
  wrap.scale.setScalar(s)
  wrap.position.set(-0.55, 0.8, -1.85); wrap.rotation.y = 0.25
  wrap.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true } })
  wrap.userData.base = s
  return wrap
}
