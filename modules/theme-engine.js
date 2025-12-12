/**
 * Theme Engine - Entertainment-based content theming
 * Adapts learning content presentation to match user's favorite entertainment
 */

const ThemeEngine = {
    // Available themes based on popular entertainment
    THEMES: {
        MATRIX: {
            id: 'matrix',
            name: 'The Matrix',
            category: 'tech',
            colors: {
                primary: '#00ff41',
                secondary: '#003b00',
                accent: '#00ff41',
                background: '#0d0208',
                text: '#00ff41'
            },
            fonts: {
                primary: 'Courier New, monospace',
                heading: 'Orbitron, sans-serif'
            },
            vocabulary: {
                welcome: 'Wake up, {name}...',
                start: 'Take the Red Pill',
                complete: 'You\'ve Unplugged',
                level: 'Awakening Level',
                points: 'Reality Points',
                streak: 'Glitch Streak',
                achievement: 'System Breach'
            },
            narrativeStyle: 'tech-mystery',
            iconSet: 'digital'
        },

        STRANGER_THINGS: {
            id: 'stranger_things',
            name: 'Stranger Things',
            category: 'mystery',
            colors: {
                primary: '#ff0000',
                secondary: '#1a1a1a',
                accent: '#ffd700',
                background: '#0a0a0a',
                text: '#ffffff'
            },
            fonts: {
                primary: 'Benguiat, serif',
                heading: 'Benguiat Bold, serif'
            },
            vocabulary: {
                welcome: 'Welcome to the Upside Down, {name}',
                start: 'Enter the Portal',
                complete: 'Escaped the Upside Down',
                level: 'Dimension Level',
                points: 'Mind Flayer Points',
                streak: 'Hawkins Streak',
                achievement: 'Demogorgon Defeated'
            },
            narrativeStyle: 'mystery-adventure',
            iconSet: 'retro'
        },

        MARVEL: {
            id: 'marvel',
            name: 'Marvel Universe',
            category: 'superhero',
            colors: {
                primary: '#e23636',
                secondary: '#0d47a1',
                accent: '#ffd700',
                background: '#1a1a2e',
                text: '#ffffff'
            },
            fonts: {
                primary: 'Roboto, sans-serif',
                heading: 'Bangers, cursive'
            },
            vocabulary: {
                welcome: 'Assemble, {name}!',
                start: 'Begin Mission',
                complete: 'Mission Accomplished',
                level: 'Hero Level',
                points: 'Hero Points',
                streak: 'Victory Streak',
                achievement: 'Achievement Unlocked'
            },
            narrativeStyle: 'heroic-journey',
            iconSet: 'comic'
        },

        GAME_OF_THRONES: {
            id: 'game_of_thrones',
            name: 'Game of Thrones',
            category: 'fantasy',
            colors: {
                primary: '#8b0000',
                secondary: '#2c1810',
                accent: '#d4af37',
                background: '#1a1410',
                text: '#f5f5dc'
            },
            fonts: {
                primary: 'Cinzel, serif',
                heading: 'Cinzel Decorative, serif'
            },
            vocabulary: {
                welcome: 'Welcome to Westeros, {name}',
                start: 'Claim the Throne',
                complete: 'Victory is Yours',
                level: 'House Level',
                points: 'Kingdom Points',
                streak: 'Reign Streak',
                achievement: 'Crown Earned'
            },
            narrativeStyle: 'epic-fantasy',
            iconSet: 'medieval'
        },

        HARRY_POTTER: {
            id: 'harry_potter',
            name: 'Harry Potter',
            category: 'magic',
            colors: {
                primary: '#740001',
                secondary: '#ae0001',
                accent: '#eeba30',
                background: '#1a1a1a',
                text: '#f0e68c'
            },
            fonts: {
                primary: 'Garamond, serif',
                heading: 'Lumos, serif'
            },
            vocabulary: {
                welcome: 'Welcome to Hogwarts, {name}',
                start: 'Cast the Spell',
                complete: 'Spell Mastered',
                level: 'Wizard Level',
                points: 'House Points',
                streak: 'Magic Streak',
                achievement: 'Badge Earned'
            },
            narrativeStyle: 'magical-adventure',
            iconSet: 'magical'
        },

        STAR_WARS: {
            id: 'star_wars',
            name: 'Star Wars',
            category: 'scifi',
            colors: {
                primary: '#ffe81f',
                secondary: '#000000',
                accent: '#4bd5ee',
                background: '#000000',
                text: '#ffe81f'
            },
            fonts: {
                primary: 'Roboto, sans-serif',
                heading: 'Star Jedi, sans-serif'
            },
            vocabulary: {
                welcome: 'May the Force be with you, {name}',
                start: 'Begin Training',
                complete: 'Mission Complete',
                level: 'Jedi Level',
                points: 'Force Points',
                streak: 'Force Streak',
                achievement: 'Medal of Honor'
            },
            narrativeStyle: 'space-opera',
            iconSet: 'futuristic'
        },

        SHERLOCK: {
            id: 'sherlock',
            name: 'Sherlock Holmes',
            category: 'detective',
            colors: {
                primary: '#2c3e50',
                secondary: '#34495e',
                accent: '#e67e22',
                background: '#1a1a1a',
                text: '#ecf0f1'
            },
            fonts: {
                primary: 'Crimson Text, serif',
                heading: 'Playfair Display, serif'
            },
            vocabulary: {
                welcome: 'Elementary, {name}',
                start: 'Investigate',
                complete: 'Case Solved',
                level: 'Detective Level',
                points: 'Deduction Points',
                streak: 'Investigation Streak',
                achievement: 'Mystery Solved'
            },
            narrativeStyle: 'detective-mystery',
            iconSet: 'vintage'
        },

        MINIMALIST: {
            id: 'minimalist',
            name: 'Clean & Simple',
            category: 'neutral',
            colors: {
                primary: '#2196F3',
                secondary: '#FFC107',
                accent: '#4CAF50',
                background: '#ffffff',
                text: '#333333'
            },
            fonts: {
                primary: 'Inter, sans-serif',
                heading: 'Inter, sans-serif'
            },
            vocabulary: {
                welcome: 'Welcome back, {name}',
                start: 'Start Learning',
                complete: 'Completed',
                level: 'Level',
                points: 'Points',
                streak: 'Streak',
                achievement: 'Achievement'
            },
            narrativeStyle: 'straightforward',
            iconSet: 'modern'
        }
    },

    /**
     * Get theme by ID
     */
    getTheme(themeId) {
        return this.THEMES[themeId.toUpperCase()] || this.THEMES.MINIMALIST;
    },

    /**
     * Get recommended themes based on user preferences
     */
    getRecommendedThemes(userPreferences) {
        const entertainment = userPreferences.entertainmentPreferences || [];
        const recommended = [];

        // Map entertainment preferences to themes
        const mapping = {
            'Tech': ['MATRIX', 'STAR_WARS'],
            'Creative': ['HARRY_POTTER', 'MINIMALIST'],
            'Business': ['GAME_OF_THRONES', 'SHERLOCK'],
            'Science': ['MATRIX', 'STRANGER_THINGS'],
            'Movies': ['MARVEL', 'STAR_WARS', 'HARRY_POTTER'],
            'Web Series': ['STRANGER_THINGS', 'SHERLOCK'],
            'Instagram Reels': ['MINIMALIST', 'MARVEL']
        };

        entertainment.forEach(pref => {
            if (mapping[pref]) {
                recommended.push(...mapping[pref]);
            }
        });

        // Remove duplicates and return theme objects
        const uniqueThemes = [...new Set(recommended)];
        return uniqueThemes.map(id => this.THEMES[id]).filter(Boolean);
    },

    /**
     * Apply theme to content
     */
    applyThemeToContent(content, theme) {
        const themedContent = { ...content };

        // Apply vocabulary transformations
        if (content.title) {
            themedContent.themedTitle = this.transformText(content.title, theme);
        }

        if (content.description) {
            themedContent.themedDescription = this.transformText(content.description, theme);
        }

        // Add theme metadata
        themedContent.theme = {
            id: theme.id,
            name: theme.name,
            colors: theme.colors,
            vocabulary: theme.vocabulary
        };

        return themedContent;
    },

    /**
     * Transform text based on theme narrative style
     */
    transformText(text, theme) {
        // This is a simplified version - in production, you'd use more sophisticated NLP
        let transformed = text;

        // Apply theme-specific vocabulary
        const replacements = {
            'matrix': {
                'learn': 'decode',
                'complete': 'hack',
                'start': 'jack in',
                'lesson': 'program',
                'quiz': 'system test'
            },
            'stranger_things': {
                'learn': 'investigate',
                'complete': 'solve',
                'start': 'discover',
                'lesson': 'mystery',
                'quiz': 'challenge'
            },
            'marvel': {
                'learn': 'train',
                'complete': 'conquer',
                'start': 'assemble',
                'lesson': 'mission',
                'quiz': 'battle'
            },
            'game_of_thrones': {
                'learn': 'master',
                'complete': 'conquer',
                'start': 'claim',
                'lesson': 'quest',
                'quiz': 'trial'
            }
        };

        const themeReplacements = replacements[theme.id] || {};

        Object.entries(themeReplacements).forEach(([original, replacement]) => {
            const regex = new RegExp(`\\b${original}\\b`, 'gi');
            transformed = transformed.replace(regex, replacement);
        });

        return transformed;
    },

    /**
     * Generate themed UI elements
     */
    generateThemedUI(theme, userName = 'Learner') {
        return {
            welcomeMessage: theme.vocabulary.welcome.replace('{name}', userName),
            startButton: theme.vocabulary.start,
            completeMessage: theme.vocabulary.complete,
            levelLabel: theme.vocabulary.level,
            pointsLabel: theme.vocabulary.points,
            streakLabel: theme.vocabulary.streak,
            achievementLabel: theme.vocabulary.achievement,
            cssVariables: {
                '--theme-primary': theme.colors.primary,
                '--theme-secondary': theme.colors.secondary,
                '--theme-accent': theme.colors.accent,
                '--theme-background': theme.colors.background,
                '--theme-text': theme.colors.text,
                '--theme-font-primary': theme.fonts.primary,
                '--theme-font-heading': theme.fonts.heading
            }
        };
    },

    /**
     * Apply theme to DOM
     */
    applyThemeToDOM(theme, userName = 'Learner') {
        const themedUI = this.generateThemedUI(theme, userName);
        const root = document.documentElement;

        // Apply CSS variables
        Object.entries(themedUI.cssVariables).forEach(([property, value]) => {
            root.style.setProperty(property, value);
        });

        // Update text content
        const elements = {
            welcomeMessage: document.querySelector('[data-theme-welcome]'),
            startButton: document.querySelector('[data-theme-start]'),
            levelLabel: document.querySelector('[data-theme-level]'),
            pointsLabel: document.querySelector('[data-theme-points]'),
            streakLabel: document.querySelector('[data-theme-streak]')
        };

        Object.entries(elements).forEach(([key, element]) => {
            if (element && themedUI[key]) {
                element.textContent = themedUI[key];
            }
        });

        // Add theme class to body
        document.body.className = document.body.className.replace(/theme-\w+/g, '');
        document.body.classList.add(`theme-${theme.id}`);
    },

    /**
     * Get theme-appropriate icons
     */
    getThemedIcon(iconType, theme) {
        const iconSets = {
            digital: {
                success: '✓',
                error: '✗',
                info: 'ℹ',
                warning: '⚠',
                star: '★'
            },
            retro: {
                success: '✔',
                error: '✖',
                info: 'ℹ',
                warning: '⚠',
                star: '⭐'
            },
            comic: {
                success: '💥',
                error: '💢',
                info: '💬',
                warning: '⚡',
                star: '⭐'
            },
            medieval: {
                success: '⚔',
                error: '🗡',
                info: '📜',
                warning: '🔥',
                star: '👑'
            },
            magical: {
                success: '✨',
                error: '⚡',
                info: '📖',
                warning: '🔮',
                star: '⭐'
            },
            modern: {
                success: '✓',
                error: '✗',
                info: 'ℹ',
                warning: '!',
                star: '★'
            }
        };

        const iconSet = iconSets[theme.iconSet] || iconSets.modern;
        return iconSet[iconType] || iconType;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ThemeEngine;
}
