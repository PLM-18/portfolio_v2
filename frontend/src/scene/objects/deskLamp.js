import * as THREE from 'three';
import { box, cyl, glow, interactive, mat } from '../core/helpers';

// Articulated architect lamp. The light itself lives in core/lighting.js.
export function createDeskLamp({ room, mats }) {
  const lamp = interactive(new THREE.Group(), 'deskLamp', 'Architect Lamp (On / Off)');
  lamp.position.set(3.48, 1.58, -3.58);
  room.add(lamp);

  // Weighted base + swivel turret
  cyl(0.18, 0.045, mats.matteBlack, 0, 0.0225, 0, lamp);
  cyl(0.15, 0.015, mats.aluminium, 0, 0.05, 0, lamp);
  cyl(0.042, 0.09, mats.matteBlack, 0, 0.09, 0, lamp);

  // Lower dual-strut spring arm
  const lowerArm = new THREE.Group();
  lowerArm.position.set(0, 0.12, 0);
  lowerArm.rotation.z = -0.34;
  lamp.add(lowerArm);
  box(0.018, 0.56, 0.018, mats.aluminium, -0.018, 0.28, 0, lowerArm);
  box(0.018, 0.56, 0.018, mats.aluminium, 0.018, 0.28, 0, lowerArm);
  cyl(0.008, 0.42, new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9 }), 0, 0.26, 0.022, lowerArm);

  // Elbow joint
  const elbow = new THREE.Group();
  elbow.position.set(0.19, 0.64, 0);
  lamp.add(elbow);
  cyl(0.036, 0.065, mats.matteBlack, 0, 0, 0, elbow, Math.PI / 2);
  cyl(0.018, 0.075, mats.aluminium, 0, 0, 0, elbow, Math.PI / 2);

  // Upper arm
  const upperArm = new THREE.Group();
  upperArm.rotation.z = 0.72;
  elbow.add(upperArm);
  box(0.016, 0.54, 0.016, mats.aluminium, -0.015, 0.27, 0, upperArm);
  box(0.016, 0.54, 0.016, mats.aluminium, 0.015, 0.27, 0, upperArm);

  // Dome head + bulb
  const head = new THREE.Group();
  // Hangs off the end of the upper arm, tilted down towards the keyboard.
  head.position.set(-0.244, 0.894, 0.03);
  head.rotation.set(-0.18, 0, -0.48);
  lamp.add(head);
  cyl(0.045, 0.1, mats.matteBlack, 0, 0.12, 0, head);
  head.add(new THREE.Mesh(
    new THREE.ConeGeometry(0.22, 0.26, 28, 1, true),
    mat(0x1b1e29, { side: THREE.DoubleSide, roughness: 0.35, metalness: 0.4 })
  ));
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.218, 0.008, 8, 28), mats.aluminium);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -0.13;
  head.add(rim);

  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 12), glow(0xffd9a0, 2.6));
  bulb.position.y = -0.06;
  head.add(bulb);

  return {
    cablePort: new THREE.Vector3(3.48, 1.595, -3.76),
    update(state) {
      bulb.material.color.setHex(state.deskLamp ? 0xffd9a0 : 0x3b3f4c).multiplyScalar(state.deskLamp ? 2.6 : 1);
    },
  };
}
