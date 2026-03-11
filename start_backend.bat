@echo off
echo Starting Smart Study Planner Backend...
echo.
echo IMPORTANT: Running from SmartStudyPlanner root folder (required for imports to work)
echo.
cd /d "%~dp0"
backend\venv\Scripts\python.exe -m uvicorn backend.main:app --reload
pause
