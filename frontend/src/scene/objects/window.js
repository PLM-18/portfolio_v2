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

const SASH_W = 1.1, SASH_H = 2.0;
const OPEN_ANGLE = 1.2; // radians each sash swings out when fully open

// Window frame, two outward-opening casement sashes, and the day/night sky behind it.
export function createWindow({ room }) {
  const skyNight = new THREE.Mesh(new THREE.PlaneGeometry(9, 7), new THREE.MeshBasicMaterial({ map: skyTexture(true).texture }));
  skyNight.position.set(-3.2, 2.6, -6);
  const skyDay = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 7),
    new THREE.MeshBasicMaterial({ map: skyTexture(false).texture, transparent: true, depthWrite: false })
  );
  skyDay.position.set(-3.2, 2.6, -5.9);
  room.add(skyNight, skyDay);

  // Everything in this group toggles the window, so the frame, the glass and
  // the open gap are all clickable and the hover outline covers the whole window.
  const windowGroup = interactive(new THREE.Group(), 'window', 'Window (Open / Close)');
  room.add(windowGroup);

  const frame = mat(0xe8e8ee, { roughness: 0.5 });
  box(2.5, 0.1, 0.2, frame, -3.2, 1.55, -4.05, windowGroup);
  box(2.5, 0.1, 0.2, frame, -3.2, 3.65, -4.05, windowGroup);
  box(0.1, 2.2, 0.2, frame, -4.35, 2.6, -4.05, windowGroup);
  box(0.1, 2.2, 0.2, frame, -2.05, 2.6, -4.05, windowGroup);
  box(2.8, 0.06, 0.4, frame, -3.2, 1.5, -3.85, windowGroup); // sill

  // Invisible pane filling the opening: catches clicks when the sashes are swung out.
  const hitArea = new THREE.Mesh(
    new THREE.PlaneGeometry(SASH_W * 2, SASH_H),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  hitArea.position.set(-3.2, 2.6, -3.99);
  windowGroup.add(hitArea);

  const glass = new THREE.MeshStandardMaterial({ color: 0xbfdcff, transparent: true, opacity: 0.22, depthWrite: false, roughness: 0.05, metalness: 0.1 });

  // side = -1: hinged on the left edge, side = 1: hinged on the right edge.
  function sash(side) {
    const hinge = new THREE.Group();
    hinge.position.set(-3.2 + side * SASH_W, 2.6, -4.11);
    windowGroup.add(hinge);
    const g = new THREE.Group();
    g.position.x = -side * SASH_W / 2; // the sash hangs off its hinge
    hinge.add(g);
    box(SASH_W, 0.06, 0.07, frame, 0, SASH_H / 2 - 0.03, 0, g);
    box(SASH_W, 0.06, 0.07, frame, 0, -SASH_H / 2 + 0.03, 0, g);
    box(0.06, SASH_H, 0.07, frame, -SASH_W / 2 + 0.03, 0, 0, g);
    box(0.06, SASH_H, 0.07, frame, SASH_W / 2 - 0.03, 0, 0, g);
    box(SASH_W, 0.04, 0.04, frame, 0, 0.1, 0, g); // glazing bar
    box(0.03, 0.14, 0.04, mat(0x9aa3b5, { metalness: 0.8, roughness: 0.3 }), side * (SASH_W / 2 - 0.08), 0, 0.05, g); // handle
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(SASH_W - 0.06, SASH_H - 0.06), glass));
    return hinge;
  }
  const left = sash(-1);
  const right = sash(1);

  return {
    update(env) {
      skyDay.material.opacity = env.day;
      // Swing outwards (away from the room); env.window eases 0..1.
      left.rotation.y = OPEN_ANGLE * env.window;
      right.rotation.y = -OPEN_ANGLE * env.window;
    },
  };
}
