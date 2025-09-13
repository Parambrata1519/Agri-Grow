# AgroAI — Jharkhand Edition

A comprehensive AI-powered agricultural platform designed specifically for Jharkhand farmers. This hackathon-ready project provides crop recommendations, disease detection, market access, voice guidance, satellite data integration, and more.

## 🌾 Features

### Core Features
- **Crop Recommendation**: AI-powered recommendations based on soil, weather, and location
- **Disease Detection**: Upload crop images with crop name autocomplete for disease diagnosis
- **Marketplace**: Buy/sell agricultural products with targeted AI-generated ads
- **Voice Assistant**: Hindi/English voice support with local language integration
- **Satellite Data**: Real-time soil health and NDVI monitoring (with mock data)
- **Weather Alerts**: Natural disaster and weather warning system
- **Knowledge Base**: Comprehensive articles on Jharkhand-specific crops
- **PWA Support**: Offline-first progressive web app

### Jharkhand-Specific Crops
- Ragi (Finger millet)
- Kodo millet
- Kutki (Little millet)
- Mandua/Marua
- Horse gram (Kulthi)
- Arhar (Pigeon pea)
- Niger (Ramtil)
- Mahua
- Lac cultivation
- Litchi
- Mango (local varieties)
- Arbi (Colocasia)
- Paddy (local rice varieties)
- Maize

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd agroai-jharkhand
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   
   # Install ML model dependencies
   cd ../ml-model
   pip install -r requirements.txt
   ```

3. **Set up environment variables**
   ```bash
   # Copy environment template
   cp backend/env.example backend/.env
   
   # Edit .env file with your configuration
   # (Optional: Add API keys for production)
   ```

### Running the Application

#### Option 1: Complete Setup (Recommended)
```bash
# Windows
start-agroai-complete.bat

# PowerShell
.\start-agroai-complete.ps1
```

#### Option 2: Manual Setup
```bash
# Terminal 1: Backend API
cd backend
node agroai-server.js

# Terminal 2: ML API
cd ml-model
python ml_api_server.py

# Terminal 3: Frontend
cd frontend
npm start
```

### Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **ML API**: http://localhost:8001
- **API Health Check**: http://localhost:5000/api/health

## 📱 Demo Flow

### 1. Crop Recommendation
1. Go to "Crop Recommendation" page
2. Enter location (lat/lng) or select on map
3. Input soil data (pH, N, P, K, moisture)
4. Select season and area
5. Get AI-powered recommendations with profitability analysis

### 2. Disease Detection
1. Go to "Disease Detection" page
2. Upload crop image
3. Type crop name in text box (autocomplete with Jharkhand crops)
4. Get disease diagnosis and treatment recommendations

### 3. Marketplace
1. Browse products (seeds, fertilizers, tools)
2. View targeted AI-generated ads
3. Place orders (mock payment system)

### 4. Voice Assistant
1. Click microphone icon
2. Speak in Hindi or English
3. Get voice responses for farming queries

### 5. Satellite Data
1. Go to "Satellite Map" page
2. Select field area on map
3. View NDVI timeseries and soil health scores

## 🛠️ API Endpoints

### Backend API (Port 5000)
- `GET /api/health` - Health check
- `GET /api/crops/jharkhand` - Get Jharkhand crops
- `POST /api/recommend` - Crop recommendations
- `POST /api/disease-detect` - Disease detection
- `POST /api/satsoil` - Satellite data
- `GET /api/market/products` - Marketplace products
- `POST /api/market/order` - Place order
- `GET /api/articles` - Knowledge base articles
- `POST /api/ads/serve` - Get targeted ads
- `POST /api/chatbot` - AI chatbot
- `GET /api/alerts` - Weather alerts

### ML API (Port 8001)
- `GET /health` - Health check
- `POST /recommend` - ML crop recommendations
- `POST /detect-disease` - ML disease detection
- `GET /disease-info/<name>` - Disease information
- `GET /crops` - Available crops

## 📊 Data Structure

### Jharkhand Crops Data
```json
{
  "crops": [
    {
      "id": "ragi",
      "name": "Ragi",
      "local_names": ["Finger millet", "मंडुआ", "रागी"],
      "season": "Kharif",
      "soil_ph_range": [5.5, 7.0],
      "yield_per_hectare": {"min": 1200, "max": 2000, "average": 1600},
      "fertilizer_npk": "40-20-20",
      "market_price_range": {"min": 25, "max": 35, "unit": "kg"}
    }
  ]
}
```

### Market Prices
- Real-time price data for Jharkhand mandis
- 90-day price forecasts
- Historical price trends

### Satellite Data
- NDVI timeseries
- Soil moisture data
- Land cover classification
- Soil health scores

## 🔧 Configuration

### Environment Variables
```bash
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=agroai_jharkhand
DB_USER=postgres
DB_PASSWORD=your_password_here

# JWT Configuration
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d

# External API Keys (Optional)
OPENWEATHER_API_KEY=your_openweather_api_key_here
GOOGLE_EARTH_ENGINE_KEY=your_gee_api_key_here
SENTINEL_API_KEY=your_sentinel_api_key_here
```

### Mock Data
The application includes comprehensive mock data for:
- Jharkhand crops with local names
- Market prices and forecasts
- Satellite data and soil reports
- Sample articles and knowledge base
- Weather alerts and notifications

## 🌐 Deployment

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up --build
```

### Production Setup
1. Set up PostgreSQL database
2. Configure environment variables
3. Add real API keys for external services
4. Deploy ML models to production server
5. Set up SSL certificates
6. Configure domain and DNS

## 🧪 Testing

### API Testing
```bash
# Test backend API
curl http://localhost:5000/api/health

# Test crop recommendations
curl -X POST http://localhost:5000/api/recommend \
  -H "Content-Type: application/json" \
  -d '{
    "location": {"lat": 23.3441, "lng": 85.3096},
    "soil": {"ph": 6.5, "nitrogen": 120, "phosphorus": 45, "potassium": 180, "moisture": 0.6},
    "season": "Kharif",
    "area_ha": 2.0
  }'
```

### Frontend Testing
- Open http://localhost:3000
- Test all features in different browsers
- Test PWA functionality
- Test voice features

## 📱 PWA Features

- **Offline Support**: Core features work without internet
- **Installable**: Add to home screen on mobile devices
- **Push Notifications**: Weather alerts and updates
- **Background Sync**: Sync data when connection restored

## 🎯 Hackathon Demo Script

### 5-Minute Demo
1. **Show Homepage** (30 seconds)
   - Highlight Jharkhand-specific features
   - Show language toggle (Hindi/English)

2. **Crop Recommendation** (1 minute)
   - Enter soil data for Jharkhand location
   - Show AI recommendations with profitability
   - Highlight local crop varieties

3. **Disease Detection** (1 minute)
   - Upload crop image
   - Type "ragi" in crop text box
   - Show autocomplete with local names
   - Display disease diagnosis

4. **Voice Assistant** (1 minute)
   - Speak in Hindi: "मुझे रागी की खेती के बारे में बताएं"
   - Show voice response
   - Demonstrate language switching

5. **Marketplace & Ads** (1 minute)
   - Show targeted ads for farmer profile
   - Browse marketplace products
   - Place mock order

6. **Satellite Data** (30 seconds)
   - Show field on map
   - Display NDVI timeseries
   - Show soil health score

### Key Talking Points
- **Local Focus**: Designed specifically for Jharkhand farmers
- **AI-Powered**: Machine learning for recommendations and disease detection
- **Voice-First**: Hindi/English voice interface for low-literacy users
- **Complete Solution**: End-to-end platform from soil to market
- **Scalable**: Ready for production deployment

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Jharkhand farmers and agricultural experts
- Open source community
- Hackathon organizers and judges
- Contributors and testers

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ for Jharkhand farmers**
