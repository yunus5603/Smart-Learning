"""
Quiz API endpoints
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
from app.db.database import get_db
from app.models.models import User, QuizHistory, UserProgress, UserAchievement
from app.schemas.schemas import QuizSubmission, QuizHistoryResponse
from app.api.deps import get_current_active_user


router = APIRouter()


@router.post("/submit", response_model=QuizHistoryResponse, status_code=status.HTTP_201_CREATED)
async def submit_quiz(
    quiz_data: QuizSubmission,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Submit quiz results
    
    Args:
        quiz_data: Quiz submission data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Quiz history record
    """
    # Calculate score
    correct_answers = sum(1 for answer in quiz_data.answers if answer.is_correct)
    total_questions = len(quiz_data.answers)
    score = (correct_answers / total_questions) * 100 if total_questions > 0 else 0
    passed = score >= 70  # 70% passing score
    
    # Calculate XP (simplified - you can use XPCalculator from frontend)
    base_xp = 50
    difficulty_multiplier = {"beginner": 1.0, "intermediate": 1.5, "advanced": 2.0}.get(quiz_data.difficulty.lower(), 1.0)
    accuracy_multiplier = score / 100
    xp_earned = int(base_xp * difficulty_multiplier * (1 + accuracy_multiplier))
    
    # Create quiz history record
    quiz_history = QuizHistory(
        user_id=current_user.id,
        quiz_id=quiz_data.quiz_id,
        title=quiz_data.title,
        category=quiz_data.category,
        difficulty=quiz_data.difficulty,
        total_questions=total_questions,
        correct_answers=correct_answers,
        score=score,
        passed=passed,
        total_time=quiz_data.total_time,
        xp_earned=xp_earned,
        answers=[answer.dict() for answer in quiz_data.answers]
    )
    
    db.add(quiz_history)
    
    # Update user XP and level
    current_user.total_xp += xp_earned
    # Simple level calculation (every 1000 XP = 1 level)
    current_user.level = (current_user.total_xp // 1000) + 1
    
    # Update or create progress record
    progress = db.query(UserProgress).filter(
        UserProgress.user_id == current_user.id,
        UserProgress.content_id == quiz_data.quiz_id,
        UserProgress.content_type == "quiz"
    ).first()
    
    if not progress:
        progress = UserProgress(
            user_id=current_user.id,
            content_id=quiz_data.quiz_id,
            content_type="quiz"
        )
        db.add(progress)
    
    progress.status = "completed"
    progress.progress = 100.0
    progress.score = score
    progress.time_spent += quiz_data.total_time
    progress.attempts += 1
    progress.completed_at = datetime.utcnow()
    progress.xp_earned += xp_earned
    
    db.commit()
    db.refresh(quiz_history)
    
    return quiz_history


@router.get("/history", response_model=List[QuizHistoryResponse])
async def get_quiz_history(
    limit: int = 10,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get user's quiz history
    
    Args:
        limit: Number of records to return
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        List of quiz history records
    """
    history = db.query(QuizHistory).filter(
        QuizHistory.user_id == current_user.id
    ).order_by(QuizHistory.completed_at.desc()).limit(limit).all()
    
    return history


@router.get("/stats")
async def get_quiz_stats(
    category: str = None,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get quiz statistics
    
    Args:
        category: Optional category filter
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Quiz statistics
    """
    query = db.query(QuizHistory).filter(QuizHistory.user_id == current_user.id)
    
    if category:
        query = query.filter(QuizHistory.category == category)
    
    history = query.all()
    
    if not history:
        return {
            "total_quizzes": 0,
            "average_score": 0,
            "pass_rate": 0,
            "total_time": 0,
            "total_xp": 0
        }
    
    total_quizzes = len(history)
    total_score = sum(q.score for q in history)
    passed_quizzes = sum(1 for q in history if q.passed)
    total_time = sum(q.total_time for q in history)
    total_xp = sum(q.xp_earned for q in history)
    
    return {
        "total_quizzes": total_quizzes,
        "average_score": round(total_score / total_quizzes, 1),
        "pass_rate": round((passed_quizzes / total_quizzes) * 100, 1),
        "total_time": total_time,
        "total_xp": total_xp,
        "best_score": max(q.score for q in history)
    }
