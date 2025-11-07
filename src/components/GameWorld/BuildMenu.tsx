import { useGame } from '../../context/GameContext';
import { BUILDING_DEFINITIONS } from '../../data/gameConfig';
import type { BuildingType } from '../../types/game';

export function BuildMenu() {
  const { gameState, selectBuilding } = useGame();

  const buildableBuildings: BuildingType[] = [
    'SOLAR_PANEL',
    'BOT_HUB',
    'BASIC_REFINERY',
    'REGOLITH_MINE',
    'ICE_EXTRACTOR',
    'SILICON_PROCESSOR',
  ];

  const canAfford = (buildingType: BuildingType) => {
    const def = BUILDING_DEFINITIONS[buildingType];
    return (
      gameState.inventory.credits >= def.cost.credits &&
      gameState.inventory.buildingMaterials >= def.cost.buildingMaterials &&
      gameState.inventory.metalPlating >= def.cost.metalPlating &&
      gameState.inventory.advElectronics >= def.cost.advElectronics
    );
  };

  const isBuilt = (buildingType: BuildingType) => {
    return gameState.buildings.some((b) => b.type === buildingType);
  };

  const formatCost = (value: number) => {
    return value > 0 ? value : '-';
  };

  return (
    <div className="build-menu">
      <div className="menu-header">
        <h3>BUILD MENU</h3>
        {gameState.selectedBuilding && (
          <button
            className="cancel-button"
            onClick={() => selectBuilding(null)}
          >
            [ CANCEL ]
          </button>
        )}
      </div>

      <div className="building-list">
        {buildableBuildings.map((buildingType) => {
          const def = BUILDING_DEFINITIONS[buildingType];
          const affordable = canAfford(buildingType);
          const built = isBuilt(buildingType);
          const selected = gameState.selectedBuilding === buildingType;

          return (
            <div
              key={buildingType}
              className={`building-item ${
                affordable ? 'affordable' : 'too-expensive'
              } ${selected ? 'selected' : ''}`}
              onClick={() => affordable && selectBuilding(buildingType)}
            >
              <div className="building-header">
                <span className="building-name">{def.name}</span>
                {built && <span className="built-badge">✓</span>}
              </div>

              <p className="building-description">{def.description}</p>

              <div className="building-cost">
                <div className="cost-item">
                  <span className="cost-label">$</span>
                  <span className="cost-value">{formatCost(def.cost.credits)}</span>
                </div>
                <div className="cost-item">
                  <span className="cost-label">BM</span>
                  <span className="cost-value">
                    {formatCost(def.cost.buildingMaterials)}
                  </span>
                </div>
                <div className="cost-item">
                  <span className="cost-label">MP</span>
                  <span className="cost-value">
                    {formatCost(def.cost.metalPlating)}
                  </span>
                </div>
                <div className="cost-item">
                  <span className="cost-label">AE</span>
                  <span className="cost-value">
                    {formatCost(def.cost.advElectronics)}
                  </span>
                </div>
              </div>

              <div className="building-stats">
                <span className="build-time">⏱ {def.buildTime} Sols</span>
                <span className="bot-requirement">🤖 {def.requiresBots} Bot(s)</span>
              </div>

              {!affordable && (
                <div className="insufficient-funds">Insufficient Resources</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
