import * as THREE from 'three';
import { canvasTexture, cyl, interactive } from '../core/helpers';

// Analogue wall clock showing the visitor's local time.
export function createClock({ room, mats }) {
  const face = canvasTexture(256, 256);
  const clock = interactive(new THREE.Group(), 'clock', 'Wall Clock (Day / Night)');
  clock.position.set(4.7, 3.9, -3.95);
  room.add(clock);
  cyl(0.43, 0.06, mats.dark, 0, 0, 0, clock, Math.PI / 2);
  const faceMesh = new THREE.Mesh(new THREE.CircleGeometry(0.39, 48), new THREE.MeshBasicMaterial({ map: face.texture }));
  faceMesh.position.z = 0.032;
  clock.add(faceMesh);

  let lastSecond = -1;

  function draw() {
    const d = new Date(), s = d.getSeconds();
    if (s === lastSecond) return;
    lastSecond = s;
    const x = face.ctx;
    x.fillStyle = '#f4efe4'; x.beginPath(); x.arc(128, 128, 128, 0, 7); x.fill();
    x.strokeStyle = x.fillStyle = '#222';
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6, q = i % 3 ? 100 : 90;
      x.lineWidth = i % 3 ? 3 : 7;
      x.beginPath(); x.moveTo(128 + Math.sin(a) * q, 128 - Math.cos(a) * q); x.lineTo(128 + Math.sin(a) * 114, 128 - Math.cos(a) * 114); x.stroke();
    }
    const hand = (a, l, w, c) => {
      x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round';
      x.beginPath(); x.moveTo(128, 128); x.lineTo(128 + Math.sin(a) * l, 128 - Math.cos(a) * l); x.stroke();
    };
    hand((((d.getHours() % 12) + d.getMinutes() / 60) * Math.PI) / 6, 62, 9, '#222');
    hand(((d.getMinutes() + s / 60) * Math.PI) / 30, 92, 6, '#222');
    hand((s * Math.PI) / 30, 100, 2.5, '#e0306a');
    x.fillStyle = '#e0306a'; x.beginPath(); x.arc(128, 128, 7, 0, 7); x.fill();
    face.texture.needsUpdate = true;
  }
  draw();

  return { draw };
}
