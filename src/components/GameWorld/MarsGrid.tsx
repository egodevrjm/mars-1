import { useState } from 'react';
import { useGame } from '../../context/GameContext';
import type { ResourceNode, Building } from '../../types/game';
import { BUILDING_DEFINITIONS } from '../../data/gameConfig';

const GRID_SIZE = 20;
const CELL_SIZE = 32;

export function MarsGrid() {
  const { gameState, placeBuilding, setHoveredTile } = useGame();
  const [inspectedCell, setInspectedCell] = useState<{ x: number; y: number } | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState<{ x: number; y: number } | null>(null);

  const handleCellClick = (x: number, y: number) => {
    if (gameState.selectedBuilding) {
      // Check if cell is empty
      const occupied = gameState.buildings.some(
        (b) => b.x === x && b.y === y
      );

      if (!occupied) {
        placeBuilding(gameState.selectedBuilding, x, y);
      }
    } else {
      // Inspect cell when not in building mode
      const resource = getResourceAtPosition(x, y);
      const building = getBuildingAtPosition(x, y);

      if (resource || building) {
        setInspectedCell({ x, y });
      } else {
        setInspectedCell(null);
      }
    }
  };

  const handleCellHover = (x: number, y: number, e: React.MouseEvent) => {
    setHoveredTile({ x, y });
    setTooltipPosition({ x: e.clientX, y: e.clientY });
  };

  const handleCellLeave = () => {
    setHoveredTile(null);
    setTooltipPosition(null);
  };

  const getAdjacentCells = (x: number, y: number, range: number) => {
    const adjacent: Array<{ x: number; y: number }> = [];
    for (let dy = -range; dy <= range; dy++) {
      for (let dx = -range; dx <= range; dx++) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < GRID_SIZE && ny >= 0 && ny < GRID_SIZE) {
          const distance = Math.abs(dx) + Math.abs(dy); // Manhattan distance
          if (distance > 0 && distance <= range) {
            adjacent.push({ x: nx, y: ny });
          }
        }
      }
    }
    return adjacent;
  };

  const isInRange = (x: number, y: number) => {
    if (!gameState.hoveredTile) return false;
    const range = 3; // Building operational range
    const adjacent = getAdjacentCells(gameState.hoveredTile.x, gameState.hoveredTile.y, range);
    return adjacent.some(cell => cell.x === x && cell.y === y);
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

      const isInspected = inspectedCell?.x === x && inspectedCell?.y === y;
      const inRange = isInRange(x, y) && canPlace;

      cells.push(
        <div
          key={`${x}-${y}`}
          className={`grid-cell ${resource ? 'has-resource' : ''} ${
            building ? 'has-building' : ''
          } ${isHovered ? 'hovered' : ''} ${canPlace ? 'can-place' : ''} ${
            isInspected ? 'inspected' : ''
          } ${inRange ? 'in-range' : ''} ${
            resource ? `resource-${resource.type.toLowerCase()}` : ''
          }`}
          onClick={() => handleCellClick(x, y)}
          onMouseEnter={(e) => handleCellHover(x, y, e)}
          onMouseLeave={handleCellLeave}
          style={{
            width: CELL_SIZE,
            height: CELL_SIZE,
          }}
        >
          {resource && !building && (
            <div className="resource-indicator clickable">
              <span className="resource-icon animate-pulse">{getResourceIcon(resource.type)}</span>
              <span className="resource-amount">{resource.amount}</span>
              <div className="resource-particle" />
              <div className="resource-particle" />
              <div className="resource-particle" />
            </div>
          )}

          {building && (
            <div
              className={`building-sprite clickable ${building.status} ${building.type.toLowerCase()}`}
            >
              <span className="building-icon">{getBuildingIcon(building.type)}</span>
              {building.status === 'operational' && (
                <div className="building-status-indicator" />
              )}
              {building.status === 'ghost' && (
                <div className="ghost-overlay">👻</div>
              )}
              {building.status === 'constructing' && (
                <>
                  <div className="construction-progress">
                    {building.constructionProgress}%
                  </div>
                  <div className="construction-animation" />
                </>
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

  const inspectedResource = inspectedCell ? getResourceAtPosition(inspectedCell.x, inspectedCell.y) : null;
  const inspectedBuilding = inspectedCell ? getBuildingAtPosition(inspectedCell.x, inspectedCell.y) : null;
  const hoveredResource = gameState.hoveredTile ? getResourceAtPosition(gameState.hoveredTile.x, gameState.hoveredTile.y) : null;
  const hoveredBuilding = gameState.hoveredTile ? getBuildingAtPosition(gameState.hoveredTile.x, gameState.hoveredTile.y) : null;

  return (
    <div className="mars-grid-container">
      <div className="grid-header">
        <h3>MARS SURFACE GRID</h3>
        <div className="grid-info">
          {gameState.selectedBuilding ? (
            <span className="placement-mode">
              Click to place: {gameState.selectedBuilding.replace('_', ' ')}
              <span className="hint-text"> | Hover to see range</span>
            </span>
          ) : (
            <span>
              <span className="hint-icon">💡</span> Click resources or buildings to inspect | Select from build menu to place
            </span>
          )}
        </div>
      </div>

      <div className="grid-wrapper">
        <div
          className="mars-grid"
          style={{
            width: GRID_SIZE * CELL_SIZE,
            height: GRID_SIZE * CELL_SIZE,
          }}
        >
          {rows}
        </div>

        {/* Tooltip on hover */}
        {tooltipPosition && (hoveredResource || hoveredBuilding) && !gameState.selectedBuilding && (
          <div
            className="grid-tooltip"
            style={{
              left: tooltipPosition.x + 15,
              top: tooltipPosition.y + 15,
            }}
          >
            {hoveredResource && (
              <div className="tooltip-content">
                <div className="tooltip-header">
                  <span className="tooltip-icon">{getResourceIcon(hoveredResource.type)}</span>
                  <span className="tooltip-title">{hoveredResource.type} Node</span>
                </div>
                <div className="tooltip-stat">
                  <span>Available:</span>
                  <span className="highlight">{hoveredResource.amount} units</span>
                </div>
                <div className="tooltip-hint">Click to inspect</div>
              </div>
            )}
            {hoveredBuilding && (
              <div className="tooltip-content">
                <div className="tooltip-header">
                  <span className="tooltip-icon">{getBuildingIcon(hoveredBuilding.type)}</span>
                  <span className="tooltip-title">
                    {BUILDING_DEFINITIONS[hoveredBuilding.type].name}
                  </span>
                </div>
                <div className="tooltip-stat">
                  <span>Status:</span>
                  <span className={`status-${hoveredBuilding.status}`}>
                    {hoveredBuilding.status.toUpperCase()}
                  </span>
                </div>
                <div className="tooltip-hint">Click for details</div>
              </div>
            )}
          </div>
        )}

        {/* Inspection Panel */}
        {inspectedCell && (inspectedResource || inspectedBuilding) && (
          <div className="inspection-panel">
            <div className="inspection-header">
              <h4>CELL INSPECTION</h4>
              <button className="close-button" onClick={() => setInspectedCell(null)}>
                ✕
              </button>
            </div>
            <div className="inspection-coords">
              Coordinates: [{inspectedCell.x}, {inspectedCell.y}]
            </div>

            {inspectedResource && (
              <div className="inspection-content">
                <div className="inspection-icon-large">{getResourceIcon(inspectedResource.type)}</div>
                <h5>{inspectedResource.type} Deposit</h5>
                <div className="inspection-stats">
                  <div className="stat-block">
                    <span className="stat-label">Total Available:</span>
                    <span className="stat-value big">{inspectedResource.amount}</span>
                    <span className="stat-unit">units</span>
                  </div>
                  <div className="stat-block">
                    <span className="stat-label">Quality:</span>
                    <span className="stat-value">
                      {inspectedResource.amount > 800 ? 'Excellent' : inspectedResource.amount > 500 ? 'Good' : 'Fair'}
                    </span>
                  </div>
                  <div className="stat-block">
                    <span className="stat-label">Extraction Rate:</span>
                    <span className="stat-value">15</span>
                    <span className="stat-unit">units/Sol</span>
                  </div>
                </div>
                <div className="inspection-info">
                  <p>
                    {inspectedResource.type === 'Ice' && 'Subsurface ice can be melted for water and electrolyzed for fuel.'}
                    {inspectedResource.type === 'Regolith' && 'Martian soil can be processed into building materials and oxygen.'}
                    {inspectedResource.type === 'Silicon' && 'Silicon ore can be refined into advanced electronics components.'}
                  </p>
                </div>
                <div className="inspection-action">
                  <span className="action-hint">
                    💡 Place a {inspectedResource.type === 'Ice' ? 'Ice Extractor' : inspectedResource.type === 'Regolith' ? 'Regolith Mine' : 'Silicon Processor'} nearby to harvest
                  </span>
                </div>
              </div>
            )}

            {inspectedBuilding && (
              <div className="inspection-content">
                <div className="inspection-icon-large">{getBuildingIcon(inspectedBuilding.type)}</div>
                <h5>{BUILDING_DEFINITIONS[inspectedBuilding.type].name}</h5>
                <div className="inspection-stats">
                  <div className="stat-block">
                    <span className="stat-label">Status:</span>
                    <span className={`stat-value status-${inspectedBuilding.status}`}>
                      {inspectedBuilding.status.toUpperCase()}
                    </span>
                  </div>
                  {inspectedBuilding.status === 'constructing' && (
                    <div className="stat-block">
                      <span className="stat-label">Construction:</span>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${inspectedBuilding.constructionProgress || 0}%` }}
                        />
                      </div>
                      <span className="stat-value">{inspectedBuilding.constructionProgress}%</span>
                    </div>
                  )}
                  {inspectedBuilding.status === 'operational' && BUILDING_DEFINITIONS[inspectedBuilding.type].produces && (
                    <div className="stat-block full-width">
                      <span className="stat-label">Production:</span>
                      {BUILDING_DEFINITIONS[inspectedBuilding.type].produces!.map((prod, i) => (
                        <div key={i} className="production-item">
                          <span>{prod.resource}:</span>
                          <span className="highlight">+{prod.amount}</span>
                          <span>{prod.perSol ? '/Sol' : ''}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="inspection-info">
                  <p>{BUILDING_DEFINITIONS[inspectedBuilding.type].description}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid-legend">
        <div className="legend-item interactive">
          <span className="legend-icon">❄️</span>
          <span>Ice</span>
          <span className="legend-detail">Water/Fuel</span>
        </div>
        <div className="legend-item interactive">
          <span className="legend-icon">🌋</span>
          <span>Regolith</span>
          <span className="legend-detail">Building Materials</span>
        </div>
        <div className="legend-item interactive">
          <span className="legend-icon">💎</span>
          <span>Silicon</span>
          <span className="legend-detail">Electronics</span>
        </div>
        <div className="legend-divider" />
        <div className="legend-item">
          <div className="legend-color-box operational" />
          <span>Operational</span>
        </div>
        <div className="legend-item">
          <div className="legend-color-box constructing" />
          <span>Building</span>
        </div>
      </div>
    </div>
  );
}
