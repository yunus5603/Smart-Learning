/**
 * Flashcard System - Spaced repetition flashcard module
 */

const FlashcardSystem = {
    currentDeck: null,
    currentSession: null,
    sessionCards: [],
    currentCardIndex: 0,
    sessionStartTime: null,

    /**
     * Load a flashcard deck
     * @param {Object} deck - Deck object
     * @param {Array} cards - Array of flashcards
     * @returns {Object} Loaded deck info
     */
    loadDeck(deck, cards) {
        this.currentDeck = {
            ...deck,
            cards: cards
        };

        return {
            deckId: deck.id,
            name: deck.name,
            totalCards: cards.length,
            category: deck.category,
            difficulty: deck.difficulty
        };
    },

    /**
     * Start a study session
     * @param {number} sessionSize - Number of cards to study
     * @returns {Object} Session info
     */
    startSession(sessionSize = 20) {
        if (!this.currentDeck) {
            throw new Error('No deck loaded');
        }

        // Get card progress from storage
        const allProgress = StorageManager.get(StorageManager.KEYS.FLASHCARD_PROGRESS, {});
        const deckProgress = allProgress[this.currentDeck.id] || {};

        // Initialize progress for new cards
        const cardProgress = this.currentDeck.cards.map(card => {
            if (deckProgress[card.id]) {
                return deckProgress[card.id];
            }
            return SpacedRepetition.initializeCard(card.id);
        });

        // Get recommended study session
        this.sessionCards = SpacedRepetition.getStudySession(cardProgress, sessionSize);
        this.currentCardIndex = 0;
        this.sessionStartTime = Date.now();

        this.currentSession = {
            deckId: this.currentDeck.id,
            sessionSize: this.sessionCards.length,
            startTime: this.sessionStartTime,
            cardsReviewed: 0,
            cardsRemaining: this.sessionCards.length
        };

        return this.currentSession;
    },

    /**
     * Get current card
     * @returns {Object} Current flashcard with progress
     */
    getCurrentCard() {
        if (!this.sessionCards || this.currentCardIndex >= this.sessionCards.length) {
            return null;
        }

        const cardProgress = this.sessionCards[this.currentCardIndex];
        const card = this.currentDeck.cards.find(c => c.id === cardProgress.cardId);

        return {
            ...card,
            progress: cardProgress,
            cardNumber: this.currentCardIndex + 1,
            totalCards: this.sessionCards.length
        };
    },

    /**
     * Rate current card and move to next
     * @param {string} confidence - Confidence rating (easy, medium, hard)
     * @returns {Object} Rating result
     */
    rateCard(confidence) {
        if (!this.sessionCards || this.currentCardIndex >= this.sessionCards.length) {
            return null;
        }

        const cardProgress = this.sessionCards[this.currentCardIndex];

        // Update card progress using spaced repetition algorithm
        const updatedProgress = SpacedRepetition.updateCardProgress(cardProgress, confidence);

        // Save to storage
        this.saveCardProgress(updatedProgress);

        // Track analytics
        AnalyticsTracker.trackEvent('FLASHCARD_REVIEWED', {
            deckId: this.currentDeck.id,
            cardId: cardProgress.cardId,
            confidence,
            box: updatedProgress.box,
            reviewCount: updatedProgress.reviewCount
        });

        // Move to next card
        this.currentCardIndex++;
        this.currentSession.cardsReviewed++;
        this.currentSession.cardsRemaining--;

        const isLastCard = this.currentCardIndex >= this.sessionCards.length;

        return {
            confidence,
            nextReview: updatedProgress.nextReview,
            box: updatedProgress.box,
            isLastCard,
            progress: {
                reviewed: this.currentSession.cardsReviewed,
                remaining: this.currentSession.cardsRemaining
            }
        };
    },

    /**
     * Save card progress to storage
     * @param {Object} cardProgress - Card progress object
     */
    saveCardProgress(cardProgress) {
        const allProgress = StorageManager.get(StorageManager.KEYS.FLASHCARD_PROGRESS, {});

        if (!allProgress[this.currentDeck.id]) {
            allProgress[this.currentDeck.id] = {};
        }

        allProgress[this.currentDeck.id][cardProgress.cardId] = cardProgress;
        StorageManager.set(StorageManager.KEYS.FLASHCARD_PROGRESS, allProgress);
    },

    /**
     * Get session results
     * @returns {Object} Session results
     */
    getSessionResults() {
        if (!this.currentSession) return null;

        const duration = (Date.now() - this.sessionStartTime) / 1000;
        const cardsReviewed = this.currentSession.cardsReviewed;

        // Calculate XP
        const xpParams = {
            difficulty: this.currentDeck.difficulty,
            firstTime: false
        };

        const xpEarned = XPCalculator.calculateXP('FLASHCARD_DECK_COMPLETE', xpParams);

        return {
            deckId: this.currentDeck.id,
            deckName: this.currentDeck.name,
            cardsReviewed,
            duration: Math.round(duration),
            averageTimePerCard: Math.round(duration / cardsReviewed),
            xpEarned,
            completedAt: new Date().toISOString()
        };
    },

    /**
     * Get deck statistics
     * @param {string} deckId - Deck ID
     * @returns {Object} Deck statistics
     */
    getDeckStatistics(deckId) {
        const allProgress = StorageManager.get(StorageManager.KEYS.FLASHCARD_PROGRESS, {});
        const deckProgress = allProgress[deckId] || {};

        const cardProgressArray = Object.values(deckProgress);

        if (cardProgressArray.length === 0) {
            return {
                total: 0,
                new: 0,
                learning: 0,
                reviewing: 0,
                mastered: 0,
                dueToday: 0
            };
        }

        return SpacedRepetition.getDeckStatistics(cardProgressArray);
    },

    /**
     * Get all decks with statistics
     * @param {Array} allDecks - All available decks
     * @returns {Array} Decks with statistics
     */
    getDecksWithStats(allDecks) {
        return allDecks.map(deck => ({
            ...deck,
            stats: this.getDeckStatistics(deck.id)
        }));
    },

    /**
     * Reset deck progress
     * @param {string} deckId - Deck ID
     */
    resetDeck(deckId) {
        const allProgress = StorageManager.get(StorageManager.KEYS.FLASHCARD_PROGRESS, {});
        delete allProgress[deckId];
        StorageManager.set(StorageManager.KEYS.FLASHCARD_PROGRESS, allProgress);
    },

    /**
     * Create custom deck
     * @param {Object} deckData - Deck data
     * @returns {Object} Created deck
     */
    createCustomDeck(deckData) {
        const deck = DataModels.createFlashcardDeck({
            ...deckData,
            createdBy: 'user'
        });

        // Save to storage (in a real app, this would go to a database)
        const customDecks = StorageManager.get('smartlearn_custom_decks', []);
        customDecks.push(deck);
        StorageManager.set('smartlearn_custom_decks', customDecks);

        return deck;
    },

    /**
     * Add card to deck
     * @param {string} deckId - Deck ID
     * @param {Object} cardData - Card data
     * @returns {Object} Created card
     */
    addCardToDeck(deckId, cardData) {
        const card = DataModels.createFlashcard({
            ...cardData,
            deckId
        });

        // Save to storage
        const customCards = StorageManager.get('smartlearn_custom_cards', {});
        if (!customCards[deckId]) {
            customCards[deckId] = [];
        }
        customCards[deckId].push(card);
        StorageManager.set('smartlearn_custom_cards', customCards);

        return card;
    },

    /**
     * Get cards due for review today
     * @param {Array} allDecks - All available decks
     * @returns {Object} Due cards by deck
     */
    getDueCardsToday(allDecks) {
        const allProgress = StorageManager.get(StorageManager.KEYS.FLASHCARD_PROGRESS, {});
        const dueByDeck = {};

        allDecks.forEach(deck => {
            const deckProgress = allProgress[deck.id] || {};
            const cardProgressArray = Object.values(deckProgress);
            const dueCards = SpacedRepetition.getDueCards(cardProgressArray);

            if (dueCards.length > 0) {
                dueByDeck[deck.id] = {
                    deckName: deck.name,
                    dueCount: dueCards.length,
                    cards: dueCards
                };
            }
        });

        return dueByDeck;
    },

    /**
     * Export deck for sharing
     * @param {string} deckId - Deck ID
     * @returns {Object} Exportable deck data
     */
    exportDeck(deckId) {
        const customDecks = StorageManager.get('smartlearn_custom_decks', []);
        const deck = customDecks.find(d => d.id === deckId);

        if (!deck) return null;

        const customCards = StorageManager.get('smartlearn_custom_cards', {});
        const cards = customCards[deckId] || [];

        return {
            deck,
            cards,
            exportedAt: new Date().toISOString(),
            version: '1.0'
        };
    },

    /**
     * Import deck from export
     * @param {Object} exportData - Exported deck data
     * @returns {Object} Imported deck
     */
    importDeck(exportData) {
        const { deck, cards } = exportData;

        // Save deck
        const customDecks = StorageManager.get('smartlearn_custom_decks', []);
        customDecks.push(deck);
        StorageManager.set('smartlearn_custom_decks', customDecks);

        // Save cards
        const customCards = StorageManager.get('smartlearn_custom_cards', {});
        customCards[deck.id] = cards;
        StorageManager.set('smartlearn_custom_cards', customCards);

        return deck;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FlashcardSystem;
}
