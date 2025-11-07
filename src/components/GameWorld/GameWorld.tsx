import { TopBar } from './TopBar';
import { MarsGrid } from './MarsGrid';
import { BuildMenu } from './BuildMenu';
import { ResourceTab } from './ResourceTab';
import { useGame } from '../../context/GameContext';

export function GameWorld() {
  const { gameState } = useGame();

  return (
    <div className="game-world">
      <TopBar />

      <div className="game-main">
        <div className="left-panel">
          <ResourceTab />
          <BuildMenu />
        </div>

        <div className="center-content">
          <MarsGrid />
        </div>

        <div className="right-panel">
          {/* Future: Mission objectives, alerts, etc. */}
          <div className="info-panel">
            <h3>MISSION STATUS</h3>
            <div className="status-item">
              <span className="status-label">Difficulty:</span>
              <span className="status-value">{gameState.difficulty?.replace('_', ' ')}</span>
            </div>
            <div className="status-item">
              <span className="status-label">Sponsor:</span>
              <span className="status-value">{gameState.sponsor?.replace('_', ' ')}</span>
            </div>
            <div className="status-item">
              <span className="status-label">Location:</span>
              <span className="status-value">{gameState.landingZone?.replace('_', ' ')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
