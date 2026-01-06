// Level configuration for Equal Groups Game
// Each level defines: how many bowls, items per bowl, and theme

export const levels = [
  {
    id: 1,
    numBowls: 2,
    itemsPerBowl: 1,
    theme: 'snacks',
    assistMode: true, // Show visual guides for early levels
  },
  {
    id: 2,
    numBowls: 2,
    itemsPerBowl: 2,
    theme: 'snacks',
    assistMode: true,
  },
  {
    id: 3,
    numBowls: 3,
    itemsPerBowl: 1,
    theme: 'cars',
    assistMode: true,
  },
  {
    id: 4,
    numBowls: 3,
    itemsPerBowl: 2,
    theme: 'cars',
    assistMode: false, // Remove guides as child gets more confident
  },
  {
    id: 5,
    numBowls: 4,
    itemsPerBowl: 1,
    theme: 'animals',
    assistMode: false,
  },
  {
    id: 6,
    numBowls: 4,
    itemsPerBowl: 2,
    theme: 'animals',
    assistMode: false,
  },
];

// Helper function to get a level by ID
export const getLevel = (levelId) => {
  return levels.find(level => level.id === levelId) || levels[0];
};

// Helper to get next level
export const getNextLevel = (currentLevelId) => {
  const currentIndex = levels.findIndex(level => level.id === currentLevelId);
  if (currentIndex === -1 || currentIndex === levels.length - 1) {
    return null; // No next level (end of game)
  }
  return levels[currentIndex + 1];
};

// Calculate total items needed for a level
export const getTotalItems = (level) => {
  return level.numBowls * level.itemsPerBowl;
};
