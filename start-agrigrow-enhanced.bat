@echo off
echo ========================================
echo    AgriGrow - Enhanced Startup Script
echo ========================================
echo.

echo Starting AgriGrow Enhanced Backend...
cd backend
start "AgriGrow Backend" cmd /k "node enhanced-server.js"
timeout /t 3 /nobreak > nul

echo.
echo Starting AgriGrow Enhanced Frontend...
cd ..
start "AgriGrow Frontend" cmd /k "python -m http.server 3000"
timeout /t 2 /nobreak > nul

echo.
echo ========================================
echo    AgriGrow Enhanced is Starting...
echo ========================================
echo.
echo Backend API: http://localhost:5000
echo Frontend:    http://localhost:3000
echo Enhanced UI: http://localhost:3000/agrigrow-enhanced.html
echo.
echo Features Available:
echo - Hyper-localized crop recommendations
echo - Real-time market price analysis
echo - Profitability calculations
echo - AI voice assistant (Hindi/English)
echo - Disease detection with CNN
echo - Community knowledge sharing
echo - Sustainability dashboard
echo - Offline-first PWA capabilities
echo.
echo Press any key to open AgriGrow in your browser...
pause > nul

start http://localhost:3000/agrigrow-enhanced.html

echo.
echo AgriGrow Enhanced is now running!
echo Close this window to keep the servers running.
echo.
pause
