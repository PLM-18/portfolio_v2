import * as THREE from 'three';
import { box, cyl, glow, mat, rbox, setGlowColor } from '../core/helpers';

const W = 0.42, H = 0.95, D = 0.86;

// PC tower under the desk, with RGB fans that follow the desk LEDs.
// Returns the world positions of its rear ports for the cables.
export function createPc({ room, mats }) {
  const g = new THREE.Group();
  g.position.set(3.05, 0, -3.22);
  room.add(g);

  const y0 = 0.03; // raised on feet
  [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => cyl(0.03, y0, mats.dark, sx * (W / 2 - 0.05), y0 / 2, sz * (D / 2 - 0.06), g)));
  rbox(W, H, D, mats.matteBlack, 0, y0 + H / 2, 0, g, 0.025);

  // Front: mesh panel with three fans
  rbox(W - 0.03, H - 0.05, 0.02, mat(0x0d0f16, { roughness: 0.9 }), 0, y0 + H / 2, D / 2 + 0.002, g, 0.008);
  const fanMat = glow(0x27e1ff);
  const fans = [0.24, 0.5, 0.76].map((y) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.008, 8, 40), fanMat);
    ring.position.set(0, y0 + y * H, D / 2 + 0.015);
    g.add(ring);
    const hub = cyl(0.035, 0.01, mats.dark, 0, y0 + y * H, D / 2 + 0.012, g, Math.PI / 2);
    for (let i = 0; i < 5; i++) {
      const blade = box(0.1, 0.004, 0.035, mat(0x1d2130, { roughness: 0.6 }), 0, 0, 0, hub);
      blade.rotation.y = (i * Math.PI * 2) / 5;
      blade.translateX(0.06);
    }
    return hub;
  });

  // Tinted side window facing the room, with a light strip inside
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(D - 0.12, H - 0.16),
    new THREE.MeshStandardMaterial({ color: 0x0b1020, transparent: true, opacity: 0.55, roughness: 0.05, metalness: 0.3 })
  );
  glass.rotation.y = -Math.PI / 2;
  glass.position.set(-W / 2 - 0.002, y0 + H / 2, 0);
  g.add(glass);
  box(0.01, 0.01, D - 0.2, fanMat, -W / 2 + 0.04, y0 + H - 0.1, 0, g);
  box(0.12, 0.3, 0.2, mats.dark, -0.05, y0 + 0.55, -0.1, g); // GPU-ish block behind the glass

  // Power button
  cyl(0.012, 0.006, glow(0xffffff, 1.4), 0.12, y0 + H + 0.003, D / 2 - 0.06, g);

  g.updateMatrixWorld(true);
  const rear = (x, y) => g.localToWorld(new THREE.Vector3(x, y, -D / 2));

  return {
    ports: { data: [rear(-0.1, 0.82), rear(-0.02, 0.82), rear(0.08, 0.76)], power: rear(0.1, 0.22) },
    update(t, ledColor) {
      setGlowColor(fanMat.color, ledColor, 1.7);
      fans.forEach((f, i) => (f.rotation.y = t * (9 + i)));
    },
  };
}
