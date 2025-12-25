# 1. Check if Docker is running
Write-Host "Checking if Docker is running..." -ForegroundColor Cyan

# We use 'docker info' because it checks the daemon, not just the CLI
docker info >$null 2>&1

if ($LastExitCode -eq 0) {
    # 2. Start all services if Docker is healthy
    Write-Host "🐳 Docker is running! Starting all services..." -ForegroundColor Green
    
    # Start without rebuilding (faster, avoids network issues)
    # Use 'docker-compose up --build -d' only if you made code changes
    docker-compose up -d
    
    Write-Host "🚀 Services are starting. Check http://localhost:5000 (Backend) or http://localhost:3000 (Frontend)" -ForegroundColor Yellow
} else {
    # This block handles the case where Docker is closed or starting
    Write-Host "❌ Error: Docker is not running." -ForegroundColor Red
    Write-Host "Please start 'Docker Desktop' and try running this script again." -ForegroundColor White
}