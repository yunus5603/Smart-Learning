/**
 * Spaced Repetition Algorithm - Leitner Box System
 * Optimizes flashcard review scheduling based on user performance
 */

const SpacedRepetition = {
    // Review intervals in days for each box level
    INTERVALS: {
        BOX_1: 1,      // Review daily
        BOX_2: 3,      // Review every 3 days
        BOX_3: 7,      // Review weekly
        BOX_4: 14,     // Review bi-weekly
        BOX_5: 30,     // Review monthly
        BOX_6: 60,     // Review every 2 months
        BOX_7: 120     // Review every 4 months
    },

    // Confidence ratings
    CONFIDENCE: {
        HARD: 'hard',
        MEDIUM: 'medium',
        EASY: 'easy'
    },

    /**
     * Initialize a new flashcard
     * @param {string} cardId - Unique card identifier
     * @returns {Object} Card progress data
     */
    initializeCard(cardId) {
        return {
            cardId,
            box: 1,
            reviewCount: 0,
            correctCount: 0,
            lastReview: null,
            nextReview: new Date().toISOString(),
            createdAt: new Date().toISOString(),
            easeFactor: 2.5, // SM-2 algorithm ease factor
            interval: 1
        };
    },

    /**
     * Update card progress after review
     * @param {Object} cardProgress - Current card progress
     * @param {string} confidence - User confidence rating
     * @returns {Object} Updated card progress
     */
    updateCardProgress(cardProgress, confidence) {
        const now = new Date();
        const updated = { ...cardProgress };

        updated.reviewCount++;
        updated.lastReview = now.toISOString();

        // Handle confidence rating
        switch (confidence) {
            case this.CONFIDENCE.EASY:
                updated.correctCount++;
                updated.box = Math.min(updated.box + 1, 7); // Move to next box
                break;

            case this.CONFIDENCE.MEDIUM:
                updated.correctCount++;
                // Stay in same box
                break;

            case this.CONFIDENCE.HARD:
                updated.box = Math.max(updated.box - 1, 1); // Move back one box
                break;
        }

        // Calculate next review date
        updated.nextReview = this.calculateNextReview(updated.box, confidence);

        // Update ease factor (SM-2 algorithm)
        updated.easeFactor = this.updateEaseFactor(updated.easeFactor, confidence);

        // Calculate interval
        updated.interval = this.calculateInterval(updated);

        return updated;
    },

    /**
     * Calculate next review date
     * @param {number} box - Current box number
     * @param {string} confidence - User confidence rating
     * @returns {string} Next review date (ISO string)
     */
    calculateNextReview(box, confidence) {
        const now = new Date();
        let daysToAdd = this.INTERVALS[`BOX_${box}`] || 1;

        // Adjust based on confidence
        if (confidence === this.CONFIDENCE.EASY) {
            daysToAdd = Math.floor(daysToAdd * 1.5); // Increase interval
        } else if (confidence === this.CONFIDENCE.HARD) {
            daysToAdd = Math.max(1, Math.floor(daysToAdd * 0.5)); // Decrease interval
        }

        const nextReview = new Date(now);
        nextReview.setDate(nextReview.getDate() + daysToAdd);

        return nextReview.toISOString();
    },

    /**
     * Update ease factor (SM-2 algorithm)
     * @param {number} currentEase - Current ease factor
     * @param {string} confidence - User confidence rating
     * @returns {number} Updated ease factor
     */
    updateEaseFactor(currentEase, confidence) {
        let quality;

        switch (confidence) {
            case this.CONFIDENCE.EASY:
                quality = 5; // Perfect response
                break;
            case this.CONFIDENCE.MEDIUM:
                quality = 3; // Correct with hesitation
                break;
            case this.CONFIDENCE.HARD:
                quality = 1; // Incorrect
                break;
            default:
                quality = 3;
        }

        // SM-2 formula: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
        const newEase = currentEase + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));

        // Ease factor should be at least 1.3
        return Math.max(1.3, newEase);
    },

    /**
     * Calculate interval using SM-2 algorithm
     * @param {Object} cardProgress - Card progress data
     * @returns {number} Interval in days
     */
    calculateInterval(cardProgress) {
        if (cardProgress.reviewCount === 1) {
            return 1;
        } else if (cardProgress.reviewCount === 2) {
            return 6;
        } else {
            return Math.round(cardProgress.interval * cardProgress.easeFactor);
        }
    },

    /**
     * Get cards due for review
     * @param {Array} allCardProgress - Array of all card progress objects
     * @returns {Array} Cards due for review
     */
    getDueCards(allCardProgress) {
        const now = new Date();

        return allCardProgress.filter(card => {
            const nextReview = new Date(card.nextReview);
            return nextReview <= now;
        }).sort((a, b) => {
            // Sort by box (lower boxes first) then by next review date
            if (a.box !== b.box) {
                return a.box - b.box;
            }
            return new Date(a.nextReview) - new Date(b.nextReview);
        });
    },

    /**
     * Get study statistics for a deck
     * @param {Array} cardProgressArray - Array of card progress objects
     * @returns {Object} Study statistics
     */
    getDeckStatistics(cardProgressArray) {
        const now = new Date();
        const stats = {
            total: cardProgressArray.length,
            new: 0,
            learning: 0,
            reviewing: 0,
            mastered: 0,
            dueToday: 0,
            averageEase: 0,
            totalReviews: 0,
            accuracy: 0,
            boxDistribution: {
                1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0
            }
        };

        let totalEase = 0;
        let totalCorrect = 0;
        let totalReviews = 0;

        cardProgressArray.forEach(card => {
            // Count by box
            stats.boxDistribution[card.box]++;

            // Categorize cards
            if (card.reviewCount === 0) {
                stats.new++;
            } else if (card.box <= 2) {
                stats.learning++;
            } else if (card.box <= 5) {
                stats.reviewing++;
            } else {
                stats.mastered++;
            }

            // Due today
            const nextReview = new Date(card.nextReview);
            if (nextReview <= now) {
                stats.dueToday++;
            }

            // Accumulate for averages
            totalEase += card.easeFactor;
            totalCorrect += card.correctCount;
            totalReviews += card.reviewCount;
        });

        stats.averageEase = cardProgressArray.length > 0
            ? (totalEase / cardProgressArray.length).toFixed(2)
            : 0;

        stats.totalReviews = totalReviews;
        stats.accuracy = totalReviews > 0
            ? ((totalCorrect / totalReviews) * 100).toFixed(1)
            : 0;

        return stats;
    },

    /**
     * Get recommended study session
     * @param {Array} allCardProgress - Array of all card progress objects
     * @param {number} sessionSize - Desired number of cards
     * @returns {Array} Recommended cards to study
     */
    getStudySession(allCardProgress, sessionSize = 20) {
        const dueCards = this.getDueCards(allCardProgress);
        const newCards = allCardProgress.filter(card => card.reviewCount === 0);

        // Mix of due cards and new cards (70% due, 30% new)
        const dueCount = Math.min(Math.ceil(sessionSize * 0.7), dueCards.length);
        const newCount = Math.min(sessionSize - dueCount, newCards.length);

        const session = [
            ...dueCards.slice(0, dueCount),
            ...newCards.slice(0, newCount)
        ];

        // Shuffle for variety
        return this.shuffleArray(session);
    },

    /**
     * Shuffle array
     * @param {Array} array - Array to shuffle
     * @returns {Array} Shuffled array
     */
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },

    /**
     * Reset card progress
     * @param {string} cardId - Card identifier
     * @returns {Object} Reset card progress
     */
    resetCard(cardId) {
        return this.initializeCard(cardId);
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SpacedRepetition;
}
