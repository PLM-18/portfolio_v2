import * as THREE from 'three';
import { clamp, lerp } from './helpers';

// Blends between an orbit camera (standing) and a first-person camera (seated).
export function createCameraRig(camera) {
  let theta = 0, phi = 1.35, radius = 8.5; // orbit
  let yaw = 0, pitch = 0, lean = 0; // seated
  let seatBlend = 0;

  const target = new THREE.Vector3(0.6, 1.9, -2.6);
  const orbitCam = new THREE.PerspectiveCamera();
  const seatCam = new THREE.PerspectiveCamera();
  seatCam.rotation.order = 'YXZ';

  return {
    drag(dx, dy, seated) {
      if (seated) {
        yaw = clamp(yaw + dx * 0.004, -0.95, 0.95);
        pitch = clamp(pitch + dy * 0.003, -0.25, 0.45);
      } else {
        theta = clamp(theta - dx * 0.003, -0.35, 0.35);
        phi = clamp(phi - dy * 0.002, 1.25, 1.5);
      }
    },
    zoom(deltaY, seated) {
      if (seated) lean = clamp(lean - deltaY * 0.0015, 0, 1);
      else radius = clamp(radius + deltaY * 0.004, 7, 10);
    },
    update(seated) {
      seatBlend = lerp(seatBlend, seated ? 1 : 0, 0.045);
      const e = seatBlend * seatBlend * (3 - 2 * seatBlend); // smoothstep

      orbitCam.position.set(
        target.x + radius * Math.sin(phi) * Math.sin(theta),
        target.y + radius * Math.cos(phi),
        target.z + radius * Math.sin(phi) * Math.cos(theta)
      );
      orbitCam.lookAt(target);

      seatCam.position.set(1.2, 2.32, -1.55 - lean * 0.65);
      seatCam.rotation.set(-0.14 + pitch, yaw, 0);

      camera.position.lerpVectors(orbitCam.position, seatCam.position, e);
      camera.quaternion.copy(orbitCam.quaternion).slerp(seatCam.quaternion, e);
      camera.fov = lerp(50, 58, e);
      camera.updateProjectionMatrix();
    },
  };
}
