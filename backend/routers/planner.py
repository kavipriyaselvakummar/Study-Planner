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

router = APIRouter(tags=["schedule"])

@router.post("/generate-schedule", response_model=List[schemas.StudySchedule])
def generate_schedule(db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    subjects = db.query(models.Subject).filter(models.Subject.user_id == current_user.id).all()
    if not subjects:
        raise HTTPException(status_code=400, detail="No subjects found to generate schedule")
    
    new_schedules = []
    start_date = datetime.date.today() + datetime.timedelta(days=1)
    
    db.query(models.StudySchedule).filter(models.StudySchedule.user_id == current_user.id).delete()

    for i, sub in enumerate(subjects):
        topic = db.query(models.Topic).filter(models.Topic.subject_id == sub.id, models.Topic.status == "pending").first()
        if not topic:
            continue

        schedule_entry = models.StudySchedule(
            scheduled_date=start_date + datetime.timedelta(days=i),
            subject_id=sub.id,
            topic_id=topic.id,
            user_id=current_user.id,
            completion_status=False
        )
        db.add(schedule_entry)
        new_schedules.append(schedule_entry)
    
    db.commit()
    for s in new_schedules:
        db.refresh(s)
    
    return new_schedules

@router.get("/schedule", response_model=List[schemas.StudySchedule])
def get_schedule(db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    return db.query(models.StudySchedule).filter(models.StudySchedule.user_id == current_user.id).all()
