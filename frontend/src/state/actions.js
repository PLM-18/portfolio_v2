import { roomStore } from './roomStore';
import { unlock } from '../achievements/achievementStore';
import { music, selectTrack, setMusicPlaying, setTrackEndHandler } from '../audio/lofiMusic';
import { startRainAudio } from '../audio/rainAudio';
import { TRACKS } from '../data/tracks';

// Every user-facing state change goes through here, so both the HUD and
// clicks inside the 3D scene trigger the same achievements and audio.

const heardTracks = new Set();

function update(patch) {
  roomStore.setState(patch);
  const s = roomStore.getState();
  if (!s.day && s.curtainsDrawn) unlock('dark');
  if (s.rain && s.curtainsDrawn) unlock('cozy');
}

function checkMusicAchievements() {
  const s = roomStore.getState();
  if (!s.music) return;
  heardTracks.add(music.track);
  if (s.rain) unlock('rainmusic');
  if (music.track === 2) unlock('merge');
  if (music.track === 3) unlock('dawn');
  if (heardTracks.size >= TRACKS.length) unlock('dj');
}

/** Toggle one of: day, windowOpen, curtainsDrawn, deskLamp, floorLamp. */
export function toggle(key) {
  const s = roomStore.getState();
  const on = !s[key];
  update({ [key]: on });
  if (key === 'windowOpen' && on) {
    unlock('fresh');
    if (s.rain) unlock('wetwin');
  }
  if (key === 'floorLamp' && on) unlock('poster');
  if (key === 'deskLamp') unlock('lamp');
}

export function setRain(on) {
  update({ rain: on });
  if (on) {
    startRainAudio();
    unlock('rain');
    if (roomStore.getState().music) unlock('rainmusic');
  }
}

export function setMusic(on) {
  setMusicPlaying(on);
  update({ music: on });
  if (on) {
    unlock('play');
    checkMusicAchievements();
  }
}

export function setTrack(i) {
  selectTrack(i);
  if (!roomStore.getState().music) setMusic(true);
  checkMusicAchievements();
}

setTrackEndHandler(setTrack);

export function setSeated(on) {
  if (on) unlock('sit');
  if (!on && roomStore.getState().seated) unlock('stretch');
  update({ seated: on, started: true });
}

/** Ask the scene to cut the opening cutscene short. */
export function skipIntro() {
  if (roomStore.getState().intro === 'playing') update({ intro: 'skip' });
}

/** Called by the scene when the cutscene ends: the visitor is now seated at the desk. */
export function finishIntro() {
  update({ intro: 'done' });
  setSeated(true);
}

export function toggleTrophies() {
  update({ trophiesOpen: !roomStore.getState().trophiesOpen });
}

export function closeTrophies() {
  update({ trophiesOpen: false });
}

export function showGeoBadge(subtitle) {
  update({ geo: { visible: true, subtitle } });
}

export function hideGeoBadge() {
  update({ geo: { ...roomStore.getState().geo, visible: false } });
}
