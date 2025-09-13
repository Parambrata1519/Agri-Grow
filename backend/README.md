# AgroAI Jharkhand Edition - Backend API

This is the backend API server for the AgroAI Jharkhand Edition agricultural platform.

## Features

- **Crop Recommendations**: AI-powered crop suggestions based on soil, weather, and location
- **Disease Detection**: Image-based crop disease identification with treatment recommendations
- **Marketplace**: E-commerce platform for agricultural products
- **Voice Assistant**: Multi-language chatbot with voice support
- **Satellite Data**: Soil health monitoring using satellite imagery
- **Weather Alerts**: Real-time weather monitoring and alert system
- **Knowledge Base**: Crop-specific articles and farming guides

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Start Production Server**
   ```bash
   npm start
   ```

## API Endpoints

### Crop Management
- `GET /api/crops/jharkhand` - Get all Jharkhand crops
- `GET /api/crops/search` - Search crops
- `GET /api/crops/:id` - Get specific crop details
- `GET /api/crops/autocomplete/:query` - Crop autocomplete

### Recommendations
- `POST /api/recommend` - Get crop recommendations
- `GET /api/recommend/soil-types` - Get soil type information

### Disease Detection
- `POST /api/disease-detect` - Detect disease from image
- `GET /api/disease-detect/crops` - Get crop suggestions
- `GET /api/disease-detect/diseases/:cropId` - Get crop diseases

### Marketplace
- `GET /api/market/products` - Get marketplace products
- `POST /api/market/cart` - Add to cart
- `GET /api/market/cart/:user_id` - Get user cart
- `POST /api/market/order` - Create order
- `GET /api/market/orders/:user_id` - Get user orders
- `GET /api/market/prices` - Get market prices

### Articles
- `GET /api/articles` - Get articles
- `POST /api/articles` - Create article (Admin)
- `GET /api/articles/:id` - Get specific article
- `PUT /api/articles/:id` - Update article (Admin)
- `DELETE /api/articles/:id` - Delete article (Admin)

### Ads System
- `POST /api/ads/serve` - Serve targeted ads
- `GET /api/ads/templates` - Get ad templates (Admin)
- `POST /api/ads/templates` - Create ad template (Admin)

### Chatbot
- `POST /api/chatbot` - Chat with AI assistant
- `POST /api/chatbot/voice` - Process voice input
- `GET /api/chatbot/languages` - Get supported languages

### Satellite Data
- `POST /api/satsoil` - Get satellite soil data
- `GET /api/satsoil/indices` - Get satellite indices
- `GET /api/satsoil/health/:score` - Get soil health interpretation

### Weather Alerts
- `POST /api/alerts/subscribe` - Subscribe to alerts
- `GET /api/alerts` - Get active alerts
- `GET /api/alerts/weather` - Get weather data
- `POST /api/alerts/mock` - Generate mock alert (Demo)

## Data Structure

### Jharkhand Crops
The system includes 14 Jharkhand-specific crops:
- Ragi (Finger millet)
- Kodo millet
- Kutki (Little millet)
- Mandua/Marua
- Horse gram (Kulthi)
- Arhar (Pigeon pea)
- Niger/Ramtil
- Mahua
- Lac cultivation
- Litchi
- Mango (local varieties)
- Arbi/Colocasia
- Paddy (local rice varieties)
- Maize

### Soil Health Scoring
- **80-100**: Excellent - Maintain current practices
- **60-79**: Good - Apply organic manure, monitor moisture
- **40-59**: Fair - Improve organic matter, check drainage
- **0-39**: Poor - Urgent soil improvement needed

## Development

### Project Structure
```
backend/
├── routes/           # API route handlers
├── data/            # Mock data files
├── uploads/         # File uploads directory
├── server.js        # Main server file
├── package.json     # Dependencies
└── README.md        # This file
```

### Adding New Features
1. Create route handler in `routes/` directory
2. Add route to `server.js`
3. Update API documentation
4. Add tests if applicable

## Production Deployment

1. **Environment Variables**: Set all required environment variables
2. **Database**: Configure PostgreSQL with PostGIS extension
3. **File Storage**: Set up proper file storage for uploads
4. **SSL**: Configure HTTPS for production
5. **Monitoring**: Set up logging and monitoring

## License

MIT License - see LICENSE file for details
