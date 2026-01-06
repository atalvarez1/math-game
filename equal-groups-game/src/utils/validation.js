// Validation utilities for checking equal groups

/**
 * Check if all bowls have the correct number of items
 * @param {Array} bowls - Array of bowl objects with items
 * @param {number} targetCount - Expected number of items per bowl
 * @returns {Object} - { isValid, feedback }
 */
export const validateEqualGroups = (bowls, targetCount) => {
  // Check if all items are placed
  const allItemsPlaced = bowls.every(bowl => bowl.items.length > 0) ||
                         bowls.some(bowl => bowl.items.length > 0);

  // Find bowls with issues
  const bowlsWithIssues = bowls.map((bowl, index) => {
    const count = bowl.items.length;
    const difference = targetCount - count;

    if (count === targetCount) {
      return null; // This bowl is correct
    }

    return {
      bowlIndex: index,
      currentCount: count,
      targetCount,
      difference,
      needsMore: difference > 0,
    };
  }).filter(issue => issue !== null);

  // Determine validation result
  const isValid = bowlsWithIssues.length === 0 && bowls.every(bowl => bowl.items.length === targetCount);

  // Generate feedback for the first issue found
  let feedback = null;
  if (bowlsWithIssues.length > 0) {
    const firstIssue = bowlsWithIssues[0];
    feedback = {
      bowlIndex: firstIssue.bowlIndex,
      type: firstIssue.needsMore ? 'needs_more' : 'too_many',
      count: Math.abs(firstIssue.difference),
    };
  }

  return {
    isValid,
    feedback,
    allItemsPlaced,
  };
};

/**
 * Check if all items have been placed (none in tray)
 * @param {Array} items - Array of all items
 * @returns {boolean}
 */
export const areAllItemsPlaced = (items) => {
  return items.every(item => item.bowlId !== null);
};

/**
 * Count items in a specific bowl
 * @param {Array} items - Array of all items
 * @param {string} bowlId - ID of the bowl to count
 * @returns {number}
 */
export const countItemsInBowl = (items, bowlId) => {
  return items.filter(item => item.bowlId === bowlId).length;
};
