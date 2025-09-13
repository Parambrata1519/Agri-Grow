const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/data', express.static(path.join(__dirname, '../data')));

// Load data files
const jharkhandCrops = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/jharkhand_crops.json'), 'utf8'));
const marketPrices = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/mock_market_prices.json'), 'utf8'));
const satelliteData = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/mock_satellite_timeseries.json'), 'utf8'));
const soilReports = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/mock_soil_reports.json'), 'utf8'));
const articles = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/sample_articles.json'), 'utf8'));

// In-memory storage for demo
let farmers = [
  { id: 1, name: 'Rajesh Kumar', email: 'rajesh@example.com', language: 'hi', location: { lat: 23.3441, lng: 85.3096 } },
  { id: 2, name: 'Sunita Devi', email: 'sunita@example.com', language: 'hi', location: { lat: 24.0167, lng: 85.5333 } }
];

let recommendations = [];
let diseaseReports = [];
let orders = [];
let ads = [];
let alerts = [];

// Helper function to get crop recommendations based on soil and location
function getCropRecommendations(location, soil, season, areaHa) {
  const { lat, lng } = location;
  const { ph, nitrogen, phosphorus, potassium, moisture } = soil;
  
  const suitableCrops = jharkhandCrops.crops.filter(crop => {
    // Check season compatibility
    if (crop.season !== season && crop.season !== 'Perennial') return false;
    
    // Check pH compatibility
    if (ph < crop.soil_ph_range[0] || ph > crop.soil_ph_range[1]) return false;
    
    // Check nutrient requirements
    if (nitrogen < crop.fertilizer_npk.split('-')[0] * 0.8) return false;
    if (phosphorus < crop.fertilizer_npk.split('-')[1] * 0.8) return false;
    if (potassium < crop.fertilizer_npk.split('-')[2] * 0.8) return false;
    
    return true;
  });

  // Calculate profitability and sustainability scores
  const scoredCrops = suitableCrops.map(crop => {
    const marketPrice = marketPrices.market_prices[crop.id]?.current_price || crop.market_price_range.average;
    const expectedYield = crop.yield_per_hectare.average;
    const expectedRevenue = (expectedYield * marketPrice * areaHa) / 1000; // in thousands
    const costPerHectare = crop.cost_per_hectare || 30000;
    const expectedCost = (costPerHectare * areaHa) / 1000;
    const expectedProfit = expectedRevenue - expectedCost;
    
    return {
      ...crop,
      expected_yield: expectedYield,
      expected_revenue: expectedRevenue,
      expected_cost: expectedCost,
      expected_profit: expectedProfit,
      confidence_score: Math.random() * 0.3 + 0.7, // 0.7-1.0
      fertilizer_plan: {
        npk: crop.fertilizer_npk,
        quantity_kg_per_hectare: crop.fertilizer_kg_per_hectare,
        total_quantity_kg: crop.fertilizer_kg_per_hectare * areaHa
      },
      irrigation_schedule: crop.irrigation_schedule,
      planting_density: crop.planting_density,
      harvest_time: crop.harvest_time
    };
  });

  // Sort by profitability and return top 3
  return scoredCrops
    .sort((a, b) => b.expected_profit - a.expected_profit)
    .slice(0, 3);
}

// Helper function to detect disease (mock implementation)
function detectDisease(imageData, cropName) {
  const diseases = [
    { name: 'Blast', severity: 'High', confidence: 0.85, remedy: 'Apply fungicide' },
    { name: 'Leaf Spot', severity: 'Medium', confidence: 0.72, remedy: 'Remove affected leaves' },
    { name: 'Root Rot', severity: 'High', confidence: 0.78, remedy: 'Improve drainage' },
    { name: 'Powdery Mildew', severity: 'Low', confidence: 0.65, remedy: 'Apply sulfur' }
  ];
  
  const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
  return {
    ...randomDisease,
    crop: cropName,
    detected_at: new Date().toISOString(),
    treatment_plan: [
      'Remove affected plant parts',
      'Apply recommended fungicide',
      'Improve air circulation',
      'Monitor for 2 weeks'
    ],
    prevention_tips: [
      'Use disease-free seeds',
      'Practice crop rotation',
      'Maintain proper spacing',
      'Avoid overhead watering'
    ]
  };
}

// Helper function to get satellite data
function getSatelliteData(location) {
  const { lat, lng } = location;
  
  // Find nearest data point
  const nearestData = satelliteData.satellite_data.ndvi_timeseries[0];
  
  return {
    location: { lat, lng },
    ndvi_current: nearestData.ndvi,
    ndvi_timeseries: satelliteData.satellite_data.ndvi_timeseries,
    soil_moisture: satelliteData.satellite_data.soil_moisture_timeseries,
    land_cover: satelliteData.satellite_data.land_cover_classification,
    soil_health_score: satelliteData.satellite_data.soil_health_score,
    last_updated: new Date().toISOString()
  };
}

// Helper function to generate AI ad copy
function generateAdCopy(farmerProfile) {
  const adTemplates = [
    {
      title: 'उन्नत बीज - अधिक पैदावार के लिए',
      content: 'हमारे उन्नत बीज से 30% अधिक पैदावार पाएं। गारंटीशुदा गुणवत्ता।',
      cta: 'अभी ऑर्डर करें',
      product: 'Seeds'
    },
    {
      title: 'जैविक खाद - प्राकृतिक खेती',
      content: 'जैविक खाद से मिट्टी की उर्वरता बढ़ाएं। रासायनिक मुक्त खेती।',
      cta: 'जानकारी लें',
      product: 'Fertilizer'
    },
    {
      title: 'आधुनिक उपकरण - आसान खेती',
      content: 'नवीनतम कृषि उपकरणों से खेती को आसान बनाएं।',
      cta: 'देखें',
      product: 'Tools'
    }
  ];
  
  const randomAd = adTemplates[Math.floor(Math.random() * adTemplates.length)];
  return {
    ...randomAd,
    farmer_location: farmerProfile.location,
    farmer_crops: farmerProfile.crops || ['ragi', 'maize'],
    generated_at: new Date().toISOString()
  };
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'AgroAI Jharkhand Edition - Enhanced API',
    version: '2.0.0',
    endpoints: {
      crops: '/api/crops/jharkhand',
      recommend: '/api/recommend',
      disease: '/api/disease-detect',
      satellite: '/api/satsoil',
      market: '/api/market',
      articles: '/api/articles',
      ads: '/api/ads',
      chatbot: '/api/chatbot',
      alerts: '/api/alerts'
    }
  });
});

// Get Jharkhand crops
app.get('/api/crops/jharkhand', (req, res) => {
  res.json({
    success: true,
    data: jharkhandCrops.crops,
    total: jharkhandCrops.crops.length,
    soil_types: jharkhandCrops.soil_types,
    seasons: jharkhandCrops.seasons
  });
});

// Crop recommendation endpoint
app.post('/api/recommend', (req, res) => {
  try {
    const { location, soil, season, area_ha } = req.body;
    
    if (!location || !soil || !season || !area_ha) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: location, soil, season, area_ha'
      });
    }
    
    const recommendations = getCropRecommendations(location, soil, season, area_ha);
    
    res.json({
      success: true,
      data: {
        recommendations,
        location,
        soil_analysis: {
          ph: soil.ph,
          nutrients: {
            nitrogen: soil.nitrogen,
            phosphorus: soil.phosphorus,
            potassium: soil.potassium
          },
          moisture: soil.moisture
        },
        season,
        area_hectares: area_ha,
        generated_at: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Disease detection endpoint
app.post('/api/disease-detect', (req, res) => {
  try {
    const { image, crop_textbox_value } = req.body;
    
    if (!image || !crop_textbox_value) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: image, crop_textbox_value'
      });
    }
    
    // Find crop by name (case insensitive)
    const crop = jharkhandCrops.crops.find(c => 
      c.name.toLowerCase().includes(crop_textbox_value.toLowerCase()) ||
      c.local_names.some(name => name.toLowerCase().includes(crop_textbox_value.toLowerCase()))
    );
    
    if (!crop) {
      return res.status(400).json({
        success: false,
        error: 'Crop not found. Please check the crop name.'
      });
    }
    
    const diseaseResult = detectDisease(image, crop.name);
    
    // Store disease report
    const reportId = Date.now().toString();
    diseaseReports.push({
      id: reportId,
      farmer_id: 1, // Mock farmer ID
      crop: crop.name,
      disease: diseaseResult,
      image_url: image,
      created_at: new Date().toISOString()
    });
    
    res.json({
      success: true,
      data: {
        report_id: reportId,
        crop: crop.name,
        disease: diseaseResult,
        related_articles: articles.articles.filter(article => 
          article.crop_id === crop.id && article.category === 'disease_management'
        ),
        created_at: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Satellite data endpoint
app.post('/api/satsoil', (req, res) => {
  try {
    const { location } = req.body;
    
    if (!location || !location.lat || !location.lng) {
      return res.status(400).json({
        success: false,
        error: 'Missing required field: location with lat and lng'
      });
    }
    
    const satelliteData = getSatelliteData(location);
    
    res.json({
      success: true,
      data: satelliteData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Market endpoints
app.get('/api/market/products', (req, res) => {
  const products = [
    {
      id: 1,
      name: 'रागी बीज',
      name_en: 'Ragi Seeds',
      category: 'Seeds',
      price: 120,
      unit: 'kg',
      seller: 'Jharkhand Seeds Co.',
      rating: 4.5,
      image: '/images/ragi_seeds.jpg',
      description: 'उच्च गुणवत्ता वाले रागी बीज'
    },
    {
      id: 2,
      name: 'जैविक खाद',
      name_en: 'Organic Fertilizer',
      category: 'Fertilizer',
      price: 45,
      unit: 'kg',
      seller: 'Green Earth',
      rating: 4.2,
      image: '/images/organic_fertilizer.jpg',
      description: '100% जैविक खाद'
    },
    {
      id: 3,
      name: 'स्प्रे मशीन',
      name_en: 'Spray Machine',
      category: 'Tools',
      price: 2500,
      unit: 'piece',
      seller: 'Farm Tools Ltd',
      rating: 4.7,
      image: '/images/spray_machine.jpg',
      description: 'हाथ से चलने वाली स्प्रे मशीन'
    }
  ];
  
  res.json({
    success: true,
    data: products,
    total: products.length
  });
});

app.post('/api/market/order', (req, res) => {
  try {
    const { farmer_id, products, total_amount } = req.body;
    
    const orderId = Date.now().toString();
    const order = {
      id: orderId,
      farmer_id,
      products,
      total_amount,
      status: 'pending',
      created_at: new Date().toISOString()
    };
    
    orders.push(order);
    
    res.json({
      success: true,
      data: {
        order_id: orderId,
        status: 'Order placed successfully',
        order
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Articles endpoints
app.get('/api/articles', (req, res) => {
  const { category, crop_id, language, search } = req.query;
  
  let filteredArticles = articles.articles;
  
  if (category) {
    filteredArticles = filteredArticles.filter(article => article.category === category);
  }
  
  if (crop_id) {
    filteredArticles = filteredArticles.filter(article => article.crop_id === crop_id);
  }
  
  if (language) {
    filteredArticles = filteredArticles.filter(article => article.language === language);
  }
  
  if (search) {
    const searchLower = search.toLowerCase();
    filteredArticles = filteredArticles.filter(article => 
      article.title.toLowerCase().includes(searchLower) ||
      article.title_en.toLowerCase().includes(searchLower) ||
      article.tags.some(tag => tag.toLowerCase().includes(searchLower))
    );
  }
  
  res.json({
    success: true,
    data: filteredArticles,
    total: filteredArticles.length,
    categories: articles.categories,
    languages: articles.languages
  });
});

app.post('/api/articles', (req, res) => {
  try {
    const article = {
      id: Date.now().toString(),
      ...req.body,
      created_at: new Date().toISOString(),
      views: 0,
      likes: 0,
      rating: 0
    };
    
    articles.articles.push(article);
    
    res.json({
      success: true,
      data: article
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Ads endpoints
app.post('/api/ads/serve', (req, res) => {
  try {
    const { farmer_profile } = req.body;
    
    const ad = generateAdCopy(farmer_profile);
    const adId = Date.now().toString();
    
    ads.push({
      id: adId,
      ...ad,
      served_at: new Date().toISOString()
    });
    
    res.json({
      success: true,
      data: ad
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Chatbot endpoint
app.post('/api/chatbot', (req, res) => {
  try {
    const { message, language = 'hi' } = req.body;
    
    // Mock chatbot responses
    const responses = {
      hi: {
        greeting: 'नमस्ते! मैं आपकी कैसे मदद कर सकता हूं?',
        crop_help: 'आप किस फसल के बारे में जानना चाहते हैं?',
        weather: 'आज का मौसम अच्छा है। बारिश की संभावना 30% है।',
        market: 'आज रागी का भाव ₹30 प्रति किलो है।',
        disease: 'फसल में कोई समस्या है? फोटो भेजें मैं मदद करूंगा।'
      },
      en: {
        greeting: 'Hello! How can I help you today?',
        crop_help: 'Which crop would you like to know about?',
        weather: 'Today\'s weather is good. 30% chance of rain.',
        market: 'Today\'s ragi price is ₹30 per kg.',
        disease: 'Having any crop problems? Send a photo and I\'ll help.'
      }
    };
    
    const langResponses = responses[language] || responses.en;
    let response = langResponses.greeting;
    
    if (message.toLowerCase().includes('crop') || message.toLowerCase().includes('फसल')) {
      response = langResponses.crop_help;
    } else if (message.toLowerCase().includes('weather') || message.toLowerCase().includes('मौसम')) {
      response = langResponses.weather;
    } else if (message.toLowerCase().includes('price') || message.toLowerCase().includes('भाव')) {
      response = langResponses.market;
    } else if (message.toLowerCase().includes('disease') || message.toLowerCase().includes('रोग')) {
      response = langResponses.disease;
    }
    
    res.json({
      success: true,
      data: {
        message: response,
        language,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Alerts endpoints
app.post('/api/alerts/subscribe', (req, res) => {
  try {
    const { farmer_id, location, alert_types } = req.body;
    
    const subscription = {
      id: Date.now().toString(),
      farmer_id,
      location,
      alert_types: alert_types || ['flood', 'drought', 'heat_wave'],
      created_at: new Date().toISOString()
    };
    
    res.json({
      success: true,
      data: subscription
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    });
  }
});

app.get('/api/alerts', (req, res) => {
  const mockAlerts = [
    {
      id: 1,
      type: 'flood',
      severity: 'high',
      title: 'बाढ़ की चेतावनी',
      title_en: 'Flood Warning',
      message: 'आने वाले 2 दिनों में भारी बारिश की संभावना है।',
      message_en: 'Heavy rainfall expected in next 2 days.',
      location: { lat: 23.3441, lng: 85.3096 },
      created_at: new Date().toISOString()
    },
    {
      id: 2,
      type: 'drought',
      severity: 'medium',
      title: 'सूखे की चेतावनी',
      title_en: 'Drought Warning',
      message: 'कम बारिश के कारण सिंचाई की आवश्यकता है।',
      message_en: 'Irrigation needed due to low rainfall.',
      location: { lat: 24.0167, lng: 85.5333 },
      created_at: new Date().toISOString()
    }
  ];
  
  res.json({
    success: true,
    data: mockAlerts,
    total: mockAlerts.length
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false,
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false,
    error: 'Route not found',
    available_endpoints: [
      'GET /api/health',
      'GET /api/crops/jharkhand',
      'POST /api/recommend',
      'POST /api/disease-detect',
      'POST /api/satsoil',
      'GET /api/market/products',
      'POST /api/market/order',
      'GET /api/articles',
      'POST /api/articles',
      'POST /api/ads/serve',
      'POST /api/chatbot',
      'POST /api/alerts/subscribe',
      'GET /api/alerts'
    ]
  });
});

app.listen(PORT, () => {
  console.log(`🚀 AgroAI Jharkhand Edition - Enhanced Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🌾 Jharkhand crops: http://localhost:${PORT}/api/crops/jharkhand`);
  console.log(`📈 Available endpoints:`);
  console.log(`   POST /api/recommend - Crop recommendations`);
  console.log(`   POST /api/disease-detect - Disease detection`);
  console.log(`   POST /api/satsoil - Satellite data`);
  console.log(`   GET /api/market/products - Marketplace`);
  console.log(`   GET /api/articles - Knowledge base`);
  console.log(`   POST /api/chatbot - AI assistant`);
  console.log(`   GET /api/alerts - Weather alerts`);
});

module.exports = app;
