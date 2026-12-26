import * as THREE from 'three';
import { box, cyl, glow, interactive, rbox } from '../core/helpers';

const PANEL_W = 1.62, PANEL_H = 0.94;
const PANEL_Y = 0.8; // panel centre above the desk mat
export const DESK_Y = 1.58; // top of the desk mat

// Thin-bezel monitor on a weighted stand, with a webcam. The screen shows `screenTexture`.
// Returns the world-space path of its cable down the back of the stand.
function createMonitor({ room, mats }, x, rotY, screenTexture, act, label) {
  const g = interactive(new THREE.Group(), act, label);
  g.position.set(x, DESK_Y, -3.56);
  g.rotation.y = rotY;
  room.add(g);

  // Stand: a flat base plate, a column rising behind the panel, and a VESA
  // mount that the panel hangs from, so the stand clearly reaches the screen.
  rbox(0.5, 0.022, 0.3, mats.aluminium, 0, 0.011, -0.06, g, 0.01);
  rbox(0.075, 0.72, 0.05, mats.aluminium, 0, 0.38, -0.135, g, 0.012);
  box(0.035, 0.08, 0.006, mats.matteBlack, 0, 0.2, -0.108, g); // cable clip
  rbox(0.16, 0.16, 0.06, mats.matteBlack, 0, PANEL_Y - 0.06, -0.09, g, 0.01);

  // Panel with a deeper rear housing, chin bar, logo
  rbox(PANEL_W, PANEL_H, 0.032, mats.dark, 0, PANEL_Y, 0, g, 0.008);
  rbox(PANEL_W * 0.62, PANEL_H * 0.6, 0.05, mats.dark, 0, PANEL_Y - 0.04, -0.035, g, 0.02);
  box(PANEL_W, 0.036, 0.036, mats.matteBlack, 0, PANEL_Y - PANEL_H / 2 + 0.018, 0.002, g);
  box(0.11, 0.008, 0.006, mats.aluminium, 0, PANEL_Y - PANEL_H / 2 + 0.018, 0.021, g);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(PANEL_W - 0.03, PANEL_H - 0.055),
    new THREE.MeshBasicMaterial({ map: screenTexture })
  );
  screen.position.set(0, PANEL_Y + 0.01, 0.0165);
  g.add(screen);

  // Faint glass reflection, brighter towards the top edge.
  const sheen = new THREE.Mesh(
    new THREE.PlaneGeometry(PANEL_W - 0.03, PANEL_H - 0.055),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.03, depthWrite: false })
  );
  sheen.position.set(0, PANEL_Y + 0.01, 0.018);
  g.add(sheen);

  // Webcam
  rbox(0.12, 0.028, 0.035, mats.matteBlack, 0, PANEL_Y + PANEL_H / 2 + 0.014, -0.005, g, 0.008);
  cyl(0.009, 0.01, glow(0x10b981, 1.7), 0, PANEL_Y + PANEL_H / 2 + 0.014, 0.013, g, Math.PI / 2);

  g.updateMatrixWorld(true);
  return [[0, 0.7, -0.176], [0, 0.2, -0.176], [0, 0.06, -0.235]].map(([px, py, pz]) => g.localToWorld(new THREE.Vector3(px, py, pz)));
}

export function createMonitors(ctx, { left, right }) {
  return {
    leftCable: createMonitor(ctx, 0.36, 0.12, left, 'monitorLeft', 'Left Monitor: Docs and Hobbies apps (use the dock)'),
    rightCable: createMonitor(ctx, 2.04, -0.12, right, 'monitorRight', 'Live Scratchpad & Audio Spectrum'),
  };
}
