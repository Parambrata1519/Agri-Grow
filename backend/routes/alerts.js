const express = require('express');
const router = express.Router();

// Mock weather alerts database
let alertsData = {
  active_alerts: [
    {
      id: 'alert_001',
      type: 'flood',
      severity: 'high',
      title: 'Flood Alert - Heavy Rainfall Expected',
      title_hindi: 'बाढ़ चेतावनी - भारी बारिश की संभावना',
      description: 'Heavy rainfall expected in next 24 hours. Take necessary precautions.',
      description_hindi: 'अगले 24 घंटों में भारी बारिश की संभावना है। आवश्यक सावधानी बरतें।',
      affected_areas: ['Ranchi', 'Hazaribagh', 'Dhanbad'],
      valid_from: '2024-03-15T00:00:00Z',
      valid_until: '2024-03-16T23:59:59Z',
      created_at: '2024-03-14T18:00:00Z'
    },
    {
      id: 'alert_002',
      type: 'drought',
      severity: 'medium',
      title: 'Drought Warning - Low Rainfall',
      title_hindi: 'सूखा चेतावनी - कम बारिश',
      description: 'Below average rainfall in the region. Consider water conservation measures.',
      description_hindi: 'क्षेत्र में औसत से कम बारिश। जल संरक्षण के उपाय करें।',
      affected_areas: ['Bokaro', 'Jamshedpur'],
      valid_from: '2024-03-10T00:00:00Z',
      valid_until: '2024-03-20T23:59:59Z',
      created_at: '2024-03-09T12:00:00Z'
    }
  ],
  subscriptions: [],
  weather_data: {
    current: {
      temperature: 32,
      humidity: 65,
      wind_speed: 12,
      precipitation: 0,
      condition: 'partly_cloudy'
    },
    forecast: [
      { date: '2024-03-15', temp_max: 35, temp_min: 24, condition: 'sunny', rain_probability: 20 },
      { date: '2024-03-16', temp_max: 33, temp_min: 22, condition: 'partly_cloudy', rain_probability: 40 },
      { date: '2024-03-17', temp_max: 31, temp_min: 21, condition: 'cloudy', rain_probability: 60 },
      { date: '2024-03-18', temp_max: 29, temp_min: 20, condition: 'rainy', rain_probability: 80 }
    ]
  }
};

// Weather alert rules
const alertRules = {
  flood: {
    condition: (weather) => weather.precipitation > 50 && weather.rain_probability > 70,
    severity: 'high',
    title: 'Flood Alert',
    title_hindi: 'बाढ़ चेतावनी'
  },
  drought: {
    condition: (weather) => weather.precipitation < 5 && weather.rain_probability < 30,
    severity: 'medium',
    title: 'Drought Warning',
    title_hindi: 'सूखा चेतावनी'
  },
  heat_wave: {
    condition: (weather) => weather.temperature > 40,
    severity: 'high',
    title: 'Heat Wave Alert',
    title_hindi: 'लू चेतावनी'
  },
  high_wind: {
    condition: (weather) => weather.wind_speed > 25,
    severity: 'medium',
    title: 'High Wind Warning',
    title_hindi: 'तेज हवा चेतावनी'
  }
};

// POST /api/alerts/subscribe - Subscribe to alerts
router.post('/subscribe', (req, res) => {
  try {
    const { farmer_id, location, alert_types, phone_number, email } = req.body;

    if (!farmer_id || !location) {
      return res.status(400).json({
        success: false,
        error: 'Farmer ID and location are required'
      });
    }

    const subscription = {
      id: `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      farmer_id,
      location,
      alert_types: alert_types || ['flood', 'drought', 'heat_wave', 'high_wind'],
      phone_number: phone_number || null,
      email: email || null,
      subscribed_at: new Date().toISOString(),
      active: true
    };

    // Check if subscription already exists
    const existingIndex = alertsData.subscriptions.findIndex(sub => 
      sub.farmer_id === farmer_id && sub.location === location
    );

    if (existingIndex !== -1) {
      alertsData.subscriptions[existingIndex] = subscription;
    } else {
      alertsData.subscriptions.push(subscription);
    }

    res.json({
      success: true,
      data: {
        subscription,
        message: 'Successfully subscribed to weather alerts'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to subscribe to alerts'
    });
  }
});

// GET /api/alerts - Get active alerts
router.get('/', (req, res) => {
  try {
    const { location, type, severity } = req.query;
    let alerts = alertsData.active_alerts;

    // Filter by location
    if (location) {
      alerts = alerts.filter(alert => 
        alert.affected_areas.some(area => 
          area.toLowerCase().includes(location.toLowerCase())
        )
      );
    }

    // Filter by type
    if (type) {
      alerts = alerts.filter(alert => alert.type === type);
    }

    // Filter by severity
    if (severity) {
      alerts = alerts.filter(alert => alert.severity === severity);
    }

    // Sort by severity and creation date
    alerts.sort((a, b) => {
      const severityOrder = { high: 3, medium: 2, low: 1 };
      if (severityOrder[a.severity] !== severityOrder[b.severity]) {
        return severityOrder[b.severity] - severityOrder[a.severity];
      }
      return new Date(b.created_at) - new Date(a.created_at);
    });

    res.json({
      success: true,
      data: {
        alerts,
        count: alerts.length,
        generated_at: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch alerts'
    });
  }
});

// GET /api/alerts/weather - Get current weather and forecast
router.get('/weather', (req, res) => {
  try {
    const { location } = req.query;
    
    res.json({
      success: true,
      data: {
        location: location || 'Jharkhand',
        current: alertsData.weather_data.current,
        forecast: alertsData.weather_data.forecast,
        generated_at: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch weather data'
    });
  }
});

// POST /api/alerts/mock - Generate mock alert (for demo)
router.post('/mock', (req, res) => {
  try {
    const { type, location, severity } = req.body;

    const alertTypes = ['flood', 'drought', 'heat_wave', 'high_wind'];
    const selectedType = type || alertTypes[Math.floor(Math.random() * alertTypes.length)];
    const selectedSeverity = severity || (Math.random() > 0.5 ? 'high' : 'medium');
    const selectedLocation = location || 'Ranchi';

    const mockAlert = {
      id: `alert_${Date.now()}`,
      type: selectedType,
      severity: selectedSeverity,
      title: `${selectedType.charAt(0).toUpperCase() + selectedType.slice(1)} Alert - Demo`,
      title_hindi: `${selectedType} चेतावनी - डेमो`,
      description: `This is a mock ${selectedType} alert for demonstration purposes.`,
      description_hindi: `यह प्रदर्शन के लिए एक मॉक ${selectedType} चेतावनी है।`,
      affected_areas: [selectedLocation],
      valid_from: new Date().toISOString(),
      valid_until: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours
      created_at: new Date().toISOString()
    };

    // Add to active alerts
    alertsData.active_alerts.push(mockAlert);

    res.json({
      success: true,
      data: {
        alert: mockAlert,
        message: 'Mock alert generated successfully'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to generate mock alert'
    });
  }
});

// GET /api/alerts/subscriptions/:farmer_id - Get farmer's subscriptions
router.get('/subscriptions/:farmer_id', (req, res) => {
  try {
    const { farmer_id } = req.params;
    const subscriptions = alertsData.subscriptions.filter(sub => sub.farmer_id === farmer_id);

    res.json({
      success: true,
      data: subscriptions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch subscriptions'
    });
  }
});

// DELETE /api/alerts/subscriptions/:subscription_id - Unsubscribe from alerts
router.delete('/subscriptions/:subscription_id', (req, res) => {
  try {
    const { subscription_id } = req.params;
    
    const subscriptionIndex = alertsData.subscriptions.findIndex(sub => sub.id === subscription_id);
    if (subscriptionIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Subscription not found'
      });
    }

    const deletedSubscription = alertsData.subscriptions.splice(subscriptionIndex, 1)[0];

    res.json({
      success: true,
      data: deletedSubscription,
      message: 'Successfully unsubscribed from alerts'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to unsubscribe from alerts'
    });
  }
});

// GET /api/alerts/types - Get available alert types
router.get('/types', (req, res) => {
  try {
    const alertTypes = Object.keys(alertRules).map(type => ({
      type,
      name: alertRules[type].title,
      name_hindi: alertRules[type].title_hindi,
      severity: alertRules[type].severity
    }));

    res.json({
      success: true,
      data: alertTypes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch alert types'
    });
  }
});

module.exports = router;
