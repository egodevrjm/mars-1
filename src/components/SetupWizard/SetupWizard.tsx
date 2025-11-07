import { useGame } from '../../context/GameContext';
import { MissionParameters } from './MissionParameters';
import { SponsorSelection } from './SponsorSelection';
import { DirectorProfile } from './DirectorProfile';
import { LandingZone } from './LandingZone';
import { MissionBriefing } from './MissionBriefing';

export function SetupWizard() {
  const { gameState, previousSetupStep } = useGame();

  const renderStep = () => {
    switch (gameState.setupStep) {
      case 1:
        return <MissionParameters />;
      case 2:
        return <SponsorSelection />;
      case 3:
        return <DirectorProfile />;
      case 4:
        return <LandingZone />;
      case 5:
        return <MissionBriefing />;
      default:
        return <MissionParameters />;
    }
  };

  return (
    <div className="setup-wizard">
      <div className="setup-header">
        <div className="step-indicator">
          <span className="step-label">MISSION SETUP</span>
          <span className="step-progress">
            STEP {gameState.setupStep} OF 5
          </span>
        </div>

        {gameState.setupStep > 1 && (
          <button className="back-button" onClick={previousSetupStep}>
            ← BACK
          </button>
        )}
      </div>

      <div className="setup-content">{renderStep()}</div>
    </div>
  );
}
