# System Health Check Script
# Verify all components are working correctly

Write-Host "🔍 Vegetable Business Platform - Health Check" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

$allHealthy = $true

# Check Docker
Write-Host "Checking Docker..." -ForegroundColor Yellow
try {
    docker info | Out-Null
    Write-Host "✅ Docker is running" -ForegroundColor Green
} catch {
    Write-Host "❌ Docker is not running" -ForegroundColor Red
    $allHealthy = $false
}
Write-Host ""

# Check if services are running
Write-Host "Checking Services..." -ForegroundColor Yellow
$services = docker-compose ps --services 2>$null

if ($services) {
    # Check Database
    $dbStatus = docker-compose ps db 2>$null | Select-String "Up"
    if ($dbStatus) {
        Write-Host "✅ Database (PostgreSQL) is running" -ForegroundColor Green
    } else {
        Write-Host "❌ Database is not running" -ForegroundColor Red
        $allHealthy = $false
    }

    # Check Backend
    $backendStatus = docker-compose ps backend 2>$null | Select-String "Up"
    if ($backendStatus) {
        Write-Host "✅ Backend (Flask) is running" -ForegroundColor Green
        
        # Test backend health endpoint
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:5000/health" -TimeoutSec 5 -UseBasicParsing
            if ($response.StatusCode -eq 200) {
                Write-Host "   ✅ Backend health check passed" -ForegroundColor Green
            }
        } catch {
            Write-Host "   ⚠️  Backend health check failed" -ForegroundColor Yellow
        }
    } else {
        Write-Host "❌ Backend is not running" -ForegroundColor Red
        $allHealthy = $false
    }

    # Check Frontend
    $frontendStatus = docker-compose ps frontend 2>$null | Select-String "Up"
    if ($frontendStatus) {
        Write-Host "✅ Frontend (React) is running" -ForegroundColor Green
        
        # Test frontend
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 5 -UseBasicParsing
            if ($response.StatusCode -eq 200) {
                Write-Host "   ✅ Frontend is accessible" -ForegroundColor Green
            }
        } catch {
            Write-Host "   ⚠️  Frontend might still be starting up" -ForegroundColor Yellow
        }
    } else {
        Write-Host "❌ Frontend is not running" -ForegroundColor Red
        $allHealthy = $false
    }
} else {
    Write-Host "❌ No services are running" -ForegroundColor Red
    Write-Host "   Run './start.ps1' to start services" -ForegroundColor Yellow
    $allHealthy = $false
}

Write-Host ""
Write-Host "Checking Ports..." -ForegroundColor Yellow

# Check if ports are in use
$ports = @(3000, 5000, 5432)
$portNames = @{3000="Frontend"; 5000="Backend"; 5432="Database"}

foreach ($port in $ports) {
    $connection = Test-NetConnection -ComputerName localhost -Port $port -WarningAction SilentlyContinue -ErrorAction SilentlyContinue
    if ($connection.TcpTestSucceeded) {
        Write-Host "✅ Port $port ($($portNames[$port])) is open" -ForegroundColor Green
    } else {
        Write-Host "❌ Port $port ($($portNames[$port])) is not accessible" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Checking Files..." -ForegroundColor Yellow

# Check critical files
$criticalFiles = @(
    "docker-compose.yml",
    "backend/Dockerfile",
    "backend/app.py",
    "backend/requirements.txt",
    "frontend/Dockerfile",
    "frontend/package.json",
    "frontend/src/App.js",
    "database/init.sql",
    ".github/workflows/ci-cd.yml"
)

$missingFiles = @()
foreach ($file in $criticalFiles) {
    if (Test-Path $file) {
        Write-Host "✅ $file exists" -ForegroundColor Green
    } else {
        Write-Host "❌ $file is missing" -ForegroundColor Red
        $missingFiles += $file
        $allHealthy = $false
    }
}

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan

if ($allHealthy -and $services) {
    Write-Host "✅ ALL SYSTEMS OPERATIONAL!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🌐 Access Your Application:" -ForegroundColor Yellow
    Write-Host "   Frontend:  http://localhost:3000" -ForegroundColor Cyan
    Write-Host "   Backend:   http://localhost:5000" -ForegroundColor Cyan
    Write-Host "   API Docs:  http://localhost:5000/health" -ForegroundColor Cyan
} elseif (!$services) {
    Write-Host "⚠️  SERVICES NOT RUNNING" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To start services, run:" -ForegroundColor Cyan
    Write-Host "   .\start.ps1" -ForegroundColor White
} else {
    Write-Host "⚠️  SOME ISSUES DETECTED" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please check the errors above and:" -ForegroundColor Cyan
    Write-Host "   1. Make sure Docker is running" -ForegroundColor White
    Write-Host "   2. Run 'docker-compose logs' to see detailed logs" -ForegroundColor White
    Write-Host "   3. Try restarting: 'docker-compose down && docker-compose up --build'" -ForegroundColor White
}

Write-Host ""
