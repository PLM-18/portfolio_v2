import * as THREE from 'three';
import { cyl, glow, interactive, lerp, mat } from '../core/helpers';
import { LIGHT_SCALE, pointLight } from '../core/lighting';

// Standing lamp in the corner by the window.
export function createFloorLamp({ room, scene, mats }) {
  const lamp = interactive(new THREE.Group(), 'floorLamp', 'Floor Lamp (On / Off)');
  lamp.position.set(-4.9, 0, -2.35);
  room.add(lamp);

  cyl(0.25, 0.05, mats.dark, 0, 0.025, 0, lamp);
  cyl(0.03, 2.6, mats.aluminium, 0, 1.3, 0, lamp);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 0.5, 24, 1, true), mat(0xe9d8b4, { side: THREE.DoubleSide }));
  shade.position.y = 2.75;
  lamp.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), glow(0xffe0a8, 2.4));
  bulb.position.y = 2.7;
  lamp.add(bulb);

  const light = pointLight(0xffc680, 1.1, 9, -4.9, 2.8, -2.35);
  scene.add(light);

  return {
    update(state) {
      light.intensity = lerp(light.intensity, state.floorLamp ? 1.1 * LIGHT_SCALE : 0, 0.1);
      shade.material.emissive.setHex(state.floorLamp ? 0x6b5530 : 0);
      bulb.material.color.setHex(state.floorLamp ? 0xffe0a8 : 0x444444).multiplyScalar(state.floorLamp ? 2.4 : 1);
    },
  };
}
