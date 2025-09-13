# 🚀 AgroAI Setup Guide

This guide will help you set up the AgroAI Smart Crop Recommender application on your local machine.

## 📋 Prerequisites

Before starting, ensure you have the following installed:

### Required Software
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **Python** (v3.8 or higher) - [Download here](https://python.org/)
- **PostgreSQL** (v12 or higher) - [Download here](https://postgresql.org/)
- **Git** - [Download here](https://git-scm.com/)

### Optional but Recommended
- **Docker** and **Docker Compose** - [Download here](https://docker.com/)
- **VS Code** - [Download here](https://code.visualstudio.com/)

## 🔧 Installation Steps

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd agroai-smart-crop-recommender
```

### Step 2: Database Setup

#### Option A: Using Docker (Recommended)
```bash
# Start PostgreSQL with Docker
docker run --name agroai_postgres \
  -e POSTGRES_DB=agroai_db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=agroai_password \
  -p 5432:5432 \
  -d postgres:15-alpine
```

#### Option B: Local PostgreSQL Installation
1. Install PostgreSQL on your system
2. Create a database:
   ```sql
   CREATE DATABASE agroai_db;
   CREATE USER agroai_user WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE agroai_db TO agroai_user;
   ```

### Step 3: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp env.example .env

# Edit .env file with your configuration
nano .env  # or use your preferred editor
```

**Configure your `.env` file:**
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=agroai_db
DB_USER=postgres
DB_PASSWORD=agroai_password

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# External APIs (Optional for development)
OPENWEATHER_API_KEY=your_openweather_api_key
HUGGINGFACE_API_KEY=your_huggingface_api_key

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

**Initialize the database:**
```bash
# Run database initialization script
node scripts/init-db.js
```

**Start the backend server:**
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The backend will be available at `http://localhost:5000`

### Step 4: ML Models Setup

```bash
# Navigate to ml-model directory
cd ml-model

# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Train the models
python train_models.py --all
```

This will create trained models in the `models/` directory.

### Step 5: Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will be available at `http://localhost:3000`

## 🐳 Docker Setup (Alternative)

If you prefer using Docker:

```bash
# Build and start all services
docker-compose up --build

# Run in background
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## 🧪 Testing the Setup

### 1. Test Backend API
```bash
# Health check
curl http://localhost:5000/health

# Should return:
# {"status":"OK","timestamp":"...","uptime":...,"environment":"development"}
```

### 2. Test Frontend
- Open `http://localhost:3000` in your browser
- You should see the AgroAI homepage

### 3. Test ML Models
```bash
cd ml-model
python train_models.py --test
```

## 🔑 API Keys Setup (Optional)

### OpenWeatherMap API
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your API key
3. Add it to your `.env` file

### Hugging Face API (Optional)
1. Sign up at [Hugging Face](https://huggingface.co/)
2. Get your API token
3. Add it to your `.env` file

## 🚨 Troubleshooting

### Common Issues

#### 1. Database Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution:**
- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify database exists

#### 2. Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution:**
- Change the PORT in `.env` file
- Or kill the process using the port:
  ```bash
  # Find process using port 5000
  lsof -ti:5000
  # Kill the process
  kill -9 <PID>
  ```

#### 3. Python Dependencies Error
```
ModuleNotFoundError: No module named 'tensorflow'
```
**Solution:**
- Ensure virtual environment is activated
- Install dependencies: `pip install -r requirements.txt`
- For TensorFlow issues, try: `pip install tensorflow-cpu`

#### 4. Frontend Build Error
```
Module not found: Can't resolve 'react'
```
**Solution:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Getting Help

If you encounter issues:

1. **Check the logs:**
   ```bash
   # Backend logs
   cd backend && npm run dev
   
   # Frontend logs
   cd frontend && npm start
   ```

2. **Verify all services are running:**
   ```bash
   # Check if ports are in use
   netstat -tulpn | grep :5000  # Backend
   netstat -tulpn | grep :3000  # Frontend
   netstat -tulpn | grep :5432  # Database
   ```

3. **Check environment variables:**
   ```bash
   # Verify .env file exists and has correct values
   cat backend/.env
   ```

## 📱 Mobile Testing

To test on mobile devices:

1. **Find your computer's IP address:**
   ```bash
   # On Windows
   ipconfig
   
   # On macOS/Linux
   ifconfig
   ```

2. **Update frontend proxy (if needed):**
   - Edit `frontend/package.json`
   - Change proxy to your IP: `"proxy": "http://YOUR_IP:5000"`

3. **Access from mobile:**
   - Connect mobile to same WiFi network
   - Open `http://YOUR_IP:3000` in mobile browser

## 🔄 Development Workflow

### Making Changes

1. **Backend changes:**
   - Edit files in `backend/`
   - Server auto-restarts with `npm run dev`

2. **Frontend changes:**
   - Edit files in `frontend/src/`
   - Browser auto-refreshes with `npm start`

3. **ML model changes:**
   - Edit files in `ml-model/`
   - Retrain models: `python train_models.py --all`

### Code Structure

```
agroai-smart-crop-recommender/
├── backend/                 # Node.js API server
│   ├── routes/             # API endpoints
│   ├── services/           # Business logic
│   ├── config/             # Configuration
│   └── scripts/            # Database scripts
├── frontend/               # React web app
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # App pages
│   │   ├── context/        # React context
│   │   └── hooks/          # Custom hooks
├── ml-model/               # Python ML models
│   ├── crop_recommendation_model.py
│   ├── disease_detection_model.py
│   └── train_models.py
└── docs/                   # Documentation
```

## 🎯 Next Steps

After successful setup:

1. **Explore the application:**
   - Register a new account
   - Try crop recommendations
   - Test disease detection
   - Chat with the AI assistant

2. **Customize for your needs:**
   - Modify ML models for your region
   - Add new crop types
   - Customize the UI
   - Add new features

3. **Deploy to production:**
   - Set up a production database
   - Configure environment variables
   - Deploy backend and frontend
   - Set up monitoring

## 📞 Support

If you need help:

- **Check the logs** for error messages
- **Review this guide** for common solutions
- **Search the issues** in the repository
- **Create a new issue** with detailed information

---

**Happy Farming with AgroAI! 🌱**
