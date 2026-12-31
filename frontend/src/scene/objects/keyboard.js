import * as THREE from 'three';
import { canvasTexture, mat, rbox, setGlowColor } from '../core/helpers';
import { KEYBOARD_LAYOUT } from '../../data/keyboardLayout';

const UNIT = 0.072;
const LEGEND_W = 1024, LEGEND_H = 340;
const hue = new THREE.Color();

// Mechanical keyboard whose keys press down and glow as you type.
export function createKeyboard({ room, mats }) {
  const kb = new THREE.Group();
  kb.position.set(0.95, 1.58, -2.84);
  room.add(kb);

  rbox(1.12, 0.032, 0.39, mats.dark, 0, 0.016, 0, kb, 0.01); // case
  rbox(1.12, 0.028, 0.12, mat(0x232736, { roughness: 0.85 }), 0, 0.014, 0.255, kb, 0.012); // wrist rest

  const keyCaps = [];
  const keyGlows = [];
  const keyByChar = {};
  let spacebar = 0;

  // Key legends are painted on one transparent canvas laid over the caps.
  const legend = canvasTexture(LEGEND_W, LEGEND_H);
  const legendPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(15 * UNIT, 5 * 0.064),
    new THREE.MeshBasicMaterial({ map: legend.texture, transparent: true, opacity: 0.9, depthWrite: false })
  );
  legendPlane.rotation.x = -Math.PI / 2;
  legendPlane.position.set(0, 0.061, 0);
  kb.add(legendPlane);

  const capDark = mat(0x1b1f2e, { roughness: 0.45 });
  const capModifier = mat(0x252b3d, { roughness: 0.45 });
  const capAccent = mat(0x0d4f63, { roughness: 0.4 });

  KEYBOARD_LAYOUT.forEach((row, r) => {
    let u = 0;
    const z = -0.128 + r * 0.064;
    row.forEach((k) => {
      const x = (-7.5 + u + k.w / 2) * UNIT;
      const capW = k.w * UNIT - 0.008;
      const isModifier = k.w > 1 && k.l !== 'SPACE';
      const isAccent = k.l === 'ESC' || k.l === 'ENTER' || k.l === 'SPACE';

      const cap = new THREE.Mesh(new THREE.BoxGeometry(capW, 0.024, 0.052), isAccent ? capAccent : isModifier ? capModifier : capDark);
      cap.position.set(x, 0.046, z);
      cap.castShadow = true;
      kb.add(cap);

      const glowMat = new THREE.MeshBasicMaterial({ color: 0x27e1ff });
      const glow = new THREE.Mesh(new THREE.BoxGeometry(capW + 0.004, 0.006, 0.058), glowMat);
      glow.position.set(x, 0.034, z);
      kb.add(glow);

      const idx = keyCaps.length;
      keyCaps.push({ mesh: cap, baseY: 0.046, press: 0, w: k.w, label: k.l, r, u });
      keyGlows.push(glowMat);

      if (k.l === 'SPACE') spacebar = idx;
      if (k.l.length === 1) keyByChar[k.l] = idx;
      if (k.l === 'BKSP') keyByChar.BACKSPACE = idx;
      if (k.l === 'ENTER' || k.l === 'TAB' || k.l === 'SHIFT') keyByChar[k.l] = idx;

      u += k.w;
    });
  });

  function drawLegend() {
    const x = legend.ctx;
    x.clearRect(0, 0, LEGEND_W, LEGEND_H);
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    keyCaps.forEach((k) => {
      const cx = ((k.u + k.w / 2) / 15) * LEGEND_W;
      const cy = ((k.r + 0.5) / 5) * LEGEND_H + k.press * 8;
      x.font = k.label.length > 1 ? 'bold 16px sans-serif' : 'bold 26px sans-serif';
      x.fillStyle = k.press > 0.1 ? '#ffffff' : k.label === 'SPACE' ? '#7ee787' : '#27e1ff';
      x.fillText(k.label === 'SPACE' ? '━━━━━' : k.label, cx, cy);
    });
    legend.texture.needsUpdate = true;
  }
  drawLegend();

  // Physical key code -> key cap index, for keys currently held down.
  const held = {};
  let wasPressed = false;

  function keyIndexFor(key) {
    if (key === ' ') return spacebar;
    const k = key.toUpperCase();
    if (k in keyByChar) return keyByChar[k];
    return Math.floor(Math.random() * keyCaps.length);
  }

  return {
    press(code, key) {
      held[code] = keyIndexFor(key);
    },
    release(code) {
      delete held[code];
    },
    releaseAll() {
      for (const c in held) delete held[c];
    },
    update(t) {
      for (const c in held) keyCaps[held[c]].press = 1;
      let anyPressed = false;
      keyCaps.forEach((k, i) => {
        anyPressed = anyPressed || k.press > 0.02;
        setGlowColor(keyGlows[i].color, hue.setHSL(((k.u + k.w * 0.5) * 0.04 + t * 0.25) % 1, 1, 0.52), 0.7 + k.press * 1.2);
        k.press *= 0.84;
        k.mesh.position.y = k.baseY - k.press * 0.013;
      });
      if (anyPressed || wasPressed) drawLegend();
      wasPressed = anyPressed;
    },
  };
}
