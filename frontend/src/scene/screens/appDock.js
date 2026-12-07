import { roundRect } from '../core/helpers';

export const SCREEN_W = 680, SCREEN_H = 384;
export const DOCK_Y = 356;

// Clickable areas of the dock in screen pixels: [label, x, width, mode, colour]
const APPS = [
  ['Docs', 8, 102, 'docs', '#79c0ff'],
  ['Hobbies.fig', 118, 150, 'fig', '#ff7262'],
];

/** Which app a click at x on the dock opens, or null. */
export function dockAppAt(px) {
  if (px < 118) return 'docs';
  if (px < 275) return 'fig';
  return null;
}

// Taskbar along the bottom of the left monitor.
export function drawDock(c, appMode) {
  c.fillStyle = '#10131a'; c.fillRect(0, DOCK_Y, SCREEN_W, 28);
  c.fillStyle = '#21262d'; c.fillRect(0, DOCK_Y, SCREEN_W, 1);
  APPS.forEach(([name, x0, w, mode, col]) => {
    const on = appMode === mode;
    if (on) {
      c.fillStyle = 'rgba(39,225,255,0.16)'; roundRect(c, x0, 360, w, 22, 6); c.fill();
      c.fillStyle = '#27e1ff'; c.fillRect(x0 + 8, 380, w - 16, 2);
    }
    c.fillStyle = col; roundRect(c, x0 + 8, 366, 12, 12, 3); c.fill();
    c.fillStyle = on ? '#fff' : '#8b949e';
    c.font = (on ? 'bold ' : '') + '12px "Segoe UI",sans-serif';
    c.textAlign = 'left';
    c.fillText(name, x0 + 26, 376);
  });
  c.fillStyle = '#6e7681'; c.font = '11px "Segoe UI",sans-serif'; c.textAlign = 'right';
  c.fillText(appMode === 'fig' ? 'drag cards  |  drag canvas to pan  |  click a card to flip' : 'click a file to open it', 672, 376);
  c.textAlign = 'left';
}
