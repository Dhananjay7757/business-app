# Vegetable Business Platform - India

A comprehensive web platform connecting vegetable producers across different regions in India, showing real-time prices, quantities, and transportation options.

## 🌟 Features

- **Multi-Region Support**: Track vegetable prices across different states and districts in India
- **Price Comparison**: Compare prices between regions to identify best deals
- **Transport Management**: View available transport routes and costs between regions
- **Real-time Data**: Dynamic pricing and quantity updates
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🏗️ Architecture

- **Frontend**: React.js with modern UI/UX
- **Backend**: Flask (Python) REST API
- **Database**: PostgreSQL
- **Containerization**: Docker & Docker Compose
- **CI/CD**: GitHub Actions

## 📋 Prerequisites

- Docker & Docker Compose
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)
- Git

## 🚀 Quick Start

### Using Docker (Recommended)

```bash
# Clone the repository
git clone <your-repo-url>
cd business-app

# Start all services
docker-compose up --build

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000
```

### Local Development

#### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database
POSTGRES_USER=vegadmin
POSTGRES_PASSWORD=vegpass123
POSTGRES_DB=vegetable_db

# Backend
FLASK_ENV=development
DATABASE_URL=postgresql://vegadmin:vegpass123@db:5432/vegetable_db

# Frontend
REACT_APP_API_URL=http://localhost:5000
```

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/regions` | Get all regions |
| GET | `/api/vegetables` | Get all vegetables |
| GET | `/api/prices` | Get vegetable prices by region |
| GET | `/api/transport` | Get transport routes and costs |
| POST | `/api/prices` | Add new price entry |
| POST | `/api/transport` | Add transport route |

## 🏷️ Git Tagging

```bash
# Create a new version tag
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0

# List all tags
git tag -l

# Delete a tag
git tag -d v1.0.0
git push origin --delete v1.0.0
```

## 🐳 Docker Commands

```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Remove all containers and volumes
docker-compose down -v

# Rebuild specific service
docker-compose build backend
docker-compose up -d backend
```

## 🔄 CI/CD Pipeline

The project uses GitHub Actions for automated testing and deployment:

1. **Build**: Compiles both frontend and backend
2. **Test**: Runs unit and integration tests
3. **Docker**: Builds and pushes Docker images
4. **Deploy**: Deploys to production (configure in workflow)

Triggered on:
- Push to `main` branch
- Pull requests
- New tags

## 📁 Project Structure

```
business-app/
├── .git/
├── .gitignore
├── README.md
├── docker-compose.yml
├── .github/
│   └── workflows/
│       └── ci-cd.yml
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   ├── app.py
│   ├── data_manager.py
│   └── models.py
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── public/
│   └── src/
│       ├── components/
│       ├── App.js
│       └── App.css
└── database/
    └── init.sql
```

## 🧪 Testing

```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Contact

For questions or support, please open an issue in the repository.

---

Made with ❤️ for Indian Vegetable Farmers and Traders
