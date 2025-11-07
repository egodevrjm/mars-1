import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type {
  GameState,
  DifficultyLevel,
  SponsorType,
  DirectorProfile,
  LandingZoneType,
  BuildingType,
  Bot,
  Building,
  ResourceNode,
} from '../types/game';
import { DIFFICULTIES, SPONSORS, LANDING_ZONES } from '../data/gameConfig';

interface GameContextType {
  gameState: GameState;
  setDifficulty: (difficulty: DifficultyLevel) => void;
  setSponsor: (sponsor: SponsorType) => void;
  setDirector: (director: DirectorProfile) => void;
  setLandingZone: (zone: LandingZoneType) => void;
  startGame: () => void;
  goToSetup: () => void;
  nextSetupStep: () => void;
  previousSetupStep: () => void;
  placeBuilding: (building: BuildingType, x: number, y: number) => void;
  selectBuilding: (building: BuildingType | null) => void;
  setHoveredTile: (tile: { x: number; y: number } | null) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const initialGameState: GameState = {
  difficulty: null,
  sponsor: null,
  director: null,
  landingZone: null,
  currentSol: 1,
  timeOfDay: '06:00',
  solsRemaining: 0,
  inventory: {
    credits: 0,
    buildingMaterials: 0,
    metalPlating: 0,
    advElectronics: 0,
  },
  buildings: [],
  bots: [],
  resourceNodes: [],
  currentScreen: 'START',
  setupStep: 0,
  selectedBuilding: null,
  hoveredTile: null,
};

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(initialGameState);

  const setDifficulty = (difficulty: DifficultyLevel) => {
    const config = DIFFICULTIES[difficulty];
    setGameState((prev) => ({
      ...prev,
      difficulty,
      inventory: {
        ...prev.inventory,
        credits: config.budget,
        buildingMaterials: config.startingStockpile.buildingMaterials,
        metalPlating: config.startingStockpile.metalPlating,
        advElectronics: config.startingStockpile.advElectronics,
      },
      solsRemaining: config.deadline || 999,
    }));
  };

  const setSponsor = (sponsor: SponsorType) => {
    const config = SPONSORS[sponsor];
    setGameState((prev) => {
      let newInventory = { ...prev.inventory };
      const newBuildings = [...prev.buildings];
      const newBots = [...prev.bots];

      // Apply sponsor bonuses
      if (config.startingBonus.budget) {
        newInventory.credits += config.startingBonus.budget;
      }

      // Apply penalties
      if (config.penalties.stockpileMultiplier) {
        newInventory.buildingMaterials = Math.floor(
          newInventory.buildingMaterials * config.penalties.stockpileMultiplier
        );
        newInventory.metalPlating = Math.floor(
          newInventory.metalPlating * config.penalties.stockpileMultiplier
        );
        newInventory.advElectronics = Math.floor(
          newInventory.advElectronics * config.penalties.stockpileMultiplier
        );
      }

      // Add starting buildings (will be placed in game world)
      if (config.startingBonus.buildings) {
        config.startingBonus.buildings.forEach((buildingType, index) => {
          newBuildings.push({
            id: `starter-building-${index}`,
            type: buildingType,
            x: 0,
            y: 0,
            status: 'operational',
          });
        });
      }

      // Add starting bots
      if (config.startingBonus.bots) {
        let botId = newBots.length;
        config.startingBonus.bots.forEach((botBonus) => {
          for (let i = 0; i < botBonus.count; i++) {
            newBots.push({
              id: `bot-${botId++}`,
              type: botBonus.type,
              status: 'idle',
            });
          }
        });
      }

      return {
        ...prev,
        sponsor,
        inventory: newInventory,
        buildings: newBuildings,
        bots: newBots,
      };
    });
  };

  const setDirector = (director: DirectorProfile) => {
    setGameState((prev) => ({
      ...prev,
      director,
    }));
  };

  const setLandingZone = (zone: LandingZoneType) => {
    const config = LANDING_ZONES[zone];
    const resourceNodes = generateResourceNodes(config);

    setGameState((prev) => ({
      ...prev,
      landingZone: zone,
      resourceNodes,
    }));
  };

  const generateResourceNodes = (zoneConfig: typeof LANDING_ZONES[keyof typeof LANDING_ZONES]): ResourceNode[] => {
    const nodes: ResourceNode[] = [];
    const gridSize = 20; // 20x20 grid
    let nodeId = 0;

    // Map resource scan levels to node counts
    const scanToCount = {
      'Very Low': 2,
      'Low': 5,
      'Medium': 8,
      'High': 12,
      'Very High': 16,
    };

    const iceCount = scanToCount[zoneConfig.resourceScans.ice];
    const regolithCount = scanToCount[zoneConfig.resourceScans.regolith];
    const siliconCount = scanToCount[zoneConfig.resourceScans.silicon];

    // Generate ice nodes
    for (let i = 0; i < iceCount; i++) {
      nodes.push({
        id: `resource-${nodeId++}`,
        type: 'Ice',
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize),
        amount: Math.floor(Math.random() * 500) + 500,
      });
    }

    // Generate regolith nodes
    for (let i = 0; i < regolithCount; i++) {
      nodes.push({
        id: `resource-${nodeId++}`,
        type: 'Regolith',
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize),
        amount: Math.floor(Math.random() * 1000) + 1000,
      });
    }

    // Generate silicon nodes
    for (let i = 0; i < siliconCount; i++) {
      nodes.push({
        id: `resource-${nodeId++}`,
        type: 'Silicon',
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize),
        amount: Math.floor(Math.random() * 300) + 300,
      });
    }

    return nodes;
  };

  const goToSetup = () => {
    setGameState((prev) => ({
      ...prev,
      currentScreen: 'SETUP',
      setupStep: 1,
    }));
  };

  const nextSetupStep = () => {
    setGameState((prev) => ({
      ...prev,
      setupStep: prev.setupStep + 1,
    }));
  };

  const previousSetupStep = () => {
    setGameState((prev) => ({
      ...prev,
      setupStep: Math.max(1, prev.setupStep - 1),
    }));
  };

  const startGame = () => {
    setGameState((prev) => {
      // Add initial bots based on difficulty
      const difficulty = DIFFICULTIES[prev.difficulty!];
      const bots: Bot[] = [...prev.bots];
      let botId = bots.length;

      for (let i = 0; i < difficulty.botFleet.constructorBots; i++) {
        bots.push({
          id: `bot-${botId++}`,
          type: 'CONSTRUCTOR',
          status: 'idle',
        });
      }

      for (let i = 0; i < difficulty.botFleet.haulerBots; i++) {
        bots.push({
          id: `bot-${botId++}`,
          type: 'HAULER',
          status: 'idle',
        });
      }

      // Add command center at center of grid
      const commandCenter: Building = {
        id: 'command-center',
        type: 'COMMAND_CENTER',
        x: 10,
        y: 10,
        status: 'operational',
      };

      return {
        ...prev,
        currentScreen: 'GAME',
        bots,
        buildings: [commandCenter, ...prev.buildings],
      };
    });
  };

  const placeBuilding = (building: BuildingType, x: number, y: number) => {
    const newBuilding: Building = {
      id: `building-${Date.now()}`,
      type: building,
      x,
      y,
      status: 'ghost',
      constructionProgress: 0,
    };

    setGameState((prev) => ({
      ...prev,
      buildings: [...prev.buildings, newBuilding],
      selectedBuilding: null,
    }));
  };

  const selectBuilding = (building: BuildingType | null) => {
    setGameState((prev) => ({
      ...prev,
      selectedBuilding: building,
    }));
  };

  const setHoveredTile = (tile: { x: number; y: number } | null) => {
    setGameState((prev) => ({
      ...prev,
      hoveredTile: tile,
    }));
  };

  return (
    <GameContext.Provider
      value={{
        gameState,
        setDifficulty,
        setSponsor,
        setDirector,
        setLandingZone,
        startGame,
        goToSetup,
        nextSetupStep,
        previousSetupStep,
        placeBuilding,
        selectBuilding,
        setHoveredTile,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
