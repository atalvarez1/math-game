import React, { useState, useEffect } from 'react';
import StartScreen from './components/StartScreen';
import GameBoard from './components/GameBoard';
import SuccessScreen from './components/SuccessScreen';
import GrownupsGate from './components/GrownupsGate';
import Settings from './components/Settings';
import { useGameState } from './hooks/useGameState';
import { getNextLevel } from './data/levels';
import voicePrompt from './utils/voicePrompt';

function App() {
  const [screen, setScreen] = useState('start'); // 'start', 'playing', 'success', 'end'
  const [showGrownupsGate, setShowGrownupsGate] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Initialize game state
  const gameState = useGameState(1);

  // Load settings and apply voice enabled state
  useEffect(() => {
    const saved = localStorage.getItem('equalGroupsSettings');
    if (saved) {
      const settings = JSON.parse(saved);
      voicePrompt.setEnabled(settings.soundEnabled ?? true);
    }
  }, []);

  // Watch for level completion
  useEffect(() => {
    if (gameState.isLevelComplete && screen === 'playing') {
      // Check if there's a next level
      const nextLevel = getNextLevel(gameState.currentLevel.id);
      setScreen(nextLevel ? 'success' : 'end');
    }
  }, [gameState.isLevelComplete, screen, gameState.currentLevel.id]);

  const handleStart = () => {
    voicePrompt.promptWelcome();
    setScreen('playing');
  };

  const handleContinue = () => {
    const nextLevel = gameState.goToNextLevel();
    if (nextLevel) {
      setScreen('playing');
    } else {
      // No more levels - end of game
      voicePrompt.promptAllDone();
    }
  };

  const handlePlayAgain = () => {
    gameState.setCurrentLevel(1);
    setScreen('start');
  };

  const handleOpenSettings = () => {
    setShowGrownupsGate(true);
  };

  const handleSettingsUnlock = () => {
    setShowGrownupsGate(false);
    setShowSettings(true);
  };

  const handleSettingsClose = () => {
    setShowSettings(false);

    // Reload settings
    const saved = localStorage.getItem('equalGroupsSettings');
    if (saved) {
      const settings = JSON.parse(saved);
      voicePrompt.setEnabled(settings.soundEnabled ?? true);
    }
  };

  const handleResetProgress = () => {
    localStorage.removeItem('equalGroupsProgress');
    gameState.setCurrentLevel(1);
  };

  return (
    <div className="app">
      {screen === 'start' && (
        <StartScreen onStart={handleStart} onOpenSettings={handleOpenSettings} />
      )}

      {screen === 'playing' && (
        <GameBoard
          currentLevel={gameState.currentLevel}
          bowls={gameState.bowls}
          items={gameState.items}
          heldItem={gameState.heldItem}
          validationResult={gameState.validationResult}
          getTrayItems={gameState.getTrayItems}
          onPickUpItem={gameState.pickUpItem}
          onPlaceInBowl={gameState.placeItemInBowl}
          onRemoveFromBowl={gameState.removeItemFromBowl}
        />
      )}

      {screen === 'success' && (
        <SuccessScreen onContinue={handleContinue} isLastLevel={false} />
      )}

      {screen === 'end' && (
        <SuccessScreen onContinue={handlePlayAgain} isLastLevel={true} />
      )}

      {showGrownupsGate && (
        <GrownupsGate
          onUnlock={handleSettingsUnlock}
          onClose={() => setShowGrownupsGate(false)}
        />
      )}

      {showSettings && (
        <Settings onClose={handleSettingsClose} onResetProgress={handleResetProgress} />
      )}
    </div>
  );
}

export default App;
