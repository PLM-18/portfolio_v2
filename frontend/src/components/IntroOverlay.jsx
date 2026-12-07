import { useRoomState } from '../state/roomStore';
import { setSeated } from '../state/actions';
import './IntroOverlay.css';

export default function IntroOverlay() {
  const started = useRoomState((s) => s.started);
  if (started) return null;

  return (
    <div className="intro">
      <p>Your desk is set up and waiting.</p>
      <button className="intro-sit" onClick={() => setSeated(true)}>
        <span className="ico">🪑</span>
        <span>Take a seat</span>
      </button>
    </div>
  );
}
