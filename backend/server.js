const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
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

// Import routes
const cropRoutes = require('./routes/crops');
const recommendationRoutes = require('./routes/recommendations');
const diseaseRoutes = require('./routes/disease');
const marketRoutes = require('./routes/market');
const articleRoutes = require('./routes/articles');
const adsRoutes = require('./routes/ads');
const chatbotRoutes = require('./routes/chatbot');
const satelliteRoutes = require('./routes/satellite');
const alertRoutes = require('./routes/alerts');

// Routes
app.use('/api/crops', cropRoutes);
app.use('/api/recommend', recommendationRoutes);
app.use('/api/disease-detect', diseaseRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/ads', adsRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/satsoil', satelliteRoutes);
app.use('/api/alerts', alertRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'AgroAI Backend API'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 AgroAI Backend Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;