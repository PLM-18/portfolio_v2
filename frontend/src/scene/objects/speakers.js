import * as THREE from 'three';
import { cyl, glow, interactive, mat, rbox } from '../core/helpers';

// Studio monitors whose woofers pump with the bass.
// `ports` receives the world position of each speaker's rear power socket.
export function createSpeakers({ room, mats }) {
  const ports = [];
  const ringMat = glow(0x27e1ff, 1.6);
  const woofers = [-0.58, 2.98].map((x, i) => {
    const g = interactive(new THREE.Group(), 'music', 'Studio Speakers (Play / Pause)');
    g.position.set(x, 1.58, -3.72);
    g.rotation.y = i ? -0.22 : 0.22;
    room.add(g);

    rbox(0.42, 0.8, 0.42, mats.dark, 0, 0.4, 0, g, 0.03);
    const woofer = cyl(0.14, 0.04, mat(0x2a2d3a, { roughness: 0.9 }), 0, 0.28, 0.215, g, Math.PI / 2);
    cyl(0.05, 0.03, mats.aluminium, 0, 0.62, 0.215, g, Math.PI / 2);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.01, 6, 24), ringMat);
    ring.position.set(0, 0.28, 0.222);
    g.add(ring);
    g.updateMatrixWorld(true);
    ports.push(g.localToWorld(new THREE.Vector3(0, 0.16, -0.212)));
    return woofer;
  });

  return {
    ports,
    update(bass) {
      woofers.forEach((w) => w.scale.setScalar(1 + bass * 0.18));
    },
  };
}
