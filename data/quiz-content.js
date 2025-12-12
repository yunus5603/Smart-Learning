/**
 * Sample Quiz Questions - Diverse question bank across categories
 */

const QUIZ_QUESTIONS = {
    // Programming - JavaScript
    javascript: [
        {
            id: 'js-001',
            type: 'multiple_choice',
            question: 'What is the correct way to declare a variable in JavaScript?',
            options: ['var x = 5;', 'variable x = 5;', 'v x = 5;', 'int x = 5;'],
            correctAnswer: 'var x = 5;',
            explanation: 'In JavaScript, variables can be declared using var, let, or const keywords.',
            category: 'Programming',
            difficulty: 'beginner',
            tags: ['JavaScript', 'Variables', 'Syntax'],
            points: 10,
            theme: 'matrix'
        },
        {
            id: 'js-002',
            type: 'multiple_choice',
            question: 'Which method is used to add an element to the end of an array?',
            options: ['push()', 'pop()', 'shift()', 'unshift()'],
            correctAnswer: 'push()',
            explanation: 'The push() method adds one or more elements to the end of an array.',
            category: 'Programming',
            difficulty: 'beginner',
            tags: ['JavaScript', 'Arrays', 'Methods'],
            points: 10,
            theme: 'matrix'
        },
        {
            id: 'js-003',
            type: 'true_false',
            question: 'JavaScript is a statically typed language.',
            options: ['True', 'False'],
            correctAnswer: 'False',
            explanation: 'JavaScript is dynamically typed, meaning variables can hold values of any type.',
            category: 'Programming',
            difficulty: 'intermediate',
            tags: ['JavaScript', 'Types'],
            points: 15
        },
        {
            id: 'js-004',
            type: 'multiple_choice',
            question: 'What does the "===" operator do in JavaScript?',
            options: [
                'Compares values only',
                'Compares both value and type',
                'Assigns a value',
                'Checks if not equal'
            ],
            correctAnswer: 'Compares both value and type',
            explanation: 'The === operator performs strict equality comparison, checking both value and type.',
            category: 'Programming',
            difficulty: 'intermediate',
            tags: ['JavaScript', 'Operators'],
            points: 15,
            theme: 'matrix'
        }
    ],

    // Design - UI/UX
    design: [
        {
            id: 'design-001',
            type: 'multiple_choice',
            question: 'What does UI stand for?',
            options: ['User Interface', 'Universal Integration', 'Unified Interaction', 'User Interaction'],
            correctAnswer: 'User Interface',
            explanation: 'UI stands for User Interface, the visual elements users interact with.',
            category: 'Design',
            difficulty: 'beginner',
            tags: ['UI', 'Basics'],
            points: 10
        },
        {
            id: 'design-002',
            type: 'multiple_choice',
            question: 'Which color scheme uses colors opposite each other on the color wheel?',
            options: ['Monochromatic', 'Analogous', 'Complementary', 'Triadic'],
            correctAnswer: 'Complementary',
            explanation: 'Complementary colors are opposite each other on the color wheel and create high contrast.',
            category: 'Design',
            difficulty: 'intermediate',
            tags: ['Color Theory', 'Design Principles'],
            points: 15
        },
        {
            id: 'design-003',
            type: 'true_false',
            question: 'White space in design is wasted space.',
            options: ['True', 'False'],
            correctAnswer: 'False',
            explanation: 'White space (negative space) is crucial for readability, focus, and visual hierarchy.',
            category: 'Design',
            difficulty: 'beginner',
            tags: ['Design Principles', 'Layout'],
            points: 10
        }
    ],

    // AI & Machine Learning
    ai: [
        {
            id: 'ai-001',
            type: 'multiple_choice',
            question: 'What type of machine learning uses labeled data?',
            options: ['Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Deep Learning'],
            correctAnswer: 'Supervised Learning',
            explanation: 'Supervised learning uses labeled training data to learn patterns and make predictions.',
            category: 'AI',
            difficulty: 'intermediate',
            tags: ['Machine Learning', 'Fundamentals'],
            points: 15,
            theme: 'stranger_things'
        },
        {
            id: 'ai-002',
            type: 'multiple_choice',
            question: 'Which algorithm is commonly used for classification problems?',
            options: ['Linear Regression', 'K-Means', 'Decision Trees', 'PCA'],
            correctAnswer: 'Decision Trees',
            explanation: 'Decision Trees are widely used for classification tasks due to their interpretability.',
            category: 'AI',
            difficulty: 'intermediate',
            tags: ['Algorithms', 'Classification'],
            points: 15
        },
        {
            id: 'ai-003',
            type: 'true_false',
            question: 'Neural networks are inspired by the human brain.',
            options: ['True', 'False'],
            correctAnswer: 'True',
            explanation: 'Neural networks are modeled after the structure and function of biological neural networks.',
            category: 'AI',
            difficulty: 'beginner',
            tags: ['Neural Networks', 'Basics'],
            points: 10,
            theme: 'stranger_things'
        }
    ],

    // Business
    business: [
        {
            id: 'biz-001',
            type: 'multiple_choice',
            question: 'What does ROI stand for?',
            options: [
                'Return on Investment',
                'Rate of Interest',
                'Revenue of Income',
                'Return on Income'
            ],
            correctAnswer: 'Return on Investment',
            explanation: 'ROI measures the profitability of an investment relative to its cost.',
            category: 'Business',
            difficulty: 'beginner',
            tags: ['Finance', 'Metrics'],
            points: 10,
            theme: 'game_of_thrones'
        },
        {
            id: 'biz-002',
            type: 'multiple_choice',
            question: 'Which marketing strategy focuses on creating valuable content?',
            options: ['Content Marketing', 'Email Marketing', 'PPC', 'Affiliate Marketing'],
            correctAnswer: 'Content Marketing',
            explanation: 'Content marketing attracts and engages audiences through valuable, relevant content.',
            category: 'Business',
            difficulty: 'intermediate',
            tags: ['Marketing', 'Strategy'],
            points: 15,
            theme: 'game_of_thrones'
        }
    ]
};

// Flatten all questions into a single array
const ALL_QUIZ_QUESTIONS = Object.values(QUIZ_QUESTIONS).flat();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QUIZ_QUESTIONS, ALL_QUIZ_QUESTIONS };
}
