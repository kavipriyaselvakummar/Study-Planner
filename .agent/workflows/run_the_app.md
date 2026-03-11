---
description: how to run the Smart Study Planner application
---

### Backend (FastAPI) Setup

> **IMPORTANT**: Always run from the **project root** (`SmartStudyPlanner/`), NOT from inside `backend/`.
> The imports use `from backend import ...` which requires Python to see `backend` as a package.

1. Open terminal in the project root (`SmartStudyPlanner/`):
2. Activate the virtual environment:
   ```powershell
   & "backend\venv\Scripts\Activate.ps1"
   ```
3. Install dependencies (first time only):
   ```powershell
   pip install -r backend\requirements.txt
   ```
4. Run the backend server:
   ```powershell
   python -m uvicorn backend.main:app --reload
   ```
5. API will be available at `http://localhost:8000`
6. API docs at `http://localhost:8000/docs`

### Frontend (Next.js) Setup
1. Open a **new** terminal tab and navigate to the frontend directory:
   ```powershell
   cd frontend
   ```
2. Install dependencies (first time only):
   ```powershell
   npm install
   ```
3. Run the development server:
   ```powershell
   npm run dev
   ```
4. Access the app at `http://localhost:3000`.
   - The root (`/`) will redirect you to the Dashboard.
   - Login at `/auth/login`.
