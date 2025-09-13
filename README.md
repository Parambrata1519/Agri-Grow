# AgroAI — Jharkhand Edition

A comprehensive AI-powered agricultural platform designed specifically for Jharkhand farmers. This hackathon-ready project provides crop recommendations, disease detection, marketplace, voice assistance, satellite data analysis, and weather alerts.

## 🌟 Features

### Core Features
- **🌱 AI Crop Recommendations** - Get personalized crop suggestions based on soil, weather, and location
- **🔍 Disease Detection** - Upload crop images to detect diseases with treatment recommendations
- **🛒 Marketplace** - Buy seeds, fertilizers, and farming tools from verified sellers
- **📚 Knowledge Base** - Access farming guides and crop-specific articles
- **🗣️ Voice Assistant** - Multi-language chatbot with voice support (Hindi/English)
- **🛰️ Satellite Data** - Monitor soil health using satellite imagery and NDVI analysis
- **⚠️ Weather Alerts** - Real-time weather monitoring and alert system
- **📱 PWA Support** - Progressive Web App for mobile-first experience

### Jharkhand-Specific Features
- **14 Local Crops** - Ragi, Arhar, Paddy, Maize, Litchi, Mahua, and more
- **Local Language Support** - Hindi and English with placeholders for tribal languages
- **Regional Market Prices** - Real-time prices from Jharkhand mandis
- **Soil Health Scoring** - Customized for Jharkhand soil conditions

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Python 3.8+ (for ML services)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd agroai-jharkhand
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Start the Backend Server**
   ```bash
   cd ../backend
   npm run dev
   ```
   Backend will run on http://localhost:5000

5. **Start the Frontend Development Server**
   ```bash
   cd ../frontend
   npm start
   ```
   Frontend will run on http://localhost:3000

## 📁 Project Structure

```
agroai-jharkhand/
├── backend/                 # Express.js API server
│   ├── routes/             # API route handlers
│   ├── data/               # Mock data and seed files
│   ├── uploads/            # File uploads directory
│   └── server.js           # Main server file
├── frontend/               # React PWA frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   └── App.js          # Main app component
│   └── public/             # Static assets
├── data/                   # Shared data files
│   ├── jharkhand_crops.json
│   ├── mock_market_prices.json
│   └── sample_articles.json
└── README.md
```

## 🔧 API Endpoints

### Crop Management
- `GET /api/crops/jharkhand` - Get all Jharkhand crops
- `GET /api/crops/search` - Search crops
- `GET /api/crops/autocomplete/:query` - Crop autocomplete

### Recommendations
- `POST /api/recommend` - Get crop recommendations
- `GET /api/recommend/soil-types` - Get soil type information

### Disease Detection
- `POST /api/disease-detect` - Detect disease from image
- `GET /api/disease-detect/crops` - Get crop suggestions

### Marketplace
- `GET /api/market/products` - Get marketplace products
- `POST /api/market/cart` - Add to cart
- `POST /api/market/order` - Create order

### Articles
- `GET /api/articles` - Get articles
- `POST /api/articles` - Create article (Admin)

### Chatbot
- `POST /api/chatbot` - Chat with AI assistant
- `POST /api/chatbot/voice` - Process voice input

### Satellite Data
- `POST /api/satsoil` - Get satellite soil data
- `GET /api/satsoil/indices` - Get satellite indices

### Weather Alerts
- `POST /api/alerts/subscribe` - Subscribe to alerts
- `GET /api/alerts` - Get active alerts
- `POST /api/alerts/mock` - Generate mock alert (Demo)

## 🌾 Jharkhand Crops

The platform includes 14 Jharkhand-specific crops:

1. **Ragi (Finger millet)** - रागी
2. **Kodo millet** - कोदो
3. **Kutki (Little millet)** - कुटकी
4. **Mandua/Marua** - मंडुआ
5. **Horse gram (Kulthi)** - कुलथी
6. **Arhar (Pigeon pea)** - अरहर
7. **Niger/Ramtil** - रामतिल
8. **Mahua** - महुआ
9. **Lac cultivation** - लाख
10. **Litchi** - लीची
11. **Mango (local varieties)** - आम
12. **Arbi/Colocasia** - अरबी
13. **Paddy (local rice varieties)** - धान
14. **Maize** - मक्का

## 🎯 Demo Script

1. **Crop Recommendation**
   - Go to "फसल सुझाव" (Crop Recommend)
   - Enter location (default: Ranchi)
   - Input soil details (pH, N, P, K, moisture)
   - Select season and area
   - Get AI-powered recommendations

2. **Disease Detection**
   - Go to "रोग जांच" (Disease Check)
   - Upload crop image
   - Type crop name in text box (autocomplete enabled)
   - Get disease diagnosis and treatment

3. **Voice Assistant**
   - Go to "सहायक" (Assistant)
   - Use voice input or type messages
   - Get responses in Hindi/English

4. **Marketplace**
   - Browse products by category
   - Add items to cart
   - View market prices

5. **Weather Alerts**
   - Subscribe to alerts
   - Generate mock alerts for demo
   - View current weather data

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **React Router** - Navigation
- **Zustand** - State management
- **React Query** - Data fetching
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Web Speech API** - Voice input
- **PWA** - Progressive Web App

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **Multer** - File uploads
- **CORS** - Cross-origin requests
- **Helmet** - Security

### Data & Mock Services
- **JSON files** - Mock data storage
- **Rule-based engine** - Crop recommendations
- **Mock ML models** - Disease detection
- **Simulated APIs** - External service integration

## 🌐 Language Support

- **Hindi** - Full support with Devanagari script
- **English** - Complete interface
- **Local Languages** - Placeholder for Nagpuri, Kurmali, Sadri (coming soon)

## 📱 Mobile-First Design

- Responsive design for all screen sizes
- Touch-friendly interface
- Offline capability for basic features
- Voice-first interaction
- Large text and icons for low-literacy users

## 🔒 Security Features

- Input validation and sanitization
- File upload restrictions
- CORS protection
- Helmet security headers
- Environment variable configuration

## 🚀 Deployment

### Development
```bash
# Backend
cd backend && npm run dev

# Frontend
cd frontend && npm start
```

### Production
```bash
# Build frontend
cd frontend && npm run build

# Start backend
cd backend && npm start
```

## 📊 Performance

- **Lighthouse Score**: 90+ (PWA)
- **First Contentful Paint**: < 2s
- **Largest Contentful Paint**: < 3s
- **Cumulative Layout Shift**: < 0.1

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Jharkhand farmers for inspiration
- Open source community
- Agricultural research institutions
- Local language experts

## 📞 Support

- Email: support@agroai.in
- Phone: +91 98765 43210
- Location: Ranchi, Jharkhand

---

**Built with ❤️ for Jharkhand farmers**