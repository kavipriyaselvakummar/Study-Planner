from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
try:
    from backend import database, models, schemas
    from backend.routers.users import get_current_user
except ImportError:
    import database, models, schemas
    from .users import get_current_user
from typing import List
import datetime

router = APIRouter(tags=["progress"])

@router.post("/update-progress", response_model=schemas.Progress)
def update_progress(progress: schemas.ProgressCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    new_progress = models.Progress(**progress.dict(), user_id=current_user.id)
    db.add(new_progress)
    db.commit()
    db.refresh(new_progress)
    return new_progress

@router.get("/progress", response_model=List[schemas.Progress])
def get_progress(db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    return db.query(models.Progress).filter(models.Progress.user_id == current_user.id).all()
