import React from 'react';
import Item from './Item';

/**
 * Bowl component - represents a container that holds items
 * Shows how many items it contains and can highlight when it needs attention
 */
const Bowl = ({ bowl, theme, targetCount, onTap, onItemTap, highlight = false, assistMode = false }) => {
  const handleBowlClick = (e) => {
    // Only trigger if clicking the bowl itself, not an item inside
    if (e.target === e.currentTarget) {
      onTap(bowl.id);
    }
  };

  const currentCount = bowl.items.length;
  const isCorrect = currentCount === targetCount;

  // Visual slots for assist mode
  const renderSlots = () => {
    if (!assistMode) return null;

    return (
      <div className="bowl-slots">
        {Array.from({ length: targetCount }).map((_, index) => (
          <div
            key={index}
            className={`slot ${index < currentCount ? 'filled' : 'empty'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <div
      className={`bowl ${highlight ? 'highlight' : ''} ${isCorrect ? 'correct' : ''}`}
      onClick={handleBowlClick}
      style={{
        position: 'relative',
        minWidth: '120px',
        minHeight: '120px',
        margin: '0.5rem',
        padding: '1rem',
        borderRadius: '20px',
        backgroundColor: highlight ? '#FFF59D' : '#f5f5f5',
        border: highlight ? '4px solid #FF9800' : '4px solid #ddd',
        boxShadow: highlight ? '0 0 20px rgba(255, 152, 0, 0.5)' : '0 2px 8px rgba(0,0,0,0.1)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s ease',
        animation: highlight ? 'pulse 1s infinite' : 'none',
      }}
      role="button"
      aria-label={`Bowl with ${currentCount} of ${targetCount} items`}
    >
      {/* Bowl emoji/icon */}
      <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
        {theme.bowl.emoji}
      </div>

      {/* Items in bowl */}
      <div className="bowl-items" style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        minHeight: '60px',
      }}>
        {bowl.items.map((item) => (
          <Item
            key={item.id}
            item={item}
            theme={theme}
            onTap={onItemTap}
            inBowl={true}
          />
        ))}
      </div>

      {/* Count indicator */}
      <div style={{
        position: 'absolute',
        top: '8px',
        right: '8px',
        backgroundColor: isCorrect ? '#4CAF50' : '#2196F3',
        color: 'white',
        borderRadius: '50%',
        width: '32px',
        height: '32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.2rem',
        fontWeight: 'bold',
      }}>
        {currentCount}
      </div>

      {/* Visual slots for assist mode */}
      {renderSlots()}
    </div>
  );
};

export default Bowl;
