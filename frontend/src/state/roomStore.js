import { useSyncExternalStore } from 'react';

// Shared state between the 3D scene (reads it every frame) and the React HUD.
const initialState = {
  intro: 'pending', // opening cutscene: pending -> playing -> (skip ->) done
  started: false, // the intro is over and the HUD is shown
  seated: false,
  day: true,
  windowOpen: true,
  curtainsDrawn: false,
  deskLamp: true,
  floorLamp: true,
  rain: false,
  music: false,
  trophiesOpen: false,
  geo: { visible: false, subtitle: '' },
};

let state = initialState;
const listeners = new Set();

export const roomStore = {
  getState: () => state,
  setState(patch) {
    state = { ...state, ...patch };
    listeners.forEach((listener) => listener(state));
  },
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export function useRoomState(selector) {
  return useSyncExternalStore(roomStore.subscribe, () => selector(roomStore.getState()));
}
