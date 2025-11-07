import { useGame } from '../../context/GameContext';
import { SPONSORS } from '../../data/gameConfig';
import type { SponsorType } from '../../types/game';

export function SponsorSelection() {
  const { gameState, setSponsor, nextSetupStep } = useGame();

  const handleSelect = (sponsor: SponsorType) => {
    setSponsor(sponsor);
    nextSetupStep();
  };

  return (
    <div className="sponsor-selection">
      <div className="step-title">
        <h2>SELECT MISSION SPONSOR</h2>
        <p className="step-description">
          Choose your sponsoring faction. Each provides unique advantages and challenges.
        </p>
      </div>

      <div className="sponsor-grid">
        {Object.values(SPONSORS).map((sponsor) => (
          <div
            key={sponsor.id}
            className={`sponsor-card ${
              gameState.sponsor === sponsor.id ? 'selected' : ''
            }`}
            onClick={() => handleSelect(sponsor.id)}
          >
            <div className="sponsor-header">
              <span className="sponsor-icon">{sponsor.icon}</span>
              <h3>{sponsor.name}</h3>
            </div>

            <p className="sponsor-tagline">"{sponsor.tagline}"</p>

            <div className="sponsor-effects">
              <div className="effect bonus">
                <span className="effect-label">✓ BONUS</span>
                <p>{sponsor.bonus}</p>
              </div>

              <div className="effect tradeoff">
                <span className="effect-label">⚠ TRADE-OFF</span>
                <p>{sponsor.tradeoff}</p>
              </div>
            </div>

            <div className="select-indicator">
              {gameState.sponsor === sponsor.id ? '[ SELECTED ]' : '[ SELECT ]'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
