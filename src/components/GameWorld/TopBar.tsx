import { useGame } from '../../context/GameContext';

export function TopBar() {
  const { gameState } = useGame();

  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString()}`;
  };

  return (
    <div className="top-bar">
      <div className="top-bar-section left">
        <div className="stat-display">
          <span className="stat-label">BUDGET:</span>
          <span className="stat-value">{formatCurrency(gameState.inventory.credits)}</span>
        </div>
      </div>

      <div className="top-bar-section center">
        <div className="time-display">
          <div className="sol-counter">
            <span className="sol-label">SOL:</span>
            <span className="sol-value">{gameState.currentSol}</span>
            <span className="time-value">{gameState.timeOfDay}</span>
          </div>
          <div className="deadline">
            <span className="deadline-label">{gameState.solsRemaining} Sols Remaining</span>
          </div>
        </div>
      </div>

      <div className="top-bar-section right">
        <div className="bot-counter">
          <span className="bot-icon">🤖</span>
          <span className="bot-count">
            {gameState.bots.filter((b) => b.type === 'CONSTRUCTOR').length}C /{' '}
            {gameState.bots.filter((b) => b.type === 'HAULER').length}H
          </span>
        </div>
      </div>
    </div>
  );
}
