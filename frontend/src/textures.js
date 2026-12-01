import * as THREE from 'three'

function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function make(w, h, draw, { repeat } = {}) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat) }
  return t
}

export function wood() {
  const r = rng(7)
  return make(1024, 1024, (g, w, h) => {
    const planks = 12, ph = h / planks
    for (let i = 0; i < planks; i++) {
      g.fillStyle = `hsl(${24 + r() * 8} ${32 + r() * 10}% ${24 + r() * 9}%)`
      g.fillRect(0, i * ph, w, ph - 3)
      g.fillStyle = '#0006'
      g.fillRect(0, i * ph + ph - 3, w, 3)
      for (let k = 0; k < 26; k++) {
        g.strokeStyle = `rgba(0,0,0,${0.04 + r() * 0.06})`
        g.beginPath()
        const y = i * ph + r() * ph
        g.moveTo(0, y)
        g.bezierCurveTo(w * 0.3, y + r() * 6 - 3, w * 0.6, y + r() * 6 - 3, w, y + r() * 4 - 2)
        g.stroke()
      }
      const cut = r() * w
      g.fillStyle = '#0007'
      g.fillRect(cut, i * ph, 3, ph - 3)
    }
  }, { repeat: [2, 2] })
}

export function rug() {
  return make(512, 360, (g, w, h) => {
    const bands = ['#1d2b2a', '#c4572e', '#e8d9b5', '#2f6f68', '#e8d9b5', '#c4572e', '#1d2b2a']
    bands.forEach((c, i) => {
      g.fillStyle = c
      g.fillRect(i * 14, i * 14, w - i * 28, h - i * 28)
    })
    g.fillStyle = '#16211f'
    g.fillRect(100, 100, w - 200, h - 200)
    g.strokeStyle = '#e8d9b5'; g.lineWidth = 3
    for (let i = 0; i < 5; i++) {
      g.beginPath()
      g.moveTo(w / 2, 120 + i * 0); g.lineTo(w / 2 + 70 - i * 10, h / 2); g.lineTo(w / 2, h - 120); g.lineTo(w / 2 - 70 + i * 10, h / 2); g.closePath()
      g.globalAlpha = 0.9 - i * 0.15; g.stroke()
    }
    g.globalAlpha = 1
  })
}

const LAND = [
  [[-17, 21], [-10, 30], [-6, 36], [10, 37], [20, 32], [32, 31], [35, 28], [43, 12], [51, 12], [42, -2], [40, -15], [35, -25], [27, -34], [18, -34], [12, -18], [9, -1], [9, 4], [-8, 4], [-17, 14]],
  [[-10, 36], [-9, 43], [-2, 48], [5, 52], [10, 55], [20, 56], [30, 60], [40, 66], [28, 70], [10, 63], [5, 60], [-5, 50]],
  [[40, 66], [60, 70], [100, 78], [140, 72], [170, 68], [160, 55], [140, 45], [122, 30], [110, 20], [100, 5], [90, 22], [78, 8], [68, 24], [55, 25], [45, 35], [35, 36], [28, 41], [30, 50]],
  [[-168, 66], [-140, 70], [-95, 72], [-60, 60], [-55, 48], [-70, 43], [-80, 30], [-97, 18], [-85, 10], [-78, 8], [-105, 22], [-118, 32], [-125, 48], [-140, 60], [-165, 58]],
  [[-80, 8], [-60, 10], [-50, 0], [-35, -7], [-40, -22], [-58, -38], [-68, -54], [-75, -45], [-72, -20], [-81, -5]],
  [[114, -22], [130, -12], [142, -11], [153, -26], [147, -38], [135, -34], [115, -34]],
]

export function globe() {
  return make(1024, 512, (g, w, h) => {
    const X = lon => ((lon + 180) / 360) * w
    const Y = lat => ((90 - lat) / 180) * h
    const sea = g.createLinearGradient(0, 0, 0, h)
    sea.addColorStop(0, '#12495a'); sea.addColorStop(1, '#0b2f3b')
    g.fillStyle = sea; g.fillRect(0, 0, w, h)
    g.strokeStyle = 'rgba(182,250,119,.16)'; g.lineWidth = 1
    for (let lon = -180; lon <= 180; lon += 30) { g.beginPath(); g.moveTo(X(lon), 0); g.lineTo(X(lon), h); g.stroke() }
    for (let lat = -60; lat <= 60; lat += 30) { g.beginPath(); g.moveTo(0, Y(lat)); g.lineTo(w, Y(lat)); g.stroke() }
    LAND.forEach(poly => {
      g.beginPath()
      poly.forEach(([lo, la], i) => (i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la))))
      g.closePath()
      g.fillStyle = '#4c9a62'; g.fill()
      g.strokeStyle = '#b6fa77'; g.lineWidth = 2; g.stroke()
    })
    const px = X(28.19), py = Y(-25.75)
    const glow = g.createRadialGradient(px, py, 0, px, py, 26)
    glow.addColorStop(0, '#ffffffcc'); glow.addColorStop(1, '#b6fa7700')
    g.fillStyle = glow; g.beginPath(); g.arc(px, py, 26, 0, 7); g.fill()
  })
}

export function sky(day) {
  const r = rng(day ? 3 : 11)
  return make(1024, 768, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h)
    if (day) { bg.addColorStop(0, '#4f9fe0'); bg.addColorStop(.6, '#bfe4f6'); bg.addColorStop(1, '#fdeec6') }
    else { bg.addColorStop(0, '#040817'); bg.addColorStop(.55, '#17255a'); bg.addColorStop(1, '#3b3d70') }
    g.fillStyle = bg; g.fillRect(0, 0, w, h)
    if (!day) {
      for (let i = 0; i < 180; i++) {
        g.fillStyle = `rgba(255,255,255,${0.25 + r() * 0.7})`
        g.fillRect(r() * w, r() * h * 0.62, 1.5, 1.5)
      }
    } else {
      g.fillStyle = '#ffffffcc'
      for (let i = 0; i < 7; i++) {
        const x = r() * w, y = 80 + r() * 260
        for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 34, y + (k % 2) * 8, 54, 22, 0, 0, 7); g.fill() }
      }
    }
    const cx = 760, cy = 170
    const halo = g.createRadialGradient(cx, cy, 10, cx, cy, 190)
    halo.addColorStop(0, day ? '#fff6c0ee' : '#dfe6ff55'); halo.addColorStop(1, '#0000')
    g.fillStyle = halo; g.beginPath(); g.arc(cx, cy, 190, 0, 7); g.fill()
    g.fillStyle = day ? '#fff2a6' : '#f1efdc'
    g.beginPath(); g.arc(cx, cy, 52, 0, 7); g.fill()
    if (!day) { g.fillStyle = '#c9cbbd55'; [[-14, -10, 11], [12, 8, 8], [-6, 18, 6]].forEach(([x, y, rr]) => { g.beginPath(); g.arc(cx + x, cy + y, rr, 0, 7); g.fill() }) }
    const layers = day ? ['#9db8c4', '#7a9aa8', '#56788a'] : ['#1a2149', '#111735', '#0a0e22']
    layers.forEach((col, li) => {
      let x = -20
      const base = h - 40 - li * 0
      while (x < w) {
        const bw = 34 + r() * 56, bh = 120 + li * 70 + r() * 220
        g.fillStyle = col; g.fillRect(x, base - bh, bw, bh + 40)
        if (li > 0) {
          for (let wy = base - bh + 14; wy < base - 8; wy += 18) {
            for (let wx = x + 6; wx < x + bw - 8; wx += 14) {
              if (r() > (day ? 0.8 : 0.55)) continue
              g.fillStyle = day ? '#d9eef7aa' : r() > .2 ? '#ffd27acc' : '#9fe9ffcc'
              g.fillRect(wx, wy, 6, 9)
            }
          }
        }
        x += bw + 2
      }
    })
  })
}

export function poster() {
  return make(512, 700, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h)
    bg.addColorStop(0, '#2a1650'); bg.addColorStop(.55, '#b0386b'); bg.addColorStop(1, '#ff9a4d')
    g.fillStyle = bg; g.fillRect(0, 0, w, h)
    g.save(); g.beginPath(); g.arc(w / 2, 300, 150, 0, 7); g.clip()
    const s = g.createLinearGradient(0, 150, 0, 450)
    s.addColorStop(0, '#ffe36b'); s.addColorStop(1, '#ff5a7a')
    g.fillStyle = s; g.fillRect(0, 150, w, 300)
    g.fillStyle = '#b0386b'
    for (let i = 0; i < 7; i++) g.fillRect(0, 300 + i * 24, w, 3 + i * 2.5)
    g.restore()
    g.strokeStyle = '#ffd1f0aa'; g.lineWidth = 2
    for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(w / 2 + i * 14, 450); g.lineTo(w / 2 + i * 70, h); g.stroke() }
    for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 460 + i * i * 7); g.lineTo(w, 460 + i * i * 7); g.stroke() }
    g.fillStyle = '#fff'; g.textAlign = 'center'
    g.font = '700 64px "Space Grotesk", sans-serif'; g.fillText('PHILEMON', w / 2, 84)
    g.font = '700 30px "Space Grotesk", sans-serif'; g.fillStyle = '#b6fa77'; g.fillText('PRESS  START', w / 2, 128)
  })
}

export function tuner(text) {
  return make(256, 64, (g, w, h) => {
    g.fillStyle = '#2a1706'; g.fillRect(0, 0, w, h)
    g.fillStyle = '#ffb24a'; g.font = '700 28px monospace'; g.textAlign = 'left'; g.fillText(text, 12, 32)
    g.fillStyle = '#ffb24aaa'
    for (let i = 0; i < 40; i++) g.fillRect(12 + i * 5.8, 46, 1.5, i % 5 ? 6 : 12)
    g.fillStyle = '#ff5a3c'; g.fillRect(150, 38, 2, 22)
  })
}

export function tapeLabel(color) {
  return make(128, 64, (g, w, h) => {
    g.fillStyle = '#f2ead6'; g.fillRect(0, 0, w, h)
    g.fillStyle = color; g.fillRect(0, 0, w, 20)
    g.fillStyle = '#1c1c1c'; g.fillRect(10, 30, 80, 4); g.fillRect(10, 42, 54, 4)
  })
}
