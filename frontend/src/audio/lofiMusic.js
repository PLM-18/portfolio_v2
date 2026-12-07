import { TRACKS } from '../data/tracks';

// Procedural lo-fi loop built from oscillators and filtered noise.
let ac, analyser, master, noiseBuffer, filter;
let nextTime = 0;
let onTrackEnd = () => {};

export const music = {
  track: 0,
  step: 0, // 0..255 within the current track
  playing: false,
  freq: new Uint8Array(32), // latest analyser data, filled by readFrequencies()
};

const midiToHz = (n) => 440 * Math.pow(2, (n - 69) / 12);

function init() {
  ac = new (window.AudioContext || window.webkitAudioContext)();
  master = ac.createGain();
  master.gain.value = 0.55;
  filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = TRACKS[music.track].cut;
  analyser = ac.createAnalyser();
  analyser.fftSize = 64;
  master.connect(filter);
  filter.connect(analyser);
  analyser.connect(ac.destination);
  noiseBuffer = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const d = noiseBuffer.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  setInterval(schedule, 25);
}

function tone(f, t, d, type, g) {
  const o = ac.createOscillator(), e = ac.createGain();
  o.type = type;
  o.frequency.value = f;
  e.gain.setValueAtTime(0, t);
  e.gain.linearRampToValueAtTime(g, t + 0.03);
  e.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(e); e.connect(master);
  o.start(t); o.stop(t + d + 0.05);
}

function noise(t, d, g, type, f) {
  const s = ac.createBufferSource();
  s.buffer = noiseBuffer;
  const fl = ac.createBiquadFilter();
  fl.type = type;
  fl.frequency.value = f;
  const e = ac.createGain();
  e.gain.setValueAtTime(g, t);
  e.gain.exponentialRampToValueAtTime(0.001, t + d);
  s.connect(fl); fl.connect(e); e.connect(master);
  s.start(t); s.stop(t + d);
}

function kick(t) {
  const o = ac.createOscillator(), e = ac.createGain();
  o.frequency.setValueAtTime(140, t);
  o.frequency.exponentialRampToValueAtTime(42, t + 0.15);
  e.gain.setValueAtTime(0.7, t);
  e.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
  o.connect(e); e.connect(master);
  o.start(t); o.stop(t + 0.32);
}

function schedule() {
  if (!ac || ac.state !== 'running') return;
  const K = TRACKS[music.track], sd = 60 / K.bpm / 4;
  while (nextTime < ac.currentTime + 0.15) {
    const t = nextTime, ch = K.ch[Math.floor(music.step / 16) % 4], s = music.step % 16;
    if (s === 0) ch.forEach((n) => tone(midiToHz(n), t, sd * 16, 'triangle', 0.06));
    if (s === 0 || s === 10) tone(midiToHz(ch[0] - 24), t, sd * 3, 'sine', 0.4);
    if (K.k.includes(s)) kick(t);
    if (K.s.includes(s)) noise(t, 0.18, 0.35, 'bandpass', 1800);
    if (s % 2 === 0) noise(t + (s % 4 ? 0.02 : 0), 0.05, 0.12, 'highpass', 7000);
    if (s % 2 === 0 && Math.random() < K.l) {
      tone(midiToHz(ch[Math.floor(Math.random() * 4)] + 12 + (Math.random() < 0.3 ? 12 : 0)), t, 0.6, 'sine', 0.1);
    }
    nextTime += sd;
    music.step++;
    if (music.step >= 256) {
      music.step = 0;
      onTrackEnd(music.track + 1);
    }
  }
}

export function setTrackEndHandler(fn) {
  onTrackEnd = fn;
}

export function setMusicPlaying(on) {
  music.playing = on;
  if (on) {
    if (!ac) init();
    ac.resume();
    nextTime = ac.currentTime + 0.1;
  } else if (ac) {
    ac.suspend();
  }
}

export function selectTrack(i) {
  music.track = (i + TRACKS.length) % TRACKS.length;
  music.step = 0;
  if (filter) filter.frequency.value = TRACKS[music.track].cut;
  if (ac) nextTime = ac.currentTime + 0.1;
}

/** Refreshes `music.freq` from the analyser. Returns false when nothing is playing. */
export function readFrequencies() {
  if (!analyser || !music.playing) return false;
  analyser.getByteFrequencyData(music.freq);
  return true;
}
