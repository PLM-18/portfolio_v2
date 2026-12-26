import * as THREE from 'three';
import { box, canvasTexture, cyl, mat } from '../core/helpers';

// Floor, walls (with the window opening) and ceiling.
export function createRoomShell({ room, mats }) {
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

  // Ceiling, facing down into the room. It still blocks sunlight from above
  // (DoubleSide shadows), so the sun only comes in through the window.
  const ceilingMat = mat(0x3d4158, { roughness: 0.95 });
  ceilingMat.shadowSide = THREE.DoubleSide;
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(12.6, 8.3), ceilingMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 5, 0.15);
  ceiling.castShadow = ceiling.receiveShadow = true;
  room.add(ceiling);

  // Crown moulding where the walls meet the ceiling, plus a beam along the open
  // front edge so the cut-away room looks framed rather than unfinished.
  const trim = mat(0x7a809e, { roughness: 0.8 });
  box(12, 0.12, 0.12, trim, 0, 4.94, -3.94, room);
  [-1, 1].forEach((side) => box(0.12, 0.12, 8, trim, side * 5.94, 4.94, 0, room));
  box(12.6, 0.3, 0.3, wall, 0, 4.85, 4.15, room);

  // Flush round ceiling light above the desk area.
  cyl(0.42, 0.04, mats.matteBlack, 0.6, 4.98, -1.6, room);
  cyl(0.36, 0.02, mat(0xfff1dc, { emissive: 0xfff1dc, emissiveIntensity: 0.6 }), 0.6, 4.955, -1.6, room);

  box(3.2, 0.2, 0.2, wall, 0, 0.1, -3.9, room); // skirting behind desk
}
