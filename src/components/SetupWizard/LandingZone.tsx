import { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { LANDING_ZONES } from '../../data/gameConfig';
import type { LandingZoneType } from '../../types/game';

export function LandingZone() {
  const { setLandingZone, nextSetupStep } = useGame();
  const [selectedZone, setSelectedZone] = useState<LandingZoneType | null>(null);

  const handleZoneSelect = (zone: LandingZoneType) => {
    setSelectedZone(zone);
  };

  const handleConfirm = () => {
    if (selectedZone) {
      setLandingZone(selectedZone);
      nextSetupStep();
    }
  };

  const getResourceColor = (
    level: 'Very Low' | 'Low' | 'Medium' | 'High' | 'Very High'
  ) => {
    switch (level) {
      case 'Very High':
        return '#00ff88';
      case 'High':
        return '#88ff44';
      case 'Medium':
        return '#ffaa00';
      case 'Low':
        return '#ff6600';
      case 'Very Low':
        return '#ff3333';
    }
  };

  const getResourceBarWidth = (
    level: 'Very Low' | 'Low' | 'Medium' | 'High' | 'Very High'
  ) => {
    switch (level) {
      case 'Very High':
        return '100%';
      case 'High':
        return '80%';
      case 'Medium':
        return '60%';
      case 'Low':
        return '40%';
      case 'Very Low':
        return '20%';
    }
  };

  return (
    <div className="landing-zone">
      <div className="step-title">
        <h2>SELECT LANDING ZONE</h2>
        <p className="step-description">
          Choose where to establish your colony. Resource availability varies by location.
        </p>
      </div>

      <div className="mars-map">
        <div className="map-container">
          {Object.values(LANDING_ZONES).map((zone, index) => (
            <div
              key={zone.id}
              className={`zone-marker ${
                selectedZone === zone.id ? 'selected' : ''
              } zone-${index}`}
              onClick={() => handleZoneSelect(zone.id)}
              style={{
                top: `${[35, 65, 50][index]}%`,
                left: `${[25, 40, 70][index]}%`,
              }}
            >
              <div className="marker-pulse" />
              <div className="marker-label">{zone.name}</div>
            </div>
          ))}

          {/* Simple Mars representation */}
          <div className="mars-globe">
            <div className="mars-surface" />
            <div className="mars-grid-overlay" />
          </div>
        </div>

        {selectedZone && (
          <div className="zone-details">
            <div className="zone-info-header">
              <h3>{LANDING_ZONES[selectedZone].name}</h3>
              <span className="zone-badge">LANDING ZONE</span>
            </div>

            <p className="zone-description">
              {LANDING_ZONES[selectedZone].description}
            </p>

            <div className="resource-scans">
              <h4>RESOURCE SCANS</h4>

              <div className="scan-item">
                <div className="scan-header">
                  <span className="resource-icon">❄️</span>
                  <span className="resource-name">Ice (I)</span>
                  <span className="resource-level">
                    {LANDING_ZONES[selectedZone].resourceScans.ice}
                  </span>
                </div>
                <div className="scan-bar">
                  <div
                    className="scan-bar-fill"
                    style={{
                      width: getResourceBarWidth(
                        LANDING_ZONES[selectedZone].resourceScans.ice
                      ),
                      backgroundColor: getResourceColor(
                        LANDING_ZONES[selectedZone].resourceScans.ice
                      ),
                    }}
                  />
                </div>
              </div>

              <div className="scan-item">
                <div className="scan-header">
                  <span className="resource-icon">🌋</span>
                  <span className="resource-name">Regolith (R)</span>
                  <span className="resource-level">
                    {LANDING_ZONES[selectedZone].resourceScans.regolith}
                  </span>
                </div>
                <div className="scan-bar">
                  <div
                    className="scan-bar-fill"
                    style={{
                      width: getResourceBarWidth(
                        LANDING_ZONES[selectedZone].resourceScans.regolith
                      ),
                      backgroundColor: getResourceColor(
                        LANDING_ZONES[selectedZone].resourceScans.regolith
                      ),
                    }}
                  />
                </div>
              </div>

              <div className="scan-item">
                <div className="scan-header">
                  <span className="resource-icon">💎</span>
                  <span className="resource-name">Silicon (S)</span>
                  <span className="resource-level">
                    {LANDING_ZONES[selectedZone].resourceScans.silicon}
                  </span>
                </div>
                <div className="scan-bar">
                  <div
                    className="scan-bar-fill"
                    style={{
                      width: getResourceBarWidth(
                        LANDING_ZONES[selectedZone].resourceScans.silicon
                      ),
                      backgroundColor: getResourceColor(
                        LANDING_ZONES[selectedZone].resourceScans.silicon
                      ),
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="game-impact">
              <h4>STRATEGIC IMPACT</h4>
              <p>{LANDING_ZONES[selectedZone].gameImpact}</p>
            </div>

            <button className="confirm-button" onClick={handleConfirm}>
              [ CONFIRM LANDING ZONE ]
            </button>
          </div>
        )}

        {!selectedZone && (
          <div className="zone-hint">
            <p>→ Click on a landing zone marker to view details</p>
          </div>
        )}
      </div>
    </div>
  );
}
