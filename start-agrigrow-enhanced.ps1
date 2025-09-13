# AgriGrow Enhanced Startup Script
Write-Host "========================================" -ForegroundColor Green
Write-Host "   AgriGrow - Enhanced Startup Script" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

Write-Host "Starting AgriGrow Enhanced Backend..." -ForegroundColor Yellow
Set-Location "backend"
Start-Process -FilePath "node" -ArgumentList "enhanced-server.js" -WindowStyle Normal
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "Starting AgriGrow Enhanced Frontend..." -ForegroundColor Yellow
Set-Location ".."
Start-Process -FilePath "python" -ArgumentList "-m", "http.server", "3000" -WindowStyle Normal
Start-Sleep -Seconds 2

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   AgriGrow Enhanced is Starting..." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Backend API: http://localhost:5000" -ForegroundColor Cyan
Write-Host "Frontend:    http://localhost:3000" -ForegroundColor Cyan
Write-Host "Enhanced UI: http://localhost:3000/agrigrow-enhanced.html" -ForegroundColor Cyan
Write-Host ""
Write-Host "Features Available:" -ForegroundColor Magenta
Write-Host "- Hyper-localized crop recommendations" -ForegroundColor White
Write-Host "- Real-time market price analysis" -ForegroundColor White
Write-Host "- Profitability calculations" -ForegroundColor White
Write-Host "- AI voice assistant (Hindi/English)" -ForegroundColor White
Write-Host "- Disease detection with CNN" -ForegroundColor White
Write-Host "- Community knowledge sharing" -ForegroundColor White
Write-Host "- Sustainability dashboard" -ForegroundColor White
Write-Host "- Offline-first PWA capabilities" -ForegroundColor White
Write-Host ""
Write-Host "Opening AgriGrow Enhanced in your browser..." -ForegroundColor Yellow

Start-Process "http://localhost:3000/agrigrow-enhanced.html"

Write-Host ""
Write-Host "AgriGrow Enhanced is now running!" -ForegroundColor Green
Write-Host "Close this window to keep the servers running." -ForegroundColor Yellow
Write-Host ""
Read-Host "Press Enter to continue"
