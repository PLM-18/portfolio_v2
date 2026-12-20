import { useRoomState } from '../state/roomStore';
import { skipIntro } from '../state/actions';
import './IntroOverlay.css';

const pretoriaTime = () =>
  new Intl.DateTimeFormat('en-ZA', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Johannesburg' }).format(new Date());

// Cinematic frame around the opening cutscene: fade from black, letterbox bars,
// a title card and a skip prompt. The camera move itself lives in scene/core/cameraRig.js.
export default function IntroOverlay() {
  const intro = useRoomState((s) => s.intro);
  const playing = intro === 'playing';

  return (
    <div className={`intro intro-${intro}`} onPointerDown={playing ? skipIntro : undefined} aria-hidden={!playing}>
      <div className="intro-black" />
      <div className="intro-bar intro-bar-top" />
      <div className="intro-bar intro-bar-bottom" />
      {playing && (
        <>
          <div className="intro-title">
            <small>Pretoria, South Africa · {pretoriaTime()}</small>
            <h1>Philemon Muleya</h1>
            <p>Full-Stack Software Engineer</p>
          </div>
          <button className="intro-skip" onClick={skipIntro}>
            Skip intro <kbd>any key</kbd>
          </button>
        </>
      )}
    </div>
  );
}
