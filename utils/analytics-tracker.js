/**
 * Analytics Tracker - User behavior and learning analytics
 * Tracks user interactions, learning patterns, and engagement metrics
 */

const AnalyticsTracker = {
    /**
     * Track an event
     * @param {string} eventType - Type of event
     * @param {Object} eventData - Event data
     */
    trackEvent(eventType, eventData = {}) {
        const event = {
            type: eventType,
            timestamp: new Date().toISOString(),
            data: eventData
        };

        // Get existing events
        const events = this.getEvents();
        events.push(event);

        // Keep only last 1000 events to manage storage
        if (events.length > 1000) {
            events.shift();
        }

        // Save to storage
        try {
            localStorage.setItem('smartlearn_analytics_events', JSON.stringify(events));
        } catch (error) {
            console.error('Error saving analytics event:', error);
        }

        // Log for debugging
        console.log(`[Analytics] ${eventType}:`, eventData);
    },

    /**
     * Get all tracked events
     * @returns {Array} Array of events
     */
    getEvents() {
        try {
            const data = localStorage.getItem('smartlearn_analytics_events');
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error reading analytics events:', error);
            return [];
        }
    },

    /**
     * Get events by type
     * @param {string} eventType - Type of event to filter
     * @param {number} limit - Maximum number of events to return
     * @returns {Array} Filtered events
     */
    getEventsByType(eventType, limit = null) {
        const events = this.getEvents().filter(e => e.type === eventType);
        return limit ? events.slice(-limit) : events;
    },

    /**
     * Get events in date range
     * @param {Date} startDate - Start date
     * @param {Date} endDate - End date
     * @returns {Array} Events in range
     */
    getEventsByDateRange(startDate, endDate) {
        return this.getEvents().filter(event => {
            const eventDate = new Date(event.timestamp);
            return eventDate >= startDate && eventDate <= endDate;
        });
    },

    /**
     * Get learning time statistics
     * @param {number} days - Number of days to analyze
     * @returns {Object} Time statistics
     */
    getLearningTimeStats(days = 7) {
        const now = new Date();
        const startDate = new Date(now);
        startDate.setDate(startDate.getDate() - days);

        const events = this.getEventsByDateRange(startDate, now);
        const dailyTime = {};

        // Initialize days
        for (let i = 0; i < days; i++) {
            const date = new Date(startDate);
            date.setDate(date.getDate() + i);
            const dateKey = date.toISOString().split('T')[0];
            dailyTime[dateKey] = 0;
        }

        // Calculate time spent
        events.forEach(event => {
            if (event.data.duration) {
                const dateKey = event.timestamp.split('T')[0];
                if (dailyTime[dateKey] !== undefined) {
                    dailyTime[dateKey] += event.data.duration;
                }
            }
        });

        return {
            dailyTime,
            totalTime: Object.values(dailyTime).reduce((sum, time) => sum + time, 0),
            averageTime: Object.values(dailyTime).reduce((sum, time) => sum + time, 0) / days,
            daysActive: Object.values(dailyTime).filter(time => time > 0).length
        };
    },

    /**
     * Get format preference statistics
     * @returns {Object} Format usage statistics
     */
    getFormatPreferences() {
        const events = this.getEvents();
        const formats = {};

        events.forEach(event => {
            if (event.data.format) {
                formats[event.data.format] = (formats[event.data.format] || 0) + 1;
            }
        });

        const total = Object.values(formats).reduce((sum, count) => sum + count, 0);
        const preferences = {};

        Object.entries(formats).forEach(([format, count]) => {
            preferences[format] = {
                count,
                percentage: ((count / total) * 100).toFixed(1)
            };
        });

        return preferences;
    },

    /**
     * Get completion rate statistics
     * @returns {Object} Completion statistics
     */
    getCompletionStats() {
        const events = this.getEvents();
        const started = events.filter(e => e.type === 'CONTENT_STARTED').length;
        const completed = events.filter(e => e.type === 'CONTENT_COMPLETED').length;

        return {
            started,
            completed,
            completionRate: started > 0 ? ((completed / started) * 100).toFixed(1) : 0
        };
    },

    /**
     * Get performance trends
     * @param {string} category - Content category
     * @returns {Object} Performance trends
     */
    getPerformanceTrends(category = null) {
        const quizEvents = this.getEventsByType('QUIZ_COMPLETED');
        const filtered = category
            ? quizEvents.filter(e => e.data.category === category)
            : quizEvents;

        if (filtered.length === 0) {
            return { trend: 'no_data', averageScore: 0, improvement: 0 };
        }

        const scores = filtered.map(e => e.data.score || 0);
        const averageScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;

        // Calculate trend (compare first half vs second half)
        const midpoint = Math.floor(scores.length / 2);
        const firstHalf = scores.slice(0, midpoint);
        const secondHalf = scores.slice(midpoint);

        const firstAvg = firstHalf.reduce((sum, s) => sum + s, 0) / firstHalf.length;
        const secondAvg = secondHalf.reduce((sum, s) => sum + s, 0) / secondHalf.length;
        const improvement = secondAvg - firstAvg;

        return {
            trend: improvement > 5 ? 'improving' : improvement < -5 ? 'declining' : 'stable',
            averageScore: averageScore.toFixed(1),
            improvement: improvement.toFixed(1),
            totalQuizzes: filtered.length
        };
    },

    /**
     * Get engagement score
     * @returns {number} Engagement score (0-100)
     */
    getEngagementScore() {
        const timeStats = this.getLearningTimeStats(7);
        const completionStats = this.getCompletionStats();
        const events = this.getEvents();

        // Factors for engagement score
        const factors = {
            consistency: (timeStats.daysActive / 7) * 30, // 30 points max
            timeSpent: Math.min((timeStats.totalTime / 3600) * 10, 30), // 30 points max (1 hour = 10 points)
            completion: (parseFloat(completionStats.completionRate) / 100) * 20, // 20 points max
            variety: Math.min(Object.keys(this.getFormatPreferences()).length * 4, 20) // 20 points max
        };

        const score = Object.values(factors).reduce((sum, val) => sum + val, 0);
        return Math.min(Math.round(score), 100);
    },

    /**
     * Clear old analytics data
     * @param {number} daysToKeep - Number of days of data to keep
     */
    clearOldData(daysToKeep = 30) {
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

        const events = this.getEvents().filter(event => {
            return new Date(event.timestamp) >= cutoffDate;
        });

        try {
            localStorage.setItem('smartlearn_analytics_events', JSON.stringify(events));
            console.log(`Cleared analytics data older than ${daysToKeep} days`);
        } catch (error) {
            console.error('Error clearing old analytics data:', error);
        }
    },

    /**
     * Export analytics data
     * @returns {Object} Analytics summary
     */
    exportAnalytics() {
        return {
            events: this.getEvents(),
            timeStats: this.getLearningTimeStats(30),
            formatPreferences: this.getFormatPreferences(),
            completionStats: this.getCompletionStats(),
            engagementScore: this.getEngagementScore(),
            exportedAt: new Date().toISOString()
        };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnalyticsTracker;
}
