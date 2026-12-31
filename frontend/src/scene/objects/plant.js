import * as THREE from 'three';
import { cyl, mat } from '../core/helpers';

// Potted floor plant that sways in the breeze when the window is open.
export function createPlant({ room }) {
  const plant = new THREE.Group();
  plant.position.set(5.3, 0, -3.3);
  room.add(plant);
  cyl(0.25, 0.5, mat(0xc9b39a), 0, 0.25, 0, plant);
  for (let i = 0; i < 10; i++) {
    const a = i * 0.9;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), mat(0x2f8f4e));
    leaf.scale.set(0.5, 1.6, 0.25);
    leaf.position.set(Math.sin(a) * 0.22, 0.8 + i * 0.1, Math.cos(a) * 0.22);
    leaf.rotation.set(Math.cos(a) * 0.6, 0, -Math.sin(a) * 0.6);
    leaf.castShadow = true;
    plant.add(leaf);
  }

  return {
    update(t, env) {
      plant.rotation.z = Math.sin(t * 1.7) * 0.025 * env.window;
    },
  };
}
