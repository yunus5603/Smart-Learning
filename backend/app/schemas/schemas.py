"""
Pydantic schemas for API request/response validation
"""
from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime


# ============================================================================
# User Schemas
# ============================================================================

class UserBase(BaseModel):
    """Base user schema"""
    email: EmailStr
    username: str
    full_name: str


class UserCreate(UserBase):
    """Schema for user registration"""
    password: str = Field(..., min_length=8)


class UserLogin(BaseModel):
    """Schema for user login"""
    email: EmailStr
    password: str


class UserUpdate(BaseModel):
    """Schema for updating user profile"""
    full_name: Optional[str] = None
    email: Optional[EmailStr] = None


class UserResponse(UserBase):
    """Schema for user response"""
    id: int
    is_active: bool
    total_xp: int
    level: int
    streak: int
    created_at: datetime
    
    class Config:
        from_attributes = True


class UserStats(BaseModel):
    """User statistics"""
    total_xp: int
    level: int
    streak: int
    quizzes_taken: int
    flashcards_reviewed: int
    achievements_unlocked: int
    total_time_spent: int


# ============================================================================
# Authentication Schemas
# ============================================================================

class Token(BaseModel):
    """JWT token response"""
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    """Token payload data"""
    user_id: Optional[int] = None


class RefreshTokenRequest(BaseModel):
    """Request to refresh access token"""
    refresh_token: str


# ============================================================================
# User Preferences Schemas
# ============================================================================

class UserPreferenceBase(BaseModel):
    """Base preferences schema"""
    interests: List[str] = []
    learning_style: Optional[str] = None
    preferred_formats: List[str] = []
    session_length: Optional[str] = None
    entertainment_preferences: List[str] = []
    favorite_themes: List[str] = []
    learning_goals: Optional[str] = None
    email_notifications: bool = True
    push_notifications: bool = True
    daily_reminder: bool = True


class UserPreferenceCreate(UserPreferenceBase):
    """Schema for creating preferences"""
    pass


class UserPreferenceUpdate(UserPreferenceBase):
    """Schema for updating preferences"""
    pass


class UserPreferenceResponse(UserPreferenceBase):
    """Schema for preference response"""
    id: int
    user_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============================================================================
# Progress Schemas
# ============================================================================

class UserProgressBase(BaseModel):
    """Base progress schema"""
    content_id: str
    content_type: str
    status: str = "not_started"
    progress: float = 0.0
    score: Optional[float] = None
    time_spent: int = 0
    metadata: dict = {}


class UserProgressCreate(UserProgressBase):
    """Schema for creating progress entry"""
    pass


class UserProgressUpdate(BaseModel):
    """Schema for updating progress"""
    status: Optional[str] = None
    progress: Optional[float] = None
    score: Optional[float] = None
    time_spent: Optional[int] = None
    metadata: Optional[dict] = None


class UserProgressResponse(UserProgressBase):
    """Schema for progress response"""
    id: int
    user_id: int
    attempts: int
    last_accessed: datetime
    completed_at: Optional[datetime]
    xp_earned: int
    
    class Config:
        from_attributes = True


# ============================================================================
# Quiz Schemas
# ============================================================================

class QuizAnswer(BaseModel):
    """Single quiz answer"""
    question_id: str
    user_answer: str
    is_correct: bool
    time_spent: int


class QuizSubmission(BaseModel):
    """Quiz submission"""
    quiz_id: str
    title: str
    category: str
    difficulty: str
    answers: List[QuizAnswer]
    total_time: int


class QuizHistoryResponse(BaseModel):
    """Quiz history response"""
    id: int
    quiz_id: str
    title: str
    category: str
    difficulty: str
    total_questions: int
    correct_answers: int
    score: float
    passed: bool
    total_time: int
    xp_earned: int
    completed_at: datetime
    
    class Config:
        from_attributes = True


# ============================================================================
# Flashcard Schemas
# ============================================================================

class FlashcardReview(BaseModel):
    """Flashcard review submission"""
    deck_id: str
    card_id: str
    confidence: str  # easy, medium, hard


class FlashcardProgressResponse(BaseModel):
    """Flashcard progress response"""
    id: int
    deck_id: str
    card_id: str
    box: int
    review_count: int
    correct_count: int
    last_review: Optional[datetime]
    next_review: datetime
    ease_factor: float
    interval: int
    
    class Config:
        from_attributes = True


# ============================================================================
# Achievement Schemas
# ============================================================================

class AchievementResponse(BaseModel):
    """Achievement response"""
    id: int
    achievement_id: str
    progress: float
    unlocked: bool
    unlocked_at: Optional[datetime]
    current_value: int
    target_value: int
    
    class Config:
        from_attributes = True


# ============================================================================
# Analytics Schemas
# ============================================================================

class AnalyticsEvent(BaseModel):
    """Analytics event"""
    event_type: str
    event_data: dict = {}
    session_id: Optional[str] = None
