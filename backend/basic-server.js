// Basic AgroAI Server without external dependencies
const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

// Simple in-memory data store
let farmers = [
  { id: 1, name: 'Rajesh Kumar', email: 'rajesh@example.com', language: 'hi' }
];

let soilData = [];
let recommendations = [];

// Helper function to parse JSON body
function parseBody(req, callback) {
  let body = '';
  req.on('data', chunk => {
    body += chunk.toString();
  });
  req.on('end', () => {
    try {
      const data = body ? JSON.parse(body) : {};
      callback(null, data);
    } catch (err) {
      callback(err, null);
    }
  });
}

// Helper function to send JSON response
function sendJSON(res, data, statusCode = 200) {
  res.writeHead(statusCode, { 
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(data));
}

// Mock crop recommendations
function getCropRecommendations(soilData) {
  const crops = [
    {
      crop_name: 'Rice',
      confidence_score: 0.85,
      expected_yield: 3500,
      profitability_score: 0.80,
      planting_season: 'Kharif (June-September)',
      harvest_time: 'October-December',
      market_price: 25,
      irrigation_advice: 'Maintain soil moisture at 60-80% for optimal growth.'
    },
    {
      crop_name: 'Wheat',
      confidence_score: 0.78,
      expected_yield: 2800,
      profitability_score: 0.75,
      planting_season: 'Rabi (October-December)',
      harvest_time: 'March-May',
      market_price: 20,
      irrigation_advice: 'Light irrigation recommended during dry spells.'
    },
    {
      crop_name: 'Maize',
      confidence_score: 0.72,
      expected_yield: 3200,
      profitability_score: 0.70,
      planting_season: 'Kharif (June-August)',
      harvest_time: 'September-November',
      market_price: 18,
      irrigation_advice: 'Ensure adequate moisture during flowering stage.'
    }
  ];
  
  return crops;
}

// Mock disease detection
function detectDisease(imageData) {
  const diseases = [
    {
      disease: 'Leaf Blight',
      confidence: 0.85,
      severity: 'Medium',
      treatment: 'Apply copper-based fungicide every 7-10 days.',
      prevention: 'Avoid overhead watering and ensure good air circulation.'
    },
    {
      disease: 'Healthy',
      confidence: 0.90,
      severity: 'None',
      treatment: 'No treatment needed. Continue current care practices.',
      prevention: 'Maintain good cultural practices and monitor regularly.'
    }
  ];
  
  return diseases[Math.floor(Math.random() * diseases.length)];
}

// Mock chatbot response
function getChatbotResponse(message, language = 'en') {
  const responses = {
    en: {
      greeting: 'Hello! I\'m your AI farming assistant. How can I help you today?',
      crop: 'I can help you with crop recommendations based on your soil conditions.',
      disease: 'I can help you identify plant diseases from leaf images.',
      weather: 'I can provide weather-based farming advice for your area.',
      default: 'I understand you\'re asking about farming. Could you provide more specific details?'
    },
    hi: {
      greeting: 'नमस्ते! मैं आपका AI कृषि सहायक हूं। आज मैं कैसे मदद कर सकता हूं?',
      crop: 'मैं आपकी मिट्टी की स्थिति के आधार पर फसल सिफारिशें दे सकता हूं।',
      disease: 'मैं पत्ती की छवियों से पौधों के रोगों की पहचान में मदद कर सकता हूं।',
      weather: 'मैं आपके क्षेत्र के लिए मौसम-आधारित कृषि सलाह दे सकता हूं।',
      default: 'मैं समझता हूं कि आप कृषि के बारे में पूछ रहे हैं। कृपया अधिक विशिष्ट विवरण प्रदान करें।'
    }
  };
  
  const messageLower = message.toLowerCase();
  let response = responses[language].default;
  
  if (messageLower.includes('hello') || messageLower.includes('hi') || messageLower.includes('नमस्ते')) {
    response = responses[language].greeting;
  } else if (messageLower.includes('crop') || messageLower.includes('फसल')) {
    response = responses[language].crop;
  } else if (messageLower.includes('disease') || messageLower.includes('रोग')) {
    response = responses[language].disease;
  } else if (messageLower.includes('weather') || messageLower.includes('मौसम')) {
    response = responses[language].weather;
  }
  
  return {
    content: response,
    language: language,
    timestamp: new Date().toISOString()
  };
}

// Create server
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Handle CORS preflight
  if (method === 'OPTIONS') {
    res.writeHead(200, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    res.end();
    return;
  }

  // Health check
  if (pathname === '/health' || pathname === '/') {
    sendJSON(res, {
      message: 'AgroAI Server is running!',
      status: 'OK',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      endpoints: {
        health: '/health',
        auth: '/api/auth',
        recommendations: '/api/recommendations',
        disease: '/api/disease',
        chatbot: '/api/chatbot',
        weather: '/api/weather'
      }
    });
    return;
  }

  // API Routes
  if (pathname.startsWith('/api/')) {
    // Auth routes
    if (pathname === '/api/auth/login' && method === 'POST') {
      parseBody(req, (err, data) => {
        if (err) {
          sendJSON(res, { error: 'Invalid JSON' }, 400);
          return;
        }
        
        // Simple mock login
        if (data.email && data.password) {
          const farmer = farmers.find(f => f.email === data.email);
          if (farmer) {
            sendJSON(res, {
              message: 'Login successful',
              farmer: farmer,
              token: 'mock-jwt-token-' + Date.now()
            });
          } else {
            sendJSON(res, { error: 'Invalid credentials' }, 401);
          }
        } else {
          sendJSON(res, { error: 'Email and password required' }, 400);
        }
      });
      return;
    }

    if (pathname === '/api/auth/register' && method === 'POST') {
      parseBody(req, (err, data) => {
        if (err) {
          sendJSON(res, { error: 'Invalid JSON' }, 400);
          return;
        }
        
        // Simple mock registration
        if (data.name && data.email) {
          const newFarmer = {
            id: farmers.length + 1,
            name: data.name,
            email: data.email,
            language: data.language_preference || 'en'
          };
          farmers.push(newFarmer);
          
          sendJSON(res, {
            message: 'Farmer registered successfully',
            farmer: newFarmer,
            token: 'mock-jwt-token-' + Date.now()
          }, 201);
        } else {
          sendJSON(res, { error: 'Name and email required' }, 400);
        }
      });
      return;
    }

    // Crop recommendations
    if (pathname === '/api/recommendations/crops' && method === 'POST') {
      parseBody(req, (err, data) => {
        if (err) {
          sendJSON(res, { error: 'Invalid JSON' }, 400);
          return;
        }
        
        const recommendations = getCropRecommendations(data);
        sendJSON(res, {
          message: 'Crop recommendations generated successfully',
          recommendations: recommendations,
          generated_at: new Date().toISOString()
        });
      });
      return;
    }

    // Disease detection
    if (pathname === '/api/disease/detect' && method === 'POST') {
      parseBody(req, (err, data) => {
        if (err) {
          sendJSON(res, { error: 'Invalid JSON' }, 400);
          return;
        }
        
        const result = detectDisease(data);
        sendJSON(res, {
          message: 'Disease detection completed successfully',
          prediction: result,
          generated_at: new Date().toISOString()
        });
      });
      return;
    }

    // Chatbot
    if (pathname === '/api/chatbot/message' && method === 'POST') {
      parseBody(req, (err, data) => {
        if (err) {
          sendJSON(res, { error: 'Invalid JSON' }, 400);
          return;
        }
        
        const response = getChatbotResponse(data.message, data.language);
        sendJSON(res, {
          message: 'Chat response generated successfully',
          response: response
        });
      });
      return;
    }

    // Weather
    if (pathname === '/api/weather/current' && method === 'GET') {
      const mockWeather = {
        temperature: 28,
        humidity: 65,
        rainfall: 0,
        wind_speed: 5,
        description: 'Partly cloudy',
        timestamp: new Date().toISOString()
      };
      
      sendJSON(res, {
        message: 'Current weather data retrieved successfully',
        weather: mockWeather
      });
      return;
    }

    // 404 for unknown API routes
    sendJSON(res, { error: 'API endpoint not found' }, 404);
    return;
  }

  // Serve static files (if needed)
  if (pathname.startsWith('/static/')) {
    const filePath = path.join(__dirname, pathname);
    fs.readFile(filePath, (err, data) => {
      if (err) {
        sendJSON(res, { error: 'File not found' }, 404);
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return;
  }

  // 404 for all other routes
  sendJSON(res, { error: 'Route not found' }, 404);
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 AgroAI Basic Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🌐 API endpoints available at: http://localhost:${PORT}/api/`);
  console.log(`\n📋 Available endpoints:`);
  console.log(`   GET  /health - Health check`);
  console.log(`   POST /api/auth/login - User login`);
  console.log(`   POST /api/auth/register - User registration`);
  console.log(`   POST /api/recommendations/crops - Get crop recommendations`);
  console.log(`   POST /api/disease/detect - Detect plant diseases`);
  console.log(`   POST /api/chatbot/message - Chat with AI assistant`);
  console.log(`   GET  /api/weather/current - Get current weather`);
});

module.exports = server;
