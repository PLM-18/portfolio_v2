import * as THREE from 'three';
import { box, cyl, interactive, mat } from '../core/helpers';

// Office chair. Clicking it sits down / stands up.
export function createChair({ room, mats }) {
  const chair = interactive(new THREE.Group(), 'seat', 'Ergonomic Chair (Sit / Stand)');
  chair.position.set(1.2, 0, -1.5);
  chair.rotation.y = -0.2;
  room.add(chair);

  const fabric = mat(0x1a1d28, { roughness: 0.6 });
  cyl(0.05, 0.55, mats.aluminium, 0, 0.3, 0, chair);
  box(0.95, 0.16, 0.95, fabric, 0, 0.9, 0, chair); // seat
  box(0.9, 1.2, 0.14, fabric, 0, 1.55, 0.45, chair).rotation.x = -0.08; // backrest
  box(0.5, 0.3, 0.12, fabric, 0, 2.35, 0.5, chair); // headrest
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
}
