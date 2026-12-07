// Draws the hexagonal achievement badges as data URLs.

function drawGlyph(x, id) {
  x.beginPath();
  switch (id) {
    case 'sit': x.moveTo(37, 28); x.lineTo(40, 52); x.lineTo(62, 52); x.moveTo(40, 52); x.lineTo(40, 66); x.moveTo(62, 52); x.lineTo(62, 66); x.stroke(); break;
    case 'play': x.moveTo(40, 30); x.lineTo(40, 66); x.lineTo(68, 48); x.closePath(); x.fill(); break;
    case 'merge': x.moveTo(34, 30); x.lineTo(48, 48); x.lineTo(62, 30); x.moveTo(48, 48); x.lineTo(48, 66); x.stroke(); x.beginPath(); x.arc(34, 30, 4, 0, 7); x.moveTo(66, 30); x.arc(62, 30, 4, 0, 7); x.moveTo(52, 68); x.arc(48, 68, 4, 0, 7); x.fill(); break;
    case 'dawn': x.arc(48, 60, 16, Math.PI, 0); x.moveTo(24, 60); x.lineTo(72, 60); for (let i = 1; i < 4; i++) { const a = Math.PI + i * Math.PI / 4; x.moveTo(48 + Math.cos(a) * 22, 60 + Math.sin(a) * 22); x.lineTo(48 + Math.cos(a) * 32, 60 + Math.sin(a) * 32); } x.stroke(); break;
    case 'dj': x.arc(48, 48, 22, 0, 7); x.moveTo(54, 48); x.arc(48, 48, 6, 0, 7); x.stroke(); break;
    case 'type1': x.rect(26, 36, 44, 28); x.stroke(); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) x.fillRect(32 + i * 13, 42 + j * 10, 8, 5); break;
    case 'type2': x.moveTo(54, 24); x.lineTo(36, 52); x.lineTo(48, 52); x.lineTo(42, 72); x.lineTo(62, 42); x.lineTo(50, 42); x.closePath(); x.fill(); break;
    case 'dark': x.arc(46, 48, 22, -2.4, 2.4); x.arc(40, 48, 18.06, 2.18, -2.18, true); x.fill(); break;
    case 'fresh': for (let k = 0; k < 3; k++) { x.moveTo(28, 36 + k * 12); x.bezierCurveTo(42, 28 + k * 12, 54, 44 + k * 12, 68, 36 + k * 12); } x.stroke(); break;
    case 'lamp': x.arc(48, 42, 14, 0, 7); x.moveTo(42, 62); x.lineTo(54, 62); x.moveTo(43, 68); x.lineTo(53, 68); x.stroke(); break;
    case 'clock': x.arc(48, 48, 22, 0, 7); x.moveTo(48, 48); x.lineTo(48, 34); x.moveTo(48, 48); x.lineTo(58, 54); x.stroke(); break;
    case 'globe': x.arc(48, 48, 22, 0, 7); x.moveTo(26, 48); x.lineTo(70, 48); x.moveTo(60, 48); x.ellipse(48, 48, 12, 22, 0, 0, 7); x.stroke(); break;
    case 'rain': x.arc(38, 46, 9, 0, 7); x.moveTo(62, 46); x.arc(52, 40, 12, 0, 7); x.moveTo(71, 48); x.arc(62, 48, 9, 0, 7); for (let i = 0; i < 3; i++) { x.moveTo(38 + i * 10, 62); x.lineTo(34 + i * 10, 70); } x.stroke(); break;
    case 'rainmusic': x.arc(40, 62, 7, 0, 7); x.moveTo(47, 62); x.lineTo(47, 30); x.lineTo(64, 36); x.lineTo(64, 56); x.moveTo(71, 56); x.arc(64, 56, 7, 0, 7); x.stroke(); break;
    case 'cozy': x.arc(48, 46, 24, Math.PI, 0); x.moveTo(48, 46); x.lineTo(48, 66); x.arc(43, 66, 5, 0, Math.PI); x.stroke(); break;
    case 'wetwin': x.rect(32, 28, 32, 40); x.moveTo(48, 28); x.lineTo(48, 68); x.moveTo(32, 48); x.lineTo(64, 48); x.stroke(); break;
    case 'sticky': x.rect(30, 30, 36, 36); x.moveTo(36, 40); x.lineTo(60, 40); x.moveTo(36, 48); x.lineTo(60, 48); x.moveTo(36, 56); x.lineTo(50, 56); x.stroke(); break;
    case 'poster': x.rect(30, 26, 36, 44); x.moveTo(34, 62); x.lineTo(44, 46); x.lineTo(52, 56); x.lineTo(58, 48); x.lineTo(62, 62); x.stroke(); break;
    case 'tour': x.arc(48, 48, 20, 0.5, 5.5); x.stroke(); x.beginPath(); x.moveTo(62, 28); x.lineTo(70, 40); x.lineTo(56, 40); x.closePath(); x.fill(); break;
    case 'cart': x.arc(48, 42, 14, Math.PI, 0); x.lineTo(48, 70); x.closePath(); x.stroke(); x.beginPath(); x.arc(48, 42, 5, 0, 7); x.fill(); break;
    case 'nightnav': x.arc(48, 48, 22, 0, 7); x.moveTo(48, 32); x.lineTo(54, 48); x.lineTo(48, 64); x.lineTo(42, 48); x.closePath(); x.stroke(); break;
    case 'figma': x.rect(30, 34, 26, 32); x.rect(42, 30, 26, 32); x.stroke(); break;
    case 'flipall': x.rect(28, 30, 40, 36); x.moveTo(38, 48); x.lineTo(46, 56); x.lineTo(60, 40); x.stroke(); break;
    case 'stretch': x.arc(48, 30, 6, 0, 7); x.moveTo(48, 36); x.lineTo(48, 56); x.moveTo(34, 44); x.lineTo(48, 38); x.lineTo(62, 44); x.moveTo(48, 56); x.lineTo(40, 70); x.moveTo(48, 56); x.lineTo(56, 70); x.stroke(); break;
    case 'plat': for (let i = 0; i < 10; i++) { const r = i % 2 ? 10 : 24, a = i * Math.PI / 5 - Math.PI / 2; x[i ? 'lineTo' : 'moveTo'](48 + Math.cos(a) * r, 50 + Math.sin(a) * r); } x.closePath(); x.fill(); break;
  }
}

const cache = new Map();

export function achievementIcon(achievement, locked) {
  const key = `${achievement.id}:${locked}`;
  if (cache.has(key)) return cache.get(key);

  const c = document.createElement('canvas');
  c.width = c.height = 96;
  const x = c.getContext('2d');
  const hex = (r) => {
    x.beginPath();
    for (let i = 0; i < 6; i++) {
      const t = (Math.PI / 3) * i - Math.PI / 2;
      x[i ? 'lineTo' : 'moveTo'](48 + Math.cos(t) * r, 48 + Math.sin(t) * r);
    }
    x.closePath();
  };
  const g = x.createLinearGradient(0, 0, 96, 96);
  g.addColorStop(0, locked ? '#666' : achievement.c[0]);
  g.addColorStop(1, locked ? '#2a2a2a' : achievement.c[1]);
  hex(46); x.fillStyle = '#0b0f1a'; x.fill(); x.lineWidth = 5; x.strokeStyle = g; x.stroke();
  hex(36); x.fillStyle = g; x.globalAlpha = 0.3; x.fill(); x.globalAlpha = 1;
  x.strokeStyle = x.fillStyle = locked ? '#888' : '#fff';
  x.lineWidth = 5;
  x.lineCap = x.lineJoin = 'round';
  drawGlyph(x, achievement.id);

  const url = c.toDataURL();
  cache.set(key, url);
  return url;
}
