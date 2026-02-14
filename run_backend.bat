@echo off
echo Installing requirements...
python -m pip install -r backend/requirements.txt
echo.
echo Starting AASHRAY Backend...
echo Server running at http://localhost:8000
python backend/main.py
pause
