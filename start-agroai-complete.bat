@echo off
echo ========================================
echo    AgroAI Jharkhand Edition - Complete
echo ========================================
echo.

echo Starting AgroAI Complete Backend...
cd backend
start "AgroAI Backend" cmd /k "node agroai-server.js"
timeout /t 3 /nobreak > nul

echo.
echo Starting ML API Server...
cd ..\ml-model
start "AgroAI ML API" cmd /k "python ml_api_server.py"
timeout /t 3 /nobreak > nul

echo.
echo Starting Frontend Development Server...
cd ..\frontend
start "AgroAI Frontend" cmd /k "npm start"
timeout /t 3 /nobreak > nul

echo.
echo ========================================
echo    AgroAI Complete is Starting...
echo ========================================
echo.
echo Backend API: http://localhost:5000
echo ML API:      http://localhost:8001
echo Frontend:    http://localhost:3000
echo.
echo Features Available:
echo - Jharkhand-specific crop recommendations
echo - AI disease detection with crop autocomplete
echo - Satellite data integration (mock)
echo - Marketplace and targeted ads
echo - Voice assistant (Hindi/English)
echo - Weather alerts and notifications
echo - Knowledge base with local articles
echo - PWA with offline capabilities
echo.
echo Press any key to open AgroAI in your browser...
pause > nul

start http://localhost:3000

echo.
echo AgroAI Complete is now running!
echo Close this window to keep the servers running.
echo.
pause
