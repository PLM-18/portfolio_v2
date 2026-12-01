import { useEffect, useRef, useState } from 'react'

export const tracks = [
  { name: 'Cyber Lofi: Pretoria After Dark', artist: 'Philemon Synth Lab', beat: 300, notes: [45, 52, 57, 59, 48, 55, 60, 55, 43, 50, 55, 57, 45, 52, 57, 52] },
  { name: 'Warm Start', artist: 'Philemon Synth Lab', beat: 245, notes: [48, 55, 60, 64, 45, 52, 57, 60, 41, 48, 53, 57, 43, 50, 55, 59] },
  { name: 'Pit Exit', artist: 'Philemon Synth Lab', beat: 220, notes: [40, 52, 47, 52, 43, 55, 50, 55, 45, 57, 52, 57, 47, 59, 54, 59] },
]

function tone(context, out, note, volume, duration, type = 'sine') {
  const now = context.currentTime
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.type = type
  oscillator.frequency.value = 440 * 2 ** ((note - 69) / 12)
  gain.gain.setValueAtTime(0.001, now)
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration)
  oscillator.connect(gain).connect(out)
  oscillator.start(now)
  oscillator.stop(now + duration)
}

export function useSound() {
  const [playing, setPlaying] = useState(false)
  const [index, setIndex] = useState(0)
  const [volume, setVolume] = useState(0.85)
  const [error, setError] = useState('')
  const audio = useRef(null)
  const master = useRef(null)
  const track = tracks[index]

  useEffect(() => () => { audio.current?.close() }, [])
  useEffect(() => { master.current?.gain.setTargetAtTime(volume, audio.current.currentTime, 0.02) }, [volume])

  useEffect(() => {
    if (!playing) return
    let step = 0
    function tick() {
      const context = audio.current
      const note = track.notes[step % track.notes.length]
      tone(context, master.current, note + 12, 0.055, 0.42, 'triangle')
      if (step % 4 === 0) tone(context, master.current, note - 12, 0.12, 0.8)
      step++
    }
    tick()
    const interval = setInterval(tick, track.beat)
    return () => clearInterval(interval)
  }, [playing, track])

  async function unlock() {
    try {
      if (!audio.current) {
        audio.current = new AudioContext()
        master.current = audio.current.createGain()
        master.current.gain.value = volume
        master.current.connect(audio.current.destination)
      }
      await audio.current.resume()
      setError('')
      return true
    } catch {
      setError('Audio unavailable in this browser')
      return false
    }
  }

  return {
    track: track.name, artist: track.artist, bpm: Math.round(60000 / (track.beat * 2)),
    playing, volume, error, unlock, setVolume,
    cue() { if (audio.current?.state === 'running') tone(audio.current, master.current, 78, 0.045, 0.14) },
    next: () => setIndex(v => (v + 1) % tracks.length),
    prev: () => setIndex(v => (v + tracks.length - 1) % tracks.length),
    play: async () => {
      if (playing) setPlaying(false)
      else if (await unlock()) setPlaying(true)
    },
  }
}