"""
Flashcard API endpoints
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timedelta
from app.db.database import get_db
from app.models.models import User, FlashcardProgress
from app.schemas.schemas import FlashcardReview, FlashcardProgressResponse
from app.api.deps import get_current_active_user


router = APIRouter()


@router.post("/review", response_model=FlashcardProgressResponse)
async def review_flashcard(
    review_data: FlashcardReview,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Record flashcard review with spaced repetition
    
    Args:
        review_data: Flashcard review data
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Updated flashcard progress
    """
    # Get or create flashcard progress
    progress = db.query(FlashcardProgress).filter(
        FlashcardProgress.user_id == current_user.id,
        FlashcardProgress.deck_id == review_data.deck_id,
        FlashcardProgress.card_id == review_data.card_id
    ).first()
    
    if not progress:
        progress = FlashcardProgress(
            user_id=current_user.id,
            deck_id=review_data.deck_id,
            card_id=review_data.card_id
        )
        db.add(progress)
    
    # Update review count
    progress.review_count += 1
    progress.last_review = datetime.utcnow()
    
    # Update based on confidence (Leitner box algorithm)
    if review_data.confidence == "easy":
        progress.correct_count += 1
        progress.box = min(progress.box + 1, 7)  # Move to next box
        interval_multiplier = 1.5
    elif review_data.confidence == "medium":
        progress.correct_count += 1
        # Stay in same box
        interval_multiplier = 1.0
    else:  # hard
        progress.box = max(progress.box - 1, 1)  # Move back one box
        interval_multiplier = 0.5
    
    # Calculate next review date based on box
    intervals = {1: 1, 2: 3, 3: 7, 4: 14, 5: 30, 6: 60, 7: 120}  # days
    base_interval = intervals.get(progress.box, 1)
    adjusted_interval = int(base_interval * interval_multiplier)
    
    progress.interval = adjusted_interval
    progress.next_review = datetime.utcnow() + timedelta(days=adjusted_interval)
    
    # Update ease factor (SM-2 algorithm)
    quality = {"easy": 5, "medium": 3, "hard": 1}[review_data.confidence]
    progress.ease_factor = progress.ease_factor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    progress.ease_factor = max(1.3, progress.ease_factor)
    
    # Award XP
    xp_earned = 5  # Base XP for flashcard review
    current_user.total_xp += xp_earned
    current_user.level = (current_user.total_xp // 1000) + 1
    
    db.commit()
    db.refresh(progress)
    
    return progress


@router.get("/deck/{deck_id}/progress", response_model=List[FlashcardProgressResponse])
async def get_deck_progress(
    deck_id: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get progress for all cards in a deck
    
    Args:
        deck_id: Deck identifier
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        List of card progress records
    """
    progress = db.query(FlashcardProgress).filter(
        FlashcardProgress.user_id == current_user.id,
        FlashcardProgress.deck_id == deck_id
    ).all()
    
    return progress


@router.get("/deck/{deck_id}/due", response_model=List[FlashcardProgressResponse])
async def get_due_cards(
    deck_id: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get cards due for review in a deck
    
    Args:
        deck_id: Deck identifier
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        List of cards due for review
    """
    now = datetime.utcnow()
    
    due_cards = db.query(FlashcardProgress).filter(
        FlashcardProgress.user_id == current_user.id,
        FlashcardProgress.deck_id == deck_id,
        FlashcardProgress.next_review <= now
    ).order_by(FlashcardProgress.box, FlashcardProgress.next_review).all()
    
    return due_cards


@router.get("/deck/{deck_id}/stats")
async def get_deck_stats(
    deck_id: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """
    Get statistics for a deck
    
    Args:
        deck_id: Deck identifier
        current_user: Current authenticated user
        db: Database session
        
    Returns:
        Deck statistics
    """
    all_progress = db.query(FlashcardProgress).filter(
        FlashcardProgress.user_id == current_user.id,
        FlashcardProgress.deck_id == deck_id
    ).all()
    
    if not all_progress:
        return {
            "total": 0,
            "new": 0,
            "learning": 0,
            "reviewing": 0,
            "mastered": 0,
            "due_today": 0
        }
    
    now = datetime.utcnow()
    
    new_cards = sum(1 for p in all_progress if p.review_count == 0)
    learning = sum(1 for p in all_progress if p.box <= 2 and p.review_count > 0)
    reviewing = sum(1 for p in all_progress if 3 <= p.box <= 5)
    mastered = sum(1 for p in all_progress if p.box > 5)
    due_today = sum(1 for p in all_progress if p.next_review <= now)
    
    return {
        "total": len(all_progress),
        "new": new_cards,
        "learning": learning,
        "reviewing": reviewing,
        "mastered": mastered,
        "due_today": due_today,
        "average_ease": round(sum(p.ease_factor for p in all_progress) / len(all_progress), 2)
    }
