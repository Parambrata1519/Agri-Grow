const express = require('express');
const router = express.Router();

// Mock satellite data
const mockSatelliteData = {
  ndvi_timeseries: [
    { date: '2024-01-01', value: 0.65, quality: 'good' },
    { date: '2024-01-15', value: 0.72, quality: 'good' },
    { date: '2024-02-01', value: 0.68, quality: 'good' },
    { date: '2024-02-15', value: 0.75, quality: 'excellent' },
    { date: '2024-03-01', value: 0.71, quality: 'good' }
  ],
  soil_moisture: [
    { date: '2024-01-01', value: 0.45, unit: 'm³/m³' },
    { date: '2024-01-15', value: 0.52, unit: 'm³/m³' },
    { date: '2024-02-01', value: 0.48, unit: 'm³/m³' },
    { date: '2024-02-15', value: 0.55, unit: 'm³/m³' },
    { date: '2024-03-01', value: 0.51, unit: 'm³/m³' }
  ],
  land_cover: {
    vegetation: 0.75,
    water: 0.05,
    built_up: 0.10,
    bare_soil: 0.10
  }
};

// Calculate soil health score based on satellite indices
function calculateSoilHealthScore(ndvi, soilMoisture, landCover) {
  let score = 0;
  
  // NDVI contribution (40%)
  if (ndvi >= 0.7) score += 40;
  else if (ndvi >= 0.5) score += 30;
  else if (ndvi >= 0.3) score += 20;
  else score += 10;
  
  // Soil moisture contribution (30%)
  if (soilMoisture >= 0.5) score += 30;
  else if (soilMoisture >= 0.3) score += 20;
  else if (soilMoisture >= 0.1) score += 10;
  else score += 5;
  
  // Land cover contribution (30%)
  const vegetationRatio = landCover.vegetation;
  if (vegetationRatio >= 0.7) score += 30;
  else if (vegetationRatio >= 0.5) score += 20;
  else if (vegetationRatio >= 0.3) score += 10;
  else score += 5;
  
  return Math.min(100, Math.max(0, score));
}

// POST /api/satsoil - Get satellite soil data
router.post('/', (req, res) => {
  try {
    const { polygon, point, start_date, end_date } = req.body;

    if (!polygon && !point) {
      return res.status(400).json({
        success: false,
        error: 'Either polygon or point coordinates are required'
      });
    }

    // Mock satellite data processing
    const currentDate = new Date();
    const latestNDVI = mockSatelliteData.ndvi_timeseries[mockSatelliteData.ndvi_timeseries.length - 1];
    const latestSoilMoisture = mockSatelliteData.soil_moisture[mockSatelliteData.soil_moisture.length - 1];
    
    // Calculate soil health score
    const soilHealthScore = calculateSoilHealthScore(
      latestNDVI.value,
      latestSoilMoisture.value,
      mockSatelliteData.land_cover
    );

    // Generate soil health assessment
    let healthStatus = 'poor';
    let recommendations = [];
    
    if (soilHealthScore >= 80) {
      healthStatus = 'excellent';
      recommendations = ['Maintain current practices', 'Continue regular monitoring'];
    } else if (soilHealthScore >= 60) {
      healthStatus = 'good';
      recommendations = ['Apply organic manure', 'Monitor soil moisture'];
    } else if (soilHealthScore >= 40) {
      healthStatus = 'fair';
      recommendations = ['Improve soil organic matter', 'Check drainage', 'Apply balanced fertilizer'];
    } else {
      healthStatus = 'poor';
      recommendations = ['Urgent soil improvement needed', 'Apply organic manure', 'Check pH levels', 'Improve drainage'];
    }

    res.json({
      success: true,
      data: {
        location: polygon || point,
        ndvi: {
          current: latestNDVI.value,
          timeseries: mockSatelliteData.ndvi_timeseries,
          quality: latestNDVI.quality,
          interpretation: latestNDVI.value >= 0.7 ? 'High vegetation density' : 
                         latestNDVI.value >= 0.5 ? 'Moderate vegetation' : 'Low vegetation'
        },
        soil_moisture: {
          current: latestSoilMoisture.value,
          unit: latestSoilMoisture.unit,
          timeseries: mockSatelliteData.soil_moisture,
          interpretation: latestSoilMoisture.value >= 0.5 ? 'Adequate moisture' : 
                         latestSoilMoisture.value >= 0.3 ? 'Moderate moisture' : 'Low moisture'
        },
        land_cover: mockSatelliteData.land_cover,
        soil_health: {
          score: Math.round(soilHealthScore),
          status: healthStatus,
          recommendations: recommendations
        },
        generated_at: new Date().toISOString(),
        data_source: 'Mock Sentinel-2 & SMAP'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch satellite data'
    });
  }
});

// GET /api/satsoil/indices - Get available satellite indices
router.get('/indices', (req, res) => {
  try {
    const indices = [
      {
        name: 'NDVI',
        full_name: 'Normalized Difference Vegetation Index',
        description: 'Measures vegetation health and density',
        range: '0 to 1',
        interpretation: {
          '0.7-1.0': 'Dense, healthy vegetation',
          '0.5-0.7': 'Moderate vegetation',
          '0.3-0.5': 'Sparse vegetation',
          '0.0-0.3': 'Bare soil or water'
        }
      },
      {
        name: 'Soil Moisture',
        full_name: 'Soil Moisture Index',
        description: 'Indicates soil water content',
        range: '0 to 1',
        interpretation: {
          '0.5-1.0': 'High moisture content',
          '0.3-0.5': 'Moderate moisture',
          '0.1-0.3': 'Low moisture',
          '0.0-0.1': 'Very dry soil'
        }
      },
      {
        name: 'Land Cover',
        full_name: 'Land Cover Classification',
        description: 'Categorizes land surface types',
        categories: ['Vegetation', 'Water', 'Built-up', 'Bare Soil']
      }
    ];

    res.json({
      success: true,
      data: indices
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch satellite indices information'
    });
  }
});

// GET /api/satsoil/health/:score - Get soil health interpretation
router.get('/health/:score', (req, res) => {
  try {
    const score = parseInt(req.params.score);
    
    if (isNaN(score) || score < 0 || score > 100) {
      return res.status(400).json({
        success: false,
        error: 'Invalid score. Must be between 0 and 100.'
      });
    }

    let status, color, recommendations;
    
    if (score >= 80) {
      status = 'Excellent';
      color = 'green';
      recommendations = [
        'Maintain current soil management practices',
        'Continue regular monitoring',
        'Consider crop rotation for sustainability'
      ];
    } else if (score >= 60) {
      status = 'Good';
      color = 'lightgreen';
      recommendations = [
        'Apply organic manure to improve soil structure',
        'Monitor soil moisture levels regularly',
        'Consider cover cropping'
      ];
    } else if (score >= 40) {
      status = 'Fair';
      color = 'orange';
      recommendations = [
        'Improve soil organic matter content',
        'Check and improve drainage',
        'Apply balanced fertilizer based on soil test',
        'Consider soil amendments'
      ];
    } else {
      status = 'Poor';
      color = 'red';
      recommendations = [
        'Urgent soil improvement required',
        'Apply organic manure and compost',
        'Check and correct soil pH levels',
        'Improve drainage system',
        'Consider soil conservation practices'
      ];
    }

    res.json({
      success: true,
      data: {
        score,
        status,
        color,
        recommendations,
        interpretation: `Soil health is ${status.toLowerCase()} with a score of ${score}/100`
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to interpret soil health score'
    });
  }
});

module.exports = router;
