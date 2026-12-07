import * as THREE from 'three';
import { cyl, interactive, lerp, mat } from '../core/helpers';

// Two cloth panels that slide closed and billow when the window is open.
export function createCurtains({ room }) {
  cyl(0.025, 3.8, mat(0x222222), -3.2, 3.95, -3.8, room, 0).rotation.z = Math.PI / 2;

  const cloth = mat(0x8a5fb0, { roughness: 0.95, side: THREE.DoubleSide });
  const panels = [-1, 1].map((side) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.6, 16, 10), cloth);
    m.position.set(-3.2 + side * 1.55, 2.6, -3.82);
    m.castShadow = m.receiveShadow = true;
    interactive(m, 'curtains', 'Curtains (Draw / Open)');
    m.userData.side = side;
    m.userData.base = m.geometry.attributes.position.array.slice();
    room.add(m);
    return m;
  });

  return {
    update(t, env) {
      panels.forEach((c) => {
        c.scale.x = lerp(0.28, 1, env.curtains);
        c.position.x = -3.2 + c.userData.side * lerp(1.55, 0.68, env.curtains);
        const p = c.geometry.attributes.position, b = c.userData.base;
        for (let i = 0; i < p.count; i++) {
          const x = b[i * 3], y = b[i * 3 + 1], low = Math.pow((1.3 - y) / 2.6, 1.2);
          p.setZ(i, Math.sin(x * 13) * 0.06 + env.window * low * (0.28 + 0.15 * Math.sin(t * 1.4 + x * 3) + 0.12 * Math.sin(t * 3.1 + y * 5 + x * 5)));
        }
        p.needsUpdate = true;
        c.geometry.computeVertexNormals();
      });
    },
  };
}
