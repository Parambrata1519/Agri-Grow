#!/bin/bash

# AgroAI Jharkhand Edition - Setup Script
echo "🌾 Setting up AgroAI Jharkhand Edition..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    print_error "Node.js version 16+ is required. Current version: $(node -v)"
    exit 1
fi

print_status "Node.js version: $(node -v) ✓"

# Create necessary directories
print_status "Creating project directories..."
mkdir -p backend/uploads/disease
mkdir -p frontend/public/images
mkdir -p data

# Install root dependencies
print_status "Installing root dependencies..."
npm install

# Install backend dependencies
print_status "Installing backend dependencies..."
cd backend
npm install
cd ..

# Install frontend dependencies
print_status "Installing frontend dependencies..."
cd frontend
npm install
cd ..

# Create environment files
print_status "Setting up environment files..."

# Backend .env
if [ ! -f backend/.env ]; then
    cp backend/env.example backend/.env
    print_status "Created backend/.env from template"
else
    print_warning "backend/.env already exists, skipping..."
fi

# Create sample images directory
print_status "Creating sample images..."
mkdir -p frontend/public/images/products
mkdir -p frontend/public/images/ads

# Create placeholder images (you can replace these with actual images)
echo "Creating placeholder images..."
touch frontend/public/images/products/ragi_seeds.jpg
touch frontend/public/images/products/arhar_seeds.jpg
touch frontend/public/images/products/npk_fertilizer.jpg
touch frontend/public/images/products/sprayer.jpg
touch frontend/public/images/ads/seed_promotion.jpg
touch frontend/public/images/ads/fertilizer_promotion.jpg

# Create favicon
print_status "Creating favicon..."
cat > frontend/public/favicon.ico << 'EOF'
# This would be a binary favicon file
# For now, we'll create a placeholder
EOF

# Create logo files
print_status "Creating logo files..."
touch frontend/public/logo192.png
touch frontend/public/logo512.png

# Set up git hooks (optional)
print_status "Setting up git hooks..."
mkdir -p .git/hooks
cat > .git/hooks/pre-commit << 'EOF'
#!/bin/bash
# Run linting before commit
echo "Running pre-commit checks..."
cd frontend && npm run lint
cd ../backend && npm run lint
EOF
chmod +x .git/hooks/pre-commit

# Create development scripts
print_status "Creating development scripts..."

# Start script
cat > start-dev.sh << 'EOF'
#!/bin/bash
echo "🚀 Starting AgroAI Jharkhand Edition in development mode..."
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Start backend in background
cd backend && npm run dev &
BACKEND_PID=$!

# Start frontend in background
cd ../frontend && npm start &
FRONTEND_PID=$!

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

# Trap Ctrl+C
trap cleanup SIGINT

# Wait for both processes
wait
EOF
chmod +x start-dev.sh

# Build script
cat > build.sh << 'EOF'
#!/bin/bash
echo "🔨 Building AgroAI Jharkhand Edition for production..."

# Build frontend
echo "Building frontend..."
cd frontend
npm run build
cd ..

# Copy frontend build to backend public directory
echo "Copying frontend build to backend..."
mkdir -p backend/public
cp -r frontend/build/* backend/public/

echo "✅ Build complete!"
echo "To start production server: cd backend && npm start"
EOF
chmod +x build.sh

# Docker setup script
cat > docker-setup.sh << 'EOF'
#!/bin/bash
echo "🐳 Setting up AgroAI with Docker..."

# Build and start services
docker-compose up --build -d

echo "✅ Docker setup complete!"
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo "Database: localhost:5432"
echo ""
echo "To stop: docker-compose down"
EOF
chmod +x docker-setup.sh

# Create demo data script
cat > demo-data.sh << 'EOF'
#!/bin/bash
echo "📊 Setting up demo data..."

# This script can be used to populate the database with demo data
# For now, we'll just print instructions
echo "Demo data is already included in the JSON files:"
echo "- data/jharkhand_crops.json"
echo "- data/mock_market_prices.json"
echo "- data/sample_articles.json"
echo ""
echo "The application will use this mock data by default."
EOF
chmod +x demo-data.sh

# Create health check script
cat > health-check.sh << 'EOF'
#!/bin/bash
echo "🏥 Checking AgroAI health..."

# Check backend
echo "Checking backend..."
if curl -s http://localhost:5000/api/health > /dev/null; then
    echo "✅ Backend is running"
else
    echo "❌ Backend is not responding"
fi

# Check frontend
echo "Checking frontend..."
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Frontend is running"
else
    echo "❌ Frontend is not responding"
fi

echo "Health check complete!"
EOF
chmod +x health-check.sh

# Create README for quick start
cat > QUICKSTART.md << 'EOF'
# 🚀 Quick Start Guide

## Development Mode
```bash
./start-dev.sh
```

## Production Build
```bash
./build.sh
```

## Docker Setup
```bash
./docker-setup.sh
```

## Health Check
```bash
./health-check.sh
```

## Demo Features
1. **Crop Recommendation**: Go to "फसल सुझाव" and enter soil details
2. **Disease Detection**: Upload crop image and select crop type
3. **Voice Assistant**: Use voice input in the chatbot
4. **Marketplace**: Browse and add products to cart
5. **Weather Alerts**: Subscribe to alerts and generate mock alerts

## Default Credentials
- No authentication required for demo
- All data is mock data for demonstration

## Troubleshooting
- Make sure ports 3000 and 5000 are available
- Check Node.js version (16+ required)
- Run `npm install` in both backend and frontend directories
EOF

print_status "✅ Setup complete!"
echo ""
echo -e "${BLUE}🎉 AgroAI Jharkhand Edition is ready!${NC}"
echo ""
echo "📁 Project structure:"
echo "├── backend/          # Express.js API server"
echo "├── frontend/         # React PWA frontend"
echo "├── data/            # Mock data files"
echo "└── scripts/         # Development scripts"
echo ""
echo "🚀 Quick start:"
echo "  ./start-dev.sh     # Start development servers"
echo "  ./build.sh         # Build for production"
echo "  ./docker-setup.sh  # Start with Docker"
echo ""
echo "📖 Documentation:"
echo "  README.md          # Full documentation"
echo "  QUICKSTART.md      # Quick start guide"
echo ""
echo -e "${GREEN}Happy farming! 🌾${NC}"