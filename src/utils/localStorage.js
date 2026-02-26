// src/utils/localStorage.js

// Generic load/save functions
export const loadState = (key, defaultValue) => {
  try {
    const serialized = localStorage.getItem(key);
    if (serialized === null) {
      return defaultValue;
    }
    return JSON.parse(serialized);
  } catch (err) {
    console.error(`Error loading ${key} from localStorage:`, err);
    return defaultValue;
  }
};

export const saveState = (key, value) => {
  try {
    const serialized = JSON.stringify(value);
    localStorage.setItem(key, serialized);
  } catch (err) {
    console.error(`Error saving ${key} to localStorage:`, err);
  }
};

// Specific helpers for favorites
export const loadFavorites = () => loadState('favorites', []);

export const saveFavorites = (favorites) => saveState('favorites', favorites);

// Specific helpers for unit preference
export const loadUnit = () => loadState('unit', 'celsius');

export const saveUnit = (unit) => saveState('unit', unit);