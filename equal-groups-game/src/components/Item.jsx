import React from 'react';

/**
 * Item component - represents a single game piece (cookie, car, fish, etc.)
 * Can be in three states: in tray, being held, or in a bowl
 */
const Item = ({ item, theme, isHeld, onTap, inBowl = false }) => {
  const handleClick = (e) => {
    e.stopPropagation();
    onTap(item.id);
  };

  const itemStyle = {
    fontSize: inBowl ? '2rem' : '3rem',
    cursor: 'pointer',
    userSelect: 'none',
    transition: 'transform 0.2s, opacity 0.2s',
    transform: isHeld ? 'scale(1.2)' : 'scale(1)',
    opacity: isHeld ? 0.7 : 1,
    display: 'inline-block',
    margin: '0.25rem',
    filter: isHeld ? 'brightness(1.2)' : 'none',
  };

  return (
    <div
      className={`item ${isHeld ? 'held' : ''} ${inBowl ? 'in-bowl' : ''}`}
      onClick={handleClick}
      style={itemStyle}
      role="button"
      aria-label={`${theme.item.label} ${inBowl ? 'in bowl' : 'in tray'}`}
    >
      {theme.item.emoji}
    </div>
  );
};

export default Item;
