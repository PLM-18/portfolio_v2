import { useRoomState } from '../state/roomStore';
import { setRain, setSeated, toggle, toggleTrophies } from '../state/actions';
import { useAchievements } from '../achievements/achievementStore';
import { ACHIEVEMENTS } from '../data/achievements';
import './ControlDock.css';

// 20px line icons drawn with currentColor, so every button matches.
const ICONS = {
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  moon: <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />,
  rain: <><path d="M7 15a4.5 4.5 0 1 1 1-8.9A6 6 0 0 1 19 9a3.5 3.5 0 0 1-1 6.9" /><path d="M9 17l-1 3M13 17l-1 3M17 17l-1 3" /></>,
  cloud: <path d="M7 18a4.5 4.5 0 1 1 1-8.9A6 6 0 0 1 19 12a3.5 3.5 0 0 1-1 6H7z" />,
  stand: <><circle cx="12" cy="4.5" r="2" /><path d="M12 7v7M8 10h8M12 14l-3 7M12 14l3 7" /></>,
  chair: <path d="M7 3h10v8H7zM5 11h14v3H5zM12 14v4M7 21l5-3 5 3" />,
  trophy: <path d="M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6v4H9z" />,
};

function Icon({ name }) {
  return (
    <svg className="dock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

// HUD along the bottom of the screen. Only holds actions that have no object in
// the room to click: the window, curtains, lamps and clock are all clicked directly.
export default function ControlDock() {
  const s = useRoomState((state) => state);
  const { unlocked } = useAchievements();
  if (!s.started) return null;

  const buttons = [
    { id: 'time', icon: s.day ? 'moon' : 'sun', label: s.day ? 'Night mode' : 'Day mode', onClick: () => toggle('day') },
    { id: 'rain', icon: s.rain ? 'cloud' : 'rain', label: s.rain ? 'Stop rain' : 'Start rain', onClick: () => setRain(!s.rain) },
    { id: 'seat', icon: s.seated ? 'stand' : 'chair', label: s.seated ? 'Stand up' : 'Sit down', onClick: () => setSeated(!s.seated) },
    { id: 'trophies', icon: 'trophy', label: `Trophies ${unlocked.size}/${ACHIEVEMENTS.length}`, onClick: toggleTrophies },
  ];

  return (
    <nav className="control-dock" aria-label="Room controls">
      {buttons.map((b) => (
        <button key={b.id} className="dock-button" onClick={b.onClick}>
          <Icon name={b.icon} />
          <span>{b.label}</span>
        </button>
      ))}
    </nav>
  );
}
