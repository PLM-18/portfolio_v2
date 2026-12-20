import * as THREE from 'three';
import { clamp, lerp } from './helpers';

const SEAT_POS = new THREE.Vector3(1.2, 2.32, -1.55);
const SEAT_PITCH = -0.14;
const STAND_FOV = 50, SEAT_FOV = 58;

// Opening shot: walk in from the back of the room, glance at the window and
// the shelf, step up behind the chair and sit down. Keyframes are evenly spaced in time.
export const INTRO_DURATION = 9.5;
const SEAT_LOOK = SEAT_POS.clone().add(new THREE.Vector3(0, Math.sin(SEAT_PITCH), -Math.cos(SEAT_PITCH)).multiplyScalar(2));
const INTRO_POS = new THREE.CatmullRomCurve3([
  new THREE.Vector3(4.4, 3.55, 3.4),
  new THREE.Vector3(2.4, 3.45, 1.8),
  new THREE.Vector3(0.6, 3.4, 0.6),
  new THREE.Vector3(1.3, 3.25, -0.5),
  SEAT_POS,
], false, 'centripetal');
const INTRO_LOOK = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0.6, 2.2, -3.4),
  new THREE.Vector3(-3.2, 2.6, -4.0),
  new THREE.Vector3(4.2, 3.2, -3.8),
  new THREE.Vector3(1.2, 1.9, -3.4),
  SEAT_LOOK,
], false, 'centripetal');

const easeInOut = (x) => 0.5 - 0.5 * Math.cos(Math.PI * x);
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// Blends between an orbit camera (standing) and a first-person camera (seated),
// and plays the opening cutscene.
export function createCameraRig(camera) {
  let theta = 0, phi = 1.35, radius = 8.5; // orbit
  let yaw = 0, pitch = 0, lean = 0; // seated
  let seatBlend = 0;
  let introTime = -1; // < 0 when the intro is not playing

  const target = new THREE.Vector3(0.6, 1.9, -2.6);
  const orbitCam = new THREE.PerspectiveCamera();
  const seatCam = new THREE.PerspectiveCamera();
  seatCam.rotation.order = 'YXZ';
  const look = new THREE.Vector3();

  function updateIntro(dt) {
    introTime += dt;
    const p = clamp(introTime / INTRO_DURATION, 0, 1);
    const u = easeInOut(p);
    INTRO_POS.getPoint(u, camera.position);
    INTRO_LOOK.getPoint(u, look);
    // Settle into the chair: dip slightly, then come back up.
    camera.position.y -= 0.07 * Math.sin(Math.PI * smoothstep(0.9, 1, p));
    camera.lookAt(look);
    camera.fov = lerp(STAND_FOV, SEAT_FOV, smoothstep(0.7, 1, p));
    camera.updateProjectionMatrix();
    if (p >= 1) endIntro();
    return p;
  }

  function endIntro() {
    introTime = -1;
    seatBlend = 1;
    yaw = pitch = lean = 0;
  }

  return {
    get introPlaying() {
      return introTime >= 0;
    },
    /** 0..1 progress through the intro, or 1 when not playing. */
    get introProgress() {
      return introTime >= 0 ? clamp(introTime / INTRO_DURATION, 0, 1) : 1;
    },
    startIntro() {
      introTime = 0;
    },
    /** Jump straight to the seated view. */
    endIntro,
    drag(dx, dy, seated) {
      if (introTime >= 0) return;
      if (seated) {
        yaw = clamp(yaw + dx * 0.004, -1.5, 1.25);
        pitch = clamp(pitch + dy * 0.003, -0.25, 0.45);
      } else {
        theta = clamp(theta - dx * 0.003, -0.35, 0.35);
        phi = clamp(phi - dy * 0.002, 1.25, 1.5);
      }
    },
    zoom(deltaY, seated) {
      if (introTime >= 0) return;
      if (seated) lean = clamp(lean - deltaY * 0.0015, 0, 1);
      else radius = clamp(radius + deltaY * 0.004, 7, 10);
    },
    update(seated, dt) {
      if (introTime >= 0) {
        updateIntro(dt);
        return;
      }
      seatBlend = lerp(seatBlend, seated ? 1 : 0, 0.045);
      const e = seatBlend * seatBlend * (3 - 2 * seatBlend); // smoothstep

      orbitCam.position.set(
        target.x + radius * Math.sin(phi) * Math.sin(theta),
        target.y + radius * Math.cos(phi),
        target.z + radius * Math.sin(phi) * Math.cos(theta)
      );
      orbitCam.lookAt(target);

      seatCam.position.set(SEAT_POS.x, SEAT_POS.y, SEAT_POS.z - lean * 0.65);
      seatCam.rotation.set(SEAT_PITCH + pitch, yaw, 0);

      camera.position.lerpVectors(orbitCam.position, seatCam.position, e);
      camera.quaternion.copy(orbitCam.quaternion).slerp(seatCam.quaternion, e);
      camera.fov = lerp(STAND_FOV, SEAT_FOV, e);
      camera.updateProjectionMatrix();
    },
  };
}
