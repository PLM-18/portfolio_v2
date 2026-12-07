import * as THREE from 'three';
import { box, canvasTexture, interactive, mat } from '../core/helpers';

function skyTexture(night) {
  return canvasTexture(512, 400, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, night ? '#04061a' : '#5db4ff');
    g.addColorStop(1, night ? '#242a5e' : '#d9f1ff');
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    if (night) {
      x.fillStyle = '#fff';
      for (let i = 0; i < 90; i++) x.fillRect(Math.random() * w, Math.random() * h * 0.7, 1.5, 1.5);
      x.fillStyle = '#f4f1d8';
      x.beginPath(); x.arc(380, 90, 28, 0, 7); x.fill();
      x.fillStyle = '#10143a';
      x.beginPath(); x.arc(392, 84, 26, 0, 7); x.fill();
    } else {
      x.fillStyle = '#fff6c8';
      x.beginPath(); x.arc(120, 90, 34, 0, 7); x.fill();
      x.fillStyle = 'rgba(255,255,255,.85)';
      [[300, 90], [400, 140], [200, 170]].forEach(([a, b]) => {
        for (let k = 0; k < 4; k++) {
          x.beginPath();
          x.arc(a + k * 24, b - (k % 2) * 10, 24, 0, 7);
          x.fill();
        }
      });
    }
    // City skyline
    for (let i = 0; i < 14; i++) {
      const bw = 30 + Math.random() * 30, bh = 80 + Math.random() * 130, bx = i * 38 - 10;
      x.fillStyle = night ? '#0a0d24' : '#6f8aa8';
      x.fillRect(bx, h - bh, bw, bh);
      if (night) {
        x.fillStyle = '#ffd877';
        for (let r = 0; r < bh / 16; r++)
          for (let c = 0; c < bw / 12; c++)
            if (Math.random() < 0.35) x.fillRect(bx + 4 + c * 12, h - bh + 6 + r * 16, 5, 7);
      }
    }
  });
}

// Window frame, sliding sashes, and the day/night sky behind it.
export function createWindow({ room }) {
  const skyNight = new THREE.Mesh(new THREE.PlaneGeometry(9, 7), new THREE.MeshBasicMaterial({ map: skyTexture(true).texture }));
  skyNight.position.set(-3.2, 2.6, -6);
  const skyDay = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 7),
    new THREE.MeshBasicMaterial({ map: skyTexture(false).texture, transparent: true, depthWrite: false })
  );
  skyDay.position.set(-3.2, 2.6, -5.9);
  room.add(skyNight, skyDay);

  const frame = mat(0xe8e8ee, { roughness: 0.5 });
  box(2.5, 0.1, 0.2, frame, -3.2, 1.55, -4.05, room);
  box(2.5, 0.1, 0.2, frame, -3.2, 3.65, -4.05, room);
  box(0.1, 2.2, 0.2, frame, -4.35, 2.6, -4.05, room);
  box(0.1, 2.2, 0.2, frame, -2.05, 2.6, -4.05, room);
  box(2.8, 0.06, 0.4, frame, -3.2, 1.5, -3.85, room); // sill

  const label = 'Window (Open / Close)';
  const windowGroup = interactive(new THREE.Group(), 'window', label);
  room.add(windowGroup);

  function sash(cx, z) {
    const g = interactive(new THREE.Group(), 'window', label);
    g.position.set(cx, 2.6, z);
    windowGroup.add(g);
    box(1.15, 0.06, 0.08, frame, 0, 1.05, 0, g);
    box(1.15, 0.06, 0.08, frame, 0, -1.05, 0, g);
    box(0.06, 2.1, 0.08, frame, -0.55, 0, 0, g);
    box(0.06, 2.1, 0.08, frame, 0.55, 0, 0, g);
    box(1.1, 0.04, 0.05, frame, 0, 0, 0, g);
    g.add(new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 2.1),
      new THREE.MeshStandardMaterial({ color: 0xaaccff, transparent: true, opacity: 0.16, depthWrite: false, roughness: 0.1 })
    ));
    return g;
  }
  sash(-3.775, -4);
  const slidingSash = sash(-2.625, -4.1);

  return {
    update(env) {
      skyDay.material.opacity = env.day;
      slidingSash.position.x = -2.625 - 1.1 * env.window;
    },
  };
}
