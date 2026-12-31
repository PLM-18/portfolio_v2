import * as THREE from 'three';
import { glow, mat, rbox } from '../core/helpers';

const R = 0.012; // cable radius
const MAT_Y = 1.58 + R; // resting on the desk mat
const GAP_Z = -3.977; // the gap between the back of the desk and the wall
const STRIP_Z = -3.72; // power strip on the floor behind the desk

const v = (p) => (p.isVector3 ? p.clone() : new THREE.Vector3(...p));

function cable(room, points, material) {
  const curve = new THREE.CatmullRomCurve3(points.map(v), false, 'centripetal');
  const segments = Math.max(24, Math.ceil(curve.getLength() * 60));
  const m = new THREE.Mesh(new THREE.TubeGeometry(curve, segments, R, 8, false), material);
  m.castShadow = true;
  room.add(m);
}

// Wraps over the back edge of the desk at `x` and drops into the gap behind it.
const overEdge = (x) => [[x, MAT_Y, -3.88], [x, 1.574, -3.962], [x, 1.5, GAP_Z], [x, 1.3, GAP_Z]];

// Runs down the wall and into a plug on the power strip at `px`.
const toPlug = (x, px) => [[(x + px) / 2, 0.8, GAP_Z], [px, 0.42, GAP_Z], [px, 0.3, -3.9], [px, 0.24, -3.79], [px, 0.17, STRIP_Z], [px, 0.13, STRIP_Z]];

// Runs down the wall and into a port on the back of the PC tower.
const toPc = (x, port) => [
  [(x + port.x) / 2, 1.1, GAP_Z],
  [port.x, 0.95, -3.93],
  [port.x, port.y + 0.03, port.z - 0.06],
  [port.x, port.y, port.z - 0.005],
];

/**
 * Power and data cables for everything on the desk.
 * `ports` holds world-space start points (or short paths) from the devices.
 */
export function createCables({ room }, ports) {
  const black = mat(0x15161b, { roughness: 0.5 });
  const white = mat(0xe8e8ee, { roughness: 0.45 });
  const plugMat = mat(0x2a2c35, { roughness: 0.6 });

  // Power strip, wall socket and the strip's own lead
  rbox(0.7, 0.06, 0.13, mat(0x23252e), 1.2, 0.04, STRIP_Z, room, 0.015);
  rbox(0.04, 0.012, 0.012, glow(0x44ff88), 0.88, 0.072, STRIP_Z + 0.05, room, 0.004);
  rbox(0.12, 0.12, 0.02, mat(0xeeeeee), 2.2, 0.35, -3.99, room, 0.01);
  cable(room, [[1.555, 0.04, STRIP_Z], [1.75, R, -3.79], [2.05, 0.05, -3.93], [2.2, 0.2, GAP_Z], [2.2, 0.3, GAP_Z]], white);

  const plug = (px) => rbox(0.06, 0.06, 0.08, plugMat, px, 0.1, STRIP_Z, room, 0.01);
  [0.95, 1.08, 1.21, 1.34, 1.47].forEach(plug);

  // Monitors and keyboard -> PC
  const { leftMonitor, rightMonitor, keyboard, pc } = ports;
  [[leftMonitor, pc[0]], [rightMonitor, pc[1]]].forEach(([path, port]) => {
    const end = path[path.length - 1];
    cable(room, [...path, [end.x, MAT_Y, -3.84], ...overEdge(end.x), ...toPc(end.x, port)], black);
  });
  rbox(0.05, 0.02, 0.03, plugMat, keyboard.x, keyboard.y, keyboard.z - 0.01, room, 0.006);
  cable(room, [
    [keyboard.x, keyboard.y, keyboard.z - 0.02], [keyboard.x + 0.03, MAT_Y, -3.2],
    [1.2, MAT_Y, -3.55], ...overEdge(1.2), ...toPc(1.2, pc[2]),
  ], black);

  // Laptop charger: out of the back-left corner, behind the left speaker
  const lp = ports.laptop;
  cable(room, [lp, [lp.x - 0.02, MAT_Y, lp.z - 0.12], [-1.15, MAT_Y, -3.6], ...overEdge(-1.1), ...toPlug(-1.1, 0.95)], white);

  // Speakers: straight off the back panel and down
  ports.speakers.forEach((p, i) => {
    const px = i ? 1.21 : 1.08;
    cable(room, [p, [p.x, p.y - 0.06, GAP_Z + 0.004], [p.x, 1.4, GAP_Z], ...toPlug(p.x, px).slice(1)], black);
  });

  // Desk lamp
  const lamp = ports.deskLamp;
  cable(room, [lamp, [lamp.x, MAT_Y, -3.84], ...overEdge(lamp.x), ...toPlug(lamp.x, 1.34)], black);

  // PC power, along the floor to the strip
  const pp = ports.pcPower;
  cable(room, [
    pp, [pp.x - 0.05, 0.05, pp.z - 0.06], [2.4, R, -3.62], [1.75, R, -3.6],
    [1.5, 0.2, STRIP_Z + 0.02], [1.47, 0.13, STRIP_Z],
  ], black);
}
