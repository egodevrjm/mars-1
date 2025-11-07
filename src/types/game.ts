// Core game types for Mars 1 - Foundation Protocol

export type DifficultyLevel = 'SANDBOX' | 'MISSION_DIRECTOR' | 'HARDCORE';

export type SponsorType = 'ASTRA_FINANCIAL' | 'HYPERION_ENGINEERING' | 'GEOCORP_SYNDICATE';

export type LandingZoneType = 'ARCADIA_PLANITIA' | 'HELLAS_PLANITIA' | 'VALLES_MARINERIS';

export type DirectorBackground = 'Roboticist' | 'Geologist' | 'Economist' | 'Bio-engineer';

export type DirectorTrait = 'Efficient' | 'Cautious' | 'Ambitious' | 'Idealistic';

export type DirectorMotivation = 'For science' | 'For humanity' | 'For profit' | 'To escape';

export type ResourceType = 'Ice' | 'Regolith' | 'Silicon';

export type BuildingType =
  | 'COMMAND_CENTER'
  | 'SOLAR_PANEL'
  | 'BOT_HUB'
  | 'BASIC_REFINERY'
  | 'REGOLITH_MINE'
  | 'ICE_EXTRACTOR'
  | 'SILICON_PROCESSOR';

export type BotType = 'CONSTRUCTOR' | 'HAULER';

// Difficulty configurations
export interface DifficultyConfig {
  id: DifficultyLevel;
  name: string;
  budget: number;
  startingStockpile: {
    buildingMaterials: number;
    metalPlating: number;
    advElectronics: number;
  };
  botFleet: {
    constructorBots: number;
    haulerBots: number;
  };
  hazards: {
    severity: 'minimal' | 'normal' | 'severe';
    description: string;
  };
  deadline?: number; // in Sols
}

// Sponsor configurations
export interface SponsorConfig {
  id: SponsorType;
  name: string;
  tagline: string;
  icon: string; // emoji or icon identifier
  bonus: string;
  tradeoff: string;
  startingBonus: {
    budget?: number;
    buildings?: BuildingType[];
    bots?: { type: BotType; count: number }[];
  };
  penalties: {
    importCostMultiplier?: number;
    researchCostMultiplier?: number;
    stockpileMultiplier?: number;
  };
}

// Landing zone configurations
export interface LandingZoneConfig {
  id: LandingZoneType;
  name: string;
  description: string;
  resourceScans: {
    ice: 'Very Low' | 'Low' | 'Medium' | 'High' | 'Very High';
    regolith: 'Very Low' | 'Low' | 'Medium' | 'High' | 'Very High';
    silicon: 'Very Low' | 'Low' | 'Medium' | 'High' | 'Very High';
  };
  gameImpact: string;
  hazardModifier: number; // multiplier for hazard frequency
}

// Director profile
export interface DirectorProfile {
  name: string;
  background: DirectorBackground;
  trait: DirectorTrait;
  motivation: DirectorMotivation;
  generatedStory?: string;
}

// Resource node on the grid
export interface ResourceNode {
  id: string;
  type: ResourceType;
  x: number;
  y: number;
  amount: number; // remaining resources
}

// Building on the grid
export interface Building {
  id: string;
  type: BuildingType;
  x: number;
  y: number;
  status: 'ghost' | 'constructing' | 'operational' | 'damaged';
  constructionProgress?: number; // 0-100
}

// Bot unit
export interface Bot {
  id: string;
  type: BotType;
  status: 'idle' | 'working' | 'moving' | 'malfunctioning';
  assignedTo?: string; // building or task ID
}

// Inventory/Resources
export interface Inventory {
  credits: number;
  buildingMaterials: number;
  metalPlating: number;
  advElectronics: number;
  water?: number;
  fuel?: number;
}

// Game state
export interface GameState {
  // Setup choices
  difficulty: DifficultyLevel | null;
  sponsor: SponsorType | null;
  director: DirectorProfile | null;
  landingZone: LandingZoneType | null;

  // Game progress
  currentSol: number;
  timeOfDay: string; // HH:MM format
  solsRemaining: number;

  // Resources and assets
  inventory: Inventory;
  buildings: Building[];
  bots: Bot[];
  resourceNodes: ResourceNode[];

  // UI state
  currentScreen: 'START' | 'SETUP' | 'GAME';
  setupStep: number; // 0-5
  selectedBuilding: BuildingType | null;
  hoveredTile: { x: number; y: number } | null;
}

// Building definitions
export interface BuildingDefinition {
  type: BuildingType;
  name: string;
  description: string;
  cost: {
    credits: number;
    buildingMaterials: number;
    metalPlating: number;
    advElectronics: number;
  };
  buildTime: number; // in Sols
  requiresBots: number;
  produces?: {
    resource: string;
    amount: number;
    perSol: boolean;
  }[];
}
