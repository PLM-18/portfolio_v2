import { box, mat, rbox } from '../core/helpers';

// Drawer unit beside the desk and the wall shelf that holds the globe.
export function createStorage({ room, mats }) {
  rbox(0.9, 1.1, 0.9, mat(0xdfe3ea, { roughness: 0.5 }), 4.5, 0.55, -3.5, room, 0.03);
  [0.25, 0.55, 0.85].forEach((y) => box(0.4, 0.03, 0.02, mats.dark, 4.5, y, -3.04, room));
  rbox(1.3, 0.06, 0.4, mats.wood, 4.7, 2.8, -3.8, room, 0.015);
}
