import { TRACKS } from '../../data/tracks';
import { SCREEN_H, SCREEN_W } from './appDock';

const MAX_LINE = 44;

// Right monitor: a live editor fed by the real keyboard, plus an audio spectrum.
export function createScratchpad() {
  const lines = [
    '// Live Scratchpad — start typing on your keyboard!',
    'const workspace = { theme: "cyber-lofi", active: true };',
    '',
  ];

  return {
    /** Applies a keydown event to the buffer. Returns true if the browser default should be prevented. */
    handleKey(e) {
      const cur = lines.length - 1;
      if (e.key === 'Backspace') {
        if (lines[cur].length > 0) lines[cur] = lines[cur].slice(0, -1);
        else if (lines.length > 2) lines.pop();
      } else if (e.key === 'Enter') {
        lines.push('');
        if (lines.length > 16) lines.shift();
      } else if (e.key === 'Tab') {
        lines[cur] = (lines[cur] + '  ').slice(0, MAX_LINE);
        return true;
      } else if (e.key.length === 1) {
        if (lines[cur].length >= MAX_LINE) lines.push(e.key);
        else lines[cur] += e.key;
      }
      return false;
    },

    draw(z, t, music) {
      const W = SCREEN_W, H = SCREEN_H;
      z.fillStyle = '#0b0f19'; z.fillRect(0, 0, W, H);
      z.fillStyle = '#151b2b'; z.fillRect(0, 0, W, 30);
      z.fillStyle = '#7ee787'; z.font = 'bold 13px monospace';
      z.fillText('scratchpad.ts  •  Live Keyboard Buffer', 16, 19);

      const visible = lines.slice(-8);
      visible.forEach((ln, idx) => {
        const y = 62 + idx * 26;
        z.fillStyle = '#475569'; z.font = '13px monospace';
        z.fillText(String(idx + 1).padStart(2, '0'), 16, y);
        z.fillStyle = idx === 0 ? '#64748b' : '#e2e8f0';
        z.font = '15px monospace';
        z.fillText(ln, 48, y);
        if (idx === visible.length - 1 && Math.floor(t * 2.5) % 2 === 0) {
          z.fillStyle = '#27e1ff';
          z.fillRect(50 + z.measureText(ln).width, y - 14, 9, 18);
        }
      });

      z.fillStyle = '#0f1524'; z.fillRect(16, 275, W - 32, 92);
      z.fillStyle = '#94a3b8'; z.font = 'bold 12px sans-serif';
      const track = TRACKS[music.track];
      z.fillText(music.playing ? `AUDIO OUTPUT: ${track.n} (${track.bpm} BPM)` : 'AUDIO OUTPUT: IDLE', 28, 296);
      for (let i = 0; i < 28; i++) {
        const v = music.playing ? music.freq[i % 16] / 255 : 0.05;
        const bh = 6 + v * 52;
        z.fillStyle = `hsl(${190 + i * 4}, 90%, 60%)`;
        z.fillRect(28 + i * 22, 358 - bh, 15, bh);
      }
    },
  };
}
