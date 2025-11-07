import { useGame } from '../../context/GameContext';
import type { ResourceNode, Building } from '../../types/game';

const GRID_SIZE = 20;
const CELL_SIZE = 32;

export function MarsGrid() {
  const { gameState, placeBuilding, setHoveredTile } = useGame();

  const handleCellClick = (x: number, y: number) => {
    if (gameState.selectedBuilding) {
      // Check if cell is empty
      const occupied = gameState.buildings.some(
        (b) => b.x === x && b.y === y
      );

      if (!occupied) {
        placeBuilding(gameState.selectedBuilding, x, y);
      }
    }
  };

  const handleCellHover = (x: number, y: number) => {
    setHoveredTile({ x, y });
  };

  const handleCellLeave = () => {
    setHoveredTile(null);
  };

  const getResourceAtPosition = (x: number, y: number): ResourceNode | undefined => {
    return gameState.resourceNodes.find((node) => node.x === x && node.y === y);
  };

  const getBuildingAtPosition = (x: number, y: number): Building | undefined => {
    return gameState.buildings.find((building) => building.x === x && building.y === y);
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'Ice':
        return '❄️';
      case 'Regolith':
        return '🌋';
      case 'Silicon':
        return '💎';
      default:
        return '';
    }
  };

  const getBuildingIcon = (type: string) => {
    switch (type) {
      case 'COMMAND_CENTER':
        return '🏛️';
      case 'SOLAR_PANEL':
        return '☀️';
      case 'BOT_HUB':
        return '🤖';
      case 'BASIC_REFINERY':
        return '⚙️';
      case 'REGOLITH_MINE':
        return '⛏️';
      case 'ICE_EXTRACTOR':
        return '❄️';
      case 'SILICON_PROCESSOR':
        return '💻';
      default:
        return '🏗️';
    }
  };

  const rows = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    const cells = [];
    for (let x = 0; x < GRID_SIZE; x++) {
      const resource = getResourceAtPosition(x, y);
      const building = getBuildingAtPosition(x, y);
      const isHovered =
        gameState.hoveredTile?.x === x && gameState.hoveredTile?.y === y;
      const canPlace = gameState.selectedBuilding && !building;

      cells.push(
        <div
          key={`${x}-${y}`}
          className={`grid-cell ${resource ? 'has-resource' : ''} ${
            building ? 'has-building' : ''
          } ${isHovered ? 'hovered' : ''} ${canPlace ? 'can-place' : ''}`}
          onClick={() => handleCellClick(x, y)}
          onMouseEnter={() => handleCellHover(x, y)}
          onMouseLeave={handleCellLeave}
          style={{
            width: CELL_SIZE,
            height: CELL_SIZE,
          }}
        >
          {resource && !building && (
            <div className="resource-indicator">
              <span className="resource-icon">{getResourceIcon(resource.type)}</span>
              <span className="resource-amount">{resource.amount}</span>
            </div>
          )}

          {building && (
            <div
              className={`building-sprite ${building.status} ${building.type.toLowerCase()}`}
            >
              <span className="building-icon">{getBuildingIcon(building.type)}</span>
              {building.status === 'ghost' && (
                <div className="ghost-overlay">👻</div>
              )}
              {building.status === 'constructing' && (
                <div className="construction-progress">
                  {building.constructionProgress}%
                </div>
              )}
            </div>
          )}

          {canPlace && isHovered && gameState.selectedBuilding && (
            <div className="placement-preview">
              {getBuildingIcon(gameState.selectedBuilding)}
            </div>
          )}

          <div className="grid-coords">
            {x},{y}
          </div>
        </div>
      );
    }

    rows.push(
      <div key={y} className="grid-row">
        {cells}
      </div>
    );
  }

  return (
    <div className="mars-grid-container">
      <div className="grid-header">
        <h3>MARS SURFACE GRID</h3>
        <div className="grid-info">
          {gameState.selectedBuilding ? (
            <span className="placement-mode">
              Click to place: {gameState.selectedBuilding.replace('_', ' ')}
            </span>
          ) : (
            <span>Select a building from the build menu</span>
          )}
        </div>
      </div>

      <div
        className="mars-grid"
        style={{
          width: GRID_SIZE * CELL_SIZE,
          height: GRID_SIZE * CELL_SIZE,
        }}
      >
        {rows}
      </div>

      <div className="grid-legend">
        <div className="legend-item">
          <span>❄️</span> Ice
        </div>
        <div className="legend-item">
          <span>🌋</span> Regolith
        </div>
        <div className="legend-item">
          <span>💎</span> Silicon
        </div>
      </div>
    </div>
  );
}
