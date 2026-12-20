import * as THREE from 'three';
import { unlock } from '../../achievements/achievementStore';
import { setMusic, setSeated, setTrack, skipIntro, toggle } from '../../state/actions';
import { roomStore } from '../../state/roomStore';
import { music } from '../../audio/lofiMusic';
import { SCREEN_H, SCREEN_W } from '../screens/appDock';
import { LAPTOP_H, LAPTOP_W, laptopControlAt } from '../screens/laptopScreen';

const CLICK_TOLERANCE = 6; // px of pointer travel before a press counts as a drag

// 3D object `act` -> roomStore key toggled by clicking it.
const TOGGLES = { window: 'windowOpen', curtains: 'curtainsDrawn', deskLamp: 'deskLamp', floorLamp: 'floorLamp', clock: 'day' };

// Screens have their own on-screen UI, so they are not outlined on hover.
const NO_HIGHLIGHT = new Set(['monitorLeft', 'monitorRight', 'laptop']);

// Pointer picking, orbit/look dragging and keyboard typing.
// `highlight(object | null)` outlines the interactive object under the pointer.
export function createInteractions({ canvas, camera, room, screens, keyboard, cameraRig, globe, overlay, highlight }) {
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pointer = { x: 0, y: 0 }; // -0.5..0.5, drives the desk mouse
  let drag = null;
  let screenDrag = false; // dragging inside the hobbies app
  let keyCount = 0;

  function pick(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(room.children, true);
    if (!hits.length) return null;
    let o = hits[0].object;
    while (o && !o.userData.act) o = o.parent;
    return o ? { object: o, act: o.userData.act, label: o.userData.label || o.userData.act, uv: hits[0].uv } : null;
  }

  const leftMonitorPixel = (hit) => [hit.uv.x * SCREEN_W, (1 - hit.uv.y) * SCREEN_H];

  function activate(hit) {
    if (!hit) return;
    const { act, uv } = hit;
    const s = roomStore.getState();

    if (act === 'monitorLeft' && uv) {
      screens.clickLeftMonitor(...leftMonitorPixel(hit));
      return;
    }
    if (act === 'laptop' && uv) {
      const control = laptopControlAt(uv.x * LAPTOP_W, (1 - uv.y) * LAPTOP_H);
      if (control === 'prev') setTrack(music.track - 1);
      else if (control === 'next') setTrack(music.track + 1);
      else setMusic(!s.music);
      return;
    }

    if (act === 'music') setMusic(!s.music);
    else if (act === 'seat') setSeated(!s.seated);
    else if (act === 'globe') globe.focus();
    else if (act === 'note') unlock('sticky');
    if (act === 'clock') unlock('clock');
    if (TOGGLES[act]) toggle(TOGGLES[act]);
  }

  function onPointerDown(e) {
    if (cameraRig.introPlaying) {
      skipIntro();
      return;
    }
    if (screens.hobbiesOpen) {
      const hit = pick(e);
      if (hit && hit.act === 'monitorLeft' && hit.uv && screens.hobbies.pointerDown(...leftMonitorPixel(hit))) {
        screenDrag = true;
        canvas.setPointerCapture(e.pointerId);
        return;
      }
    }
    drag = { x: e.clientX, y: e.clientY, moved: 0 };
    canvas.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e) {
    const r = canvas.getBoundingClientRect();
    pointer.x = (e.clientX - r.left) / r.width - 0.5;
    pointer.y = (e.clientY - r.top) / r.height - 0.5;

    if (screenDrag) {
      const hit = pick(e);
      if (hit && hit.act === 'monitorLeft' && hit.uv) screens.hobbies.pointerMove(...leftMonitorPixel(hit));
      return;
    }
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      drag.x = e.clientX;
      drag.y = e.clientY;
      overlay.hidePrompt();
      highlight(null);
      cameraRig.drag(dx, dy, roomStore.getState().seated);
      return;
    }
    const hit = cameraRig.introPlaying ? null : pick(e);
    if (hit) {
      canvas.style.cursor = 'pointer';
      overlay.showPrompt(hit.label, e.clientX, e.clientY);
    } else {
      canvas.style.cursor = 'grab';
      overlay.hidePrompt();
    }
    highlight(hit && !NO_HIGHLIGHT.has(hit.act) ? hit.object : null);
  }

  function onPointerUp(e) {
    if (screenDrag) {
      screenDrag = false;
      screens.hobbies.pointerUp();
      return;
    }
    if (drag && drag.moved < CLICK_TOLERANCE) activate(pick(e));
    drag = null;
  }

  function onWheel(e) {
    cameraRig.zoom(e.deltaY, roomStore.getState().seated);
  }

  function onKeyDown(e) {
    if (cameraRig.introPlaying) {
      if (!e.repeat) skipIntro();
      e.preventDefault();
      return;
    }
    if (e.key === ' ') e.preventDefault();
    keyboard.press(e.code, e.key);
    keyCount++;
    if (keyCount === 20) unlock('type1');
    if (keyCount === 150) unlock('type2');
    if (screens.handleKey(e)) e.preventDefault();
  }

  const onKeyUp = (e) => keyboard.release(e.code);
  const onBlur = () => keyboard.releaseAll();

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);

  return {
    pointer,
    dispose() {
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    },
  };
}
