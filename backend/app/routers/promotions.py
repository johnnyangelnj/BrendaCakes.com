from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
from app.db import get_db
from app.models import Promotion
from app.schemas import PromotionResponse, PromotionCreate

router = APIRouter()


@router.get("/", response_model=List[PromotionResponse])
def get_active_promotions(db: Session = Depends(get_db)):
    """Get all active promotions"""
    now = datetime.utcnow()
    promotions = (
        db.query(Promotion)
        .filter(
            Promotion.active == 1,
            (Promotion.expires_at.is_(None)) | (Promotion.expires_at > now),
        )
        .all()
    )
    return promotions


@router.get("/{promo_id}", response_model=PromotionResponse)
def get_promotion(promo_id: int, db: Session = Depends(get_db)):
    """Get a specific promotion"""
    promo = db.query(Promotion).filter(Promotion.id == promo_id).first()
    if not promo:
        raise HTTPException(status_code=404, detail="Promotion not found")
    return promo


@router.post("/", response_model=PromotionResponse, status_code=201)
def create_promotion(promo: PromotionCreate, db: Session = Depends(get_db)):
    """Create a new promotion (admin only in production)"""
    db_promo = Promotion(**promo.model_dump())
    db.add(db_promo)
    db.commit()
    db.refresh(db_promo)
    return db_promo
