@echo off
echo Installing AASHRAY dependencies...
echo.

cd /d "%~dp0"

call npm install

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✓ Dependencies installed successfully!
    echo.
    echo To start the development server, run:
    echo   npm run dev
    echo.
    echo Or double-click: start-dev.bat
    pause
) else (
    echo.
    echo ✗ Installation failed. Please check the error messages above.
    pause
)
