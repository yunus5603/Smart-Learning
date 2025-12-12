/**
 * Achievement Data - Comprehensive achievement system
 */

const ACHIEVEMENTS = [
    // Milestone Achievements
    {
        id: 'ach-first-steps',
        name: 'First Steps',
        description: 'Complete your first learning activity',
        icon: '🎯',
        category: 'milestone',
        requirement: 'Complete 1 activity',
        xpReward: 50,
        rarity: 'common',
        isHidden: false,
        checkCondition: (userStats) => userStats.totalActivities >= 1
    },
    {
        id: 'ach-quiz-master',
        name: 'Quiz Master',
        description: 'Complete 10 quizzes',
        icon: '📝',
        category: 'milestone',
        requirement: 'Complete 10 quizzes',
        xpReward: 100,
        rarity: 'common',
        isHidden: false,
        checkCondition: (userStats) => userStats.quizzesTaken >= 10
    },
    {
        id: 'ach-flashcard-pro',
        name: 'Flashcard Pro',
        description: 'Review 100 flashcards',
        icon: '🎴',
        category: 'milestone',
        requirement: 'Review 100 flashcards',
        xpReward: 100,
        rarity: 'common',
        isHidden: false,
        checkCondition: (userStats) => userStats.flashcardsReviewed >= 100
    },

    // Streak Achievements
    {
        id: 'ach-streak-week',
        name: 'Week Warrior',
        description: 'Maintain a 7-day learning streak',
        icon: '🔥',
        category: 'streak',
        requirement: '7-day streak',
        xpReward: 150,
        rarity: 'rare',
        isHidden: false,
        checkCondition: (userStats) => userStats.streak >= 7
    },
    {
        id: 'ach-streak-month',
        name: 'Monthly Master',
        description: 'Maintain a 30-day learning streak',
        icon: '🔥🔥',
        category: 'streak',
        requirement: '30-day streak',
        xpReward: 500,
        rarity: 'epic',
        isHidden: false,
        checkCondition: (userStats) => userStats.streak >= 30
    },

    // Performance Achievements
    {
        id: 'ach-perfect-score',
        name: 'Perfect Score',
        description: 'Get 100% on a quiz',
        icon: '⭐',
        category: 'performance',
        requirement: 'Perfect quiz score',
        xpReward: 200,
        rarity: 'rare',
        isHidden: false,
        theme: 'marvel'
    },
    {
        id: 'ach-speed-demon',
        name: 'Speed Demon',
        description: 'Complete a quiz in under 2 minutes',
        icon: '⚡',
        category: 'performance',
        requirement: 'Fast quiz completion',
        xpReward: 150,
        rarity: 'rare',
        isHidden: false,
        theme: 'marvel'
    },

    // Level Achievements
    {
        id: 'ach-level-5',
        name: 'Rising Star',
        description: 'Reach level 5',
        icon: '⭐',
        category: 'milestone',
        requirement: 'Reach level 5',
        xpReward: 100,
        rarity: 'common',
        isHidden: false,
        checkCondition: (userStats) => userStats.level >= 5
    },
    {
        id: 'ach-level-10',
        name: 'Expert Learner',
        description: 'Reach level 10',
        icon: '👑',
        category: 'milestone',
        requirement: 'Reach level 10',
        xpReward: 300,
        rarity: 'epic',
        isHidden: false,
        checkCondition: (userStats) => userStats.level >= 10
    },
    {
        id: 'ach-level-20',
        name: 'Legendary Master',
        description: 'Reach level 20',
        icon: '💎',
        category: 'milestone',
        requirement: 'Reach level 20',
        xpReward: 1000,
        rarity: 'legendary',
        isHidden: false,
        checkCondition: (userStats) => userStats.level >= 20
    },

    // Format Achievements
    {
        id: 'ach-multi-format',
        name: 'Jack of All Trades',
        description: 'Try all learning formats',
        icon: '🎨',
        category: 'format',
        requirement: 'Use all formats',
        xpReward: 250,
        rarity: 'rare',
        isHidden: false
    },

    // Hidden/Easter Egg Achievements
    {
        id: 'ach-night-owl',
        name: 'Night Owl',
        description: 'Complete a learning session after midnight',
        icon: '🦉',
        category: 'hidden',
        requirement: 'Learn after midnight',
        xpReward: 100,
        rarity: 'rare',
        isHidden: true
    },
    {
        id: 'ach-early-bird',
        name: 'Early Bird',
        description: 'Complete a learning session before 6 AM',
        icon: '🐦',
        category: 'hidden',
        requirement: 'Learn before 6 AM',
        xpReward: 100,
        rarity: 'rare',
        isHidden: true
    },

    // Theme-specific Achievements
    {
        id: 'ach-matrix-decoded',
        name: 'Matrix Decoded',
        description: 'Complete 10 activities with Matrix theme',
        icon: '💚',
        category: 'format',
        requirement: '10 Matrix-themed activities',
        xpReward: 200,
        rarity: 'rare',
        isHidden: false,
        theme: 'matrix'
    }
];

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ACHIEVEMENTS };
}
