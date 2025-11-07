import { useEffect, useState } from 'react';
import { useGame } from '../../context/GameContext';
import { DIFFICULTIES, SPONSORS, LANDING_ZONES } from '../../data/gameConfig';

export function MissionBriefing() {
  const { gameState, startGame } = useGame();
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    // Simulate loading
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsLoading(false);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  if (!gameState.difficulty || !gameState.sponsor || !gameState.director || !gameState.landingZone) {
    return <div>Error: Missing mission data</div>;
  }

  const difficulty = DIFFICULTIES[gameState.difficulty];
  const sponsor = SPONSORS[gameState.sponsor];
  const landingZone = LANDING_ZONES[gameState.landingZone];
  const director = gameState.director;

  const handleLaunch = () => {
    startGame();
  };

  return (
    <div className="mission-briefing">
      <div className="briefing-header">
        <h2>MISSION BRIEFING</h2>
        <div className="mission-status">
          {isLoading ? 'INITIALIZING SYSTEMS...' : 'READY FOR DEPLOYMENT'}
        </div>
      </div>

      <div className="briefing-content">
        <div className="briefing-section">
          <h3 className="section-title">MISSION: FOUNDATION PROTOCOL</h3>
          <div className="briefing-grid">
            <div className="briefing-item">
              <span className="item-label">DIRECTOR:</span>
              <span className="item-value">{director.name}</span>
            </div>
            <div className="briefing-item">
              <span className="item-label">CALLSIGN:</span>
              <span className="item-value">
                FOUNDATION-{director.background.substring(0, 3).toUpperCase()}
              </span>
            </div>
            <div className="briefing-item">
              <span className="item-label">SPONSOR:</span>
              <span className="item-value">{sponsor.name}</span>
            </div>
            <div className="briefing-item">
              <span className="item-label">LANDING ZONE:</span>
              <span className="item-value">{landingZone.name}</span>
            </div>
          </div>
        </div>

        <div className="briefing-section">
          <h3 className="section-title">MISSION PARAMETERS</h3>
          <div className="parameter-box">
            <p className="parameter-text">
              <strong>Objective:</strong> {difficulty.name === 'Sandbox' ? 'Establish a colony with unlimited time and resources.' : `Establish a self-sustaining habitat in ${difficulty.deadline} Sols.`}
            </p>
            <p className="parameter-text">
              <strong>Difficulty:</strong> {difficulty.name} - {difficulty.hazards.description}
            </p>
          </div>
        </div>

        <div className="briefing-section">
          <h3 className="section-title">SPONSOR BRIEF</h3>
          <div className="sponsor-brief">
            <div className="brief-icon">{sponsor.icon}</div>
            <div className="brief-text">
              <p>
                <strong>{sponsor.name}:</strong> {sponsor.tagline}
              </p>
              <p className="brief-detail">
                {sponsor.bonus} However, {sponsor.tradeoff.toLowerCase()}
              </p>
            </div>
          </div>
        </div>

        <div className="briefing-section">
          <h3 className="section-title">ZONE ANALYSIS</h3>
          <div className="zone-brief">
            <p>
              <strong>Location:</strong> {landingZone.description}
            </p>
            <p className="zone-scan">
              <strong>Resource Scans:</strong> Ice ({landingZone.resourceScans.ice}) | Regolith ({landingZone.resourceScans.regolith}) | Silicon ({landingZone.resourceScans.silicon})
            </p>
            <p className="zone-impact">{landingZone.gameImpact}</p>
          </div>
        </div>

        {director.generatedStory && (
          <div className="briefing-section">
            <h3 className="section-title">DIRECTOR PROFILE</h3>
            <div className="director-story">
              <p>{director.generatedStory}</p>
            </div>
          </div>
        )}

        {isLoading && (
          <div className="loading-section">
            <div className="loading-bar-container">
              <div
                className="loading-bar-fill"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
            <div className="loading-text">
              LOADING MISSION DATA... {loadingProgress}%
            </div>
            <div className="loading-status">
              {loadingProgress < 30 && '→ Analyzing landing zone geology...'}
              {loadingProgress >= 30 && loadingProgress < 60 && '→ Deploying initial equipment...'}
              {loadingProgress >= 60 && loadingProgress < 90 && '→ Initializing bot fleet...'}
              {loadingProgress >= 90 && '→ Final systems check...'}
            </div>
          </div>
        )}

        {!isLoading && (
          <div className="launch-section">
            <p className="launch-message">
              Good luck, Director. The first ship is on its way.
            </p>
            <button className="launch-button" onClick={handleLaunch}>
              [ BEGIN MISSION ]
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
