import React, { useEffect, useRef } from 'react';
import Bowl from './Bowl';
import Item from './Item';
import { getTheme } from '../data/themes';
import voicePrompt from '../utils/voicePrompt';

/**
 * GameBoard - Main play area where the game happens
 */
const GameBoard = ({
  currentLevel,
  bowls,
  items,
  heldItem,
  validationResult,
  getTrayItems,
  onPickUpItem,
  onPlaceInBowl,
  onRemoveFromBowl,
}) => {
  const theme = getTheme(currentLevel.theme);
  const hasSpokenPrompt = useRef(false);

  // Speak level prompt when level starts
  useEffect(() => {
    hasSpokenPrompt.current = false;
  }, [currentLevel.id]);

  useEffect(() => {
    if (!hasSpokenPrompt.current) {
      setTimeout(() => {
        voicePrompt.promptLevel(currentLevel.numBowls, currentLevel.itemsPerBowl);
      }, 500);
      hasSpokenPrompt.current = true;
    }
  }, [currentLevel]);

  // Speak feedback when validation happens
  useEffect(() => {
    if (validationResult) {
      if (validationResult.isValid) {
        voicePrompt.promptSuccess();
      } else if (validationResult.feedback) {
        const { type, count } = validationResult.feedback;
        if (type === 'needs_more') {
          voicePrompt.promptNeedMore(count);
        } else {
          voicePrompt.promptTooMany(count);
        }
      }
    }
  }, [validationResult]);

  const handleItemTap = (itemId) => {
    const item = items.find(i => i.id === itemId);

    if (item.bowlId === null) {
      // Item is in tray - pick it up
      onPickUpItem(itemId);
    } else {
      // Item is in bowl - remove it
      onRemoveFromBowl(itemId);
    }
  };

  const handleBowlTap = (bowlId) => {
    if (heldItem) {
      // Place held item in bowl
      onPlaceInBowl(bowlId);
    }
  };

  const trayItems = getTrayItems();

  // Determine which bowl to highlight based on feedback
  const highlightBowlIndex = validationResult?.feedback?.bowlIndex ?? -1;

  return (
    <div
      className="game-board"
      style={{
        minHeight: '100vh',
        backgroundColor: theme.background,
        padding: '1rem',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header with instruction */}
      <div
        className="instruction-area"
        style={{
          textAlign: 'center',
          padding: '1rem',
          marginBottom: '1rem',
        }}
      >
        <h2 style={{ color: '#424242', fontSize: '1.8rem', marginBottom: '0.5rem' }}>
          Put {currentLevel.itemsPerBowl} in each bowl!
        </h2>

        {/* Visual dots showing target count */}
        <div style={{ fontSize: '2rem' }}>
          {Array.from({ length: currentLevel.itemsPerBowl }).map((_, i) => (
            <span key={i}>●</span>
          ))}
        </div>

        {/* Repeat prompt button */}
        <button
          onClick={() => voicePrompt.promptLevel(currentLevel.numBowls, currentLevel.itemsPerBowl)}
          style={{
            marginTop: '0.5rem',
            padding: '0.5rem 1rem',
            backgroundColor: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '20px',
            cursor: 'pointer',
            fontSize: '1rem',
          }}
        >
          🔊 Repeat
        </button>
      </div>

      {/* Feedback message */}
      {validationResult && !validationResult.isValid && validationResult.feedback && (
        <div
          style={{
            textAlign: 'center',
            padding: '1rem',
            backgroundColor: '#FFF59D',
            borderRadius: '10px',
            marginBottom: '1rem',
            fontSize: '1.3rem',
            color: '#F57C00',
            fontWeight: 'bold',
          }}
        >
          {validationResult.feedback.type === 'needs_more'
            ? `This bowl needs ${validationResult.feedback.count} more!`
            : `This bowl has too many! Take ${validationResult.feedback.count} out.`}
        </div>
      )}

      {/* Bowls area */}
      <div
        className="bowls-area"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'flex-start',
          gap: '1rem',
          flex: 1,
          padding: '1rem',
        }}
      >
        {bowls.map((bowl, index) => (
          <Bowl
            key={bowl.id}
            bowl={bowl}
            theme={theme}
            targetCount={currentLevel.itemsPerBowl}
            onTap={handleBowlTap}
            onItemTap={handleItemTap}
            highlight={index === highlightBowlIndex}
            assistMode={currentLevel.assistMode}
          />
        ))}
      </div>

      {/* Item tray */}
      <div
        className="item-tray"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          borderRadius: '20px',
          padding: '1.5rem',
          margin: '1rem',
          minHeight: '100px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '0.5rem',
          boxShadow: '0 -4px 12px rgba(0,0,0,0.1)',
        }}
      >
        {trayItems.length === 0 && !heldItem ? (
          <p style={{ color: '#999', fontSize: '1.2rem' }}>
            All items placed! ✓
          </p>
        ) : (
          trayItems.map((item) => (
            <Item
              key={item.id}
              item={item}
              theme={theme}
              isHeld={item.id === heldItem}
              onTap={handleItemTap}
            />
          ))
        )}
      </div>

      {/* Level indicator */}
      <div
        style={{
          textAlign: 'center',
          padding: '0.5rem',
          color: '#666',
          fontSize: '0.9rem',
        }}
      >
        Level {currentLevel.id} of 6
      </div>
    </div>
  );
};

export default GameBoard;
