from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
try:
    from backend import database, models, schemas
    from backend.routers.users import get_current_user
except ImportError:
    import database, models, schemas
    from .users import get_current_user
from typing import List
from openai import OpenAI
import os

router = APIRouter(tags=["chatbot"])

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY", "your-api-key"))

@router.post("/ask-doubt", response_model=schemas.DoubtResponse)
async def ask_doubt(doubt: schemas.DoubtCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    api_key = os.getenv("OPENAI_API_KEY")
    answer = ""
    
    if not api_key or api_key == "your-openai-api-key-here":
        answer = f"AI assistance is currently unavailable (OpenAI API key missing). I'm here to help with: {doubt.question}. Please set up your API key in the backend .env file."
    else:
        try:
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are a helpful study assistant. Answer student doubts concisely."},
                    {"role": "user", "content": doubt.question}
                ]
            )
            answer = response.choices[0].message.content
        except Exception as e:
            answer = f"I encountered an error while processing your doubt: {str(e)}. However, as your study assistant, I recommend reviewing relevant topics for: {doubt.question}"
            print(f"OpenAI error: {e}")

    new_doubt = models.Doubt(
        user_id=current_user.id,
        question=doubt.question,
        answer=answer
    )
    db.add(new_doubt)
    db.commit()
    db.refresh(new_doubt)
    return new_doubt

@router.get("/doubt-history", response_model=List[schemas.DoubtResponse])
def get_doubt_history(db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    return db.query(models.Doubt).filter(models.Doubt.user_id == current_user.id).order_by(models.Doubt.timestamp.desc()).all()
