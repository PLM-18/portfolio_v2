import * as THREE from 'three';
import { box, canvasTexture, interactive, mat } from '../core/helpers';

// [text, colour, x, y, rotation]
const STICKY_NOTES = [
  ['buy coffee', '#ffe066', -1.75, 3.4, 0.08],
  ['TODO: fix bug 42', '#ff9bd2', -1.35, 3.35, -0.06],
  ['wifi: ask Sam', '#9be7ff', -1.65, 2.95, 0.05],
  ['ship it!', '#b9f6ca', -1.2, 2.9, -0.04],
  ['call mom', '#ffd29b', -1.5, 2.5, 0.1],
];

function createStickyNotes(room) {
  return STICKY_NOTES.map(([text, color, x, y, r]) => {
    const tex = canvasTexture(128, 128, (g, w, h) => {
      g.fillStyle = color; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, h - 14, w, 14);
      g.fillStyle = '#2a2a2a'; g.font = 'bold 20px "Segoe Print","Comic Sans MS",cursive'; g.textAlign = 'center';
      text.split(' ').forEach((word, j, words) => g.fillText(word, 64, 64 + (j - (words.length - 1) / 2) * 24));
    });
    const note = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), mat(0xffffff, { map: tex.texture, roughness: 0.9 }));
    note.position.set(x, y, -3.985);
    note.rotation.z = r;
    note.castShadow = true;
    interactive(note, 'note', 'Sticky Note');
    note.userData.r = r;
    room.add(note);
    return note;
  });
}

// Framed poster on a side wall. side = -1 (left wall) or 1 (right wall).
function poster(room, frameMat, z, side, draw) {
  const w = 1, h = 1.4;
  box(0.05, h + 0.1, w + 0.1, frameMat, side * 5.97, 2.9, z, room);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat(0xffffff, { map: canvasTexture(300, 420, draw).texture, roughness: 0.8 }));
  p.position.set(side * 5.94, 2.9, z);
  p.rotation.y = (-side * Math.PI) / 2;
  room.add(p);
}

// Framed print on the back wall above the desk.
function frame(room, frameMat, x, y, w, h, tex) {
  box(w + 0.1, h + 0.1, 0.05, frameMat, x, y, -3.975, room);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat(0xffffff, { map: tex.texture, roughness: 0.8 }));
  p.position.set(x, y, -3.945);
  room.add(p);
}

function createPosters(room, frameMat) {
  poster(room, frameMat, -3.1, -1, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1a0b3d'); g.addColorStop(0.6, '#ff4fa3'); g.addColorStop(1, '#ffb347');
    x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#ffe066'; x.beginPath(); x.arc(150, 190, 70, 0, 7); x.fill();
    x.fillStyle = '#1a0b3d'; x.fillRect(0, 270, w, 150); x.strokeStyle = '#27e1ff'; x.lineWidth = 2;
    for (let i = 0; i < 10; i++) { x.beginPath(); x.moveTo(150, 270); x.lineTo(i * 34 - 10, 420); x.stroke(); x.beginPath(); x.moveTo(0, 285 + i * i * 1.6); x.lineTo(w, 285 + i * i * 1.6); x.stroke(); }
    x.fillStyle = '#fff'; x.font = 'bold 26px sans-serif'; x.textAlign = 'center'; x.fillText('NIGHT DRIVE', 150, 50);
  });
  poster(room, frameMat, -1.6, -1, (x, w, h) => {
    x.fillStyle = '#0a0a14'; x.fillRect(0, 0, w, h);
    const P = ['00100000100', '00010001000', '00111111100', '01101110110', '11111111111', '10111111101', '10100000101', '00011011000'];
    x.fillStyle = '#7ee787'; P.forEach((r, j) => [...r].forEach((c, i) => { if (c === '1') x.fillRect(51 + i * 18, 110 + j * 18, 17, 17); }));
    x.fillStyle = '#fff'; x.font = 'bold 24px monospace'; x.textAlign = 'center'; x.fillText('INSERT COIN', 150, 350);
  });
  poster(room, frameMat, -3.1, 1, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#bfe0ff'); g.addColorStop(1, '#fdf3ff');
    x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#5b3a29'; x.fillRect(142, 220, 16, 140); x.fillStyle = '#9b6bd6';
    for (let i = 0; i < 34; i++) { x.beginPath(); x.arc(150 + Math.cos(i * 1.9) * (30 + i * 2.3), 170 + Math.sin(i * 2.7) * (18 + i * 1.6), 22, 0, 7); x.fill(); }
    x.fillStyle = '#7aa86b'; x.fillRect(0, 360, w, 60); x.fillStyle = '#2c2250'; x.font = 'bold 28px sans-serif'; x.textAlign = 'center'; x.fillText('PRETORIA', 150, 50);
  });
  poster(room, frameMat, -1.6, 1, (x, w, h) => {
    x.fillStyle = '#f3e3c3'; x.fillRect(0, 0, w, h); x.fillStyle = '#14141c'; x.beginPath(); x.arc(150, 190, 115, 0, 7); x.fill();
    x.strokeStyle = '#3a3a48'; for (let r = 40; r < 112; r += 8) { x.beginPath(); x.arc(150, 190, r, 0, 7); x.stroke(); }
    x.fillStyle = '#e0603a'; x.beginPath(); x.arc(150, 190, 34, 0, 7); x.fill();
    x.fillStyle = '#14141c'; x.font = 'bold 30px sans-serif'; x.textAlign = 'center'; x.fillText('LO-FI NIGHTS', 150, 380);
  });
}

function createFrames(room, frameMat) {
  frame(room, frameMat, 0.15, 3.75, 0.7, 0.9, canvasTexture(300, 380, (x, w, h) => {
    x.fillStyle = '#0c0a1c'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 7; i++) { x.strokeStyle = i % 2 ? '#ff3ea5' : '#27e1ff'; x.lineWidth = 5; x.beginPath(); x.arc(150, 190, 24 + i * 20, 0, 7); x.stroke(); }
  }));
  frame(room, frameMat, 1.25, 3.75, 1, 0.7, canvasTexture(400, 280, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ff9a5a'); g.addColorStop(0.6, '#ffd9a0');
    x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#35405e'; x.beginPath(); x.moveTo(0, 170); x.lineTo(90, 70); x.lineTo(170, 150); x.lineTo(260, 50); x.lineTo(400, 170); x.fill();
    x.fillStyle = '#2a6f97'; x.fillRect(0, 170, w, 110); x.fillStyle = 'rgba(255,255,255,.25)';
    for (let i = 0; i < 10; i++) x.fillRect(Math.random() * 350, 180 + i * 10, 50, 2);
  }));
  frame(room, frameMat, 2.35, 3.75, 0.7, 0.9, canvasTexture(300, 380, (x, w, h) => {
    x.fillStyle = '#e9dcc3'; x.fillRect(0, 0, w, h); x.fillStyle = '#e0603a'; x.beginPath(); x.arc(150, 150, 70, 0, 7); x.fill();
    x.strokeStyle = '#2c3e50'; x.lineWidth = 4;
    for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(30, 250 + i * 20); for (let k = 0; k <= 240; k += 10) x.lineTo(30 + k, 250 + i * 20 + Math.sin(k / 20 + i) * 6); x.stroke(); }
  }));
}

// Sticky notes, side-wall posters and framed prints above the desk.
export function createWallDecor({ room, mats }) {
  const notes = createStickyNotes(room);
  createPosters(room, mats.dark);
  createFrames(room, mats.dark);

  return {
    update(t, env) {
      notes.forEach((n, i) => {
        n.rotation.z = n.userData.r + Math.sin(t * 3 + i * 2) * 0.05 * env.window;
      });
    },
  };
}
