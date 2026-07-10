@echo off
REM Tasker - Start the app on Windows
REM This script starts a local HTTP server and opens the app in your browser

echo Tasker - Task Manager Starting...
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo Error: Python is not installed or not in PATH
    echo Please install Python from https://www.python.org/downloads/
    echo Or install Node.js for npm http-server
    pause
    exit /b 1
)

REM Check if port 8000 is available
netstat -ano | findstr :8000 >nul
if not errorlevel 1 (
    echo Warning: Port 8000 is already in use
    echo Trying port 8080 instead...
    start http://localhost:8080
    python -m http.server 8080
) else (
    REM Open the app in default browser
    start http://localhost:8000
    
    REM Start the HTTP server
    echo Server starting on http://localhost:8000
    echo Press Ctrl+C to stop the server
    echo.
    python -m http.server 8000
)
