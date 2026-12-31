import { TRACKS } from '../../data/tracks';

export const LAPTOP_W = 512, LAPTOP_H = 320;

/** Which player control a click on the laptop screen hits: 'prev' | 'toggle' | 'next'. */
export function laptopControlAt(px, py) {
  if (py >= 115 && py <= 185) {
    if (px >= 195 && px < 263) return 'prev';
    if (px >= 263 && px <= 330) return 'toggle';
    if (px > 330 && px <= 400) return 'next';
  }
  return 'toggle';
}

// Music player: cover art, track info, prev / play-pause / next, progress and equaliser.
export function drawLaptopScreen(y, music) {
  const track = TRACKS[music.track];
  y.fillStyle = '#0b0a17';
  y.fillRect(0, 0, LAPTOP_W, LAPTOP_H);

  const cover = y.createLinearGradient(28, 34, 178, 184);
  cover.addColorStop(0, '#e879b9');
  cover.addColorStop(1, '#68c3d4');
  y.fillStyle = cover;
  y.fillRect(28, 34, 150, 150);

  y.fillStyle = '#ffffff';
  y.font = 'bold 21px sans-serif';
  y.fillText(track.n, 198, 72);

  y.fillStyle = '#94a3b8';
  y.font = 'bold 13px monospace';
  y.fillText(music.playing ? `▶ NOW PLAYING • TRACK ${music.track + 1}/${TRACKS.length}` : '❚❚ PAUSED (USE CONTROLS BELOW)', 198, 100);

  const btnY = 148;
  // Prev
  y.fillStyle = 'rgba(255,255,255,0.12)';
  y.beginPath(); y.arc(230, btnY, 22, 0, 7); y.fill();
  y.fillStyle = '#e2e8f0';
  y.fillRect(221, btnY - 8, 3, 16);
  y.beginPath(); y.moveTo(238, btnY - 8); y.lineTo(238, btnY + 8); y.lineTo(225, btnY); y.fill();

  // Play / pause
  y.fillStyle = music.playing ? '#27e1ff' : 'rgba(255,255,255,0.2)';
  y.beginPath(); y.arc(296, btnY, 26, 0, 7); y.fill();
  y.fillStyle = music.playing ? '#080b14' : '#ffffff';
  if (music.playing) {
    y.fillRect(288, btnY - 10, 6, 20);
    y.fillRect(299, btnY - 10, 6, 20);
  } else {
    y.beginPath(); y.moveTo(290, btnY - 11); y.lineTo(290, btnY + 11); y.lineTo(308, btnY); y.fill();
  }

  // Next
  y.fillStyle = 'rgba(255,255,255,0.12)';
  y.beginPath(); y.arc(362, btnY, 22, 0, 7); y.fill();
  y.fillStyle = '#e2e8f0';
  y.fillRect(368, btnY - 8, 3, 16);
  y.beginPath(); y.moveTo(354, btnY - 8); y.lineTo(354, btnY + 8); y.lineTo(367, btnY); y.fill();

  // Progress
  y.fillStyle = 'rgba(255,255,255,0.16)';
  y.fillRect(28, 204, 456, 5);
  y.fillStyle = '#27e1ff';
  y.fillRect(28, 204, 456 * (music.step / 256), 5);

  // Equaliser
  for (let i = 0; i < 24; i++) {
    const v = music.playing ? music.freq[i % 16] / 255 : 0.06;
    const barH = 10 + v * 68;
    y.fillStyle = i % 2 === 0 ? '#27e1ff' : '#ec4899';
    y.fillRect(28 + i * 19.2, 296 - barH, 13, barH);
  }
}
