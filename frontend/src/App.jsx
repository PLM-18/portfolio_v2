import RoomCanvas from './components/RoomCanvas.jsx'
import Hint from './components/Hint.jsx'
import IntroOverlay from './components/IntroOverlay.jsx'
import ControlDock from './components/ControlDock.jsx'
import AchievementToast from './components/AchievementToast.jsx'
import AchievementsPanel from './components/AchievementsPanel.jsx'

export default function App() {
  return (
    <>
      <RoomCanvas />
      <Hint />
      <IntroOverlay />
      <ControlDock />
      <AchievementToast />
      <AchievementsPanel />
    </>
  )
}
