"""
Pydantic schemas for Learning Journey system
"""
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime


# ============================================================================
# Content Item Schemas
# ============================================================================

class ContentItemBase(BaseModel):
    """Base content item schema"""
    type: str  # article, quiz, code_challenge, video, flashcard, riddle
    title: str
    content: Dict[str, Any]
    estimated_time: int  # minutes


class ContentItemResponse(ContentItemBase):
    """Content item response"""
    id: int
    level_id: int
    order: int
    status: str
    score: Optional[float] = None
    attempts: int
    time_spent: int
    started_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None
    metadata: Dict[str, Any] = {}
    
    class Config:
        from_attributes = True


class ContentItemCompletion(BaseModel):
    """Submit content item completion"""
    score: Optional[float] = None
    time_spent: int
    metadata: Dict[str, Any] = {}


# ============================================================================
# Journey Level Schemas
# ============================================================================

class JourneyLevelBase(BaseModel):
    """Base journey level schema"""
    level_number: int
    title: str
    description: str
    estimated_time: int  # minutes


class JourneyLevelResponse(JourneyLevelBase):
    """Journey level response"""
    id: int
    journey_id: int
    status: str
    score: Optional[float] = None
    attempts: int
    time_spent: int
    started_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None
    content_items: List[ContentItemResponse] = []
    metadata: Dict[str, Any] = {}
    
    class Config:
        from_attributes = True


class LevelCompletionRequest(BaseModel):
    """Submit level completion with all content results"""
    content_results: List[ContentItemCompletion]
    total_time: int


class LevelCompletionResponse(BaseModel):
    """Level completion result"""
    level_id: int
    score: float
    passed: bool
    xp_earned: int
    next_level_unlocked: bool
    feedback: str
    weak_areas: List[str] = []


# ============================================================================
# Learning Journey Schemas
# ============================================================================

class CreateJourneyRequest(BaseModel):
    """Request to create a new learning journey"""
    topic: str = Field(..., min_length=2, max_length=200)
    difficulty: Optional[str] = None  # beginner, intermediate, advanced (AI will assess if not provided)
    time_available: Optional[int] = None  # Total minutes available (optional)
    preferences: Optional[Dict[str, Any]] = None  # Override user preferences for this journey


class LearningJourneyResponse(BaseModel):
    """Learning journey response"""
    id: int
    user_id: int
    topic: str
    description: str
    difficulty: str
    status: str
    current_level: int
    total_levels: int
    estimated_time: int
    time_spent: int
    overall_score: Optional[float] = None
    created_at: datetime
    last_accessed: Optional[datetime] = None
    completed_at: Optional[datetime] = None
    levels: List[JourneyLevelResponse] = []
    metadata: Dict[str, Any] = {}
    
    class Config:
        from_attributes = True


class JourneySummary(BaseModel):
    """Lightweight journey summary for lists"""
    id: int
    topic: str
    difficulty: str
    status: str
    current_level: int
    total_levels: int
    progress_percentage: float
    estimated_time: int
    time_spent: int
    created_at: datetime
    last_accessed: Optional[datetime] = None


# ============================================================================
# Topic Discovery Schemas
# ============================================================================

class TopicSearchResult(BaseModel):
    """Topic search result"""
    topic: str
    description: str
    difficulty: str
    estimated_time: int
    prerequisites: List[str] = []
    related_topics: List[str] = []
    popularity_score: float  # 0-100


class TopicSuggestion(BaseModel):
    """Personalized topic suggestion"""
    topic: str
    description: str
    reason: str  # Why this is suggested
    difficulty: str
    estimated_time: int
    relevance_score: float  # 0-100


class PrerequisiteCheck(BaseModel):
    """Prerequisite check result"""
    topic: str
    ready: bool
    missing_prerequisites: List[Dict[str, Any]] = []  # {topic, importance, reason}
    recommended_order: List[str] = []


# ============================================================================
# Topic Mastery Schemas
# ============================================================================

class TopicMasteryResponse(BaseModel):
    """User's mastery of a topic"""
    id: int
    user_id: int
    topic: str
    mastery_level: float  # 0-100
    confidence_score: float  # 0-100
    times_practiced: int
    times_reviewed: int
    average_score: float
    best_score: float
    recent_scores: List[float] = []
    last_practiced: Optional[datetime] = None
    next_review: Optional[datetime] = None
    weak_subtopics: List[str] = []
    first_learned: datetime
    
    class Config:
        from_attributes = True


# ============================================================================
# AI Generation Schemas (Internal)
# ============================================================================

class GeneratedArticle(BaseModel):
    """AI-generated article content"""
    title: str
    sections: List[Dict[str, str]]  # [{title, content}]
    key_points: List[str]
    examples: List[Dict[str, Any]] = []
    estimated_reading_time: int


class GeneratedQuiz(BaseModel):
    """AI-generated quiz content"""
    title: str
    questions: List[Dict[str, Any]]  # Question objects
    total_questions: int
    estimated_time: int


class GeneratedCodeChallenge(BaseModel):
    """AI-generated code challenge"""
    title: str
    description: str
    difficulty: str
    starter_code: str
    solution: str
    test_cases: List[Dict[str, Any]]
    hints: List[str]
    estimated_time: int


class GeneratedFlashcards(BaseModel):
    """AI-generated flashcard deck"""
    title: str
    cards: List[Dict[str, str]]  # [{front, back}]
    total_cards: int
    estimated_time: int


class VideoRecommendation(BaseModel):
    """Video recommendation from web search"""
    title: str
    url: str
    source: str  # YouTube, etc.
    duration: Optional[str] = None
    description: Optional[str] = None
    relevance_score: float
