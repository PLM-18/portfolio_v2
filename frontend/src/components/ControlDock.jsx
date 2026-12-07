import { useRoomState } from '../state/roomStore';
import { setRain, setSeated, toggle, toggleTrophies } from '../state/actions';
import { useAchievements } from '../achievements/achievementStore';
import { ACHIEVEMENTS } from '../data/achievements';
import './ControlDock.css';

// Game-style HUD along the bottom of the screen.
export default function ControlDock() {
  const s = useRoomState((state) => state);
  const { unlocked } = useAchievements();
  if (!s.started) return null;

  const buttons = [
    { icon: '☀️', label: s.day ? 'Day' : 'Night', on: s.day, onClick: () => toggle('day') },
    { icon: '🪟', label: s.windowOpen ? 'Window: Open' : 'Window: Closed', on: s.windowOpen, onClick: () => toggle('windowOpen') },
    { icon: '🧵', label: s.curtainsDrawn ? 'Curtains: Drawn' : 'Curtains: Open', on: s.curtainsDrawn, onClick: () => toggle('curtainsDrawn') },
    { icon: '💡', label: 'Desk Lamp', on: s.deskLamp, onClick: () => toggle('deskLamp') },
    { icon: '🕯️', label: 'Floor Lamp', on: s.floorLamp, onClick: () => toggle('floorLamp') },
    { icon: '🌧️', label: s.rain ? 'Rain: On' : 'Rain: Clear', on: s.rain, onClick: () => setRain(!s.rain) },
    { icon: '💺', label: s.seated ? 'Stand Up' : 'Sit Down', on: false, onClick: () => setSeated(!s.seated) },
    { icon: '🏆', label: `Trophies ${unlocked.size}/${ACHIEVEMENTS.length}`, on: false, onClick: toggleTrophies },
  ];

  return (
    <div className="control-dock">
      {buttons.map((b) => (
        <button key={b.icon} className={b.on ? 'on' : undefined} onClick={b.onClick}>
          <span className="ico">{b.icon}</span>
          <span>{b.label}</span>
        </button>
      ))}
    </div>
  );
}
