"""
Database models for Smart Learning Platform
"""
from sqlalchemy import Column, Integer, String, Boolean, DateTime, Float, JSON, ForeignKey, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.database import Base


class User(Base):
    """User model"""
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    username = Column(String, unique=True, index=True, nullable=False)
    full_name = Column(String, nullable=False)
    hashed_password = Column(String, nullable=False)
    is_active = Column(Boolean, default=True)
    is_superuser = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # User stats
    total_xp = Column(Integer, default=0)
    level = Column(Integer, default=1)
    streak = Column(Integer, default=0)
    last_login = Column(DateTime(timezone=True))
    
    # Relationships
    preferences = relationship("UserPreference", back_populates="user", uselist=False)
    progress = relationship("UserProgress", back_populates="user")
    achievements = relationship("UserAchievement", back_populates="user")
    quiz_history = relationship("QuizHistory", back_populates="user")
    flashcard_progress = relationship("FlashcardProgress", back_populates="user")


class UserPreference(Base):
    """User learning preferences"""
    __tablename__ = "user_preferences"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True)
    
    # Learning preferences
    interests = Column(JSON, default=list)  # List of interest categories
    learning_style = Column(String)  # visual, auditory, kinesthetic
    preferred_formats = Column(JSON, default=list)  # video, article, interactive, etc.
    session_length = Column(String)  # 15min, 30min, 1hr, 2hr
    
    # Entertainment preferences
    entertainment_preferences = Column(JSON, default=list)
    favorite_themes = Column(JSON, default=list)
    
    # Goals
    learning_goals = Column(Text)
    
    # Notifications
    email_notifications = Column(Boolean, default=True)
    push_notifications = Column(Boolean, default=True)
    daily_reminder = Column(Boolean, default=True)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    user = relationship("User", back_populates="preferences")


class UserProgress(Base):
    """Track user progress on content"""
    __tablename__ = "user_progress"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    content_id = Column(String, index=True)
    content_type = Column(String)  # quiz, flashcard, video, blog, code, game, riddle
    
    status = Column(String, default="not_started")  # not_started, in_progress, completed
    progress = Column(Float, default=0.0)  # 0-100
    score = Column(Float, nullable=True)
    time_spent = Column(Integer, default=0)  # seconds
    attempts = Column(Integer, default=0)
    
    last_accessed = Column(DateTime(timezone=True), server_default=func.now())
    completed_at = Column(DateTime(timezone=True), nullable=True)
    
    xp_earned = Column(Integer, default=0)
    metadata = Column(JSON, default=dict)  # Content-specific data
    
    # Relationships
    user = relationship("User", back_populates="progress")


class UserAchievement(Base):
    """Track user achievements"""
    __tablename__ = "user_achievements"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    achievement_id = Column(String, index=True)
    
    progress = Column(Float, default=0.0)  # 0-100
    unlocked = Column(Boolean, default=False)
    unlocked_at = Column(DateTime(timezone=True), nullable=True)
    
    current_value = Column(Integer, default=0)
    target_value = Column(Integer, default=100)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    user = relationship("User", back_populates="achievements")


class QuizHistory(Base):
    """Quiz completion history"""
    __tablename__ = "quiz_history"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    quiz_id = Column(String, index=True)
    
    title = Column(String)
    category = Column(String)
    difficulty = Column(String)
    
    total_questions = Column(Integer)
    correct_answers = Column(Integer)
    score = Column(Float)
    passed = Column(Boolean)
    
    total_time = Column(Integer)  # seconds
    xp_earned = Column(Integer)
    
    answers = Column(JSON, default=list)  # Detailed answer records
    
    completed_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    user = relationship("User", back_populates="quiz_history")


class FlashcardProgress(Base):
    """Flashcard review progress with spaced repetition"""
    __tablename__ = "flashcard_progress"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    deck_id = Column(String, index=True)
    card_id = Column(String, index=True)
    
    box = Column(Integer, default=1)  # Leitner box (1-7)
    review_count = Column(Integer, default=0)
    correct_count = Column(Integer, default=0)
    
    last_review = Column(DateTime(timezone=True), nullable=True)
    next_review = Column(DateTime(timezone=True), server_default=func.now())
    
    ease_factor = Column(Float, default=2.5)  # SM-2 algorithm
    interval = Column(Integer, default=1)  # days
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    user = relationship("User", back_populates="flashcard_progress")


class AnalyticsEvent(Base):
    """Track user analytics events"""
    __tablename__ = "analytics_events"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    
    event_type = Column(String, index=True)
    event_data = Column(JSON, default=dict)
    
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    session_id = Column(String, nullable=True)


# ============================================================================
# Learning Journey Models
# ============================================================================

class LearningJourney(Base):
    """Complete learning path for a topic"""
    __tablename__ = "learning_journeys"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    # Journey details
    topic = Column(String, nullable=False, index=True)
    description = Column(Text)
    difficulty = Column(String)  # beginner, intermediate, advanced
    
    # Status tracking
    status = Column(String, default="in_progress")  # in_progress, completed, abandoned
    current_level = Column(Integer, default=1)
    total_levels = Column(Integer)
    
    # Time tracking
    estimated_time = Column(Integer)  # Total estimated minutes
    time_spent = Column(Integer, default=0)  # Actual time spent in minutes
    
    # Performance
    overall_score = Column(Float, nullable=True)  # Average score across all levels
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    last_accessed = Column(DateTime(timezone=True), onupdate=func.now())
    completed_at = Column(DateTime(timezone=True), nullable=True)
    
    # Metadata
    metadata = Column(JSON, default=dict)  # User preferences used, theme, etc.
    
    # Relationships
    user = relationship("User")
    levels = relationship("JourneyLevel", back_populates="journey", cascade="all, delete-orphan")


class JourneyLevel(Base):
    """Individual level within a learning journey"""
    __tablename__ = "journey_levels"
    
    id = Column(Integer, primary_key=True, index=True)
    journey_id = Column(Integer, ForeignKey("learning_journeys.id"), nullable=False)
    
    # Level details
    level_number = Column(Integer, nullable=False)  # 1, 2, 3, etc.
    title = Column(String, nullable=False)  # "Foundation", "Core Concepts", etc.
    description = Column(Text)
    
    # Status
    status = Column(String, default="locked")  # locked, available, in_progress, completed
    
    # Performance
    score = Column(Float, nullable=True)  # 0-100
    attempts = Column(Integer, default=0)
    
    # Time tracking
    estimated_time = Column(Integer)  # Minutes
    time_spent = Column(Integer, default=0)
    
    # Timestamps
    started_at = Column(DateTime(timezone=True), nullable=True)
    completed_at = Column(DateTime(timezone=True), nullable=True)
    
    # Metadata
    metadata = Column(JSON, default=dict)  # Performance details, weak areas, etc.
    
    # Relationships
    journey = relationship("LearningJourney", back_populates="levels")
    content_items = relationship("ContentItem", back_populates="level", cascade="all, delete-orphan")


class ContentItem(Base):
    """Individual content piece within a journey level"""
    __tablename__ = "content_items"
    
    id = Column(Integer, primary_key=True, index=True)
    level_id = Column(Integer, ForeignKey("journey_levels.id"), nullable=False)
    
    # Content details
    type = Column(String, nullable=False)  # article, quiz, code_challenge, video, flashcard, riddle
    title = Column(String, nullable=False)
    order = Column(Integer, nullable=False)  # Display order within level
    
    # Content data (AI-generated)
    content = Column(JSON, nullable=False)  # Actual content structure
    
    # Status
    status = Column(String, default="pending")  # pending, in_progress, completed
    
    # Performance (for interactive content like quizzes)
    score = Column(Float, nullable=True)
    attempts = Column(Integer, default=0)
    
    # Time tracking
    estimated_time = Column(Integer)  # Minutes
    time_spent = Column(Integer, default=0)
    
    # Timestamps
    started_at = Column(DateTime(timezone=True), nullable=True)
    completed_at = Column(DateTime(timezone=True), nullable=True)
    
    # Metadata
    metadata = Column(JSON, default=dict)  # User responses, code submissions, etc.
    
    # Relationships
    level = relationship("JourneyLevel", back_populates="content_items")


class TopicPrerequisite(Base):
    """Define prerequisite relationships between topics"""
    __tablename__ = "topic_prerequisites"
    
    id = Column(Integer, primary_key=True, index=True)
    
    # Topic relationship
    topic = Column(String, nullable=False, index=True)
    prerequisite_topic = Column(String, nullable=False, index=True)
    
    # Importance level
    importance = Column(String, default="recommended")  # required, recommended, optional
    
    # Metadata
    reason = Column(Text)  # Why this prerequisite is needed
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class UserTopicMastery(Base):
    """Track user's mastery level for each topic"""
    __tablename__ = "user_topic_mastery"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    topic = Column(String, nullable=False, index=True)
    
    # Mastery tracking
    mastery_level = Column(Float, default=0.0)  # 0-100
    confidence_score = Column(Float, default=0.0)  # 0-100, based on consistency
    
    # Practice tracking
    times_practiced = Column(Integer, default=0)
    times_reviewed = Column(Integer, default=0)
    
    # Performance metrics
    average_score = Column(Float, default=0.0)
    best_score = Column(Float, default=0.0)
    recent_scores = Column(JSON, default=list)  # Last 5 scores
    
    # Spaced repetition
    last_practiced = Column(DateTime(timezone=True))
    next_review = Column(DateTime(timezone=True))
    review_interval = Column(Integer, default=1)  # Days
    
    # Weak areas
    weak_subtopics = Column(JSON, default=list)  # Areas needing more practice
    
    # Timestamps
    first_learned = Column(DateTime(timezone=True), server_default=func.now())
    last_updated = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    user = relationship("User")

