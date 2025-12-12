/**
 * XP Calculator - Gamification and progression system
 * Handles XP rewards, level calculation, and progression logic
 */

const XPCalculator = {
    // Base XP values for different activities
    BASE_XP: {
        QUIZ_QUESTION: 10,
        QUIZ_COMPLETE: 50,
        FLASHCARD_REVIEW: 5,
        FLASHCARD_DECK_COMPLETE: 30,
        GAME_PLAY: 20,
        GAME_WIN: 40,
        CODE_CHALLENGE: 25,
        CODE_CHALLENGE_COMPLETE: 60,
        VIDEO_WATCH: 15,
        VIDEO_COMPLETE: 35,
        RIDDLE_SOLVE: 20,
        DAILY_RIDDLE: 30,
        BLOG_READ: 10,
        BLOG_COMPLETE: 25,
        DAILY_LOGIN: 10,
        STREAK_BONUS: 5 // Per day of streak
    },

    // Multipliers
    MULTIPLIERS: {
        DIFFICULTY: {
            BEGINNER: 1.0,
            INTERMEDIATE: 1.5,
            ADVANCED: 2.0,
            EXPERT: 2.5
        },
        ACCURACY: {
            PERFECT: 2.0,      // 100%
            EXCELLENT: 1.5,    // 90-99%
            GOOD: 1.2,         // 80-89%
            AVERAGE: 1.0,      // 70-79%
            BELOW_AVERAGE: 0.8 // < 70%
        },
        SPEED: {
            FAST: 1.3,         // Completed in < 50% of time
            NORMAL: 1.0,       // Completed in 50-100% of time
            SLOW: 0.9          // Completed in > 100% of time
        },
        FIRST_TIME: 1.5,     // First time completing something
        STREAK: 1.2          // Active streak bonus
    },

    // Level progression (XP required for each level)
    LEVEL_THRESHOLDS: [
        0,      // Level 1
        100,    // Level 2
        250,    // Level 3
        500,    // Level 4
        850,    // Level 5
        1300,   // Level 6
        1850,   // Level 7
        2500,   // Level 8
        3250,   // Level 9
        4100,   // Level 10
        5050,   // Level 11
        6100,   // Level 12
        7250,   // Level 13
        8500,   // Level 14
        9850,   // Level 15
        11300,  // Level 16
        12850,  // Level 17
        14500,  // Level 18
        16250,  // Level 19
        18100,  // Level 20
    ],

    /**
     * Calculate XP for an activity
     * @param {string} activityType - Type of activity
     * @param {Object} params - Activity parameters
     * @returns {number} XP earned
     */
    calculateXP(activityType, params = {}) {
        let baseXP = this.BASE_XP[activityType] || 0;
        let multiplier = 1.0;

        // Apply difficulty multiplier
        if (params.difficulty) {
            multiplier *= this.MULTIPLIERS.DIFFICULTY[params.difficulty.toUpperCase()] || 1.0;
        }

        // Apply accuracy multiplier
        if (params.accuracy !== undefined) {
            multiplier *= this.getAccuracyMultiplier(params.accuracy);
        }

        // Apply speed multiplier
        if (params.timeSpent && params.expectedTime) {
            multiplier *= this.getSpeedMultiplier(params.timeSpent, params.expectedTime);
        }

        // First time bonus
        if (params.firstTime) {
            multiplier *= this.MULTIPLIERS.FIRST_TIME;
        }

        // Streak bonus
        if (params.hasStreak) {
            multiplier *= this.MULTIPLIERS.STREAK;
        }

        // Calculate final XP
        const earnedXP = Math.round(baseXP * multiplier);

        return earnedXP;
    },

    /**
     * Get accuracy multiplier
     * @param {number} accuracy - Accuracy percentage (0-100)
     * @returns {number} Multiplier
     */
    getAccuracyMultiplier(accuracy) {
        if (accuracy >= 100) return this.MULTIPLIERS.ACCURACY.PERFECT;
        if (accuracy >= 90) return this.MULTIPLIERS.ACCURACY.EXCELLENT;
        if (accuracy >= 80) return this.MULTIPLIERS.ACCURACY.GOOD;
        if (accuracy >= 70) return this.MULTIPLIERS.ACCURACY.AVERAGE;
        return this.MULTIPLIERS.ACCURACY.BELOW_AVERAGE;
    },

    /**
     * Get speed multiplier
     * @param {number} timeSpent - Actual time spent (seconds)
     * @param {number} expectedTime - Expected time (seconds)
     * @returns {number} Multiplier
     */
    getSpeedMultiplier(timeSpent, expectedTime) {
        const ratio = timeSpent / expectedTime;
        if (ratio < 0.5) return this.MULTIPLIERS.SPEED.FAST;
        if (ratio <= 1.0) return this.MULTIPLIERS.SPEED.NORMAL;
        return this.MULTIPLIERS.SPEED.SLOW;
    },

    /**
     * Calculate current level from total XP
     * @param {number} totalXP - Total XP earned
     * @returns {Object} Level info
     */
    calculateLevel(totalXP) {
        let currentLevel = 1;
        let xpForCurrentLevel = 0;
        let xpForNextLevel = this.LEVEL_THRESHOLDS[1];

        for (let i = 0; i < this.LEVEL_THRESHOLDS.length; i++) {
            if (totalXP >= this.LEVEL_THRESHOLDS[i]) {
                currentLevel = i + 1;
                xpForCurrentLevel = this.LEVEL_THRESHOLDS[i];
                xpForNextLevel = this.LEVEL_THRESHOLDS[i + 1] || this.LEVEL_THRESHOLDS[i] + 1000;
            } else {
                break;
            }
        }

        const xpInCurrentLevel = totalXP - xpForCurrentLevel;
        const xpNeededForNextLevel = xpForNextLevel - xpForCurrentLevel;
        const progressPercent = (xpInCurrentLevel / xpNeededForNextLevel) * 100;

        return {
            level: currentLevel,
            totalXP,
            xpInCurrentLevel,
            xpNeededForNextLevel,
            progressPercent: Math.min(progressPercent, 100),
            nextLevelAt: xpForNextLevel
        };
    },

    /**
     * Calculate streak bonus XP
     * @param {number} streakDays - Number of consecutive days
     * @returns {number} Bonus XP
     */
    calculateStreakBonus(streakDays) {
        return this.BASE_XP.STREAK_BONUS * streakDays;
    },

    /**
     * Get XP breakdown for display
     * @param {string} activityType - Type of activity
     * @param {Object} params - Activity parameters
     * @returns {Object} XP breakdown
     */
    getXPBreakdown(activityType, params = {}) {
        const baseXP = this.BASE_XP[activityType] || 0;
        const breakdown = {
            base: baseXP,
            multipliers: [],
            total: 0
        };

        let multiplier = 1.0;

        if (params.difficulty) {
            const diffMultiplier = this.MULTIPLIERS.DIFFICULTY[params.difficulty.toUpperCase()] || 1.0;
            multiplier *= diffMultiplier;
            breakdown.multipliers.push({
                type: 'Difficulty',
                value: diffMultiplier,
                label: `${params.difficulty} (${diffMultiplier}x)`
            });
        }

        if (params.accuracy !== undefined) {
            const accMultiplier = this.getAccuracyMultiplier(params.accuracy);
            multiplier *= accMultiplier;
            breakdown.multipliers.push({
                type: 'Accuracy',
                value: accMultiplier,
                label: `${params.accuracy}% (${accMultiplier}x)`
            });
        }

        if (params.firstTime) {
            multiplier *= this.MULTIPLIERS.FIRST_TIME;
            breakdown.multipliers.push({
                type: 'First Time',
                value: this.MULTIPLIERS.FIRST_TIME,
                label: `First Time (${this.MULTIPLIERS.FIRST_TIME}x)`
            });
        }

        if (params.hasStreak) {
            multiplier *= this.MULTIPLIERS.STREAK;
            breakdown.multipliers.push({
                type: 'Streak',
                value: this.MULTIPLIERS.STREAK,
                label: `Streak Bonus (${this.MULTIPLIERS.STREAK}x)`
            });
        }

        breakdown.totalMultiplier = multiplier;
        breakdown.total = Math.round(baseXP * multiplier);

        return breakdown;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = XPCalculator;
}
