import './InteractPrompt.css';

// Hover callout next to the pointer. Shown, labelled and positioned by the scene.
export default function InteractPrompt({ ref, textRef }) {
  return (
    <div ref={ref} className="interact-prompt">
      <kbd>CLICK</kbd>
      <span ref={textRef}>Interact</span>
    </div>
  );
}
