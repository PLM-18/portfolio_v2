import { useRoomState } from '../state/roomStore';
import './GeoBadge.css';

// Coordinates pill that floats above the globe after it is clicked.
// The scene positions it every frame through `ref`.
export default function GeoBadge({ ref }) {
  const geo = useRoomState((s) => s.geo);

  return (
    <div ref={ref} className={`geo-badge${geo.visible ? ' show' : ''}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="#8df08a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
      <div>
        <div>Pretoria, South Africa · 25.75°S 28.19°E</div>
        <div className="geo-badge-sub">{geo.subtitle}</div>
      </div>
    </div>
  );
}
