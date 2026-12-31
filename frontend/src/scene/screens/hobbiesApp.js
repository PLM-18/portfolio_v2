import { HOBBIES } from '../../data/hobbies';
import { unlock } from '../../achievements/achievementStore';
import { clamp, lerp, roundRect } from '../core/helpers';
import { DOCK_Y, SCREEN_H, SCREEN_W, drawDock } from './appDock';
import { drawHobbyArt } from './hobbyArt';

const CARD_W = 140, CARD_H = 170;
const VIEW = { x0: 112, y0: 56, x1: SCREEN_W, y1: DOCK_Y }; // canvas viewport
const ZOOM_BUTTONS = { minus: [540, 34, 18, 18], plus: [612, 34, 18, 18], fit: [636, 34, 36, 18] };
const DEFAULT_VIEW = { zoom: 0.75, panX: 97, panY: 6 };
const TILTS = [-0.06, 0.05, -0.04, 0.05, -0.05, 0.04];

const inRect = (x, y, r) => x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3];

// Figma-style canvas of flippable hobby cards that can be dragged and panned.
export function createHobbiesApp() {
  const cards = HOBBIES.map((h, i) => {
    let image = null;
    if (h.img) {
      image = new Image();
      image.src = h.img;
    }
    return {
      ...h,
      image,
      wx: 14 + (i % 3) * 172,
      wy: 14 + Math.floor(i / 3) * 200,
      rot: TILTS[i],
      flip: 0, // animated 0 (front) .. 1 (back)
      target: 0,
    };
  });
  let order = cards.map((_, i) => i); // draw order, last is on top
  const view = { ...DEFAULT_VIEW, selected: -1, drag: null };

  const bringToFront = (i) => {
    order = order.filter((k) => k !== i);
    order.push(i);
  };

  function drawCard(c, i, t) {
    const card = cards[i], z = view.zoom;
    const ang = card.flip * Math.PI, sc = Math.cos(ang), back = sc < 0, pop = 1 + 0.1 * Math.sin(ang);
    c.save();
    c.translate(VIEW.x0 + view.panX + (card.wx + CARD_W / 2) * z, VIEW.y0 + view.panY + (card.wy + CARD_H / 2) * z);
    c.rotate(card.rot * (1 - card.flip));
    c.scale(Math.max(0.02, Math.abs(sc)) * z * pop, z * pop);
    c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 14; c.shadowOffsetY = 6;
    c.fillStyle = '#f3efe2'; c.fillRect(-CARD_W / 2, -CARD_H / 2, CARD_W, CARD_H);
    c.shadowColor = 'transparent';
    const px0 = -CARD_W / 2 + 8, py0 = -CARD_H / 2 + 8, pw = CARD_W - 16, ph = CARD_H - 48;
    c.textAlign = 'center';
    if (!back) {
      const g = c.createLinearGradient(px0, py0, px0 + pw, py0 + ph);
      g.addColorStop(0, card.c[0]); g.addColorStop(1, card.c[1]);
      c.fillStyle = g; c.fillRect(px0, py0, pw, ph);
      c.font = '46px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
      c.fillStyle = '#fff'; c.fillText(card.icon, 0, py0 + ph / 2 + 16);
      c.fillStyle = '#1f2937'; c.font = 'bold 16px "Segoe UI",sans-serif'; c.fillText(card.name, 0, CARD_H / 2 - 16);
    } else {
      drawHobbyArt(c, card, px0, py0, pw, ph, t);
      c.textAlign = 'center';
      c.fillStyle = '#1f2937'; c.font = 'bold 15px "Segoe UI",sans-serif'; c.fillText(card.cap, 0, CARD_H / 2 - 22);
      c.fillStyle = '#6b7280'; c.font = '10px "Segoe UI",sans-serif'; c.fillText(card.sub, 0, CARD_H / 2 - 8);
    }
    c.restore();
  }

  function drawChrome(c) {
    const z = view.zoom;
    // Title bar + toolbar
    c.fillStyle = '#2c2c2c'; c.fillRect(0, 0, SCREEN_W, 56);
    ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.arc(18 + i * 18, 15, 5, 0, 7); c.fill(); });
    c.fillStyle = '#e5e5e5'; c.font = 'bold 12px "Segoe UI",sans-serif'; c.textAlign = 'center'; c.fillText('Hobbies  -  Figma', 340, 19);
    c.fillStyle = '#0d99ff'; roundRect(c, 618, 6, 48, 18, 4); c.fill();
    c.fillStyle = '#fff'; c.font = 'bold 11px "Segoe UI",sans-serif'; c.fillText('Share', 642, 19);
    c.fillStyle = '#383838'; c.fillRect(0, 30, SCREEN_W, 1);
    c.fillStyle = '#0d99ff'; roundRect(c, 8, 34, 24, 18, 4); c.fill();
    c.fillStyle = '#fff'; c.font = '14px "Segoe UI",sans-serif'; c.fillText('↖', 20, 48);
    c.fillStyle = '#b3b3b3'; ['#', '✎', 'T', '○'].forEach((g, i) => c.fillText(g, 48 + i * 28, 48));
    c.fillStyle = '#b3b3b3'; c.font = '16px "Segoe UI",sans-serif'; c.fillText('−', 549, 48); c.fillText('+', 621, 48);
    c.font = '11px "Segoe UI",sans-serif'; c.fillText(`${Math.round(z * 100)}%`, 585, 47); c.fillText('Fit', 654, 47);

    // Layers panel
    c.fillStyle = '#2c2c2c'; c.fillRect(0, 56, 112, 300);
    c.fillStyle = '#3d3d3d'; c.fillRect(111, 56, 1, 300);
    c.textAlign = 'left'; c.fillStyle = '#9a9a9a'; c.font = 'bold 11px "Segoe UI",sans-serif'; c.fillText('Layers', 12, 74);
    order.slice().reverse().forEach((i, k) => {
      const ry = 86 + k * 24, sel = view.selected === i;
      if (sel) { c.fillStyle = 'rgba(13,153,255,0.4)'; roundRect(c, 6, ry, 100, 22, 4); c.fill(); }
      c.strokeStyle = '#9a9a9a'; c.lineWidth = 1; c.strokeRect(14, ry + 6, 9, 9);
      c.fillStyle = sel ? '#fff' : '#cfcfcf'; c.font = '11px "Segoe UI",sans-serif'; c.fillText(cards[i].name, 30, ry + 15);
    });
  }

  return {
    draw(c, t) {
      const z = view.zoom;
      c.fillStyle = '#1e1e1e'; c.fillRect(0, 0, SCREEN_W, SCREEN_H);
      c.save(); c.beginPath(); c.rect(VIEW.x0, VIEW.y0, VIEW.x1 - VIEW.x0, VIEW.y1 - VIEW.y0); c.clip();

      // Dot grid
      const gs = 24 * z, ox = ((view.panX % gs) + gs) % gs, oy = ((view.panY % gs) + gs) % gs;
      c.fillStyle = '#3d3d3d';
      for (let gx = VIEW.x0 + ox; gx < VIEW.x1; gx += gs) for (let gy = VIEW.y0 + oy; gy < VIEW.y1; gy += gs) c.fillRect(gx, gy, 1.5, 1.5);

      order.forEach((i) => {
        const card = cards[i];
        card.flip = lerp(card.flip, card.target, 0.16);
        if (Math.abs(card.flip - card.target) < 0.003) card.flip = card.target;
        drawCard(c, i, t);
      });

      if (view.selected >= 0) {
        const card = cards[view.selected];
        const sx = VIEW.x0 + view.panX + card.wx * z, sy = VIEW.y0 + view.panY + card.wy * z, sw = CARD_W * z, sh = CARD_H * z;
        c.strokeStyle = '#0d99ff'; c.lineWidth = 1.5; c.strokeRect(sx, sy, sw, sh);
        [[sx, sy], [sx + sw, sy], [sx, sy + sh], [sx + sw, sy + sh]].forEach(([hx, hy]) => {
          c.fillStyle = '#fff'; c.fillRect(hx - 3, hy - 3, 6, 6); c.strokeRect(hx - 3, hy - 3, 6, 6);
        });
        c.fillStyle = '#0d99ff'; roundRect(c, sx + sw / 2 - 30, sy + sh + 6, 60, 15, 4); c.fill();
        c.fillStyle = '#fff'; c.font = '10px "Segoe UI",sans-serif'; c.textAlign = 'center';
        c.fillText(`${CARD_W} x ${CARD_H}`, sx + sw / 2, sy + sh + 17); c.textAlign = 'left';
      }
      c.restore();

      drawChrome(c);
      drawDock(c, 'fig');
    },

    /** Returns true if the press was handled by the app (and a drag may follow). */
    pointerDown(px, py) {
      if (py >= DOCK_Y) return false;
      if (py < 56) {
        if (inRect(px, py, ZOOM_BUTTONS.minus)) view.zoom = clamp(view.zoom - 0.1, 0.4, 1.4);
        else if (inRect(px, py, ZOOM_BUTTONS.plus)) view.zoom = clamp(view.zoom + 0.1, 0.4, 1.4);
        else if (inRect(px, py, ZOOM_BUTTONS.fit)) Object.assign(view, DEFAULT_VIEW);
        return true;
      }
      if (px < VIEW.x0) {
        const k = Math.floor((py - 86) / 24), idx = order[order.length - 1 - k];
        if (py >= 86 && idx !== undefined) { view.selected = idx; bringToFront(idx); }
        return true;
      }
      const z = view.zoom;
      for (let k = order.length - 1; k >= 0; k--) {
        const i = order[k], card = cards[i];
        const cx = VIEW.x0 + view.panX + (card.wx + CARD_W / 2) * z, cy = VIEW.y0 + view.panY + (card.wy + CARD_H / 2) * z;
        const dx = px - cx, dy = py - cy, cs = Math.cos(-card.rot), sn = Math.sin(-card.rot);
        const lx = (dx * cs - dy * sn) / z, ly = (dx * sn + dy * cs) / z;
        if (Math.abs(lx) <= CARD_W / 2 && Math.abs(ly) <= CARD_H / 2) {
          view.selected = i;
          bringToFront(i);
          view.drag = { type: 'card', i, sx: px, sy: py, ox: card.wx, oy: card.wy, moved: 0 };
          return true;
        }
      }
      view.selected = -1;
      view.drag = { type: 'pan', sx: px, sy: py, ox: view.panX, oy: view.panY, moved: 0 };
      return true;
    },

    pointerMove(px, py) {
      const d = view.drag;
      if (!d) return;
      const dx = px - d.sx, dy = py - d.sy;
      d.moved = Math.max(d.moved, Math.hypot(dx, dy));
      if (d.type === 'card') {
        cards[d.i].wx = d.ox + dx / view.zoom;
        cards[d.i].wy = d.oy + dy / view.zoom;
      } else {
        view.panX = d.ox + dx;
        view.panY = d.oy + dy;
      }
    },

    pointerUp() {
      const d = view.drag;
      view.drag = null;
      // A click without movement flips the card.
      if (d && d.type === 'card' && d.moved < 5) {
        cards[d.i].target = cards[d.i].target ? 0 : 1;
        if (cards.every((c) => c.target === 1)) unlock('flipall');
      }
    },
  };
}
