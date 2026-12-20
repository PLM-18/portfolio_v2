import { useRoomState } from '../state/roomStore';
import './Hint.css';

export default function Hint() {
  const started = useRoomState((s) => s.started);
  const seated = useRoomState((s) => s.seated);
  if (!started) return null;

  const text = seated
    ? 'Drag to look around, scroll to lean in. Click anything that lights up when you hover it, or start typing.'
    : 'Drag to look around. Click the chair to sit, or click anything that lights up when you hover it.';

  return <div className="hint">{text}</div>;
}
