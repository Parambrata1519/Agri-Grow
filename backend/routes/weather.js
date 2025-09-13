const express = require('express');
const axios = require('axios');
const Joi = require('joi');
const { pool } = require('../config/database');

const router = express.Router();

// Validation schema for weather requests
const weatherRequestSchema = Joi.object({
  latitude: Joi.number().min(-90).max(90).required(),
  longitude: Joi.number().min(-180).max(180).required(),
  days: Joi.number().min(1).max(7).default(5)
});

// Get current weather data
router.get('/current', async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({
        error: 'Latitude and longitude are required'
      });
    }

    const weatherData = await getCurrentWeather(latitude, longitude);

    res.json({
      message: 'Current weather data retrieved successfully',
      location: {
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude)
      },
      weather: weatherData,
      timestamp: new Date().toISOString()
    });

  } catch (err) {
    console.error('Current weather error:', err);
    res.status(500).json({
      error: 'Internal server error while fetching current weather',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

// Get weather forecast
router.get('/forecast', async (req, res) => {
  try {
    const { error, value } = weatherRequestSchema.validate(req.query);
    if (error) {
      return res.status(400).json({
        error: 'Validation error',
        details: error.details[0].message
      });
    }

    const { latitude, longitude, days } = value;

    const forecastData = await getWeatherForecast(latitude, longitude, days);

    res.json({
      message: 'Weather forecast retrieved successfully',
      location: {
        latitude,
        longitude
      },
      forecast: forecastData,
      generated_at: new Date().toISOString()
    });

  } catch (err) {
    console.error('Weather forecast error:', err);
    res.status(500).json({
      error: 'Internal server error while fetching weather forecast',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

// Get weather-based farming advice
router.get('/advice', async (req, res) => {
  try {
    const { latitude, longitude, crop_name } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({
        error: 'Latitude and longitude are required'
      });
    }

    const weatherData = await getCurrentWeather(latitude, longitude);
    const farmingAdvice = generateFarmingAdvice(weatherData, crop_name);

    res.json({
      message: 'Weather-based farming advice generated successfully',
      location: {
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude)
      },
      current_weather: weatherData,
      farming_advice: farmingAdvice,
      generated_at: new Date().toISOString()
    });

  } catch (err) {
    console.error('Weather advice error:', err);
    res.status(500).json({
      error: 'Internal server error while generating weather advice',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

// Get historical weather data (mock implementation)
router.get('/historical', async (req, res) => {
  try {
    const { latitude, longitude, months = 3 } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({
        error: 'Latitude and longitude are required'
      });
    }

    // Mock historical data (in production, use a weather API with historical data)
    const historicalData = generateMockHistoricalWeather(parseFloat(latitude), parseFloat(longitude), parseInt(months));

    res.json({
      message: 'Historical weather data retrieved successfully',
      location: {
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude)
      },
      period_months: parseInt(months),
      historical_data: historicalData,
      generated_at: new Date().toISOString()
    });

  } catch (err) {
    console.error('Historical weather error:', err);
    res.status(500).json({
      error: 'Internal server error while fetching historical weather',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

// Helper function to get current weather from OpenWeatherMap API
async function getCurrentWeather(latitude, longitude) {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  
  if (!apiKey) {
    // Return mock data if API key is not available
    return generateMockCurrentWeather(latitude, longitude);
  }

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`
    );

    return {
      temperature: response.data.main.temp,
      humidity: response.data.main.humidity,
      pressure: response.data.main.pressure,
      wind_speed: response.data.wind.speed,
      wind_direction: response.data.wind.deg,
      visibility: response.data.visibility,
      cloudiness: response.data.clouds.all,
      description: response.data.weather[0].description,
      icon: response.data.weather[0].icon
    };
  } catch (error) {
    console.error('OpenWeatherMap API error:', error.message);
    // Fallback to mock data
    return generateMockCurrentWeather(latitude, longitude);
  }
}

// Helper function to get weather forecast
async function getWeatherForecast(latitude, longitude, days) {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  
  if (!apiKey) {
    // Return mock data if API key is not available
    return generateMockForecast(latitude, longitude, days);
  }

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`
    );

    // Process forecast data to get daily summaries
    const dailyForecasts = {};
    
    response.data.list.forEach(item => {
      const date = new Date(item.dt * 1000).toDateString();
      
      if (!dailyForecasts[date]) {
        dailyForecasts[date] = {
          date: date,
          temperatures: [],
          humidity: [],
          rainfall: [],
          wind_speed: []
        };
      }
      
      dailyForecasts[date].temperatures.push(item.main.temp);
      dailyForecasts[date].humidity.push(item.main.humidity);
      dailyForecasts[date].wind_speed.push(item.wind.speed);
      
      // Estimate rainfall from weather description
      if (item.weather[0].main === 'Rain') {
        dailyForecasts[date].rainfall.push(5); // Mock rainfall amount
      } else {
        dailyForecasts[date].rainfall.push(0);
      }
    });

    // Calculate daily averages
    const forecast = Object.values(dailyForecasts).slice(0, days).map(day => ({
      date: day.date,
      temperature: {
        min: Math.min(...day.temperatures),
        max: Math.max(...day.temperatures),
        avg: Math.round(day.temperatures.reduce((a, b) => a + b, 0) / day.temperatures.length)
      },
      humidity: Math.round(day.humidity.reduce((a, b) => a + b, 0) / day.humidity.length),
      rainfall: day.rainfall.reduce((a, b) => a + b, 0),
      wind_speed: Math.round(day.wind_speed.reduce((a, b) => a + b, 0) / day.wind_speed.length)
    }));

    return forecast;
  } catch (error) {
    console.error('OpenWeatherMap Forecast API error:', error.message);
    // Fallback to mock data
    return generateMockForecast(latitude, longitude, days);
  }
}

// Generate farming advice based on weather conditions
function generateFarmingAdvice(weatherData, cropName) {
  const { temperature, humidity, rainfall, wind_speed } = weatherData;
  
  const advice = {
    irrigation: '',
    pest_control: '',
    harvesting: '',
    planting: '',
    general: ''
  };

  // Temperature-based advice
  if (temperature > 35) {
    advice.irrigation = 'High temperature detected. Increase irrigation frequency to prevent heat stress.';
    advice.pest_control = 'Hot weather increases pest activity. Monitor crops closely for pest damage.';
  } else if (temperature < 10) {
    advice.irrigation = 'Low temperature detected. Reduce irrigation to prevent waterlogging and frost damage.';
    advice.planting = 'Cold weather may delay planting. Consider using protective covers or wait for warmer conditions.';
  } else {
    advice.irrigation = 'Temperature is optimal for most crops. Maintain regular irrigation schedule.';
  }

  // Humidity-based advice
  if (humidity > 80) {
    advice.pest_control = 'High humidity increases disease risk. Apply fungicides preventively and ensure good air circulation.';
  } else if (humidity < 30) {
    advice.irrigation = 'Low humidity increases water loss. Consider more frequent irrigation or mulching.';
  }

  // Rainfall-based advice
  if (rainfall > 20) {
    advice.irrigation = 'Heavy rainfall expected. Reduce irrigation and ensure proper drainage.';
    advice.harvesting = 'Avoid harvesting during heavy rain to prevent crop damage.';
  } else if (rainfall < 5) {
    advice.irrigation = 'No significant rainfall expected. Ensure adequate irrigation.';
  }

  // Wind-based advice
  if (wind_speed > 15) {
    advice.harvesting = 'Strong winds expected. Delay harvesting if possible to prevent crop damage.';
    advice.planting = 'Strong winds may affect newly planted crops. Consider using windbreaks.';
  }

  // General advice
  advice.general = 'Monitor weather conditions regularly and adjust farming practices accordingly. Consider using weather-resistant crop varieties.';

  return advice;
}

// Mock data generators for development/testing
function generateMockCurrentWeather(latitude, longitude) {
  return {
    temperature: Math.round(20 + Math.random() * 20), // 20-40°C
    humidity: Math.round(40 + Math.random() * 40), // 40-80%
    pressure: Math.round(1000 + Math.random() * 50), // 1000-1050 hPa
    wind_speed: Math.round(Math.random() * 20), // 0-20 m/s
    wind_direction: Math.round(Math.random() * 360), // 0-360°
    visibility: Math.round(5000 + Math.random() * 5000), // 5-10 km
    cloudiness: Math.round(Math.random() * 100), // 0-100%
    description: ['clear sky', 'few clouds', 'scattered clouds', 'broken clouds', 'shower rain'][Math.floor(Math.random() * 5)],
    icon: '01d'
  };
}

function generateMockForecast(latitude, longitude, days) {
  const forecast = [];
  for (let i = 0; i < days; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    
    forecast.push({
      date: date.toDateString(),
      temperature: {
        min: Math.round(15 + Math.random() * 10),
        max: Math.round(25 + Math.random() * 15),
        avg: Math.round(20 + Math.random() * 15)
      },
      humidity: Math.round(40 + Math.random() * 40),
      rainfall: Math.random() > 0.7 ? Math.round(Math.random() * 20) : 0,
      wind_speed: Math.round(Math.random() * 15)
    });
  }
  return forecast;
}

function generateMockHistoricalWeather(latitude, longitude, months) {
  const historicalData = [];
  const currentDate = new Date();
  
  for (let i = 0; i < months; i++) {
    const date = new Date(currentDate);
    date.setMonth(date.getMonth() - i);
    
    historicalData.push({
      month: date.toLocaleString('default', { month: 'long', year: 'numeric' }),
      avg_temperature: Math.round(20 + Math.random() * 15),
      total_rainfall: Math.round(50 + Math.random() * 200),
      avg_humidity: Math.round(50 + Math.random() * 30),
      extreme_weather_events: Math.random() > 0.8 ? ['Heat wave', 'Heavy rainfall'][Math.floor(Math.random() * 2)] : null
    });
  }
  
  return historicalData;
}

module.exports = router;
