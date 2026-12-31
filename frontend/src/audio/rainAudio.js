import { lerp } from '../scene/core/helpers';

// Looping brown-ish noise through a low-pass filter. The filter opens up
// as the window opens, so the rain sounds louder and brighter.
let ctx, gain, filter;

export function startRainAudio() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      last = last * 0.6 + (Math.random() * 2 - 1) * 0.4;
      d[i] = last;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    source.start();
  }
  ctx.resume();
}

// Called every frame: eases volume and brightness towards their targets.
export function updateRainAudio(raining, windowOpen) {
  if (!gain) return;
  gain.gain.value = lerp(gain.gain.value, raining ? 0.1 + 0.2 * windowOpen : 0, 0.05);
  filter.frequency.value = lerp(filter.frequency.value, 700 + 2600 * windowOpen, 0.05);
}
