/**
 * Recommendation Engine - Smart content recommendations
 * Multi-factor algorithm for personalized content suggestions
 */

const RecommendationEngine = {
    // Recommendation weights
    WEIGHTS: {
        INTEREST_MATCH: 0.3,
        FORMAT_PREFERENCE: 0.2,
        DIFFICULTY_MATCH: 0.2,
        COMPLETION_LIKELIHOOD: 0.15,
        THEME_MATCH: 0.15
    },

    /**
     * Get personalized recommendations
     * @param {Object} user - User profile with preferences
     * @param {Array} allContent - All available content
     * @param {number} limit - Number of recommendations
     * @returns {Array} Recommended content
     */
    getRecommendations(user, allContent, limit = 10) {
        const scoredContent = allContent.map(content => ({
            ...content,
            recommendationScore: this.calculateScore(user, content)
        }));

        // Sort by score and return top items
        return scoredContent
            .sort((a, b) => b.recommendationScore - a.recommendationScore)
            .slice(0, limit);
    },

    /**
     * Calculate recommendation score for content
     * @param {Object} user - User profile
     * @param {Object} content - Content item
     * @returns {number} Recommendation score (0-100)
     */
    calculateScore(user, content) {
        const scores = {
            interestMatch: this.calculateInterestMatch(user, content),
            formatPreference: this.calculateFormatPreference(user, content),
            difficultyMatch: this.calculateDifficultyMatch(user, content),
            completionLikelihood: this.calculateCompletionLikelihood(user, content),
            themeMatch: this.calculateThemeMatch(user, content)
        };

        // Weighted sum
        const totalScore =
            (scores.interestMatch * this.WEIGHTS.INTEREST_MATCH) +
            (scores.formatPreference * this.WEIGHTS.FORMAT_PREFERENCE) +
            (scores.difficultyMatch * this.WEIGHTS.DIFFICULTY_MATCH) +
            (scores.completionLikelihood * this.WEIGHTS.COMPLETION_LIKELIHOOD) +
            (scores.themeMatch * this.WEIGHTS.THEME_MATCH);

        return Math.round(totalScore);
    },

    /**
     * Calculate interest match score
     * @param {Object} user - User profile
     * @param {Object} content - Content item
     * @returns {number} Score (0-100)
     */
    calculateInterestMatch(user, content) {
        const userInterests = user.preferences?.interests || [];
        const contentCategory = content.category;
        const contentTags = content.tags || [];

        // Check if category matches interests
        const categoryMatch = userInterests.some(interest =>
            interest.toLowerCase() === contentCategory?.toLowerCase()
        );

        // Check tag overlap
        const tagMatches = contentTags.filter(tag =>
            userInterests.some(interest =>
                interest.toLowerCase().includes(tag.toLowerCase()) ||
                tag.toLowerCase().includes(interest.toLowerCase())
            )
        ).length;

        // Calculate score
        let score = 0;
        if (categoryMatch) score += 60;
        score += Math.min(tagMatches * 10, 40);

        return Math.min(score, 100);
    },

    /**
     * Calculate format preference score
     * @param {Object} user - User profile
     * @param {Object} content - Content item
     * @returns {number} Score (0-100)
     */
    calculateFormatPreference(user, content) {
        const preferredFormats = user.preferences?.preferredFormats || [];
        const contentFormat = content.format;

        if (!contentFormat) return 50; // Neutral if no format specified

        // Direct match
        if (preferredFormats.some(f => f.toLowerCase() === contentFormat.toLowerCase())) {
            return 100;
        }

        // Partial match (e.g., "Interactive" matches "Interactive Tutorials")
        if (preferredFormats.some(f =>
            contentFormat.toLowerCase().includes(f.toLowerCase()) ||
            f.toLowerCase().includes(contentFormat.toLowerCase())
        )) {
            return 70;
        }

        return 30; // Low score if format doesn't match
    },

    /**
     * Calculate difficulty match score
     * @param {Object} user - User profile
     * @param {Object} content - Content item
     * @returns {number} Score (0-100)
     */
    calculateDifficultyMatch(user, content) {
        const userLevel = user.level || 1;
        const contentDifficulty = content.difficulty?.toLowerCase() || 'beginner';

        // Map difficulty to level ranges
        const difficultyLevels = {
            'beginner': { min: 1, max: 5, ideal: 3 },
            'intermediate': { min: 4, max: 10, ideal: 7 },
            'advanced': { min: 8, max: 15, ideal: 12 },
            'expert': { min: 12, max: 20, ideal: 16 }
        };

        const range = difficultyLevels[contentDifficulty] || difficultyLevels.beginner;

        // Perfect match if user level is at ideal
        if (userLevel === range.ideal) return 100;

        // Good match if within range
        if (userLevel >= range.min && userLevel <= range.max) {
            const distance = Math.abs(userLevel - range.ideal);
            return Math.max(100 - (distance * 10), 60);
        }

        // Slightly too easy or hard
        if (userLevel === range.min - 1 || userLevel === range.max + 1) {
            return 40;
        }

        // Too easy or too hard
        return 20;
    },

    /**
     * Calculate completion likelihood score
     * @param {Object} user - User profile
     * @param {Object} content - Content item
     * @returns {number} Score (0-100)
     */
    calculateCompletionLikelihood(user, content) {
        const sessionLength = user.preferences?.sessionLength || '30min';
        const contentDuration = content.duration || content.readingTime || 30;

        // Parse session length
        const sessionMinutes = parseInt(sessionLength) || 30;

        // Convert content duration to minutes
        let contentMinutes = contentDuration;
        if (typeof contentDuration === 'string') {
            contentMinutes = parseInt(contentDuration) || 30;
        }

        // Ideal if content fits in session
        if (contentMinutes <= sessionMinutes) {
            return 100;
        }

        // Acceptable if slightly longer
        if (contentMinutes <= sessionMinutes * 1.5) {
            return 70;
        }

        // Too long for typical session
        if (contentMinutes <= sessionMinutes * 2) {
            return 40;
        }

        // Much too long
        return 20;
    },

    /**
     * Calculate theme match score
     * @param {Object} user - User profile
     * @param {Object} content - Content item
     * @returns {number} Score (0-100)
     */
    calculateThemeMatch(user, content) {
        const favoriteThemes = user.preferences?.favoriteThemes || [];
        const entertainmentPrefs = user.preferences?.entertainmentPreferences || [];
        const contentTheme = content.theme;

        if (!contentTheme && favoriteThemes.length === 0) {
            return 50; // Neutral if no theme preferences
        }

        if (!contentTheme) {
            return 40; // Slight penalty for unthemed content if user has theme preferences
        }

        // Direct theme match
        if (favoriteThemes.some(t => t.toLowerCase() === contentTheme.toLowerCase())) {
            return 100;
        }

        // Match based on entertainment preferences
        const themeMapping = {
            'Tech': ['matrix', 'star_wars'],
            'Creative': ['harry_potter', 'minimalist'],
            'Business': ['game_of_thrones', 'sherlock'],
            'Science': ['matrix', 'stranger_things'],
            'Movies': ['marvel', 'star_wars', 'harry_potter'],
            'Web Series': ['stranger_things', 'sherlock']
        };

        let matchScore = 0;
        entertainmentPrefs.forEach(pref => {
            const themes = themeMapping[pref] || [];
            if (themes.some(t => t === contentTheme.toLowerCase())) {
                matchScore = Math.max(matchScore, 70);
            }
        });

        return matchScore || 30;
    },

    /**
     * Get content similar to a given item
     * @param {Object} content - Reference content
     * @param {Array} allContent - All available content
     * @param {number} limit - Number of similar items
     * @returns {Array} Similar content
     */
    getSimilarContent(content, allContent, limit = 5) {
        const scored = allContent
            .filter(item => item.id !== content.id)
            .map(item => ({
                ...item,
                similarityScore: this.calculateSimilarity(content, item)
            }));

        return scored
            .sort((a, b) => b.similarityScore - a.similarityScore)
            .slice(0, limit);
    },

    /**
     * Calculate similarity between two content items
     * @param {Object} content1 - First content item
     * @param {Object} content2 - Second content item
     * @returns {number} Similarity score (0-100)
     */
    calculateSimilarity(content1, content2) {
        let score = 0;

        // Same category
        if (content1.category === content2.category) {
            score += 40;
        }

        // Same difficulty
        if (content1.difficulty === content2.difficulty) {
            score += 20;
        }

        // Same format
        if (content1.format === content2.format) {
            score += 20;
        }

        // Tag overlap
        const tags1 = content1.tags || [];
        const tags2 = content2.tags || [];
        const commonTags = tags1.filter(tag => tags2.includes(tag)).length;
        score += Math.min(commonTags * 5, 20);

        return Math.min(score, 100);
    },

    /**
     * Get trending content based on recent activity
     * @param {Array} allContent - All available content
     * @param {Array} recentActivity - Recent user activities
     * @param {number} limit - Number of trending items
     * @returns {Array} Trending content
     */
    getTrendingContent(allContent, recentActivity, limit = 10) {
        // Count views/completions per content
        const contentPopularity = {};

        recentActivity.forEach(activity => {
            if (activity.data?.contentId) {
                const id = activity.data.contentId;
                contentPopularity[id] = (contentPopularity[id] || 0) + 1;
            }
        });

        // Score content by popularity
        const scored = allContent.map(content => ({
            ...content,
            trendingScore: contentPopularity[content.id] || 0
        }));

        return scored
            .sort((a, b) => b.trendingScore - a.trendingScore)
            .slice(0, limit);
    },

    /**
     * Get personalized learning path
     * @param {Object} user - User profile
     * @param {Array} allContent - All available content
     * @param {string} goal - Learning goal
     * @returns {Array} Ordered learning path
     */
    getLearningPath(user, allContent, goal) {
        // Filter content relevant to goal
        const relevant = allContent.filter(content =>
            content.category?.toLowerCase().includes(goal.toLowerCase()) ||
            content.tags?.some(tag => tag.toLowerCase().includes(goal.toLowerCase())) ||
            content.title?.toLowerCase().includes(goal.toLowerCase())
        );

        // Sort by difficulty (beginner to advanced)
        const difficultyOrder = { 'beginner': 1, 'intermediate': 2, 'advanced': 3, 'expert': 4 };

        return relevant.sort((a, b) => {
            const orderA = difficultyOrder[a.difficulty?.toLowerCase()] || 1;
            const orderB = difficultyOrder[b.difficulty?.toLowerCase()] || 1;
            return orderA - orderB;
        });
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RecommendationEngine;
}
