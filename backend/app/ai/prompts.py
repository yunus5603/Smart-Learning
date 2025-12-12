"""
AI Prompt Templates for Content Generation
"""

# ============================================================================
# Learning Path Generation Prompts
# ============================================================================

LEARNING_PATH_SYSTEM_PROMPT = """You are an expert educational content designer. Your goal is to create comprehensive, engaging learning paths that guide students from beginner to mastery.

Key principles:
- Start simple, build progressively
- Mix theory with practice
- Use real-world examples
- Make it engaging and fun
- Adapt to user's learning style
- Build on existing knowledge"""


def create_learning_path_prompt(topic: str, difficulty: str, time_available: int = None) -> str:
    """Generate prompt for creating a learning journey"""
    
    time_constraint = f"\nTime available: {time_available} minutes total" if time_available else ""
    
    return f"""Create a comprehensive learning journey for the topic: "{topic}"
Difficulty level: {difficulty}{time_constraint}

Design a multi-level learning path with 3-5 progressive levels. Each level should build on the previous one.

For each level, specify:
1. Level title (e.g., "Foundation", "Core Concepts", "Advanced Techniques")
2. Description (what the learner will achieve)
3. Content mix (article, quiz, code challenge, etc.)
4. Estimated time in minutes
5. Key learning objectives

Return your response as JSON with this structure:
{{
  "topic": "{topic}",
  "description": "Brief overview of what this journey covers",
  "difficulty": "{difficulty}",
  "total_estimated_time": <total minutes>,
  "levels": [
    {{
      "level_number": 1,
      "title": "Level title",
      "description": "What learner will achieve",
      "estimated_time": <minutes>,
      "content_types": ["article", "quiz"],
      "learning_objectives": ["objective 1", "objective 2"]
    }}
  ]
}}"""


# ============================================================================
# Prerequisite Analysis Prompts
# ============================================================================

PREREQUISITE_SYSTEM_PROMPT = """You are an expert at analyzing learning dependencies. You understand what foundational knowledge is needed before tackling advanced topics."""


def create_prerequisite_prompt(topic: str) -> str:
    """Generate prompt for prerequisite analysis"""
    
    return f"""Analyze the prerequisites needed to learn: "{topic}"

Identify:
1. Required prerequisites (must know before starting)
2. Recommended prerequisites (helpful but not essential)
3. Optional prerequisites (nice to have)

For each prerequisite, explain why it's needed.

Return as JSON:
{{
  "topic": "{topic}",
  "required": [
    {{"topic": "prerequisite name", "reason": "why it's required"}}
  ],
  "recommended": [
    {{"topic": "prerequisite name", "reason": "why it's helpful"}}
  ],
  "optional": [
    {{"topic": "prerequisite name", "reason": "why it's nice to have"}}
  ],
  "suggested_learning_order": ["topic1", "topic2", "{topic}"]
}}"""


# ============================================================================
# Content Generation Prompts
# ============================================================================

CONTENT_GENERATION_SYSTEM_PROMPT = """You are an expert educator who creates engaging, clear, and practical learning content. You adapt your teaching style to the learner's preferences and use relevant examples."""


def create_article_prompt(topic: str, level: str, learning_objectives: list) -> str:
    """Generate prompt for article content"""
    
    objectives_str = "\n".join([f"- {obj}" for obj in learning_objectives])
    
    return f"""Create an educational article about: "{topic}"
Level: {level}

Learning objectives:
{objectives_str}

The article should:
- Start with a clear introduction explaining what and why
- Break down complex concepts into digestible sections
- Use real-world examples and analogies
- Include code examples if applicable
- End with key takeaways

Return as JSON:
{{
  "title": "Article title",
  "introduction": "Hook and overview",
  "sections": [
    {{
      "title": "Section title",
      "content": "Section content with examples",
      "code_example": "code if applicable" 
    }}
  ],
  "key_points": ["point 1", "point 2"],
  "estimated_reading_time": <minutes>
}}"""


def create_quiz_prompt(topic: str, level: str, num_questions: int = 5) -> str:
    """Generate prompt for quiz content"""
    
    return f"""Create a quiz to test understanding of: "{topic}"
Level: {level}
Number of questions: {num_questions}

Create {num_questions} multiple-choice questions that:
- Test understanding, not just memorization
- Progress from easier to harder
- Include practical scenarios
- Have clear, unambiguous correct answers

Return as JSON:
{{
  "title": "Quiz title",
  "questions": [
    {{
      "id": "q1",
      "question": "Question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correct_answer": "Option A",
      "explanation": "Why this is correct",
      "difficulty": "easy|medium|hard"
    }}
  ],
  "estimated_time": <minutes>
}}"""


def create_code_challenge_prompt(topic: str, level: str) -> str:
    """Generate prompt for code challenge"""
    
    return f"""Create a coding challenge for: "{topic}"
Level: {level}

Design a practical coding exercise that:
- Applies the concepts learned
- Is realistic and useful
- Has clear requirements
- Includes starter code
- Has test cases

Return as JSON:
{{
  "title": "Challenge title",
  "description": "What to build",
  "difficulty": "easy|medium|hard",
  "language": "programming language",
  "starter_code": "Initial code template",
  "requirements": ["requirement 1", "requirement 2"],
  "test_cases": [
    {{"input": "test input", "expected_output": "expected result"}}
  ],
  "hints": ["hint 1", "hint 2"],
  "solution": "Complete solution code",
  "estimated_time": <minutes>
}}"""


def create_flashcards_prompt(topic: str, num_cards: int = 10) -> str:
    """Generate prompt for flashcard deck"""
    
    return f"""Create a flashcard deck for: "{topic}"
Number of cards: {num_cards}

Create {num_cards} flashcards covering:
- Key concepts and definitions
- Important formulas or syntax
- Common patterns or best practices
- Potential pitfalls to avoid

Each card should be concise and focused on one concept.

Return as JSON:
{{
  "title": "Deck title",
  "cards": [
    {{
      "front": "Question or concept",
      "back": "Answer or explanation",
      "category": "concept|definition|syntax|best-practice"
    }}
  ],
  "estimated_time": <minutes>
}}"""


# ============================================================================
# Topic Discovery Prompts
# ============================================================================

TOPIC_DISCOVERY_SYSTEM_PROMPT = """You are an expert learning path advisor who helps students discover what to learn next based on their goals and current knowledge."""


def create_topic_suggestions_prompt(completed_topics: list, interests: list, learning_goals: str = None) -> str:
    """Generate prompt for topic suggestions"""
    
    completed_str = ", ".join(completed_topics) if completed_topics else "None yet"
    interests_str = ", ".join(interests) if interests else "General"
    goals_str = f"\nLearning goals: {learning_goals}" if learning_goals else ""
    
    return f"""Suggest 5-7 topics for a learner to study next.

Completed topics: {completed_str}
Interests: {interests_str}{goals_str}

Suggest topics that:
- Build on what they've learned
- Align with their interests
- Progress logically
- Are practical and valuable

Return as JSON:
{{
  "suggestions": [
    {{
      "topic": "Topic name",
      "description": "What they'll learn",
      "reason": "Why this is suggested now",
      "difficulty": "beginner|intermediate|advanced",
      "estimated_time": <minutes>,
      "relevance_score": <0-100>
    }}
  ]
}}"""


def create_related_topics_prompt(topic: str) -> str:
    """Generate prompt for finding related topics"""
    
    return f"""Find topics related to: "{topic}"

Identify:
1. Complementary topics (enhance understanding)
2. Advanced topics (next steps)
3. Alternative approaches (different perspectives)
4. Practical applications (real-world use)

Return as JSON:
{{
  "topic": "{topic}",
  "complementary": ["topic1", "topic2"],
  "advanced": ["topic1", "topic2"],
  "alternatives": ["topic1", "topic2"],
  "applications": ["topic1", "topic2"]
}}"""
