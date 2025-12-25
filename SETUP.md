# Getting Started with Vegetable Business Platform

This guide will help you set up and run the complete application.

## Prerequisites

Make sure you have the following installed:
- Docker Desktop (Windows/Mac) or Docker Engine + Docker Compose (Linux)
- Git
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)

## Quick Start with Docker

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd business-app
```

### 2. Start All Services

```bash
docker-compose up --build
```

This will start:
- PostgreSQL database on port 5432
- Flask backend API on port 5000
- React frontend on port 3000

### 3. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/health

## Local Development Setup

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set environment variables
$env:DATABASE_URL="postgresql://vegadmin:vegpass123@localhost:5432/vegetable_db"
$env:FLASK_ENV="development"

# Run the backend
python app.py
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Set environment variable
$env:REACT_APP_API_URL="http://localhost:5000"

# Start development server
npm start
```

### Database Setup

```bash
# Start PostgreSQL with Docker
docker run -d `
  --name vegdb `
  -e POSTGRES_USER=vegadmin `
  -e POSTGRES_PASSWORD=vegpass123 `
  -e POSTGRES_DB=vegetable_db `
  -p 5432:5432 `
  -v ${PWD}/database/init.sql:/docker-entrypoint-initdb.d/init.sql `
  postgres:15-alpine
```

## Git Workflow

### Initialize Git Repository

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Vegetable Business Platform"

# Add remote repository
git remote add origin <your-github-repo-url>

# Push to GitHub
git push -u origin main
```

### Creating Tags (Versioning)

```bash
# Create a new version tag
git tag -a v1.0.0 -m "Release version 1.0.0"

# Push tag to remote
git push origin v1.0.0

# List all tags
git tag -l

# Delete a tag locally
git tag -d v1.0.0

# Delete a tag from remote
git push origin --delete v1.0.0
```

### Branch Management

```bash
# Create a new feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push to remote
git push origin feature/new-feature

# Switch back to main
git checkout main

# Merge feature branch
git merge feature/new-feature

# Delete feature branch
git branch -d feature/new-feature
```

## Docker Commands

### Build and Run

```bash
# Build all images
docker-compose build

# Start services in detached mode
docker-compose up -d

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f backend
```

### Troubleshooting

```bash
# Stop all services
docker-compose down

# Stop and remove volumes (fresh start)
docker-compose down -v

# Rebuild specific service
docker-compose build backend
docker-compose up -d backend

# Check service status
docker-compose ps

# Execute command in running container
docker-compose exec backend python --version
docker-compose exec frontend npm --version
docker-compose exec db psql -U vegadmin -d vegetable_db
```

### Clean Up

```bash
# Remove all containers and networks
docker-compose down

# Remove all containers, networks, and volumes
docker-compose down -v

# Remove unused Docker images
docker image prune -a

# Remove everything
docker system prune -a --volumes
```

## Testing

### Backend Tests

```bash
cd backend
pip install pytest pytest-cov
pytest
```

### Frontend Tests

```bash
cd frontend
npm test
```

## Environment Variables

### Backend (.env)

```env
DATABASE_URL=postgresql://vegadmin:vegpass123@db:5432/vegetable_db
FLASK_ENV=development
FLASK_APP=app.py
```

### Frontend (.env)

```env
REACT_APP_API_URL=http://localhost:5000
```

## API Endpoints

### Health Check
- `GET /health` - Check API health

### Regions
- `GET /api/regions` - Get all regions
- `GET /api/regions?state=Maharashtra` - Filter by state
- `POST /api/regions` - Add new region
- `GET /api/states` - Get all states
- `GET /api/states/summary` - Get states summary

### Vegetables
- `GET /api/vegetables` - Get all vegetables
- `POST /api/vegetables` - Add new vegetable
- `GET /api/vegetables/:id` - Get specific vegetable

### Prices
- `GET /api/prices` - Get all prices
- `GET /api/prices?vegetable_id=1` - Filter by vegetable
- `GET /api/prices?region_id=1` - Filter by region
- `GET /api/prices?state=Maharashtra` - Filter by state
- `POST /api/prices` - Add new price
- `GET /api/prices/compare/:vegetable_id` - Compare prices

### Transport
- `GET /api/transport` - Get all routes
- `GET /api/transport?from_region_id=1` - Filter by source
- `POST /api/transport` - Add new route
- `POST /api/transport/calculate` - Calculate transport cost

### Analytics
- `GET /api/analytics/best-deals` - Get best deals
- `GET /api/analytics/best-deals?limit=20` - Limit results

## Deployment

### GitHub Container Registry

The CI/CD pipeline automatically builds and pushes Docker images to GitHub Container Registry on every push to main branch.

```bash
# Pull images
docker pull ghcr.io/your-username/business-app-backend:main
docker pull ghcr.io/your-username/business-app-frontend:main

# Run with pulled images
docker run -d -p 5000:5000 ghcr.io/your-username/business-app-backend:main
docker run -d -p 3000:3000 ghcr.io/your-username/business-app-frontend:main
```

### Production Deployment

For production deployment, configure the following:

1. Update environment variables
2. Use production database
3. Configure SSL/TLS certificates
4. Set up load balancer
5. Configure monitoring and logging

## Troubleshooting

### Backend won't start
- Check if PostgreSQL is running
- Verify DATABASE_URL is correct
- Check if port 5000 is available

### Frontend won't connect to backend
- Verify REACT_APP_API_URL is set correctly
- Check if backend is running on port 5000
- Check CORS settings in backend

### Database connection fails
- Ensure PostgreSQL container is running
- Verify database credentials
- Check if port 5432 is available

### Docker build fails
- Clear Docker cache: `docker-compose build --no-cache`
- Check Dockerfile syntax
- Verify all dependencies are available

## Support

For issues and questions:
- Open an issue on GitHub
- Check the documentation
- Contact the development team

---

Happy Coding! 🚀
