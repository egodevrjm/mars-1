import { useGame } from '../../context/GameContext';

export function ResourceTab() {
  const { gameState } = useGame();

  return (
    <div className="resource-tab">
      <div className="tab-header">
        <h3>INVENTORY</h3>
      </div>

      <div className="resource-list">
        <div className="resource-item primary">
          <div className="resource-header">
            <span className="resource-icon">💰</span>
            <span className="resource-name">Credits</span>
          </div>
          <span className="resource-amount">
            ${gameState.inventory.credits.toLocaleString()}
          </span>
        </div>

        <div className="resource-divider" />

        <div className="resource-item">
          <div className="resource-header">
            <span className="resource-icon">🧱</span>
            <span className="resource-name">Building Materials</span>
          </div>
          <span className="resource-amount">
            {gameState.inventory.buildingMaterials}
          </span>
        </div>

        <div className="resource-item">
          <div className="resource-header">
            <span className="resource-icon">🔩</span>
            <span className="resource-name">Metal Plating</span>
          </div>
          <span className="resource-amount">
            {gameState.inventory.metalPlating}
          </span>
        </div>

        <div className="resource-item">
          <div className="resource-header">
            <span className="resource-icon">⚡</span>
            <span className="resource-name">Adv. Electronics</span>
          </div>
          <span className="resource-amount">
            {gameState.inventory.advElectronics}
          </span>
        </div>

        {(gameState.inventory.water !== undefined ||
          gameState.inventory.fuel !== undefined) && (
          <>
            <div className="resource-divider" />

            {gameState.inventory.water !== undefined && (
              <div className="resource-item">
                <div className="resource-header">
                  <span className="resource-icon">💧</span>
                  <span className="resource-name">Water</span>
                </div>
                <span className="resource-amount">
                  {gameState.inventory.water}
                </span>
              </div>
            )}

            {gameState.inventory.fuel !== undefined && (
              <div className="resource-item">
                <div className="resource-header">
                  <span className="resource-icon">⛽</span>
                  <span className="resource-name">Fuel</span>
                </div>
                <span className="resource-amount">
                  {gameState.inventory.fuel}
                </span>
              </div>
            )}
          </>
        )}
      </div>

      <div className="bot-status">
        <h4>BOT FLEET</h4>
        <div className="bot-list">
          <div className="bot-item">
            <span className="bot-icon">🤖</span>
            <span className="bot-type">Constructor</span>
            <span className="bot-count">
              {gameState.bots.filter((b) => b.type === 'CONSTRUCTOR').length}
            </span>
          </div>
          <div className="bot-item">
            <span className="bot-icon">🚚</span>
            <span className="bot-type">Hauler</span>
            <span className="bot-count">
              {gameState.bots.filter((b) => b.type === 'HAULER').length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
