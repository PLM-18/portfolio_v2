import * as THREE from 'three';
import { box, canvasTexture, mat } from '../core/helpers';

// Floor, walls (with the window opening) and ceiling.
export function createRoomShell({ room }) {
  const planks = canvasTexture(512, 512, (x, w) => {
    for (let i = 0; i < 8; i++) {
      x.fillStyle = `hsl(26,${35 + Math.random() * 10}%,${28 + Math.random() * 10}%)`;
      x.fillRect(0, i * 64, w, 62);
      x.fillStyle = 'rgba(0,0,0,.35)';
      x.fillRect(0, i * 64 + 62, w, 2);
      for (let k = 0; k < 40; k++) {
        x.fillStyle = 'rgba(0,0,0,.06)';
        x.fillRect(Math.random() * w, i * 64 + Math.random() * 60, 60 + Math.random() * 120, 1);
      }
    }
  });
  planks.texture.wrapS = planks.texture.wrapT = THREE.RepeatWrapping;
  planks.texture.repeat.set(3, 2);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 8), mat(0xffffff, { map: planks.texture, roughness: 0.45 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  room.add(floor);

  const wall = mat(0x6d7392, { roughness: 0.9 });
  box(1.6, 5, 0.3, wall, -5.2, 2.5, -4.15, room);
  box(8, 5, 0.3, wall, 2, 2.5, -4.15, room);
  box(2.4, 1.5, 0.3, wall, -3.2, 0.75, -4.15, room); // below window
  box(2.4, 1.3, 0.3, wall, -3.2, 4.35, -4.15, room); // above window
  box(0.3, 5, 8, wall, -6.15, 2.5, 0, room);
  box(0.3, 5, 8, wall, 6.15, 2.5, 0, room);

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(13, 9), new THREE.MeshStandardMaterial({ color: 0x444860 }));
  ceiling.material.shadowSide = THREE.FrontSide;
  ceiling.rotation.x = -Math.PI / 2;
  ceiling.position.set(0, 5, 0);
  ceiling.castShadow = true;
  room.add(ceiling);

  box(3.2, 0.2, 0.2, wall, 0, 0.1, -3.9, room); // skirting behind desk
}
