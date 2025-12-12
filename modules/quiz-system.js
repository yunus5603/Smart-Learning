/**
 * Quiz System - Interactive quiz module with multiple question types
 */

const QuizSystem = {
    currentQuiz: null,
    currentQuestionIndex: 0,
    answers: [],
    startTime: null,
    questionStartTime: null,

    /**
     * Initialize a new quiz session
     * @param {Array} questions - Array of quiz questions
     * @param {Object} config - Quiz configuration
     */
    initializeQuiz(questions, config = {}) {
        this.currentQuiz = {
            id: config.id || DataModels.generateId(),
            title: config.title || 'Quiz',
            questions: questions,
            category: config.category || 'General',
            difficulty: config.difficulty || 'beginner',
            theme: config.theme || null,
            timeLimit: config.timeLimit || null, // Total time in seconds
            passingScore: config.passingScore || 70
        };

        this.currentQuestionIndex = 0;
        this.answers = [];
        this.startTime = Date.now();
        this.questionStartTime = Date.now();

        return this.currentQuiz;
    },

    /**
     * Get current question
     * @returns {Object} Current question
     */
    getCurrentQuestion() {
        if (!this.currentQuiz) return null;
        return this.currentQuiz.questions[this.currentQuestionIndex];
    },

    /**
     * Submit answer for current question
     * @param {*} answer - User's answer
     * @returns {Object} Answer result
     */
    submitAnswer(answer) {
        const question = this.getCurrentQuestion();
        if (!question) return null;

        const timeSpent = (Date.now() - this.questionStartTime) / 1000;
        const isCorrect = this.checkAnswer(question, answer);

        const answerRecord = {
            questionId: question.id,
            userAnswer: answer,
            correctAnswer: question.correctAnswer,
            isCorrect,
            timeSpent,
            timestamp: new Date().toISOString()
        };

        this.answers.push(answerRecord);

        // Move to next question
        this.currentQuestionIndex++;
        this.questionStartTime = Date.now();

        return {
            isCorrect,
            correctAnswer: question.correctAnswer,
            explanation: question.explanation,
            isLastQuestion: this.currentQuestionIndex >= this.currentQuiz.questions.length
        };
    },

    /**
     * Check if answer is correct
     * @param {Object} question - Question object
     * @param {*} answer - User's answer
     * @returns {boolean} Is correct
     */
    checkAnswer(question, answer) {
        switch (question.type) {
            case 'multiple_choice':
                return answer === question.correctAnswer;

            case 'true_false':
                return answer === question.correctAnswer;

            case 'fill_blank':
                // Case-insensitive comparison, trim whitespace
                return answer.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase();

            case 'drag_drop':
                // Check if arrays match (order matters)
                if (!Array.isArray(answer) || !Array.isArray(question.correctAnswer)) {
                    return false;
                }
                return JSON.stringify(answer) === JSON.stringify(question.correctAnswer);

            default:
                return false;
        }
    },

    /**
     * Get quiz results
     * @returns {Object} Quiz results
     */
    getResults() {
        if (!this.currentQuiz) return null;

        const totalQuestions = this.currentQuiz.questions.length;
        const correctAnswers = this.answers.filter(a => a.isCorrect).length;
        const score = (correctAnswers / totalQuestions) * 100;
        const totalTime = (Date.now() - this.startTime) / 1000;
        const averageTimePerQuestion = totalTime / totalQuestions;

        const passed = score >= this.currentQuiz.passingScore;

        // Calculate XP
        const xpParams = {
            difficulty: this.currentQuiz.difficulty,
            accuracy: score,
            timeSpent: totalTime,
            expectedTime: totalQuestions * 60, // 1 minute per question
            firstTime: true // This would be checked against user history
        };

        const xpEarned = XPCalculator.calculateXP('QUIZ_COMPLETE', xpParams);

        return {
            quizId: this.currentQuiz.id,
            title: this.currentQuiz.title,
            category: this.currentQuiz.category,
            difficulty: this.currentQuiz.difficulty,
            totalQuestions,
            correctAnswers,
            incorrectAnswers: totalQuestions - correctAnswers,
            score: Math.round(score),
            passed,
            totalTime: Math.round(totalTime),
            averageTimePerQuestion: Math.round(averageTimePerQuestion),
            xpEarned,
            answers: this.answers,
            completedAt: new Date().toISOString()
        };
    },

    /**
     * Get quiz progress
     * @returns {Object} Progress info
     */
    getProgress() {
        if (!this.currentQuiz) return null;

        return {
            currentQuestion: this.currentQuestionIndex + 1,
            totalQuestions: this.currentQuiz.questions.length,
            progressPercent: ((this.currentQuestionIndex / this.currentQuiz.questions.length) * 100).toFixed(1),
            answeredQuestions: this.answers.length,
            correctSoFar: this.answers.filter(a => a.isCorrect).length
        };
    },

    /**
     * Get hint for current question
     * @param {number} hintIndex - Hint index (0-based)
     * @returns {string} Hint text
     */
    getHint(hintIndex = 0) {
        const question = this.getCurrentQuestion();
        if (!question || !question.hints) return null;

        return question.hints[hintIndex] || null;
    },

    /**
     * Skip current question
     * @returns {Object} Skip result
     */
    skipQuestion() {
        const question = this.getCurrentQuestion();
        if (!question) return null;

        const answerRecord = {
            questionId: question.id,
            userAnswer: null,
            correctAnswer: question.correctAnswer,
            isCorrect: false,
            timeSpent: (Date.now() - this.questionStartTime) / 1000,
            skipped: true,
            timestamp: new Date().toISOString()
        };

        this.answers.push(answerRecord);
        this.currentQuestionIndex++;
        this.questionStartTime = Date.now();

        return {
            isLastQuestion: this.currentQuestionIndex >= this.currentQuiz.questions.length
        };
    },

    /**
     * Reset quiz
     */
    reset() {
        if (this.currentQuiz) {
            this.currentQuestionIndex = 0;
            this.answers = [];
            this.startTime = Date.now();
            this.questionStartTime = Date.now();
        }
    },

    /**
     * End quiz early
     * @returns {Object} Partial results
     */
    endQuiz() {
        // Mark remaining questions as unanswered
        while (this.currentQuestionIndex < this.currentQuiz.questions.length) {
            this.skipQuestion();
        }

        return this.getResults();
    },

    /**
     * Save quiz results to storage
     * @param {Object} results - Quiz results
     */
    saveResults(results) {
        const history = StorageManager.get(StorageManager.KEYS.QUIZ_HISTORY, []);
        history.push(results);

        // Keep only last 100 quiz results
        if (history.length > 100) {
            history.shift();
        }

        StorageManager.set(StorageManager.KEYS.QUIZ_HISTORY, history);

        // Track analytics
        AnalyticsTracker.trackEvent('QUIZ_COMPLETED', {
            quizId: results.quizId,
            category: results.category,
            difficulty: results.difficulty,
            score: results.score,
            passed: results.passed,
            duration: results.totalTime,
            xpEarned: results.xpEarned
        });
    },

    /**
     * Get quiz history
     * @param {number} limit - Number of results to return
     * @returns {Array} Quiz history
     */
    getHistory(limit = 10) {
        const history = StorageManager.get(StorageManager.KEYS.QUIZ_HISTORY, []);
        return history.slice(-limit).reverse();
    },

    /**
     * Get quiz statistics
     * @param {string} category - Optional category filter
     * @returns {Object} Statistics
     */
    getStatistics(category = null) {
        const history = StorageManager.get(StorageManager.KEYS.QUIZ_HISTORY, []);
        const filtered = category
            ? history.filter(q => q.category === category)
            : history;

        if (filtered.length === 0) {
            return {
                totalQuizzes: 0,
                averageScore: 0,
                passRate: 0,
                totalTime: 0,
                totalXP: 0
            };
        }

        const totalQuizzes = filtered.length;
        const totalScore = filtered.reduce((sum, q) => sum + q.score, 0);
        const passedQuizzes = filtered.filter(q => q.passed).length;
        const totalTime = filtered.reduce((sum, q) => sum + q.totalTime, 0);
        const totalXP = filtered.reduce((sum, q) => sum + q.xpEarned, 0);

        return {
            totalQuizzes,
            averageScore: (totalScore / totalQuizzes).toFixed(1),
            passRate: ((passedQuizzes / totalQuizzes) * 100).toFixed(1),
            totalTime,
            totalXP,
            bestScore: Math.max(...filtered.map(q => q.score)),
            recentTrend: this.calculateTrend(filtered)
        };
    },

    /**
     * Calculate performance trend
     * @param {Array} history - Quiz history
     * @returns {string} Trend (improving, declining, stable)
     */
    calculateTrend(history) {
        if (history.length < 5) return 'insufficient_data';

        const midpoint = Math.floor(history.length / 2);
        const firstHalf = history.slice(0, midpoint);
        const secondHalf = history.slice(midpoint);

        const firstAvg = firstHalf.reduce((sum, q) => sum + q.score, 0) / firstHalf.length;
        const secondAvg = secondHalf.reduce((sum, q) => sum + q.score, 0) / secondHalf.length;

        const difference = secondAvg - firstAvg;

        if (difference > 5) return 'improving';
        if (difference < -5) return 'declining';
        return 'stable';
    },

    /**
     * Generate practice quiz based on weak areas
     * @param {Array} allQuestions - All available questions
     * @param {number} count - Number of questions
     * @returns {Array} Practice questions
     */
    generatePracticeQuiz(allQuestions, count = 10) {
        const history = this.getHistory(20);
        const weakCategories = new Set();
        const weakDifficulties = new Set();

        // Identify weak areas
        history.forEach(quiz => {
            if (quiz.score < 70) {
                weakCategories.add(quiz.category);
                weakDifficulties.add(quiz.difficulty);
            }
        });

        // Filter questions for weak areas
        let practiceQuestions = allQuestions.filter(q =>
            weakCategories.has(q.category) || weakDifficulties.has(q.difficulty)
        );

        // If not enough, use all questions
        if (practiceQuestions.length < count) {
            practiceQuestions = allQuestions;
        }

        // Shuffle and select
        return this.shuffleArray(practiceQuestions).slice(0, count);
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
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuizSystem;
}
