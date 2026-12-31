import * as THREE from 'three';
import { box, cyl, interactive, lerp, mat, rbox } from '../core/helpers';

// Office chair. Clicking it sits down / stands up.
const HOME = { z: -1.5, rot: -0.2 };
const PULLED_OUT = { z: -0.95, rot: -0.95 }; // where it waits during the intro

export function createChair({ room, mats }) {
  const chair = interactive(new THREE.Group(), 'seat', 'Ergonomic Chair (Sit / Stand)');
  chair.position.set(1.2, 0, HOME.z);
  chair.rotation.y = HOME.rot;
  room.add(chair);

  const fabric = mat(0x1a1d28, { roughness: 0.6 });
  // Gas lift from the star base up to a tilt plate under the seat.
  cyl(0.075, 0.12, mats.dark, 0, 0.2, 0, chair); // hub
  cyl(0.045, 0.62, mats.aluminium, 0, 0.5, 0, chair); // column
  box(0.4, 0.05, 0.36, mats.dark, 0, 0.8, 0, chair); // tilt mechanism
  rbox(0.95, 0.16, 0.95, fabric, 0, 0.9, 0, chair, 0.06); // seat
  rbox(0.9, 1.2, 0.14, fabric, 0, 1.55, 0.45, chair, 0.05).rotation.x = -0.08; // backrest
  rbox(0.5, 0.3, 0.12, fabric, 0, 2.35, 0.5, chair, 0.05); // headrest
  box(0.1, 1.1, 0.02, mat(0x27e1ff, { emissive: 0x0a6070 }), 0, 1.55, 0.38, chair); // accent stripe
  [-0.52, 0.52].forEach((x) => {
    box(0.08, 0.05, 0.5, fabric, x, 1.25, 0, chair);
    box(0.06, 0.3, 0.06, fabric, x, 1.07, 0.1, chair);
  });

  // Five-star base with casters
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5;
    const spoke = box(0.7, 0.05, 0.07, mats.dark, Math.sin(a) * 0.35, 0.14, Math.cos(a) * 0.35, chair);
    spoke.rotation.y = a - Math.PI / 2;
    const caster = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), mats.dark);
    caster.position.set(Math.sin(a) * 0.7, 0.07, Math.cos(a) * 0.7);
    chair.add(caster);
  }

  return {
    /** `k` 0 = pulled out from the desk, 1 = tucked in at its usual spot. */
    setTucked(k) {
      chair.position.z = lerp(PULLED_OUT.z, HOME.z, k);
      chair.rotation.y = lerp(PULLED_OUT.rot, HOME.rot, k);
    },
  };
}
