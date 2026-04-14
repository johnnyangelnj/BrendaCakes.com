from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.db import get_db
from app.models import GalleryItem
from app.schemas import GalleryItemResponse, GalleryItemCreate

router = APIRouter()


@router.get("/", response_model=List[GalleryItemResponse])
def get_gallery_items(db: Session = Depends(get_db)):
    """Get all gallery items"""
    items = db.query(GalleryItem).order_by(GalleryItem.created_at.desc()).all()
    return items


@router.get("/{item_id}", response_model=GalleryItemResponse)
def get_gallery_item(item_id: int, db: Session = Depends(get_db)):
    """Get a specific gallery item"""
    item = db.query(GalleryItem).filter(GalleryItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Gallery item not found")
    return item


@router.post("/", response_model=GalleryItemResponse, status_code=201)
def create_gallery_item(item: GalleryItemCreate, db: Session = Depends(get_db)):
    """Upload a new gallery item (admin only in production)"""
    db_item = GalleryItem(**item.model_dump())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item
