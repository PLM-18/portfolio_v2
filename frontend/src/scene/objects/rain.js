import * as THREE from 'three';
import { canvasTexture } from '../core/helpers';

const DROP_COUNT = 450;

// Falling rain outside the window, a grey overcast layer, and drops on the glass.
export function createRain({ room }) {
  const xs = [], ys = [], zs = [], speeds = [];
  for (let i = 0; i < DROP_COUNT; i++) {
    xs.push(-4.7 + Math.random() * 3);
    ys.push(Math.random() * 5.5);
    zs.push(-4.3 - Math.random() * 1.4);
    speeds.push(7 + Math.random() * 4);
  }
  const positions = new Float32Array(DROP_COUNT * 6);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const streaks = new THREE.LineSegments(
    geometry,
    new THREE.LineBasicMaterial({ color: 0xaed6ff, transparent: true, opacity: 0, depthWrite: false })
  );
  streaks.frustumCulled = false;
  streaks.visible = false;
  room.add(streaks);

  const overcast = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 7),
    new THREE.MeshBasicMaterial({ color: 0x56606e, transparent: true, opacity: 0, depthWrite: false })
  );
  overcast.position.set(-3.2, 2.6, -5.8);
  room.add(overcast);

  const glass = canvasTexture(256, 256);
  const glassDrops = Array.from({ length: 36 }, () => ({
    x: Math.random() * 256, y: Math.random() * 256, v: 0.2 + Math.random() * 1.2, r: 2 + Math.random() * 3,
  }));
  const glassPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.3, 2.1),
    new THREE.MeshBasicMaterial({ map: glass.texture, transparent: true, opacity: 0, depthWrite: false })
  );
  glassPlane.position.set(-3.2, 2.6, -3.95);
  room.add(glassPlane);

  function drawGlassDrops() {
    const x = glass.ctx;
    x.clearRect(0, 0, 256, 256);
    x.fillStyle = 'rgba(200,225,255,.6)';
    x.strokeStyle = 'rgba(200,225,255,.25)';
    glassDrops.forEach((d) => {
      d.y += d.v * (Math.random() < 0.3 ? 4 : 0.3);
      if (d.y > 266) { d.y = -10; d.x = Math.random() * 256; }
      x.beginPath(); x.moveTo(d.x, d.y - 12); x.lineTo(d.x, d.y); x.stroke();
      x.beginPath(); x.ellipse(d.x, d.y, d.r * 0.6, d.r, 0, 0, 7); x.fill();
    });
    glass.texture.needsUpdate = true;
  }

  function stepStreaks(dt) {
    for (let i = 0; i < DROP_COUNT; i++) {
      ys[i] -= speeds[i] * dt;
      if (ys[i] < -0.3) ys[i] = 5.5;
      const k = i * 6;
      positions[k] = xs[i]; positions[k + 1] = ys[i]; positions[k + 2] = zs[i];
      positions[k + 3] = xs[i] - 0.04; positions[k + 4] = ys[i] - 0.35; positions[k + 5] = zs[i];
    }
    geometry.attributes.position.needsUpdate = true;
  }

  return {
    update(dt, env) {
      streaks.visible = env.rain > 0.01;
      if (streaks.visible) stepStreaks(dt);
      streaks.material.opacity = 0.6 * env.rain;
      overcast.material.opacity = 0.5 * env.rain * env.day;
      glassPlane.material.opacity = 0.9 * env.rain * (1 - env.window);
    },
    /** Called at ~10 fps alongside the screen redraws. */
    redraw(env) {
      if (env.rain > 0.02) drawGlassDrops();
    },
  };
}
