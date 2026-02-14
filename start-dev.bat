@echo off
echo Starting AASHRAY development server...
echo.
echo The browser will open automatically at http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

cd /d "%~dp0"

call npm run dev
