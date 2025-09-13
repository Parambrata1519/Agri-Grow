@echo off
echo Starting AgroAI Smart Crop Recommender...
echo.

echo Starting Backend Server...
start "AgroAI Backend" cmd /k "cd backend && node basic-server.js"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "AgroAI Frontend" cmd /k "cd frontend && python -m http.server 3000"

timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo AgroAI is now running!
echo ========================================
echo.
echo Backend API: http://localhost:5000
echo Frontend:    http://localhost:3000
echo.
echo Open your browser and go to: http://localhost:3000
echo.
echo Press any key to exit...
pause >nul
