import * as THREE from 'three';
import { box, lerp } from '../core/helpers';

// Desk mouse that follows the real pointer a little.
export function createMouse({ room, mats }) {
  const mouse = new THREE.Group();
  mouse.position.set(2.15, 1.6, -2.84);
  room.add(mouse);

  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), mats.matteBlack);
  body.scale.set(0.07, 0.035, 0.11);
  body.castShadow = true;
  mouse.add(body);
  box(0.012, 0.012, 0.04, new THREE.MeshBasicMaterial({ color: 0x27e1ff }), 0, 0.033, -0.03, mouse);

  return {
    /** `px`, `py` are the pointer position in -0.5..0.5 screen space. */
    update(px, py) {
      mouse.position.x = lerp(mouse.position.x, 2.15 + px * 0.25, 0.2);
      mouse.position.z = lerp(mouse.position.z, -2.84 + py * 0.12, 0.2);
    },
  };
}
