const BARS = Array.from({ length: 16 }, (_, i) => ({
  d: 0.45 + ((i * 37) % 7) * 0.12,
  delay: -((i * 53) % 10) * 0.1,
  tone: ['lime', 'peach', 'white'][i % 3],
}))

export default function MusicPopup({ sound }) {
  const { playing, track, artist, bpm, volume } = sound
  return (
    <aside className={`music-popup ${playing ? 'show' : ''}`} aria-label="Now playing" aria-hidden={!playing}>
      <div className="mp-head">
        <div>
          <h2>{track}</h2>
          <p>Artist: {artist} · {bpm} BPM</p>
        </div>
        <span className="mp-badge">PLAYING</span>
      </div>
      <div className="mp-eq" aria-hidden="true">
        {BARS.map((b, i) => <i key={i} className={b.tone} style={{ animationDuration: `${b.d}s`, animationDelay: `${b.delay}s` }} />)}
      </div>
      <div className="mp-controls">
        <button onClick={sound.prev} aria-label="Previous track" tabIndex={playing ? 0 : -1}><span className="material-symbols-outlined">skip_previous</span></button>
        <button className="main" onClick={sound.play} aria-label="Pause" tabIndex={playing ? 0 : -1}><span className="material-symbols-outlined">pause</span></button>
        <button onClick={sound.next} aria-label="Next track" tabIndex={playing ? 0 : -1}><span className="material-symbols-outlined">skip_next</span></button>
        <label className="mp-vol">
          <span>VOL</span>
          <span className="knob" style={{ '--a': `${-135 + volume * 270}deg` }}><i /></span>
          <input type="range" min="0" max="1" step="0.01" value={volume} onChange={e => sound.setVolume(+e.target.value)} aria-label="Volume" tabIndex={playing ? 0 : -1} />
          <b>{Math.round(volume * 100)}%</b>
        </label>
      </div>
    </aside>
  )
}
