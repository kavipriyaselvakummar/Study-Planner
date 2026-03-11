from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
try:
    from backend import database, models, schemas
    from backend.routers.users import get_current_user
except ImportError:
    import database, models, schemas
    from .users import get_current_user
from typing import List

router = APIRouter(tags=["subjects"])

@router.post("/subjects", response_model=schemas.Subject)
def create_subject(subject: schemas.SubjectCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    new_subject = models.Subject(**subject.model_dump(), user_id=current_user.id)
    db.add(new_subject)
    db.commit()
    db.refresh(new_subject)
    return new_subject

@router.get("/subjects", response_model=List[schemas.Subject])
def get_subjects(db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    return db.query(models.Subject).filter(models.Subject.user_id == current_user.id).all()

@router.delete("/subjects/{id}")
def delete_subject(id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    subject = db.query(models.Subject).filter(models.Subject.id == id, models.Subject.user_id == current_user.id).first()
    if not subject:
        raise HTTPException(status_code=404, detail="Subject not found")
    db.delete(subject)
    db.commit()
    return {"message": "Subject deleted successfully"}

@router.post("/topics", response_model=schemas.Topic, tags=["topics"])
def create_topic(topic: schemas.TopicCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    subject = db.query(models.Subject).filter(models.Subject.id == topic.subject_id, models.Subject.user_id == current_user.id).first()
    if not subject:
        raise HTTPException(status_code=404, detail="Subject not found")
    new_topic = models.Topic(**topic.model_dump())
    db.add(new_topic)
    db.commit()
    db.refresh(new_topic)
    return new_topic

@router.get("/topics", response_model=List[schemas.Topic], tags=["topics"])
def get_topics(db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    return db.query(models.Topic).join(models.Subject).filter(models.Subject.user_id == current_user.id).all()
