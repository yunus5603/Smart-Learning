/**
 * Storage Manager - Abstracted data persistence layer
 * Provides a clean interface for localStorage with future migration path to API
 */

const StorageManager = {
  // Storage keys
  KEYS: {
    USER: 'smartlearn_user',
    PREFERENCES: 'smartlearn_preferences',
    PROGRESS: 'smartlearn_progress',
    ACHIEVEMENTS: 'smartlearn_achievements',
    QUIZ_HISTORY: 'smartlearn_quiz_history',
    FLASHCARD_PROGRESS: 'smartlearn_flashcard_progress',
    GAME_SCORES: 'smartlearn_game_scores',
    CODE_SUBMISSIONS: 'smartlearn_code_submissions',
    VIDEO_PROGRESS: 'smartlearn_video_progress',
    RIDDLE_PROGRESS: 'smartlearn_riddle_progress',
    BOOKMARKS: 'smartlearn_bookmarks',
    THEME_PREFERENCE: 'smartlearn_theme'
  },

  /**
   * Get data from storage
   * @param {string} key - Storage key
   * @param {*} defaultValue - Default value if key doesn't exist
   * @returns {*} Stored data or default value
   */
  get(key, defaultValue = null) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
      console.error(`Error reading from storage (${key}):`, error);
      return defaultValue;
    }
  },

  /**
   * Set data in storage
   * @param {string} key - Storage key
   * @param {*} value - Value to store
   * @returns {boolean} Success status
   */
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error writing to storage (${key}):`, error);
      // Handle quota exceeded error
      if (error.name === 'QuotaExceededError') {
        console.warn('Storage quota exceeded. Consider clearing old data.');
      }
      return false;
    }
  },

  /**
   * Remove data from storage
   * @param {string} key - Storage key
   * @returns {boolean} Success status
   */
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing from storage (${key}):`, error);
      return false;
    }
  },

  /**
   * Clear all app data
   * @returns {boolean} Success status
   */
  clearAll() {
    try {
      Object.values(this.KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  },

  /**
   * Get storage usage info
   * @returns {Object} Storage usage statistics
   */
  getStorageInfo() {
    let totalSize = 0;
    const breakdown = {};

    Object.entries(this.KEYS).forEach(([name, key]) => {
      const data = localStorage.getItem(key);
      const size = data ? new Blob([data]).size : 0;
      breakdown[name] = size;
      totalSize += size;
    });

    return {
      totalSize,
      totalSizeKB: (totalSize / 1024).toFixed(2),
      breakdown,
      limit: 5 * 1024 * 1024, // 5MB typical limit
      percentUsed: ((totalSize / (5 * 1024 * 1024)) * 100).toFixed(2)
    };
  },

  /**
   * Export all user data
   * @returns {Object} All user data
   */
  exportData() {
    const data = {};
    Object.entries(this.KEYS).forEach(([name, key]) => {
      data[name] = this.get(key);
    });
    return data;
  },

  /**
   * Import user data
   * @param {Object} data - Data to import
   * @returns {boolean} Success status
   */
  importData(data) {
    try {
      Object.entries(data).forEach(([name, value]) => {
        const key = this.KEYS[name];
        if (key && value !== null) {
          this.set(key, value);
        }
      });
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = StorageManager;
}
