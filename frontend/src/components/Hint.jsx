import { useRoomState } from '../state/roomStore';
import './Hint.css';

export default function Hint() {
  const started = useRoomState((s) => s.started);
  const seated = useRoomState((s) => s.seated);

  let text = 'Drag to look around.';
  if (started && seated) text = 'Seated • Drag to look, scroll to zoom. Click monitor tabs, laptop controls, window, curtains, or type!';
  else if (started) text = 'Drag to look around • Click the chair to sit, or click any 3D object directly.';

  return <div className="hint">{text}</div>;
}
