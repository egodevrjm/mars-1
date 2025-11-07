# Mars 1 - Foundation Protocol

A hard sci-fi, strategic colony builder game. Establish a self-sustaining habitat on Mars through careful resource management and strategic building placement.

## Game Concept

**Genre**: Hard sci-fi, strategic, "race against the clock" colony builder
**Style**: Clean, data-driven, minimalist UI with isolated, focused, high-stakes mood

## The First 5 Minutes Flow

### 1. Start Screen (Main Menu)
- Rotating 3D Mars model with orbital telemetry
- Title: "MARS 1: FOUNDATION PROTOCOL"
- Main menu options: NEW MISSION, LOAD MISSION, SETTINGS

### 2. Setup Wizard (Multi-Step Flow)

#### Step 1: Mission Parameters (Difficulty)
Choose from three difficulty levels:
- **SANDBOX**: $500K budget, large stockpile, 4 constructor & 2 hauler bots, minimal hazards
- **MISSION DIRECTOR (Normal)**: $200K budget, standard stockpile, 2 constructor & 1 hauler bot, 500-Sol deadline
- **HARDCORE**: $100K budget, minimal stockpile, 2 constructor bots only, frequent severe hazards

#### Step 2: Select Mission Sponsor
Three factions with unique bonuses and trade-offs:
- **Astra Financial (The Investors)**: Extra $150K budget, but imports cost 25% more
- **Hyperion Engineering (The Builders)**: Pre-built Bot Hub + 2 extra constructor bots, but research costs 50% more
- **GeoCorp Syndicate (The Miners)**: Pre-built Basic Refinery + free hauler bot, but starting stockpile is 50% smaller

#### Step 3: Generate Director Profile (GenAI Flavor)
Personalize your mission director:
- Enter your name
- Select background: Roboticist, Geologist, Economist, or Bio-engineer
- Choose core trait: Efficient, Cautious, Ambitious, or Idealistic
- Pick motivation: For science, For humanity, For profit, or To escape
- Generate a flavorful backstory using these parameters

#### Step 4: Select Landing Zone
Interactive Mars map with three locations:
- **Arcadia Planitia**: High ice, medium regolith, low silicon (water-rich but electronics-scarce)
- **Hellas Planitia**: Very low ice, high regolith & silicon (great for building but challenging for water)
- **Valles Marineris**: Balanced resources but more frequent dust storms

#### Step 5: Mission Briefing (Loading Screen)
Review your mission setup while the game loads:
- Mission parameters summary
- Sponsor brief
- Zone analysis
- Director profile
- Final loading progress

### 3. Game World (Core Loop)
The main game interface:
- **Top Bar**: Budget, Sol counter, time, deadline, bot fleet status
- **Mars Surface Grid**: 20×20 interactive grid with resource nodes (Ice, Regolith, Silicon)
- **Left Panel**: Resource inventory and build menu
- **Right Panel**: Mission status and information
- **Core Mechanic**: Select buildings from menu, place them on the grid to begin construction

## Building Types

- **Solar Panel**: Generates power during daylight
- **Bot Hub**: Maintains and recharges robotic workforce
- **Basic Refinery**: Processes regolith into building materials
- **Regolith Mine**: Extracts raw regolith
- **Ice Extractor**: Mines subsurface ice for water/fuel
- **Silicon Processor**: Refines silicon into electronics

## Technologies

- **React 19** - UI framework
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Three.js** - 3D graphics for Mars visualization
- **CSS Custom Properties** - Theme and styling

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open your browser to `http://localhost:5173` (or the port Vite assigns)

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── GameWorld/         # Main game screen components
│   │   ├── GameWorld.tsx
│   │   ├── TopBar.tsx
│   │   ├── MarsGrid.tsx
│   │   ├── BuildMenu.tsx
│   │   └── ResourceTab.tsx
│   ├── SetupWizard/       # Multi-step setup flow
│   │   ├── SetupWizard.tsx
│   │   ├── MissionParameters.tsx
│   │   ├── SponsorSelection.tsx
│   │   ├── DirectorProfile.tsx
│   │   ├── LandingZone.tsx
│   │   └── MissionBriefing.tsx
│   └── StartScreen.tsx    # Main menu with 3D Mars
├── context/
│   └── GameContext.tsx    # Global game state management
├── data/
│   └── gameConfig.ts      # Game configuration data
├── types/
│   └── game.ts           # TypeScript type definitions
├── App.tsx               # Root component
├── App.css              # Component styles
├── index.css            # Global styles
└── main.tsx             # Application entry point
```

## Design Philosophy

**Hard Sci-Fi**: Grounded in realistic Mars colonization challenges
**Data-Driven**: UI presents clear information in a terminal-like aesthetic
**Minimalist**: Clean interfaces without unnecessary decoration
**Strategic**: Every decision matters - resource management is key
**Atmospheric**: Isolated, focused mood emphasizing high stakes

## Color Palette

- **Background**: Deep blacks (#000000, #0a0a0f)
- **Panels**: Dark blues (#12121a, #1a1a25)
- **Borders**: Muted purples (#2a2a40)
- **Accents**: Mars orange (#ff6633, #cc6633), Cyan (#00ddff), Green (#00ff88), Yellow (#ffaa00)
- **Text**: Light grays (#e0e0e8, #8888a0)

## Typography

Monospace fonts (Courier New, Consolas, Monaco) throughout for that hard sci-fi, terminal aesthetic.

## Future Enhancements

This prototype covers the "First 5 Minutes" - from startup to placing the first building. Future additions could include:

- Time progression and Sol/day cycle
- Building construction mechanics
- Resource production and consumption
- Bot automation and pathfinding
- Hazards and events (dust storms, equipment failures)
- Research and technology upgrades
- Victory conditions and failure states
- Save/Load game functionality
- Sound effects and music
- Tutorial/help system

## License

Prototype project - All rights reserved.

---

**Good luck, Director. The first ship is on its way.**
