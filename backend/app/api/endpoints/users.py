"""
User API endpoints
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.models import User, UserPreference
from app.schemas.schemas import (
    UserResponse, UserUpdate, UserStats,
    UserPreferenceResponse, UserPreferenceUpdate
)
from app.api.deps import get_current_active_user


router = APIRouter()


@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: User = Depends(get_current_active_user)):
    """
    Get current user information
    
    Args:
        current_user: Current authenticated user
        
    Returns:
        User information
    """
    return current_user


@router.put("/me", response_model=UserResponse)
async def update_user_profile(
    user_update: UserUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Update current user profile
    
    Args:
        user_update: Updated user data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Updated user information
    """
    if user_update.full_name is not None:
        current_user.full_name = user_update.full_name
    
    if user_update.email is not None:
        # Check if email is already taken
        existing = db.query(User).filter(
            User.email == user_update.email,
            User.id != current_user.id
        ).first()
        if existing:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already in use"
            )
        current_user.email = user_update.email
    
    db.commit()
    db.refresh(current_user)
    return current_user


@router.get("/me/stats", response_model=UserStats)
async def get_user_stats(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get user statistics
    
    Args:
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        User statistics
    """
    from app.models.models import QuizHistory, FlashcardProgress, UserAchievement, UserProgress
    
    # Count quizzes
    quizzes_count = db.query(QuizHistory).filter(
        QuizHistory.user_id == current_user.id
    ).count()
    
    # Count flashcard reviews
    flashcards_count = db.query(FlashcardProgress).filter(
        FlashcardProgress.user_id == current_user.id
    ).count()
    
    # Count achievements
    achievements_count = db.query(UserAchievement).filter(
        UserAchievement.user_id == current_user.id,
        UserAchievement.unlocked == True
    ).count()
    
    # Calculate total time
    total_time = db.query(UserProgress).filter(
        UserProgress.user_id == current_user.id
    ).with_entities(
        db.func.sum(UserProgress.time_spent)
    ).scalar() or 0
    
    return {
        "total_xp": current_user.total_xp,
        "level": current_user.level,
        "streak": current_user.streak,
        "quizzes_taken": quizzes_count,
        "flashcards_reviewed": flashcards_count,
        "achievements_unlocked": achievements_count,
        "total_time_spent": total_time
    }


@router.get("/me/preferences", response_model=UserPreferenceResponse)
async def get_user_preferences(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get user preferences
    
    Args:
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        User preferences
    """
    preferences = db.query(UserPreference).filter(
        UserPreference.user_id == current_user.id
    ).first()
    
    if not preferences:
        # Create default preferences if they don't exist
        preferences = UserPreference(user_id=current_user.id)
        db.add(preferences)
        db.commit()
        db.refresh(preferences)
    
    return preferences


@router.put("/me/preferences", response_model=UserPreferenceResponse)
async def update_user_preferences(
    preferences_update: UserPreferenceUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Update user preferences
    
    Args:
        preferences_update: Updated preferences
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Updated preferences
    """
    preferences = db.query(UserPreference).filter(
        UserPreference.user_id == current_user.id
    ).first()
    
    if not preferences:
        preferences = UserPreference(user_id=current_user.id)
        db.add(preferences)
    
    # Update fields
    update_data = preferences_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(preferences, field, value)
    
    db.commit()
    db.refresh(preferences)
    return preferences
