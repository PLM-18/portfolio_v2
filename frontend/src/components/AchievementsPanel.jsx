import { useRoomState } from '../state/roomStore';
import { closeTrophies } from '../state/actions';
import { resetAchievements, useAchievements } from '../achievements/achievementStore';
import { achievementIcon } from '../achievements/achievementIcon';
import { ACHIEVEMENTS } from '../data/achievements';
import './AchievementsPanel.css';

// Modal list of every achievement and its unlock state.
export default function AchievementsPanel() {
  const open = useRoomState((s) => s.trophiesOpen);
  const { unlocked } = useAchievements();
  if (!open) return null;

  const xp = ACHIEVEMENTS.reduce((sum, a) => sum + (unlocked.has(a.id) ? a.x : 0), 0);

  return (
    <div className="trophies-panel">
      <div className="trophies-summary">
        {unlocked.size} of {ACHIEVEMENTS.length} Unlocked • {xp} XP
      </div>
      {ACHIEVEMENTS.map((a) => {
        const isUnlocked = unlocked.has(a.id);
        return (
          <div key={a.id} className={`trophy-row${isUnlocked ? '' : ' locked'}`}>
            <img alt="" src={achievementIcon(a, !isUnlocked)} />
            <div>
              <b>{a.n}</b>
              <small>{a.d}</small>
            </div>
            <em>{a.x} XP</em>
          </div>
        );
      })}
      <div className="trophies-actions">
        <button onClick={resetAchievements}>Reset</button>
        <button onClick={closeTrophies}>Close</button>
      </div>
    </div>
  );
}
