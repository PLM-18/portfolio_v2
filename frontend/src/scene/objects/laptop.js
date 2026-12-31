import * as THREE from 'three';
import { box, canvasTexture, interactive, mat, rbox } from '../core/helpers';

// Open laptop that runs the music player (its screen is `screenTexture`).
// Returns the world position of its charging port.
export function createLaptop({ room, mats }, screenTexture) {
  const g = interactive(new THREE.Group(), 'laptop', 'Music Laptop (Click Prev / Play / Next)');
  g.position.set(-0.9, 1.58, -2.8);
  g.rotation.y = 0.1;
  room.add(g);

  rbox(0.85, 0.03, 0.58, mats.aluminium, 0, 0.015, 0, g, 0.012);
  const keys = canvasTexture(256, 100, (x, w, h) => {
    x.fillStyle = '#14161d';
    x.fillRect(0, 0, w, h);
    x.fillStyle = '#2e3342';
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 15; c++) x.fillRect(4 + c * 16.6, 4 + r * 18.5, 14, 15);
  });
  const keyboard = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.27), mat(0xffffff, { map: keys.texture, roughness: 0.6 }));
  keyboard.rotation.x = -Math.PI / 2;
  keyboard.position.set(0, 0.034, -0.1);
  g.add(keyboard);
  box(0.3, 0.005, 0.16, mat(0x8e95a3), 0, 0.032, 0.18, g); // trackpad

  const hinge = new THREE.Group();
  hinge.position.set(0, 0.03, -0.29);
  hinge.rotation.x = -0.3;
  g.add(hinge);
  rbox(0.85, 0.55, 0.025, mats.aluminium, 0, 0.275, 0, hinge, 0.01);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.5), new THREE.MeshBasicMaterial({ map: screenTexture }));
  screen.position.set(0, 0.275, 0.014);
  hinge.add(screen);

  g.updateMatrixWorld(true);
  return g.localToWorld(new THREE.Vector3(-0.3, 0.014, -0.295)); // back-left corner
}
