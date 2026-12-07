import { useSyncExternalStore } from 'react';
import { ACHIEVEMENTS } from '../data/achievements';

const STORAGE_KEY = 'devroom-ach';

function loadUnlocked() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
  } catch {
    return new Set();
  }
}

function persist(unlocked) {
  try {
    if (unlocked.size) localStorage.setItem(STORAGE_KEY, JSON.stringify([...unlocked]));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage can be unavailable (private mode); progress just won't persist.
  }
}

// `toasts` is the queue of unlock notifications still waiting to be shown.
let snapshot = { unlocked: loadUnlocked(), toasts: [] };
let toastId = 0;
const listeners = new Set();

function emit(next) {
  snapshot = next;
  listeners.forEach((listener) => listener());
}

export function unlock(id) {
  if (snapshot.unlocked.has(id)) return;
  const achievement = ACHIEVEMENTS.find((a) => a.id === id);
  if (!achievement) return;
  const unlocked = new Set(snapshot.unlocked).add(id);
  persist(unlocked);
  emit({ unlocked, toasts: [...snapshot.toasts, { key: ++toastId, achievement }] });
  if (id !== 'plat' && ACHIEVEMENTS.every((a) => a.id === 'plat' || unlocked.has(a.id))) unlock('plat');
}

export function resetAchievements() {
  const unlocked = new Set();
  persist(unlocked);
  emit({ ...snapshot, unlocked });
}

export function dismissToast() {
  emit({ ...snapshot, toasts: snapshot.toasts.slice(1) });
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useAchievements() {
  return useSyncExternalStore(subscribe, () => snapshot);
}
