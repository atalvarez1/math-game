import { useState, useEffect, useCallback } from 'react';
import { getLevel, getNextLevel, getTotalItems } from '../data/levels';
import { validateEqualGroups, areAllItemsPlaced } from '../utils/validation';

/**
 * Custom hook to manage the entire game state
 * This is the "brain" that tracks everything happening in the game
 */
export const useGameState = (initialLevelId = 1) => {
  // Current level configuration
  const [currentLevel, setCurrentLevel] = useState(getLevel(initialLevelId));

  // Items: each item can be in tray (bowlId: null) or in a bowl (bowlId: 'bowl-0', etc.)
  const [items, setItems] = useState([]);

  // Bowls: array of bowl objects
  const [bowls, setBowls] = useState([]);

  // Item currently being held/moved by the player
  const [heldItem, setHeldItem] = useState(null);

  // Validation state
  const [validationResult, setValidationResult] = useState(null);

  // Session state
  const [isLevelComplete, setIsLevelComplete] = useState(false);

  // Initialize level (create items and bowls)
  const initializeLevel = useCallback((level) => {
    const totalItems = getTotalItems(level);

    // Create items
    const newItems = Array.from({ length: totalItems }, (_, index) => ({
      id: `item-${index}`,
      bowlId: null, // Start in tray
    }));

    // Create bowls
    const newBowls = Array.from({ length: level.numBowls }, (_, index) => ({
      id: `bowl-${index}`,
      items: [],
    }));

    setItems(newItems);
    setBowls(newBowls);
    setHeldItem(null);
    setValidationResult(null);
    setIsLevelComplete(false);
  }, []);

  // Initialize on mount and when level changes
  useEffect(() => {
    initializeLevel(currentLevel);
  }, [currentLevel, initializeLevel]);

  // Pick up an item (tap on item in tray or bowl)
  const pickUpItem = useCallback((itemId) => {
    const item = items.find(i => i.id === itemId);
    if (!item || heldItem) return; // Can't pick up if already holding something

    setHeldItem(itemId);
  }, [items, heldItem]);

  // Place held item into a bowl
  const placeItemInBowl = useCallback((bowlId) => {
    if (!heldItem) return;

    setItems(prevItems =>
      prevItems.map(item =>
        item.id === heldItem ? { ...item, bowlId } : item
      )
    );

    setHeldItem(null);
    setValidationResult(null); // Clear previous validation when making changes
  }, [heldItem]);

  // Remove item from bowl (back to tray)
  const removeItemFromBowl = useCallback((itemId) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId ? { ...item, bowlId: null } : item
      )
    );
    setValidationResult(null);
  }, []);

  // Cancel held item (return to original position)
  const cancelHeldItem = useCallback(() => {
    setHeldItem(null);
  }, []);

  // Update bowls with their current items
  useEffect(() => {
    setBowls(prevBowls =>
      prevBowls.map(bowl => ({
        ...bowl,
        items: items.filter(item => item.bowlId === bowl.id),
      }))
    );
  }, [items]);

  // Auto-check when all items are placed
  useEffect(() => {
    if (areAllItemsPlaced(items) && !isLevelComplete) {
      checkAnswer();
    }
  }, [items, isLevelComplete]);

  // Check if the answer is correct
  const checkAnswer = useCallback(() => {
    const result = validateEqualGroups(bowls, currentLevel.itemsPerBowl);
    setValidationResult(result);

    if (result.isValid) {
      setIsLevelComplete(true);
    }

    return result;
  }, [bowls, currentLevel]);

  // Move to next level
  const goToNextLevel = useCallback(() => {
    const nextLevel = getNextLevel(currentLevel.id);
    if (nextLevel) {
      setCurrentLevel(nextLevel);
      // Save progress to localStorage
      localStorage.setItem('equalGroupsProgress', JSON.stringify({
        currentLevelId: nextLevel.id,
        completedLevels: JSON.parse(localStorage.getItem('equalGroupsProgress') || '{}').completedLevels || [],
      }));
    }
    return nextLevel;
  }, [currentLevel]);

  // Reset current level
  const resetLevel = useCallback(() => {
    initializeLevel(currentLevel);
  }, [currentLevel, initializeLevel]);

  // Get items in tray (not placed in any bowl)
  const getTrayItems = useCallback(() => {
    return items.filter(item => item.bowlId === null && item.id !== heldItem);
  }, [items, heldItem]);

  return {
    // State
    currentLevel,
    items,
    bowls,
    heldItem,
    validationResult,
    isLevelComplete,

    // Actions
    pickUpItem,
    placeItemInBowl,
    removeItemFromBowl,
    cancelHeldItem,
    checkAnswer,
    goToNextLevel,
    resetLevel,
    getTrayItems,
    setCurrentLevel: (levelId) => setCurrentLevel(getLevel(levelId)),
  };
};
