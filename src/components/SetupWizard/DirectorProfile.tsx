import { useState } from 'react';
import { useGame } from '../../context/GameContext';
import type {
  DirectorBackground,
  DirectorTrait,
  DirectorMotivation,
} from '../../types/game';
import { DIRECTOR_PROFILE_TEMPLATES } from '../../data/gameConfig';

export function DirectorProfile() {
  const { setDirector, nextSetupStep } = useGame();

  const [name, setName] = useState('');
  const [background, setBackground] = useState<DirectorBackground>('Roboticist');
  const [trait, setTrait] = useState<DirectorTrait>('Ambitious');
  const [motivation, setMotivation] = useState<DirectorMotivation>('For science');
  const [generatedStory, setGeneratedStory] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateProfile = () => {
    setIsGenerating(true);

    // Simulate AI generation delay
    setTimeout(() => {
      // Get template-based story
      const templates = DIRECTOR_PROFILE_TEMPLATES[background] as Record<DirectorTrait, Record<DirectorMotivation, string>> | undefined;
      let baseStory = 'a mission director';

      if (templates && templates[trait] && templates[trait][motivation]) {
        baseStory = templates[trait][motivation];
      }

      // Generate full story
      const story = `Mission Director ${name || 'Unknown'} is ${baseStory}. Their 'Foundation' callsign is both a promise and a burden. ${
        trait === 'Ambitious'
          ? 'They will cut any corner necessary to achieve a breakthrough, even if it puts long-term goals at risk.'
          : trait === 'Cautious'
          ? 'They believe every decision must be carefully weighed, even when time is running out.'
          : trait === 'Efficient'
          ? 'They optimize every process, sometimes at the cost of flexibility.'
          : 'They hold onto their principles, even when pragmatism might serve better.'
      }`;

      setGeneratedStory(story);
      setIsGenerating(false);
    }, 1500);
  };

  const handleContinue = () => {
    setDirector({
      name: name || 'Director',
      background,
      trait,
      motivation,
      generatedStory: generatedStory || undefined,
    });
    nextSetupStep();
  };

  const handleRegenerate = () => {
    setGeneratedStory(null);
  };

  return (
    <div className="director-profile">
      <div className="step-title">
        <h2>DIRECTOR PROFILE</h2>
        <p className="step-description">
          Create your mission director. This profile adds flavor to your playthrough.
        </p>
      </div>

      <div className="profile-form">
        <div className="form-section">
          <label htmlFor="name">Your Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter director name..."
            className="text-input"
            disabled={generatedStory !== null}
          />
        </div>

        <div className="form-section">
          <label htmlFor="background">Background:</label>
          <select
            id="background"
            value={background}
            onChange={(e) => setBackground(e.target.value as DirectorBackground)}
            className="select-input"
            disabled={generatedStory !== null}
          >
            <option value="Roboticist">Roboticist</option>
            <option value="Geologist">Geologist</option>
            <option value="Economist">Economist</option>
            <option value="Bio-engineer">Bio-engineer</option>
          </select>
        </div>

        <div className="form-section">
          <label htmlFor="trait">Core Trait:</label>
          <select
            id="trait"
            value={trait}
            onChange={(e) => setTrait(e.target.value as DirectorTrait)}
            className="select-input"
            disabled={generatedStory !== null}
          >
            <option value="Efficient">Efficient</option>
            <option value="Cautious">Cautious</option>
            <option value="Ambitious">Ambitious</option>
            <option value="Idealistic">Idealistic</option>
          </select>
        </div>

        <div className="form-section">
          <label htmlFor="motivation">Motivation:</label>
          <select
            id="motivation"
            value={motivation}
            onChange={(e) => setMotivation(e.target.value as DirectorMotivation)}
            className="select-input"
            disabled={generatedStory !== null}
          >
            <option value="For science">For science</option>
            <option value="For humanity">For humanity</option>
            <option value="For profit">For profit</option>
            <option value="To escape">To escape</option>
          </select>
        </div>

        {!generatedStory && (
          <button
            className="generate-button"
            onClick={generateProfile}
            disabled={isGenerating || !name}
          >
            {isGenerating ? '[ GENERATING... ]' : '[ GENERATE PROFILE ]'}
          </button>
        )}
      </div>

      {generatedStory && (
        <div className="generated-profile">
          <div className="profile-header">
            <h3>MISSION DIRECTOR PROFILE</h3>
            <div className="profile-callsign">
              CALLSIGN: FOUNDATION-{background.toUpperCase().substring(0, 3)}
            </div>
          </div>

          <div className="profile-story">{generatedStory}</div>

          <div className="profile-actions">
            <button className="secondary-button" onClick={handleRegenerate}>
              [ RE-ROLL ]
            </button>
            <button className="primary-button" onClick={handleContinue}>
              [ ACCEPT & CONTINUE ]
            </button>
          </div>
        </div>
      )}

      {!generatedStory && (
        <div className="form-hint">
          <p>💡 Fill in your name and preferences, then generate your profile</p>
        </div>
      )}
    </div>
  );
}
