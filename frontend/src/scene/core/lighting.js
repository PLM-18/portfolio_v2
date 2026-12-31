import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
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

export function createLighting({ scene, renderer }) {
  // Soft studio reflections so metal and glossy surfaces have something to reflect.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.environment = envMap;

  const hemi = new THREE.HemisphereLight(0xbfd8ff, 0x3a2a22, 0.6 * LIGHT_SCALE);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xffe2b0, LIGHT_SCALE);
  sun.position.set(-6.8, 10.4, -14.5);
  sun.target.position.set(-2, 0, -0.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 4; // soft edges
  sun.shadow.blurSamples = 12;
  scene.add(sun, sun.target);

  const deskLampLight = pointLight(0xffb866, 0.6, 7.5, 3.1, 2.35, -3.3);

  // The lamp head also throws a pool of light with real shadows onto the desk.
  const lampSpot = new THREE.SpotLight(0xffc27a, 0, 6, 0.85, 0.65, 1);
  lampSpot.position.set(3.2, 2.41, -3.54); // inside the lamp head (see objects/deskLamp.js)
  lampSpot.target.position.set(2.77, 1.58, -3.39);
  lampSpot.castShadow = true;
  lampSpot.shadow.mapSize.set(1024, 1024);
  lampSpot.shadow.bias = -0.0004;
  lampSpot.shadow.normalBias = 0.015;
  lampSpot.shadow.radius = 3;
  lampSpot.shadow.camera.near = 0.1;
  scene.add(lampSpot, lampSpot.target);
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
      deskLampLight.intensity = lerp(deskLampLight.intensity, lampTarget * 0.45, 0.1);
      lampSpot.intensity = lerp(lampSpot.intensity, lampTarget * 0.7, 0.1);
      scene.environmentIntensity = (0.04 + 0.1 * env.day * (1 - env.curtains)) * (1 - 0.3 * env.rain);

      // Slowly cycling RGB for the desk LED strips.
      ledColor.setHSL((t * 0.08) % 1, 1, 0.55);
      ledGlow.color.copy(ledColor);
    },
  };
}
