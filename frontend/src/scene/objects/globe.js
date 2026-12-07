import * as THREE from 'three';
import { canvasTexture, clamp, cyl, interactive, mat } from '../core/helpers';
import { HOME, LAND_MASSES } from '../../data/worldMap';
import { unlock } from '../../achievements/achievementStore';
import { hideGeoBadge, showGeoBadge } from '../../state/actions';
import { roomStore } from '../../state/roomStore';

const GLOBE_R = 0.26, RING_R = 0.3, GLOBE_Y = 0.42, TILT = 0.41;
const SPIN_SPEED = 0.55;

function drawWorld(x, W, H) {
  const ocean = x.createLinearGradient(0, 0, 0, H);
  ocean.addColorStop(0, '#0a2018'); ocean.addColorStop(0.5, '#0c2a1f'); ocean.addColorStop(1, '#08170f');
  x.fillStyle = ocean; x.fillRect(0, 0, W, H);

  x.strokeStyle = 'rgba(94,234,160,0.10)'; x.lineWidth = 1;
  for (let lo = -180; lo <= 180; lo += 30) { const px = (lo + 180) / 360 * W; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, H); x.stroke(); }
  for (let la = -60; la <= 60; la += 30) { const py = (90 - la) / 180 * H; x.beginPath(); x.moveTo(0, py); x.lineTo(W, py); x.stroke(); }

  Object.entries(LAND_MASSES).forEach(([k, pts]) => {
    const africa = k === 'af' || k === 'mg';
    x.beginPath();
    pts.forEach(([lo, la], i) => { const px = (lo + 180) / 360 * W, py = (90 - la) / 180 * H; i ? x.lineTo(px, py) : x.moveTo(px, py); });
    x.closePath();
    x.fillStyle = africa ? '#2f9d57' : '#1f6b3b'; x.fill();
    x.lineWidth = 2; x.strokeStyle = africa ? 'rgba(170,255,195,0.75)' : 'rgba(120,230,160,0.35)'; x.stroke();
  });

  // Soft highlight around home
  const gx = (HOME.lon + 180) / 360 * W, gy = (90 - HOME.lat) / 180 * H, g = x.createRadialGradient(gx, gy, 0, gx, gy, 26);
  g.addColorStop(0, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(gx - 26, gy - 26, 52, 52);
}

function lonLatToVector(lon, lat, r) {
  const phi = (lon + 180) / 360 * Math.PI * 2, th = (90 - lat) * Math.PI / 180;
  return new THREE.Vector3(-r * Math.cos(phi) * Math.sin(th), r * Math.cos(th), r * Math.sin(phi) * Math.sin(th));
}

// Brass desk globe that spins, and turns to face Pretoria when clicked.
export function createGlobe({ room, camera }, overlay) {
  const globe = interactive(new THREE.Group(), 'globe', 'Globe (click for Pretoria coordinates)');
  globe.position.set(4.3, 2.83, -3.8);
  room.add(globe);

  const brass = mat(0xb87333, { metalness: 0.85, roughness: 0.28 });
  cyl(0.16, 0.03, brass, 0, 0.015, 0, globe);
  cyl(0.035, 0.09, brass, 0, 0.075, 0, globe);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(RING_R, 0.012, 10, 72), brass);
  ring.position.y = GLOBE_Y;
  ring.castShadow = true;
  globe.add(ring);

  const tilt = new THREE.Group();
  tilt.position.y = GLOBE_Y;
  tilt.rotation.z = TILT;
  globe.add(tilt);
  cyl(0.008, RING_R * 2, brass, 0, 0, 0, tilt);
  cyl(0.022, 0.03, brass, 0, RING_R, 0, tilt);
  cyl(0.022, 0.03, brass, 0, -RING_R, 0, tilt);

  const world = canvasTexture(1024, 512, drawWorld);
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(GLOBE_R, 48, 32),
    mat(0xffffff, { map: world.texture, emissive: 0xffffff, emissiveMap: world.texture, emissiveIntensity: 0.32, roughness: 0.5, metalness: 0.15 })
  );
  sphere.castShadow = true;
  tilt.add(sphere);
  tilt.add(new THREE.Mesh(
    new THREE.SphereGeometry(GLOBE_R * 1.05, 32, 24),
    new THREE.MeshBasicMaterial({ color: 0x3ddc84, transparent: true, opacity: 0.08, side: THREE.BackSide, depthWrite: false })
  ));

  // Pin on Pretoria
  const pinPos = lonLatToVector(HOME.lon, HOME.lat, GLOBE_R);
  const pin = new THREE.Group();
  pin.position.copy(pinPos);
  pin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pinPos.clone().normalize());
  sphere.add(pin);
  cyl(0.004, 0.05, mat(0xff3b5c), 0, 0.025, 0, pin);
  const pinHead = new THREE.Mesh(new THREE.SphereGeometry(0.014, 12, 10), new THREE.MeshBasicMaterial({ color: 0xff2d55 }));
  pinHead.position.y = 0.055;
  pin.add(pinHead);
  const pulses = [0, 1].map(() => {
    const m = new THREE.Mesh(
      new THREE.RingGeometry(0.012, 0.016, 24),
      new THREE.MeshBasicMaterial({ color: 0x6cf2a8, side: THREE.DoubleSide, transparent: true, depthWrite: false })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.003;
    pin.add(m);
    return m;
  });

  // Spin angle at which the pin faces the camera, accounting for the axial tilt.
  const facingAngle = (() => {
    const a = Math.hypot(pinPos.x, pinPos.z), ph0 = Math.atan2(pinPos.z, pinPos.x);
    return ph0 - Math.acos(clamp((pinPos.y * Math.tan(TILT)) / a, -1, 1));
  })();

  let spin = 0, spinTotal = 0, focusTime = 0, badgeShown = false, hideAt = 0, clicks = 0;
  const anchor = new THREE.Vector3();

  function placeBadge() {
    globe.getWorldPosition(anchor);
    anchor.y += 0.95;
    anchor.project(camera);
    if (anchor.z > 1) return;
    overlay.placeGeo((anchor.x * 0.5 + 0.5) * innerWidth, (-anchor.y * 0.5 + 0.5) * innerHeight);
  }

  return {
    focus() {
      const time = new Date().toLocaleTimeString('en-ZA', { timeZone: 'Africa/Johannesburg', hour: '2-digit', minute: '2-digit' });
      showGeoBadge(`SAST ${time}  |  1,339 m above sea level`);
      badgeShown = true;
      focusTime = 5;
      hideAt = performance.now() + 7000;
      clicks++;
      unlock('globe');
      if (clicks >= 5) unlock('cart');
      if (!roomStore.getState().day) unlock('nightnav');
    },
    update(t, dt) {
      if (focusTime > 0) {
        focusTime -= dt;
        let d = facingAngle - spin;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        spin += d * Math.min(1, dt * 3.2);
      } else {
        spin += dt * SPIN_SPEED;
        spinTotal += dt * SPIN_SPEED;
        if (spinTotal > Math.PI * 6) unlock('tour');
      }
      sphere.rotation.y = spin;

      pulses.forEach((r, i) => {
        const u = (t * 0.8 + i * 0.5) % 1;
        r.scale.setScalar(1 + u * 4);
        r.material.opacity = 0.85 * (1 - u);
      });
      pinHead.scale.setScalar(1 + 0.2 * Math.sin(t * 6));

      if (badgeShown) {
        placeBadge();
        if (focusTime <= 0 && performance.now() > hideAt) {
          badgeShown = false;
          hideGeoBadge();
        }
      }
    },
  };
}
