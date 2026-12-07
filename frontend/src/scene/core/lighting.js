import * as THREE from 'three';
import { lerp } from './helpers';

// The scene was tuned with Three.js' legacy lighting model. Modern Three.js
// uses physical units, so intensities are scaled by PI and point lights use
// linear decay to keep the original look.
export const LIGHT_SCALE = Math.PI;

export function pointLight(color, intensity, distance, x, y, z) {
  const light = new THREE.PointLight(color, intensity * LIGHT_SCALE, distance, 1);
  light.position.set(x, y, z);
  return light;
}

export function createLighting({ scene }) {
  const hemi = new THREE.HemisphereLight(0xbfd8ff, 0x3a2a22, 0.6 * LIGHT_SCALE);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xffe2b0, LIGHT_SCALE);
  sun.position.set(-6.8, 10.4, -14.5);
  sun.target.position.set(-2, 0, -0.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);

  const deskLampLight = pointLight(0xffb866, 1.15, 7.5, 3.25, 2.55, -3.35);
  const monitorGlow = pointLight(0x7fb5ff, 0.55, 5, 1.2, 2.4, -2.6);
  const ledGlow = pointLight(0xff00ff, 0.85, 6, 1.2, 3, -3.5);
  scene.add(deskLampLight, monitorGlow, ledGlow);

  const sunColor = new THREE.Color(0xffe2b0);
  const moonColor = new THREE.Color(0x8aa4ff);
  const ledColor = new THREE.Color();

  return {
    ledColor,
    update(t, env, state) {
      sun.color.copy(moonColor).lerp(sunColor, env.day);
      sun.intensity = LIGHT_SCALE * (0.3 + 1.1 * env.day) * (1 - 0.96 * env.curtains) * (1 - 0.6 * env.rain);
      hemi.intensity = LIGHT_SCALE * (0.2 + 0.5 * env.day) * (1 - 0.6 * env.curtains) * (1 - 0.25 * env.rain);
      const lampTarget = state.deskLamp ? LIGHT_SCALE * (0.75 + 1.1 * (1 - env.day * (1 - env.curtains))) : 0;
      deskLampLight.intensity = lerp(deskLampLight.intensity, lampTarget, 0.1);

      // Slowly cycling RGB for the desk LED strips.
      ledColor.setHSL((t * 0.08) % 1, 1, 0.55);
      ledGlow.color.copy(ledColor);
    },
  };
}
