import { useEffect, useState } from 'react';
import { dismissToast, useAchievements } from '../achievements/achievementStore';
import { achievementIcon } from '../achievements/achievementIcon';
import { playChime } from '../audio/chime';
import './AchievementToast.css';

const SHOW_MS = 4200; // matches the progress bar animation in the CSS
const SLIDE_OUT_MS = 600;

// Slides in from the right for each unlock, one at a time.
export default function AchievementToast() {
  const { toasts } = useAchievements();
  const current = toasts[0];
  const [shownKey, setShownKey] = useState(null);

  useEffect(() => {
    if (!current) return;
    // Wait a frame so the slide-in transition runs.
    const frame = requestAnimationFrame(() => {
      setShownKey(current.key);
      playChime();
    });
    const hide = setTimeout(() => setShownKey(null), SHOW_MS);
    const next = setTimeout(dismissToast, SHOW_MS + SLIDE_OUT_MS);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(hide);
      clearTimeout(next);
    };
  }, [current]);

  const a = current?.achievement;
  const visible = current && shownKey === current.key;

  return (
    <div className={`achievement-toast${visible ? ' show' : ''}`}>
      {a && <img alt="" src={achievementIcon(a, false)} />}
      <div>
        <small>Achievement unlocked</small>
        <b>{a?.n}</b>
        <span>{a?.d}</span>
      </div>
      <em>{a && `+${a.x} XP`}</em>
    </div>
  );
}
