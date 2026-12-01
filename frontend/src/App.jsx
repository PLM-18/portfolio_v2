import { useState } from 'react'
import Boot from './Boot.jsx'
import Room from './room/Room.jsx'
import { useSound } from './hooks/useSound.js'
import { usePortfolioData } from './hooks/usePortfolioData.jsx'
import './room.css'
import './room/room3d.css'

export default function App() {
  const [phase, setPhase] = useState('loading')
  const [entered, setEntered] = useState(false)
  const sound = useSound()
  const data = usePortfolioData()

  return (
    <div className="site">
      {entered
        ? <Room sound={sound} data={data} />
        : <Boot phase={phase} setPhase={setPhase} sound={sound} onDone={() => setEntered(true)} />}
    </div>
  )
}
