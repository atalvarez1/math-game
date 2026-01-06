// Theme definitions for Equal Groups Game
// Each theme has visual assets and colors

export const themes = {
  snacks: {
    name: 'Snacks',
    item: {
      emoji: '🍪',
      label: 'cookie',
      color: '#D2691E',
    },
    bowl: {
      emoji: '🍽️',
      label: 'plate',
      color: '#E8E8E8',
    },
    background: '#FFF8DC',
    accentColor: '#FF6B6B',
  },

  cars: {
    name: 'Cars',
    item: {
      emoji: '🚗',
      label: 'car',
      color: '#4169E1',
    },
    bowl: {
      emoji: '🅿️',
      label: 'parking spot',
      color: '#808080',
    },
    background: '#E6F3FF',
    accentColor: '#4CAF50',
  },

  animals: {
    name: 'Animals',
    item: {
      emoji: '🐠',
      label: 'fish',
      color: '#FF8C00',
    },
    bowl: {
      emoji: '🐟',
      label: 'bowl',
      color: '#87CEEB',
    },
    background: '#E0F7FA',
    accentColor: '#9C27B0',
  },
};

// Helper to get theme by name
export const getTheme = (themeName) => {
  return themes[themeName] || themes.snacks;
};

// Get all theme names for selection
export const getThemeNames = () => {
  return Object.keys(themes);
};
