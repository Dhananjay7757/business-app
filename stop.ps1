# Stop Script for Vegetable Business Platform

Write-Host "🛑 Stopping Vegetable Business Platform..." -ForegroundColor Yellow
Write-Host ""

docker-compose down

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ All services stopped successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "💡 To remove all data (including database):" -ForegroundColor Cyan
    Write-Host "   docker-compose down -v" -ForegroundColor Gray
} else {
    Write-Host ""
    Write-Host "❌ Failed to stop services" -ForegroundColor Red
}
