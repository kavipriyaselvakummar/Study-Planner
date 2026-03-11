import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv

load_dotenv()

SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL")

def create_engine_with_fallback(url):
    if not url or not url.startswith("postgresql"):
        print("Using SQLite (No DATABASE_URL or not a PostgreSQL URL)")
        return create_engine("sqlite:///./study_planner.db", connect_args={"check_same_thread": False})
    
    try:
        # Try to create a connection to verify Postgres is reachable
        temp_engine = create_engine(url)
        with temp_engine.connect() as conn:
            pass
        print("Successfully connected to PostgreSQL")
        return temp_engine
    except Exception as e:
        print(f"PostgreSQL connection failed: {e}. Falling back to SQLite.")
        return create_engine("sqlite:///./study_planner.db", connect_args={"check_same_thread": False})

engine = create_engine_with_fallback(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
