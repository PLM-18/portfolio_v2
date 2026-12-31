import * as THREE from 'three';
import { box, canvasTexture, mat, rbox, setGlowColor } from '../core/helpers';

// Desk, desk mat, rug and the RGB LED strips.
export function createDesk({ room, mats }) {
  rbox(5.2, 0.12, 1.5, mats.wood, 1.2, 1.5, -3.2, room, 0.03);
  [-1.25, 3.65].forEach((x) => {
    rbox(0.12, 1.44, 1.3, mats.black, x, 0.72, -3.2, room, 0.02);
    rbox(0.12, 0.08, 1.5, mats.black, x, 0.04, -3.2, room, 0.02);
  });
  box(5, 0.1, 0.05, mats.black, 1.2, 1.3, -3.8, room);

  const matTop = canvasTexture(1024, 256, (x, w, h) => {
    x.fillStyle = '#161924';
    x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(255,255,255,.06)';
    for (let i = 0; i < w; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); }
    for (let j = 0; j < h; j += 32) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); }
    x.strokeStyle = '#27e1ff';
    x.setLineDash([10, 6]);
    x.lineWidth = 3;
    x.strokeRect(10, 10, w - 20, h - 20);
  });
  const matSide = mat(0x161924, { roughness: 0.95 });
  const deskMat = new THREE.Mesh(
    new THREE.BoxGeometry(5, 0.02, 1.3),
    [matSide, matSide, mat(0xffffff, { map: matTop.texture, roughness: 0.95 }), matSide, matSide, matSide]
  );
  deskMat.position.set(1.2, 1.57, -3.25);
  deskMat.receiveShadow = true;
  room.add(deskMat);

  box(5.5, 0.02, 3.6, mat(0x3a2f5c, { roughness: 1 }), 1.2, 0.011, -1.6, room); // rug

  const led = new THREE.MeshBasicMaterial({ color: 0xff00ff });
  box(4.4, 0.04, 0.04, led, 1.2, 3.12, -3.97, room);
  box(4.8, 0.03, 0.03, led, 1.2, 1.4, -3.88, room);

  return {
    update(ledColor) {
      setGlowColor(led.color, ledColor, 1.6);
    },
  };
}
