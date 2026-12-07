import * as THREE from 'three';
import { roomStore } from '../state/roomStore';
import { readFrequencies, music } from '../audio/lofiMusic';
import { updateRainAudio } from '../audio/rainAudio';
import { lerp } from './core/helpers';
import { createMaterials } from './core/materials';
import { createLighting } from './core/lighting';
import { createCameraRig } from './core/cameraRig';
import { createInteractions } from './core/interaction';
import { disposeObject } from './core/dispose';
import { createScreens } from './screens/createScreens';
import { createRoomShell } from './objects/roomShell';
import { createWindow } from './objects/window';
import { createCurtains } from './objects/curtains';
import { createDesk } from './objects/desk';
import { createMonitors } from './objects/monitors';
import { createSpeakers } from './objects/speakers';
import { createLaptop } from './objects/laptop';
import { createKeyboard } from './objects/keyboard';
import { createMouse } from './objects/mouse';
import { createDeskProps } from './objects/deskProps';
import { createDeskLamp } from './objects/deskLamp';
import { createChair } from './objects/chair';
import { createStorage } from './objects/storage';
import { createGlobe } from './objects/globe';
import { createPlant } from './objects/plant';
import { createFloorLamp } from './objects/floorLamp';
import { createWallDecor } from './objects/wallDecor';
import { createClock } from './objects/clock';
import { createRain } from './objects/rain';

const REDRAW_INTERVAL = 0.1; // seconds between canvas-screen redraws

/**
 * Builds the room inside `container` and starts rendering.
 * `overlay` lets the scene drive DOM overlays: showPrompt(label, x, y), hidePrompt(), placeGeo(x, y).
 * Returns { dispose }.
 */
export function createDevRoom(container, overlay) {
  // Match the colour handling of the Three.js release the scene was designed with.
  THREE.ColorManagement.enabled = false;

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0d14);
  const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 100);
  const room = new THREE.Group();
  scene.add(room);

  const ctx = { scene, room, camera, mats: createMaterials() };
  const lighting = createLighting(ctx);
  const screens = createScreens();

  createRoomShell(ctx);
  const windowView = createWindow(ctx);
  const curtains = createCurtains(ctx);
  const desk = createDesk(ctx);
  createMonitors(ctx, screens.textures);
  const speakers = createSpeakers(ctx);
  createLaptop(ctx, screens.textures.laptop);
  const keyboard = createKeyboard(ctx);
  const mouse = createMouse(ctx);
  const deskProps = createDeskProps(ctx);
  const deskLamp = createDeskLamp(ctx);
  createChair(ctx);
  createStorage(ctx);
  const globe = createGlobe(ctx, overlay);
  const plant = createPlant(ctx);
  const floorLamp = createFloorLamp(ctx);
  const wallDecor = createWallDecor(ctx);
  const clock = createClock(ctx);
  const rain = createRain(ctx);

  const cameraRig = createCameraRig(camera);
  const input = createInteractions({ canvas: renderer.domElement, camera, room, screens, keyboard, cameraRig, globe, overlay });

  // Eased 0..1 versions of the boolean room state, so changes animate smoothly.
  const env = { day: 1, curtains: 0, window: 1, rain: 0 };
  let bass = 0, last = 0, sinceRedraw = 0, frameId = 0;

  function frame(ms) {
    frameId = requestAnimationFrame(frame);
    const t = ms / 1000, dt = Math.min(t - last, 0.1);
    last = t;
    const s = roomStore.getState();

    env.day = lerp(env.day, s.day ? 1 : 0, 0.05);
    env.curtains = lerp(env.curtains, s.curtainsDrawn ? 1 : 0, 0.06);
    env.window = lerp(env.window, s.windowOpen ? 1 : 0, 0.05);
    env.rain = lerp(env.rain, s.rain ? 1 : 0, 0.04);

    screens.tick(t);
    lighting.update(t, env, s);
    deskLamp.update(s);
    floorLamp.update(s);
    windowView.update(env);
    curtains.update(t, env);
    plant.update(t, env);
    globe.update(t, dt);
    wallDecor.update(t, env);
    rain.update(dt, env);
    updateRainAudio(s.rain, env.window);
    deskProps.update(t);

    if (readFrequencies()) bass = lerp(bass, (music.freq[0] + music.freq[1] + music.freq[2]) / 765, 0.5);
    else bass = lerp(bass, 0, 0.1);
    speakers.update(bass);

    desk.update(lighting.ledColor);
    keyboard.update(t);
    mouse.update(input.pointer.x, input.pointer.y);

    sinceRedraw += dt;
    if (sinceRedraw > REDRAW_INTERVAL) {
      sinceRedraw = 0;
      screens.redraw();
      clock.draw();
      rain.redraw(env);
    }

    cameraRig.update(s.seated);
    renderer.render(scene, camera);
  }

  function onResize() {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  }
  window.addEventListener('resize', onResize);

  screens.redraw();
  frameId = requestAnimationFrame(frame);

  return {
    dispose() {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      input.dispose();
      disposeObject(scene);
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
