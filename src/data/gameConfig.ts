// Game configuration data for Mars 1 - Foundation Protocol

import type {
  DifficultyConfig,
  SponsorConfig,
  LandingZoneConfig,
  BuildingDefinition,
} from '../types/game';

export const DIFFICULTIES: Record<string, DifficultyConfig> = {
  SANDBOX: {
    id: 'SANDBOX',
    name: 'Sandbox',
    budget: 500000,
    startingStockpile: {
      buildingMaterials: 300,
      metalPlating: 150,
      advElectronics: 50,
    },
    botFleet: {
      constructorBots: 4,
      haulerBots: 2,
    },
    hazards: {
      severity: 'minimal',
      description: 'Dust storms are rare and have low impact.',
    },
  },
  MISSION_DIRECTOR: {
    id: 'MISSION_DIRECTOR',
    name: 'Mission Director (Normal)',
    budget: 200000,
    startingStockpile: {
      buildingMaterials: 150,
      metalPlating: 75,
      advElectronics: 25,
    },
    botFleet: {
      constructorBots: 2,
      haulerBots: 1,
    },
    hazards: {
      severity: 'normal',
      description: 'The 500-Sol deadline is active.',
    },
    deadline: 500,
  },
  HARDCORE: {
    id: 'HARDCORE',
    name: 'Hardcore',
    budget: 100000,
    startingStockpile: {
      buildingMaterials: 100,
      metalPlating: 25,
      advElectronics: 10,
    },
    botFleet: {
      constructorBots: 2,
      haulerBots: 0,
    },
    hazards: {
      severity: 'severe',
      description: 'Bot malfunctions and damaging storms are frequent.',
    },
    deadline: 500,
  },
};

export const SPONSORS: Record<string, SponsorConfig> = {
  ASTRA_FINANCIAL: {
    id: 'ASTRA_FINANCIAL',
    name: 'Astra Financial',
    tagline: 'We fund the future. Don\'t disappoint us.',
    icon: '💰',
    bonus: 'Start with an additional $150,000 Budget',
    tradeoff: 'All imported goods from Earth cost 25% more',
    startingBonus: {
      budget: 150000,
    },
    penalties: {
      importCostMultiplier: 1.25,
    },
  },
  HYPERION_ENGINEERING: {
    id: 'HYPERION_ENGINEERING',
    name: 'Hyperion Engineering',
    tagline: 'We build the tools. You build the world.',
    icon: '⚙️',
    bonus: 'Start with a Bot Hub pre-built and 2 additional Constructor Bots',
    tradeoff: 'Research projects cost 50% more resources',
    startingBonus: {
      buildings: ['BOT_HUB'],
      bots: [{ type: 'CONSTRUCTOR', count: 2 }],
    },
    penalties: {
      researchCostMultiplier: 1.5,
    },
  },
  GEOCORP_SYNDICATE: {
    id: 'GEOCORP_SYNDICATE',
    name: 'GeoCorp Syndicate',
    tagline: 'The red earth will provide.',
    icon: '⛰️',
    bonus: 'Start with a Basic Refinery pre-built and a free Hauler Bot',
    tradeoff: 'Initial stockpile of refined materials is 50% smaller',
    startingBonus: {
      buildings: ['BASIC_REFINERY'],
      bots: [{ type: 'HAULER', count: 1 }],
    },
    penalties: {
      stockpileMultiplier: 0.5,
    },
  },
};

export const LANDING_ZONES: Record<string, LandingZoneConfig> = {
  ARCADIA_PLANITIA: {
    id: 'ARCADIA_PLANITIA',
    name: 'Arcadia Planitia',
    description: 'Northern Lowlands - A vast, flat plain with access to buried ice',
    resourceScans: {
      ice: 'High',
      regolith: 'Medium',
      silicon: 'Low',
    },
    gameImpact: 'Many ice nodes, but very few silicon nodes. Trading or exploration needed for electronics.',
    hazardModifier: 1.0,
  },
  HELLAS_PLANITIA: {
    id: 'HELLAS_PLANITIA',
    name: 'Hellas Planitia',
    description: 'Impact Basin - A deep basin offering protection from wind but scarce water',
    resourceScans: {
      ice: 'Very Low',
      regolith: 'High',
      silicon: 'High',
    },
    gameImpact: 'Rich in regolith and silicon (great for building and electronics), but finding water/fuel is challenging.',
    hazardModifier: 0.8,
  },
  VALLES_MARINERIS: {
    id: 'VALLES_MARINERIS',
    name: 'Valles Marineris',
    description: 'Canyon Rim - Balanced location with access to diverse minerals',
    resourceScans: {
      ice: 'Medium',
      regolith: 'Medium',
      silicon: 'Medium',
    },
    gameImpact: 'Balanced resource distribution, but dust storms are more frequent due to canyon geography.',
    hazardModifier: 1.3,
  },
};

export const BUILDING_DEFINITIONS: Record<string, BuildingDefinition> = {
  COMMAND_CENTER: {
    type: 'COMMAND_CENTER',
    name: 'Command Center',
    description: 'The heart of your colony. Required for all operations.',
    cost: {
      credits: 0,
      buildingMaterials: 0,
      metalPlating: 0,
      advElectronics: 0,
    },
    buildTime: 0,
    requiresBots: 0,
  },
  SOLAR_PANEL: {
    type: 'SOLAR_PANEL',
    name: 'Solar Panel',
    description: 'Generates power during daylight hours.',
    cost: {
      credits: 15000,
      buildingMaterials: 20,
      metalPlating: 10,
      advElectronics: 5,
    },
    buildTime: 2,
    requiresBots: 1,
    produces: [
      {
        resource: 'Power',
        amount: 50,
        perSol: false,
      },
    ],
  },
  BOT_HUB: {
    type: 'BOT_HUB',
    name: 'Bot Hub',
    description: 'Maintains and recharges your robotic workforce.',
    cost: {
      credits: 35000,
      buildingMaterials: 40,
      metalPlating: 25,
      advElectronics: 15,
    },
    buildTime: 5,
    requiresBots: 2,
  },
  BASIC_REFINERY: {
    type: 'BASIC_REFINERY',
    name: 'Basic Refinery',
    description: 'Processes raw regolith into building materials.',
    cost: {
      credits: 45000,
      buildingMaterials: 30,
      metalPlating: 30,
      advElectronics: 20,
    },
    buildTime: 6,
    requiresBots: 2,
    produces: [
      {
        resource: 'Building Materials',
        amount: 10,
        perSol: true,
      },
    ],
  },
  REGOLITH_MINE: {
    type: 'REGOLITH_MINE',
    name: 'Regolith Mine',
    description: 'Extracts raw regolith from the Martian surface.',
    cost: {
      credits: 25000,
      buildingMaterials: 25,
      metalPlating: 15,
      advElectronics: 8,
    },
    buildTime: 4,
    requiresBots: 1,
    produces: [
      {
        resource: 'Regolith',
        amount: 15,
        perSol: true,
      },
    ],
  },
  ICE_EXTRACTOR: {
    type: 'ICE_EXTRACTOR',
    name: 'Ice Extractor',
    description: 'Mines subsurface ice for water and fuel production.',
    cost: {
      credits: 30000,
      buildingMaterials: 30,
      metalPlating: 20,
      advElectronics: 12,
    },
    buildTime: 5,
    requiresBots: 2,
    produces: [
      {
        resource: 'Water',
        amount: 20,
        perSol: true,
      },
    ],
  },
  SILICON_PROCESSOR: {
    type: 'SILICON_PROCESSOR',
    name: 'Silicon Processor',
    description: 'Refines silicon ore into electronics components.',
    cost: {
      credits: 40000,
      buildingMaterials: 35,
      metalPlating: 25,
      advElectronics: 18,
    },
    buildTime: 6,
    requiresBots: 2,
    produces: [
      {
        resource: 'Adv. Electronics',
        amount: 5,
        perSol: true,
      },
    ],
  },
};

// GenAI prompt templates
export const DIRECTOR_PROFILE_TEMPLATES = {
  Roboticist: {
    Efficient: {
      'For science': 'a methodical roboticist who sees Mars as the ultimate proving ground for autonomous systems',
      'For humanity': 'a practical roboticist focused on building reliable systems to support human expansion',
      'For profit': 'a results-driven roboticist who knows efficient automation is the key to profitable operations',
      'To escape': 'an introverted roboticist who prefers the company of machines to people',
    },
    Cautious: {
      'For science': 'a careful roboticist who believes proper testing and redundancy are essential to any experiment',
      'For humanity': 'a safety-focused roboticist determined to prove machines can be trusted with human lives',
      'For profit': 'a risk-averse roboticist who knows that catastrophic failures are expensive',
      'To escape': 'a paranoid roboticist seeking distance from Earth\'s oversight and regulations',
    },
    Ambitious: {
      'For science': 'a brilliant, if ambitious, roboticist who sees Mars as the ultimate laboratory for proving their autonomous systems',
      'For humanity': 'a visionary roboticist convinced their designs will be the template for all future colonies',
      'For profit': 'a competitive roboticist who knows the first successful Mars colony will make them wealthy',
      'To escape': 'a driven roboticist running from failures on Earth, determined to succeed on Mars',
    },
    Idealistic: {
      'For science': 'a passionate roboticist who believes AI and automation will unlock the mysteries of the universe',
      'For humanity': 'an optimistic roboticist who sees autonomous systems as humanity\'s key to becoming multi-planetary',
      'For profit': 'an idealistic roboticist who believes technology should enrich everyone, not just corporations',
      'To escape': 'a disillusioned roboticist seeking to build something pure, away from Earth\'s corruption',
    },
  },
  // Similar templates for other backgrounds would go here...
  // For brevity, I'll add simplified versions
  Geologist: {
    Efficient: {
      'For science': 'an efficient geologist focused on rapid resource surveying and extraction optimization',
      'For humanity': 'a practical geologist determined to find the resources humanity needs to thrive on Mars',
      'For profit': 'a savvy geologist who knows exactly where to dig for maximum profit',
      'To escape': 'a no-nonsense geologist tired of Earth politics, focused only on the rock',
    },
  },
  Economist: {
    Efficient: {
      'For science': 'a data-driven economist treating the colony as the greatest economics experiment ever conducted',
      'For humanity': 'a strategic economist focused on building a sustainable foundation for Mars civilization',
      'For profit': 'a shrewd economist who sees Mars as the ultimate investment opportunity',
      'To escape': 'a disillusioned economist fleeing Earth\'s failed systems to build something better',
    },
  },
  'Bio-engineer': {
    Efficient: {
      'For science': 'a systematic bio-engineer focused on optimizing closed-loop life support systems',
      'For humanity': 'a dedicated bio-engineer working to make Mars truly habitable for human life',
      'For profit': 'a pragmatic bio-engineer who knows sustainable life support is the key to colony profitability',
      'To escape': 'a reclusive bio-engineer seeking isolation to perfect their research away from oversight',
    },
  },
};
