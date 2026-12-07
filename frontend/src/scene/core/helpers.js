import * as THREE from 'three';

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;

export const mat = (color, opts = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0.1, ...opts });

export function box(w, h, d, material, x, y, z, parent) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true;
  parent.add(o);
  return o;
}

export function cyl(r, h, material, x, y, z, parent, rx = 0) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24), material);
  o.position.set(x, y, z);
  o.rotation.x = rx;
  o.castShadow = true;
  parent.add(o);
  return o;
}

/** A 2D canvas wrapped in a Three.js texture. `draw(ctx, w, h)` paints it once. */
export function canvasTexture(w, h, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (draw) draw(ctx, w, h);
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return { canvas, ctx, texture };
}

export function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

/** Marks an object as clickable. `act` is dispatched by the interaction layer. */
export function interactive(object, act, label) {
  object.userData = { ...object.userData, act, label };
  return object;
}
