import * as THREE from 'three';
import { box, interactive } from '../core/helpers';

const PANEL_W = 1.62, PANEL_H = 0.94;

// Thin-bezel monitor on a stand, with a webcam. The screen shows `screenTexture`.
function createMonitor({ room, mats }, x, rotY, screenTexture, act, label) {
  const g = interactive(new THREE.Group(), act, label);
  g.position.set(x, 1.56, -3.56);
  g.rotation.y = rotY;
  room.add(g);

  // Stand base + angled neck, VESA bracket
  box(0.56, 0.018, 0.34, mats.aluminium, 0, 0.009, 0.04, g);
  box(0.085, 0.42, 0.045, mats.matteBlack, 0, 0.21, -0.06, g).rotation.x = -0.12;
  box(0.28, 0.28, 0.04, mats.matteBlack, 0, 0.78, -0.03, g);

  // Panel, chin bar, logo
  box(PANEL_W, PANEL_H, 0.032, mats.dark, 0, 0.78, 0, g);
  box(PANEL_W, 0.036, 0.036, mats.matteBlack, 0, 0.78 - PANEL_H / 2 + 0.018, 0.002, g);
  box(0.11, 0.008, 0.006, mats.aluminium, 0, 0.78 - PANEL_H / 2 + 0.018, 0.021, g);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(PANEL_W - 0.03, PANEL_H - 0.055),
    new THREE.MeshBasicMaterial({ map: screenTexture })
  );
  screen.position.set(0, 0.79, 0.018);
  g.add(screen);

  const sheen = new THREE.Mesh(
    new THREE.PlaneGeometry(PANEL_W - 0.03, PANEL_H - 0.055),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.035, depthWrite: false })
  );
  sheen.position.set(0, 0.79, 0.02);
  g.add(sheen);

  // Webcam
  box(0.12, 0.028, 0.035, mats.matteBlack, 0, 0.78 + PANEL_H / 2 + 0.014, -0.005, g);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.01, 12), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
  lens.rotation.x = Math.PI / 2;
  lens.position.set(0, 0.78 + PANEL_H / 2 + 0.014, 0.013);
  g.add(lens);

  return g;
}

export function createMonitors(ctx, { left, right }) {
  createMonitor(ctx, 0.36, 0.12, left, 'monitorLeft', 'Left Monitor: Docs and Hobbies apps (use the dock)');
  createMonitor(ctx, 2.04, -0.12, right, 'monitorRight', 'Live Scratchpad & Audio Spectrum');
}
