import { useGame } from '../../context/GameContext';
import { DIFFICULTIES } from '../../data/gameConfig';
import type { DifficultyLevel } from '../../types/game';

export function MissionParameters() {
  const { gameState, setDifficulty, nextSetupStep } = useGame();

  const handleSelect = (difficulty: DifficultyLevel) => {
    setDifficulty(difficulty);
    nextSetupStep();
  };

  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString()}`;
  };

  return (
    <div className="mission-parameters">
      <div className="step-title">
        <h2>MISSION PARAMETERS</h2>
        <p className="step-description">
          Select your difficulty level. This determines your starting resources and challenges.
        </p>
      </div>

      <div className="difficulty-grid">
        {Object.values(DIFFICULTIES).map((config) => (
          <div
            key={config.id}
            className={`difficulty-card ${
              gameState.difficulty === config.id ? 'selected' : ''
            }`}
            onClick={() => handleSelect(config.id)}
          >
            <div className="difficulty-header">
              <h3>{config.name}</h3>
              {config.hazards.severity === 'minimal' && (
                <span className="difficulty-badge easy">EASY</span>
              )}
              {config.hazards.severity === 'normal' && (
                <span className="difficulty-badge normal">NORMAL</span>
              )}
              {config.hazards.severity === 'severe' && (
                <span className="difficulty-badge hard">HARD</span>
              )}
            </div>

            <div className="difficulty-stats">
              <div className="stat-row">
                <span className="stat-label">Budget:</span>
                <span className="stat-value">
                  {formatCurrency(config.budget)}
                </span>
              </div>

              <div className="stat-row">
                <span className="stat-label">Starting Stockpile:</span>
                <span className="stat-value">
                  {config.startingStockpile.buildingMaterials} Building Materials
                  <br />
                  {config.startingStockpile.metalPlating} Metal Plating
                  <br />
                  {config.startingStockpile.advElectronics} Adv. Electronics
                </span>
              </div>

              <div className="stat-row">
                <span className="stat-label">Bot Fleet:</span>
                <span className="stat-value">
                  {config.botFleet.constructorBots} Constructor Bots
                  {config.botFleet.haulerBots > 0 && (
                    <>
                      <br />
                      {config.botFleet.haulerBots} Hauler Bot
                      {config.botFleet.haulerBots > 1 ? 's' : ''}
                    </>
                  )}
                </span>
              </div>

              <div className="stat-row">
                <span className="stat-label">Hazards:</span>
                <span className="stat-value hazard-description">
                  {config.hazards.description}
                  {config.deadline && (
                    <>
                      <br />
                      <strong>{config.deadline}-Sol Deadline</strong>
                    </>
                  )}
                </span>
              </div>
            </div>

            <div className="select-indicator">
              {gameState.difficulty === config.id ? '[ SELECTED ]' : '[ SELECT ]'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
