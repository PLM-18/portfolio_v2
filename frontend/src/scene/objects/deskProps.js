import * as THREE from 'three';
import { box, cyl, glow, mat } from '../core/helpers';

function createMug(room) {
  const mug = new THREE.Group();
  mug.position.set(2.85, 1.58, -2.84);
  room.add(mug);
  cyl(0.085, 0.15, mat(0xf2efe8, { roughness: 0.4 }), 0, 0.075, 0, mug);
  cyl(0.07, 0.005, mat(0x2b1a10), 0, 0.148, 0, mug);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 8, 14, Math.PI), mat(0xf2efe8));
  handle.rotation.z = -Math.PI / 2;
  handle.position.set(0.085, 0.075, 0);
  mug.add(handle);

  return [0, 1, 2].map(() => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.03, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2, depthWrite: false })
    );
    mug.add(m);
    return m;
  });
}

function createHeadset(room, mats) {
  const hp = new THREE.Group();
  hp.position.set(3.25, 1.58, -2.84);
  room.add(hp);

  // Stand: weighted base, post, curved cradle
  cyl(0.125, 0.022, mats.matteBlack, 0, 0.011, 0, hp);
  cyl(0.115, 0.008, mats.aluminium, 0, 0.024, 0, hp);
  cyl(0.018, 0.48, mats.aluminium, 0, 0.26, 0, hp);
  const cradle = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.022, 12, 24, Math.PI), mats.matteBlack);
  cradle.rotation.z = Math.PI;
  cradle.rotation.y = Math.PI / 2;
  cradle.position.set(0, 0.51, 0);
  hp.add(cradle);
  box(0.048, 0.022, 0.13, mats.matteBlack, 0, 0.495, 0, hp);

  // Headset resting on the cradle
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.022, 12, 24, Math.PI), mat(0x232736, { roughness: 0.5 }));
  band.position.set(0, 0.36, 0);
  hp.add(band);
  const pad = new THREE.Mesh(new THREE.TorusGeometry(0.128, 0.014, 10, 20, Math.PI * 0.55), mat(0x11131a));
  pad.rotation.z = Math.PI * 0.225;
  pad.position.set(0, 0.365, 0);
  hp.add(pad);
  [-0.145, 0.145].forEach((x) => {
    box(0.015, 0.08, 0.02, mats.aluminium, x, 0.32, 0, hp);
    cyl(0.065, 0.048, mats.matteBlack, x, 0.24, 0, hp, 0).rotation.z = Math.PI / 2;
    cyl(0.068, 0.022, mat(0x1a1d28, { roughness: 0.9 }), x * 0.85, 0.24, 0, hp, 0).rotation.z = Math.PI / 2;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.006, 8, 24), glow(0xff3ea5));
    ring.rotation.y = Math.PI / 2;
    ring.position.set(x + (x > 0 ? 0.025 : -0.025), 0.24, 0);
    hp.add(ring);
  });
}

function createPhoneAndSucculent(room, mats) {
  const phone = new THREE.Group();
  phone.position.set(0.06, 1.59, -2.74);
  phone.rotation.y = 0.4;
  room.add(phone);
  box(0.15, 0.012, 0.3, mats.dark, 0, 0, 0, phone);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.28), new THREE.MeshBasicMaterial({ color: 0x1d3b73 }));
  screen.rotation.x = -Math.PI / 2;
  screen.position.y = 0.0065;
  phone.add(screen);

  cyl(0.1, 0.14, mat(0xc9b39a), 4.3, 1.17, -3.5, room);
  for (let i = 0; i < 6; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), mat(0x3fa86b));
    leaf.scale.set(0.6, 1.4, 0.6);
    leaf.position.set(4.3 + Math.cos(i) * 0.06, 1.3 + (i % 3) * 0.04, -3.5 + Math.sin(i) * 0.06);
    leaf.rotation.z = Math.cos(i) * 0.5;
    room.add(leaf);
  }
}

// Coffee mug with steam, headset on its stand, phone and succulent.
export function createDeskProps({ room, mats }) {
  const steam = createMug(room);
  createHeadset(room, mats);
  createPhoneAndSucculent(room, mats);

  return {
    update(t) {
      steam.forEach((s, i) => {
        const u = (t * 0.3 + i / 3) % 1;
        s.position.set(Math.sin(t * 2 + i) * 0.02, 0.17 + u * 0.25, 0);
        s.material.opacity = 0.25 * (1 - u);
        s.scale.setScalar(1 + u * 2);
      });
    },
  };
}
