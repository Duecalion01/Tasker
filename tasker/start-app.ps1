# Tasker - Start the app on Windows (PowerShell version)
# This script starts a local HTTP server and opens the app in your browser

Write-Host "Tasker - Task Manager Starting..." -ForegroundColor Green
Write-Host ""

# Check if Python is installed
try {
    $pythonVersion = python --version 2>&1
    Write-Host "Found Python: $pythonVersion" -ForegroundColor Green
}
catch {
    Write-Host "Error: Python is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Python from https://www.python.org/downloads/" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit
}

# Check if port 8000 is available
$port = 8000
$portInUse = Test-NetConnection -ComputerName localhost -Port $port -WarningAction SilentlyContinue | Select-Object -ExpandProperty TcpTestSucceeded

if ($portInUse -eq $true) {
    Write-Host "Warning: Port 8000 is already in use" -ForegroundColor Yellow
    $port = 8080
    Write-Host "Using port $port instead" -ForegroundColor Yellow
}

# Open in browser
$url = "http://localhost:$port"
Write-Host "Opening $url in your browser..." -ForegroundColor Green
Start-Process $url

# Start the HTTP server
Write-Host ""
Write-Host "Server starting on $url" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

& python -m http.server $port
