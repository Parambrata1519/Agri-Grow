const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

// Load crops and market data
const cropsData = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/jharkhand_crops.json'), 'utf8')
);
const marketData = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/mock_market_prices.json'), 'utf8')
);

// Rule-based crop recommendation engine
function calculateCropScore(crop, soil, season, location) {
  let score = 0;
  
  // Season compatibility (40% weight)
  if (crop.season.toLowerCase().includes(season.toLowerCase())) {
    score += 40;
  } else if (crop.season.toLowerCase().includes('perennial')) {
    score += 30; // Perennial crops get medium score
  }

  // Soil pH compatibility (20% weight)
  const optimalPh = getOptimalPh(crop.id);
  if (optimalPh) {
    const phDiff = Math.abs(soil.pH - optimalPh);
    if (phDiff <= 0.5) score += 20;
    else if (phDiff <= 1.0) score += 15;
    else if (phDiff <= 1.5) score += 10;
  }

  // Drought tolerance (15% weight)
  if (crop.drought_tolerant && soil.moisture < 30) {
    score += 15;
  } else if (!crop.drought_tolerant && soil.moisture >= 50) {
    score += 15;
  }

  // Market price potential (15% weight)
  const marketPrice = marketData.market_prices[crop.id];
  if (marketPrice) {
    const priceScore = Math.min(15, marketPrice.current_price / 100);
    score += priceScore;
  }

  // Yield potential (10% weight)
  const yieldRange = crop.yield_range.split('-');
  const avgYield = (parseInt(yieldRange[0]) + parseInt(yieldRange[1])) / 2;
  const yieldScore = Math.min(10, avgYield / 10);
  score += yieldScore;

  return Math.min(100, Math.max(0, score));
}

function getOptimalPh(cropId) {
  const phMap = {
    'ragi': 6.0,
    'kodo_millet': 6.5,
    'kutki': 6.0,
    'mandua': 6.0,
    'horse_gram': 6.5,
    'arhar': 6.5,
    'niger': 6.0,
    'mahua': 7.0,
    'lac': 6.5,
    'litchi': 6.5,
    'mango': 6.5,
    'arbi': 6.0,
    'paddy': 6.5,
    'maize': 6.5
  };
  return phMap[cropId];
}

function calculateExpectedRevenue(crop, areaHa) {
  const yieldRange = crop.yield_range.split('-');
  const minYield = parseInt(yieldRange[0]);
  const maxYield = parseInt(yieldRange[1]);
  const avgYield = (minYield + maxYield) / 2;
  
  const marketPrice = marketData.market_prices[crop.id];
  const pricePerQuintal = marketPrice ? marketPrice.current_price : 2000;
  
  const totalYield = avgYield * areaHa;
  const revenue = totalYield * pricePerQuintal;
  
  return {
    min_revenue: minYield * areaHa * pricePerQuintal,
    max_revenue: maxYield * areaHa * pricePerQuintal,
    expected_revenue: revenue,
    yield_per_ha: avgYield,
    price_per_quintal: pricePerQuintal
  };
}

// POST /api/recommend - Get crop recommendations
router.post('/', (req, res) => {
  try {
    const { location, soil, season, area_ha } = req.body;

    // Validate input
    if (!location || !soil || !season || !area_ha) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: location, soil, season, area_ha'
      });
    }

    // Calculate scores for all crops
    const cropScores = cropsData.crops.map(crop => ({
      ...crop,
      score: calculateCropScore(crop, soil, season, location),
      revenue: calculateExpectedRevenue(crop, area_ha)
    }));

    // Sort by score and get top 3
    const recommendations = cropScores
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(crop => ({
        crop_id: crop.id,
        crop_name: crop.name,
        local_name: crop.local_name,
        confidence_score: Math.round(crop.score),
        expected_yield: crop.yield_range,
        expected_revenue: crop.revenue,
        fertilizer_plan: crop.fertilizer_plan,
        irrigation_schedule: crop.irrigation,
        season: crop.season,
        soil_type: crop.soil_type,
        market_tips: crop.market_tips
      }));

    res.json({
      success: true,
      data: {
        recommendations,
        input: { location, soil, season, area_ha },
        generated_at: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Recommendation error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate recommendations'
    });
  }
});

// GET /api/recommend/soil-types - Get soil type information
router.get('/soil-types', (req, res) => {
  try {
    const soilTypes = [
      {
        type: 'lateritic/acidic soils',
        ph_range: '5.5-6.5',
        suitable_crops: ['ragi', 'kutki', 'mandua', 'niger'],
        description: 'Common in Jharkhand uplands, suitable for millets'
      },
      {
        type: 'upland, poor soil',
        ph_range: '6.0-7.0',
        suitable_crops: ['kodo_millet', 'kutki', 'mandua'],
        description: 'Marginal lands, drought-resistant crops recommended'
      },
      {
        type: 'alluvial pockets',
        ph_range: '6.5-7.5',
        suitable_crops: ['mango', 'litchi', 'paddy'],
        description: 'Fertile soil, suitable for horticulture and rice'
      },
      {
        type: 'wet lowlands',
        ph_range: '6.0-7.0',
        suitable_crops: ['arbi', 'paddy'],
        description: 'Waterlogged areas, suitable for water-loving crops'
      }
    ];

    res.json({
      success: true,
      data: soilTypes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to get soil types'
    });
  }
});

module.exports = router;