from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime, date

# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    name: Optional[str] = None

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# Topic Schemas
class TopicBase(BaseModel):
    topic_name: str
    difficulty: int
    status: str = "pending"

class TopicCreate(TopicBase):
    subject_id: int

class Topic(TopicBase):
    id: int
    subject_id: int
    class Config:
        from_attributes = True

# Subject Schemas
class SubjectBase(BaseModel):
    subject_name: str
    exam_date: date
    difficulty_level: int

class SubjectCreate(SubjectBase):
    pass

class Subject(SubjectBase):
    id: int
    user_id: int
    topics: List[Topic] = []
    class Config:
        from_attributes = True

# Schedule Schemas
class StudyScheduleBase(BaseModel):
    subject_id: int
    topic_id: int
    scheduled_date: date
    completion_status: bool = False

class StudyScheduleCreate(StudyScheduleBase):
    pass

class StudySchedule(StudyScheduleBase):
    id: int
    user_id: int
    class Config:
        from_attributes = True

# Progress Schemas
class ProgressBase(BaseModel):
    study_hours: float
    topics_completed: int
    weekly_productivity: float

class ProgressCreate(ProgressBase):
    pass

class Progress(ProgressBase):
    id: int
    user_id: int
    class Config:
        from_attributes = True

# Doubt Schemas
class DoubtBase(BaseModel):
    question: str

class DoubtCreate(DoubtBase):
    pass

class DoubtResponse(DoubtBase):
    answer: str
    timestamp: datetime
    class Config:
        from_attributes = True
