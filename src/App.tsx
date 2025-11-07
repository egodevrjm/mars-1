import { GameProvider, useGame } from './context/GameContext';
import { StartScreen } from './components/StartScreen';
import { SetupWizard } from './components/SetupWizard/SetupWizard';
import { GameWorld } from './components/GameWorld/GameWorld';
import './App.css';

function GameContainer() {
  const { gameState } = useGame();

  switch (gameState.currentScreen) {
    case 'START':
      return <StartScreen />;
    case 'SETUP':
      return <SetupWizard />;
    case 'GAME':
      return <GameWorld />;
    default:
      return <StartScreen />;
  }
}

function App() {
  return (
    <GameProvider>
      <GameContainer />
    </GameProvider>
  );
}

export default App;
