# AgroAI Jharkhand Edition - Complete Startup Script
Write-Host "========================================" -ForegroundColor Green
Write-Host "   AgroAI Jharkhand Edition - Complete" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

Write-Host "Starting AgroAI Complete Backend..." -ForegroundColor Yellow
Set-Location "backend"
Start-Process -FilePath "node" -ArgumentList "agroai-server.js" -WindowStyle Normal
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "Starting ML API Server..." -ForegroundColor Yellow
Set-Location "..\ml-model"
Start-Process -FilePath "python" -ArgumentList "ml_api_server.py" -WindowStyle Normal
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "Starting Frontend Development Server..." -ForegroundColor Yellow
Set-Location "..\frontend"
Start-Process -FilePath "npm" -ArgumentList "start" -WindowStyle Normal
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   AgroAI Complete is Starting..." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Backend API: http://localhost:5000" -ForegroundColor Cyan
Write-Host "ML API:      http://localhost:8001" -ForegroundColor Cyan
Write-Host "Frontend:    http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Features Available:" -ForegroundColor Magenta
Write-Host "- Jharkhand-specific crop recommendations" -ForegroundColor White
Write-Host "- AI disease detection with crop autocomplete" -ForegroundColor White
Write-Host "- Satellite data integration (mock)" -ForegroundColor White
Write-Host "- Marketplace and targeted ads" -ForegroundColor White
Write-Host "- Voice assistant (Hindi/English)" -ForegroundColor White
Write-Host "- Weather alerts and notifications" -ForegroundColor White
Write-Host "- Knowledge base with local articles" -ForegroundColor White
Write-Host "- PWA with offline capabilities" -ForegroundColor White
Write-Host ""
Write-Host "Opening AgroAI in your browser..." -ForegroundColor Yellow

Start-Process "http://localhost:3000"

Write-Host ""
Write-Host "AgroAI Complete is now running!" -ForegroundColor Green
Write-Host "Close this window to keep the servers running." -ForegroundColor Yellow
Write-Host ""
Read-Host "Press Enter to continue"
