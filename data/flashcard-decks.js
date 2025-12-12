/**
 * Sample Flashcard Decks - Pre-built flashcard collections
 */

const FLASHCARD_DECKS = [
    {
        id: 'deck-js-basics',
        name: 'JavaScript Fundamentals',
        description: 'Essential JavaScript concepts and syntax',
        category: 'Programming',
        difficulty: 'beginner',
        cardCount: 10,
        theme: 'matrix',
        isPublic: true,
        createdBy: 'system'
    },
    {
        id: 'deck-design-principles',
        name: 'Design Principles',
        description: 'Core principles of good design',
        category: 'Design',
        difficulty: 'beginner',
        cardCount: 8,
        theme: null,
        isPublic: true,
        createdBy: 'system'
    },
    {
        id: 'deck-ml-terms',
        name: 'Machine Learning Terminology',
        description: 'Key ML terms and definitions',
        category: 'AI',
        difficulty: 'intermediate',
        cardCount: 12,
        theme: 'stranger_things',
        isPublic: true,
        createdBy: 'system'
    }
];

const FLASHCARDS = {
    'deck-js-basics': [
        {
            id: 'card-js-001',
            deckId: 'deck-js-basics',
            front: 'What is a variable?',
            back: 'A container for storing data values. In JavaScript, variables can be declared using var, let, or const.',
            category: 'Programming',
            difficulty: 'beginner',
            tags: ['JavaScript', 'Variables'],
            theme: 'matrix'
        },
        {
            id: 'card-js-002',
            deckId: 'deck-js-basics',
            front: 'What is the difference between let and const?',
            back: 'let allows reassignment of values, while const creates a constant reference that cannot be reassigned.',
            category: 'Programming',
            difficulty: 'beginner',
            tags: ['JavaScript', 'Variables'],
            theme: 'matrix'
        },
        {
            id: 'card-js-003',
            deckId: 'deck-js-basics',
            front: 'What is a function?',
            back: 'A reusable block of code designed to perform a specific task. Functions can accept parameters and return values.',
            category: 'Programming',
            difficulty: 'beginner',
            tags: ['JavaScript', 'Functions'],
            theme: 'matrix'
        },
        {
            id: 'card-js-004',
            deckId: 'deck-js-basics',
            front: 'What is an array?',
            back: 'An ordered collection of values. Arrays can hold multiple values of any type and are accessed by index.',
            category: 'Programming',
            difficulty: 'beginner',
            tags: ['JavaScript', 'Arrays'],
            theme: 'matrix'
        },
        {
            id: 'card-js-005',
            deckId: 'deck-js-basics',
            front: 'What is an object?',
            back: 'A collection of key-value pairs. Objects store data and functionality together.',
            category: 'Programming',
            difficulty: 'beginner',
            tags: ['JavaScript', 'Objects'],
            theme: 'matrix'
        }
    ],

    'deck-design-principles': [
        {
            id: 'card-design-001',
            deckId: 'deck-design-principles',
            front: 'What is the principle of Contrast?',
            back: 'Creating visual interest and hierarchy by making elements distinctly different (size, color, shape, etc.).',
            category: 'Design',
            difficulty: 'beginner',
            tags: ['Design Principles', 'Visual Design']
        },
        {
            id: 'card-design-002',
            deckId: 'deck-design-principles',
            front: 'What is the principle of Alignment?',
            back: 'Creating visual connections and organization by lining up elements along common edges or centers.',
            category: 'Design',
            difficulty: 'beginner',
            tags: ['Design Principles', 'Layout']
        },
        {
            id: 'card-design-003',
            deckId: 'deck-design-principles',
            front: 'What is the principle of Repetition?',
            back: 'Using consistent visual elements throughout a design to create unity and strengthen identity.',
            category: 'Design',
            difficulty: 'beginner',
            tags: ['Design Principles', 'Consistency']
        },
        {
            id: 'card-design-004',
            deckId: 'deck-design-principles',
            front: 'What is the principle of Proximity?',
            back: 'Grouping related elements together to show their relationship and create organization.',
            category: 'Design',
            difficulty: 'beginner',
            tags: ['Design Principles', 'Layout']
        },
        {
            id: 'card-design-005',
            deckId: 'deck-design-principles',
            front: 'What is Visual Hierarchy?',
            back: 'Arranging elements to show their order of importance, guiding the viewer\'s eye through the design.',
            category: 'Design',
            difficulty: 'beginner',
            tags: ['Design Principles', 'Hierarchy']
        }
    ],

    'deck-ml-terms': [
        {
            id: 'card-ml-001',
            deckId: 'deck-ml-terms',
            front: 'What is Supervised Learning?',
            back: 'A type of machine learning where the model is trained on labeled data with known outputs.',
            category: 'AI',
            difficulty: 'intermediate',
            tags: ['Machine Learning', 'Fundamentals'],
            theme: 'stranger_things'
        },
        {
            id: 'card-ml-002',
            deckId: 'deck-ml-terms',
            front: 'What is Unsupervised Learning?',
            back: 'Learning from unlabeled data to find hidden patterns or structures without predefined outputs.',
            category: 'AI',
            difficulty: 'intermediate',
            tags: ['Machine Learning', 'Fundamentals'],
            theme: 'stranger_things'
        },
        {
            id: 'card-ml-003',
            deckId: 'deck-ml-terms',
            front: 'What is Overfitting?',
            back: 'When a model learns the training data too well, including noise, and performs poorly on new data.',
            category: 'AI',
            difficulty: 'intermediate',
            tags: ['Machine Learning', 'Model Training'],
            theme: 'stranger_things'
        },
        {
            id: 'card-ml-004',
            deckId: 'deck-ml-terms',
            front: 'What is a Feature?',
            back: 'An individual measurable property or characteristic used as input for a machine learning model.',
            category: 'AI',
            difficulty: 'intermediate',
            tags: ['Machine Learning', 'Data'],
            theme: 'stranger_things'
        },
        {
            id: 'card-ml-005',
            deckId: 'deck-ml-terms',
            front: 'What is Training Data?',
            back: 'The dataset used to train a machine learning model, containing examples with known outcomes.',
            category: 'AI',
            difficulty: 'intermediate',
            tags: ['Machine Learning', 'Data'],
            theme: 'stranger_things'
        }
    ]
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FLASHCARD_DECKS, FLASHCARDS };
}
