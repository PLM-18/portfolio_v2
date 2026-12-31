import { useEffect, useRef } from 'react';
import { createDevRoom } from '../scene/createDevRoom';
import { clamp } from '../scene/core/helpers';
import InteractPrompt from './InteractPrompt.jsx';
import GeoBadge from './GeoBadge.jsx';
import './RoomCanvas.css';

// Hosts the Three.js scene. Overlays that follow the pointer or a 3D object
// are positioned directly by the scene through refs, to avoid re-rendering every frame.
export default function RoomCanvas() {
  const containerRef = useRef(null);
  const promptRef = useRef(null);
  const promptTextRef = useRef(null);
  const geoRef = useRef(null);

  useEffect(() => {
    const overlay = {
      showPrompt(label, x, y) {
        const el = promptRef.current;
        promptTextRef.current.textContent = label;
        el.style.left = `${Math.min(window.innerWidth - 220, x + 16)}px`;
        el.style.top = `${Math.min(window.innerHeight - 60, y + 16)}px`;
        el.classList.add('visible');
      },
      hidePrompt() {
        promptRef.current.classList.remove('visible');
      },
      // (x, y) is the projected screen point above the globe.
      placeGeo(x, y) {
        const el = geoRef.current;
        const w = el.offsetWidth, h = el.offsetHeight;
        const left = clamp(x - w / 2, 8, window.innerWidth - w - 8);
        const top = clamp(y - h - 8, 64, window.innerHeight - h - 80);
        el.style.transform = `translate(${left}px, ${top}px)`;
      },
    };
    const room = createDevRoom(containerRef.current, overlay);
    return () => room.dispose();
  }, []);

  return (
    <>
      <div ref={containerRef} className="room-canvas" />
      <div className="room-vignette" />
      <InteractPrompt ref={promptRef} textRef={promptTextRef} />
      <GeoBadge ref={geoRef} />
    </>
  );
}
