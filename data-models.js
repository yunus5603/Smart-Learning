/**
 * Data Models - Core data structures for all learning content
 */

const DataModels = {
    /**
     * Create a new quiz question
     */
    createQuizQuestion(data) {
        return {
            id: data.id || this.generateId(),
            type: data.type || 'multiple_choice', // multiple_choice, true_false, fill_blank, drag_drop
            question: data.question,
            options: data.options || [],
            correctAnswer: data.correctAnswer,
            explanation: data.explanation || '',
            category: data.category,
            difficulty: data.difficulty || 'beginner',
            tags: data.tags || [],
            points: data.points || 10,
            timeLimit: data.timeLimit || null, // seconds
            hints: data.hints || [],
            theme: data.theme || null, // Entertainment theme
            createdAt: new Date().toISOString()
        };
    },

    /**
     * Create a flashcard
     */
    createFlashcard(data) {
        return {
            id: data.id || this.generateId(),
            deckId: data.deckId,
            front: data.front,
            back: data.back,
            frontImage: data.frontImage || null,
            backImage: data.backImage || null,
            audioUrl: data.audioUrl || null,
            tags: data.tags || [],
            difficulty: data.difficulty || 'beginner',
            category: data.category,
            theme: data.theme || null,
            createdAt: new Date().toISOString()
        };
    },

    /**
     * Create a flashcard deck
     */
    createFlashcardDeck(data) {
        return {
            id: data.id || this.generateId(),
            name: data.name,
            description: data.description || '',
            category: data.category,
            difficulty: data.difficulty || 'beginner',
            cardCount: data.cardCount || 0,
            theme: data.theme || null,
            isPublic: data.isPublic || false,
            createdBy: data.createdBy || 'system',
            createdAt: new Date().toISOString()
        };
    },

    /**
     * Create a code challenge
     */
    createCodeChallenge(data) {
        return {
            id: data.id || this.generateId(),
            title: data.title,
            description: data.description,
            difficulty: data.difficulty || 'beginner',
            language: data.language || 'javascript',
            category: data.category,
            starterCode: data.starterCode || '',
            solution: data.solution || '',
            testCases: data.testCases || [],
            hints: data.hints || [],
            timeLimit: data.timeLimit || null,
            theme: data.theme || null,
            tags: data.tags || [],
            createdAt: new Date().toISOString()
        };
    },

    /**
     * Create a game challenge
     */
    createGameChallenge(data) {
        return {
            id: data.id || this.generateId(),
            gameType: data.gameType, // code_battle, memory_match, typing_challenge, puzzle_quest
            title: data.title,
            description: data.description,
            difficulty: data.difficulty || 'beginner',
            category: data.category,
            config: data.config || {}, // Game-specific configuration
            timeLimit: data.timeLimit || null,
            theme: data.theme || null,
            tags: data.tags || [],
            createdAt: new Date().toISOString()
        };
    },

    /**
     * Create a riddle
     */
    createRiddle(data) {
        return {
            id: data.id || this.generateId(),
            question: data.question,
            answer: data.answer,
            hints: data.hints || [],
            category: data.category, // logic, coding, math, pattern
            difficulty: data.difficulty || 'beginner',
            explanation: data.explanation || '',
            theme: data.theme || null,
            tags: data.tags || [],
            isDailyRiddle: data.isDailyRiddle || false,
            createdAt: new Date().toISOString()
        };
    },

    /**
     * Create a video resource
     */
    createVideoResource(data) {
        return {
            id: data.id || this.generateId(),
            title: data.title,
            description: data.description || '',
            youtubeId: data.youtubeId,
            duration: data.duration, // seconds
            category: data.category,
            difficulty: data.difficulty || 'beginner',
            tags: data.tags || [],
            thumbnailUrl: data.thumbnailUrl || '',
            channelName: data.channelName || '',
            theme: data.theme || null,
            createdAt: new Date().toISOString()
        };
    },

    /**
     * Create a blog article
     */
    createBlogArticle(data) {
        return {
            id: data.id || this.generateId(),
            title: data.title,
            content: data.content,
            excerpt: data.excerpt || '',
            author: data.author || 'SmartLearn',
            category: data.category,
            difficulty: data.difficulty || 'beginner',
            readingTime: data.readingTime || 5, // minutes
            tags: data.tags || [],
            imageUrl: data.imageUrl || '',
            theme: data.theme || null,
            createdAt: new Date().toISOString()
        };
    },

    /**
     * Create user progress entry
     */
    createUserProgress(data) {
        return {
            userId: data.userId,
            contentId: data.contentId,
            contentType: data.contentType, // quiz, flashcard, code, game, video, riddle, blog
            status: data.status || 'not_started', // not_started, in_progress, completed
            progress: data.progress || 0, // 0-100
            score: data.score || null,
            timeSpent: data.timeSpent || 0, // seconds
            attempts: data.attempts || 0,
            lastAccessed: new Date().toISOString(),
            completedAt: data.completedAt || null,
            xpEarned: data.xpEarned || 0,
            metadata: data.metadata || {} // Content-specific data
        };
    },

    /**
     * Create an achievement
     */
    createAchievement(data) {
        return {
            id: data.id || this.generateId(),
            name: data.name,
            description: data.description,
            icon: data.icon || '🏆',
            category: data.category, // milestone, streak, format, performance, hidden
            requirement: data.requirement,
            xpReward: data.xpReward || 0,
            rarity: data.rarity || 'common', // common, rare, epic, legendary
            isHidden: data.isHidden || false,
            theme: data.theme || null,
            createdAt: new Date().toISOString()
        };
    },

    /**
     * Create user achievement progress
     */
    createUserAchievement(data) {
        return {
            userId: data.userId,
            achievementId: data.achievementId,
            progress: data.progress || 0, // 0-100
            unlocked: data.unlocked || false,
            unlockedAt: data.unlockedAt || null,
            currentValue: data.currentValue || 0,
            targetValue: data.targetValue || 100
        };
    },

    /**
     * Create user profile
     */
    createUserProfile(data) {
        return {
            id: data.id || this.generateId(),
            name: data.name,
            email: data.email,
            avatar: data.avatar || null,
            level: data.level || 1,
            totalXP: data.totalXP || 0,
            streak: data.streak || 0,
            lastLoginDate: new Date().toISOString(),
            createdAt: data.createdAt || new Date().toISOString(),
            preferences: data.preferences || this.createUserPreferences({}),
            stats: data.stats || this.createUserStats({})
        };
    },

    /**
     * Create user preferences
     */
    createUserPreferences(data) {
        return {
            interests: data.interests || [],
            learningStyle: data.learningStyle || 'visual', // visual, auditory, kinesthetic
            preferredFormats: data.preferredFormats || [],
            sessionLength: data.sessionLength || '30min',
            entertainmentPreferences: data.entertainmentPreferences || [],
            favoriteThemes: data.favoriteThemes || [],
            goals: data.goals || '',
            notifications: data.notifications || {
                email: true,
                push: true,
                dailyReminder: true
            }
        };
    },

    /**
     * Create user statistics
     */
    createUserStats(data) {
        return {
            coursesCompleted: data.coursesCompleted || 0,
            quizzesTaken: data.quizzesTaken || 0,
            averageQuizScore: data.averageQuizScore || 0,
            flashcardsReviewed: data.flashcardsReviewed || 0,
            gamesPlayed: data.gamesPlayed || 0,
            codeChallengesCompleted: data.codeChallengesCompleted || 0,
            videosWatched: data.videosWatched || 0,
            riddlesSolved: data.riddlesSolved || 0,
            blogsRead: data.blogsRead || 0,
            totalTimeSpent: data.totalTimeSpent || 0, // seconds
            longestStreak: data.longestStreak || 0,
            achievementsUnlocked: data.achievementsUnlocked || 0
        };
    },

    /**
     * Generate unique ID
     */
    generateId() {
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    },

    /**
     * Validate quiz question
     */
    validateQuizQuestion(question) {
        if (!question.question || !question.correctAnswer) {
            return { valid: false, error: 'Question and correct answer are required' };
        }
        if (question.type === 'multiple_choice' && (!question.options || question.options.length < 2)) {
            return { valid: false, error: 'Multiple choice questions need at least 2 options' };
        }
        return { valid: true };
    },

    /**
     * Validate flashcard
     */
    validateFlashcard(card) {
        if (!card.front || !card.back) {
            return { valid: false, error: 'Front and back content are required' };
        }
        return { valid: true };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DataModels;
}
