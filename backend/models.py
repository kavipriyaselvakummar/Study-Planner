from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Boolean, Float, Text, Date
from sqlalchemy.orm import relationship
try:
    from backend import database
except ImportError:
    import database
Base = database.Base
import datetime
from datetime import timezone

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, unique=True, index=True)
    password = Column(String)  # Hashed
    created_at = Column(DateTime, default=lambda: datetime.datetime.now(timezone.utc))

    subjects = relationship("Subject", back_populates="user")
    schedules = relationship("StudySchedule", back_populates="user")
    progress_records = relationship("Progress", back_populates="user")
    doubts = relationship("Doubt", back_populates="user")

class Subject(Base):
    __tablename__ = "subjects"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    subject_name = Column(String, index=True)
    exam_date = Column(Date)
    difficulty_level = Column(Integer)

    user = relationship("User", back_populates="subjects")
    topics = relationship("Topic", back_populates="subject")
    schedules = relationship("StudySchedule", back_populates="subject")

class Topic(Base):
    __tablename__ = "topics"

    id = Column(Integer, primary_key=True, index=True)
    subject_id = Column(Integer, ForeignKey("subjects.id"))
    topic_name = Column(String, index=True)
    difficulty = Column(Integer)
    status = Column(String, default="pending")  # pending/completed

    subject = relationship("Subject", back_populates="topics")
    schedules = relationship("StudySchedule", back_populates="topic")

class StudySchedule(Base):
    __tablename__ = "study_schedules"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    subject_id = Column(Integer, ForeignKey("subjects.id"))
    topic_id = Column(Integer, ForeignKey("topics.id"))
    scheduled_date = Column(Date)
    completion_status = Column(Boolean, default=False)

    user = relationship("User", back_populates="schedules")
    subject = relationship("Subject", back_populates="schedules")
    topic = relationship("Topic", back_populates="schedules")

class Progress(Base):
    __tablename__ = "progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    study_hours = Column(Float)
    topics_completed = Column(Integer)
    weekly_productivity = Column(Float)

    user = relationship("User", back_populates="progress_records")

class Doubt(Base):
    __tablename__ = "doubts"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    question = Column(Text)
    answer = Column(Text)
    timestamp = Column(DateTime, default=lambda: datetime.datetime.now(timezone.utc))

    user = relationship("User", back_populates="doubts")
