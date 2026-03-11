import sys
import os

# Ensure the project root (SmartStudyPlanner/) is in Python's path
# This makes "from backend import ..." work from ANY directory
_project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if _project_root not in sys.path:
    sys.path.insert(0, _project_root)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

try:
    from backend import database, models, schemas
    from backend.routers import users, subjects, planner, progress, chatbot
except ImportError:
    import database, models, schemas
    from routers import users, subjects, planner, progress, chatbot

# Initialize Database
database.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Smart AI Study Planner API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers with no prefix to match exact requested paths
app.include_router(users.router)
app.include_router(subjects.router)
app.include_router(planner.router)
app.include_router(progress.router)
app.include_router(chatbot.router)

@app.get("/")
async def root():
    return {"message": "Smart AI Study Planner API is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
