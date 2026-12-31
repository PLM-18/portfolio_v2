import { DOC_FILES } from '../../data/docs';
import { SCREEN_H, SCREEN_W } from './appDock';

const SIDEBAR_W = 175;

/** File index for a click in the sidebar, -1 for elsewhere on the page, null if outside the sidebar. */
export function docIndexAt(px, py) {
  if (px > 185 || py < 60) return null;
  const i = Math.floor((py - 66) / 44);
  return i >= 0 && i < DOC_FILES.length ? i : -1;
}

// "Portfolio Explorer": a file sidebar plus the selected document.
export function drawDocsScreen(x, activeDoc) {
  const W = SCREEN_W, H = SCREEN_H;
  x.fillStyle = '#0d1117'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#161b22'; x.fillRect(0, 0, W, 30);
  ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, i) => {
    x.fillStyle = c; x.beginPath(); x.arc(18 + i * 18, 15, 5, 0, 7); x.fill();
  });
  x.fillStyle = '#8b949e'; x.font = 'bold 13px monospace';
  x.fillText(`PORTFOLIO EXPLORER — ${DOC_FILES[activeDoc].name}`, 85, 19);

  x.fillStyle = '#090d14'; x.fillRect(0, 30, SIDEBAR_W, H - 30);
  x.strokeStyle = '#21262d'; x.beginPath(); x.moveTo(SIDEBAR_W, 30); x.lineTo(SIDEBAR_W, H); x.stroke();
  x.fillStyle = '#6e7681'; x.font = 'bold 11px sans-serif';
  x.fillText('FILES (CLICK TO OPEN)', 14, 52);

  DOC_FILES.forEach((f, i) => {
    const y0 = 66 + i * 44;
    const selected = i === activeDoc;
    if (selected) {
      x.fillStyle = 'rgba(39, 225, 255, 0.14)';
      x.fillRect(6, y0, SIDEBAR_W - 12, 36);
      x.fillStyle = '#27e1ff';
      x.fillRect(6, y0, 3, 36);
    }
    x.fillStyle = selected ? '#ffffff' : '#8b949e';
    x.font = (selected ? 'bold ' : '') + '14px monospace';
    x.fillText((selected ? '▾ ' : '▸ ') + f.name, 16, y0 + 22);
  });

  const doc = DOC_FILES[activeDoc];
  x.fillStyle = '#27e1ff'; x.font = 'bold 20px "Segoe UI", sans-serif';
  x.fillText(doc.title, SIDEBAR_W + 24, 68);
  x.strokeStyle = '#21262d'; x.beginPath(); x.moveTo(SIDEBAR_W + 24, 80); x.lineTo(W - 24, 80); x.stroke();

  doc.lines.forEach((ln, idx) => {
    if (ln.startsWith('##')) {
      x.fillStyle = '#ff7b72'; x.font = 'bold 16px "Segoe UI", sans-serif';
    } else if (ln.startsWith('-') || /^\d\./.test(ln)) {
      x.fillStyle = '#79c0ff'; x.font = '14px "Segoe UI", sans-serif';
    } else {
      x.fillStyle = '#c9d1d9'; x.font = '14px "Segoe UI", sans-serif';
    }
    x.fillText(ln, SIDEBAR_W + 24, 110 + idx * 28);
  });
}
