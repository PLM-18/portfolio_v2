import { GAMES_IN_ROTATION } from '../../data/hobbies';

// Animated artwork for the back of each hobby card. All draw into the
// rectangle (x, y, w, ht) of canvas context `c` at time `t` seconds.

function shine(c, x, y, w, h, t) {
  const p = ((t * 0.35) % 1.8) - 0.4;
  const g = c.createLinearGradient(x + w * (p - 0.25), y, x + w * (p + 0.25), y + h * 0.6);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(x, y, w, h);
}

function coverImage(c, im, x, y, w, h, s, ox, oy) {
  const r = Math.max(w / im.width, h / im.height) * s;
  c.drawImage(im, x + w / 2 - (im.width * r) / 2 + ox, y + h / 2 - (im.height * r) / 2 + oy, im.width * r, im.height * r);
}

const ready = (im) => im && im.complete && im.naturalWidth;

// Portrait: shifting team-colour backdrop, multiplied photo with slow Ken Burns, speed streaks.
function drawPhoto(c, card, x, y, w, ht, t) {
  c.save(); c.beginPath(); c.rect(x, y, w, ht); c.clip();
  const hue = (card.tint + Math.sin(t * 0.8) * 25 + 360) % 360;
  const g = c.createLinearGradient(x, y, x + w, y + ht);
  g.addColorStop(0, `hsl(${hue},85%,74%)`); g.addColorStop(1, `hsl(${(hue + 50) % 360},85%,62%)`);
  c.fillStyle = g; c.fillRect(x, y, w, ht);
  c.fillStyle = 'rgba(255,255,255,0.4)';
  for (let i = 0; i < 6; i++) c.fillRect(x + ((t * 70 * (1 + i * 0.2) + i * 37) % (w + 40)) - 20, y + 8 + i * (ht / 6), 26, 2);
  if (ready(card.image)) {
    c.globalCompositeOperation = 'multiply';
    coverImage(c, card.image, x, y, w, ht, 1.1 + 0.06 * Math.sin(t * 0.7), Math.sin(t * 0.5) * 5, Math.cos(t * 0.4) * 3);
    c.globalCompositeOperation = 'source-over';
  }
  shine(c, x, y, w, ht, t);
  c.fillStyle = 'rgba(0,0,0,0.07)';
  for (let yy = y; yy < y + ht; yy += 3) c.fillRect(x, yy, w, 1);
  c.restore();
}

// Crest: rotating gold rays behind a pulsing, swaying logo.
function drawLogo(c, card, x, y, w, ht, t) {
  c.save(); c.beginPath(); c.rect(x, y, w, ht); c.clip();
  const cx = x + w / 2, cy = y + ht / 2;
  c.fillStyle = '#0b1b4a'; c.fillRect(x, y, w, ht);
  const base = c.getTransform();
  c.translate(cx, cy); c.rotate(t * 0.25);
  for (let i = 0; i < 12; i++) {
    c.rotate(Math.PI / 6);
    c.fillStyle = i % 2 ? 'rgba(250,204,21,0.24)' : 'rgba(255,255,255,0.08)';
    c.beginPath(); c.moveTo(0, 0); c.lineTo(-18, -110); c.lineTo(18, -110); c.fill();
  }
  c.setTransform(base);
  c.restore();
  c.save(); c.beginPath(); c.rect(x, y, w, ht); c.clip();
  const im = card.image;
  if (ready(im)) {
    const s = 1 + 0.05 * Math.sin(t * 2.4), sw = 0.82 + Math.cos(t * 1.1) * 0.18;
    const ih = ht * 0.8, iw = (ih * im.width) / im.height;
    c.translate(cx, cy + Math.sin(t * 1.6) * 3); c.scale(s * sw, s);
    c.drawImage(im, -iw / 2, -ih / 2, iw, ih);
  }
  c.restore();
  shine(c, x, y, w, ht, t);
}

// Runner mid-stride on a scrolling track at sunset.
function drawRunner(c, x, y, w, ht, t) {
  c.save(); c.beginPath(); c.rect(x, y, w, ht); c.clip();
  const g = c.createLinearGradient(0, y, 0, y + ht); g.addColorStop(0, '#fcd34d'); g.addColorStop(0.6, '#fb923c'); g.addColorStop(1, '#be185d');
  c.fillStyle = g; c.fillRect(x, y, w, ht);
  c.fillStyle = '#fef08a'; c.beginPath(); c.arc(x + w * 0.76, y + 28, 17, 0, 7); c.fill();
  const gy = y + ht - 24; c.fillStyle = '#7f1d1d'; c.fillRect(x, gy, w, 24);
  c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2;
  for (let i = 0; i < 6; i++) { const lx = x + ((((i * 28 - t * 90) % (w + 28)) + w + 28) % (w + 28)) - 14; c.beginPath(); c.moveTo(lx, gy + 13); c.lineTo(lx + 14, gy + 13); c.stroke(); }
  const sw = Math.sin(t * 8), cx = x + w * 0.42, hy = gy - 50 - Math.abs(sw) * 4;
  c.lineCap = 'round';
  c.strokeStyle = '#1e293b'; c.lineWidth = 7; c.beginPath();
  c.moveTo(cx, hy + 30); c.lineTo(cx + sw * 17, gy - 6 - Math.max(0, -sw) * 9);
  c.moveTo(cx, hy + 30); c.lineTo(cx - sw * 17, gy - 6 - Math.max(0, sw) * 9); c.stroke();
  c.strokeStyle = '#38bdf8'; c.lineWidth = 13; c.beginPath(); c.moveTo(cx, hy + 6); c.lineTo(cx + 3, hy + 30); c.stroke();
  c.strokeStyle = '#f1c27d'; c.lineWidth = 5; c.beginPath();
  c.moveTo(cx, hy + 12); c.lineTo(cx - sw * 15 + 6, hy + 25); c.moveTo(cx, hy + 12); c.lineTo(cx + sw * 15 + 6, hy + 22); c.stroke();
  c.fillStyle = '#f1c27d'; c.beginPath(); c.arc(cx + 4, hy - 8, 10, 0, 7); c.fill();
  c.fillStyle = '#111827'; c.beginPath(); c.arc(cx + 4, hy - 10, 10, Math.PI, 0); c.fill();
  c.fillStyle = '#ef4444'; c.fillRect(cx - 6, hy - 11, 20, 4);
  c.restore();
}

// Photographer behind a camera with a periodic flash.
function drawPhotographer(c, x, y, w, ht, t) {
  c.save(); c.beginPath(); c.rect(x, y, w, ht); c.clip();
  const g = c.createLinearGradient(x, y, x + w, y + ht); g.addColorStop(0, '#0e7490'); g.addColorStop(1, '#312e81');
  c.fillStyle = g; c.fillRect(x, y, w, ht);
  for (let i = 0; i < 7; i++) { c.fillStyle = `hsla(${180 + i * 25},90%,70%,0.25)`; c.beginPath(); c.arc(x + ((i * 53 + t * 6) % w), y + 14 + ((i * 31) % (ht - 20)), 8 + (i % 3) * 4, 0, 7); c.fill(); }
  const cx = x + w / 2, hy = y + ht * 0.4;
  c.fillStyle = '#334155'; c.beginPath(); c.ellipse(cx, y + ht, 48, 34, 0, Math.PI, 0); c.fill();
  c.fillStyle = '#e0ac69'; c.beginPath(); c.arc(cx, hy, 23, 0, 7); c.fill();
  c.fillStyle = '#3b2a20'; c.beginPath(); c.arc(cx, hy - 4, 23, Math.PI * 1.02, Math.PI * 1.98); c.fill();
  c.fillStyle = '#0f172a'; c.fillRect(cx - 30, hy + 6, 60, 28);
  c.fillStyle = '#475569'; c.beginPath(); c.arc(cx, hy + 20, 12, 0, 7); c.fill();
  c.fillStyle = '#7dd3fc'; c.beginPath(); c.arc(cx, hy + 20, 6.5, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 2;
  const m = 7, q = 14;
  [[x + m, y + m, 1, 1], [x + w - m, y + m, -1, 1], [x + m, y + ht - m, 1, -1], [x + w - m, y + ht - m, -1, -1]].forEach(([px, py, sx, sy]) => {
    c.beginPath(); c.moveTo(px + sx * q, py); c.lineTo(px, py); c.lineTo(px, py + sy * q); c.stroke();
  });
  const flash = Math.max(0, 1 - (t % 2.6) / 0.35);
  if (flash > 0) { c.fillStyle = `rgba(255,255,255,${flash * 0.85})`; c.fillRect(x, y, w, ht); }
  c.restore();
}

// "Now playing" list cycling through games.
function drawGames(c, x, y, w, ht, t) {
  c.textAlign = 'left';
  c.save(); c.beginPath(); c.rect(x, y, w, ht); c.clip();
  c.fillStyle = '#1b1035'; c.fillRect(x, y, w, ht);
  const on = Math.floor(t / 1.2) % GAMES_IN_ROTATION.length;
  c.fillStyle = '#c4b5fd'; c.font = 'bold 11px sans-serif'; c.fillText('NOW PLAYING', x + 10, y + 18);
  GAMES_IN_ROTATION.forEach((name, i) => {
    const ry = y + 32 + i * 18;
    if (i === on) { c.fillStyle = 'rgba(168,85,247,0.55)'; c.fillRect(x + 4, ry - 1, w - 8, 16); }
    c.fillStyle = i === on ? '#ffffff' : '#a5b4fc';
    c.font = (i === on ? 'bold ' : '') + '10px sans-serif';
    c.fillText((i === on ? '▶ ' : '• ') + name, x + 10, ry + 11);
  });
  shine(c, x, y, w, ht, t);
  c.restore();
}

export function drawHobbyArt(c, card, x, y, w, ht, t) {
  switch (card.kind) {
    case 'img': return drawPhoto(c, card, x, y, w, ht, t);
    case 'logo': return drawLogo(c, card, x, y, w, ht, t);
    case 'runner': return drawRunner(c, x, y, w, ht, t);
    case 'photog': return drawPhotographer(c, x, y, w, ht, t);
    default: return drawGames(c, x, y, w, ht, t);
  }
}
