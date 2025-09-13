// ML Service for AgroAI - Crop Recommendations
// This service provides crop recommendation logic using machine learning principles

// Mock crop database with soil requirements and yield data
const cropDatabase = {
  'Rice': {
    optimal_ph: { min: 6.0, max: 7.5 },
    optimal_nitrogen: { min: 100, max: 150 },
    optimal_phosphorus: { min: 50, max: 80 },
    optimal_potassium: { min: 50, max: 80 },
    optimal_moisture: { min: 60, max: 80 },
    optimal_temperature: { min: 20, max: 35 },
    optimal_rainfall: { min: 1000, max: 2000 },
    yield_per_hectare: 4000,
    market_price_per_kg: 25,
    planting_season: 'Kharif (June-September)',
    harvest_time: 'October-December',
    profitability_score: 0.85
  },
  'Wheat': {
    optimal_ph: { min: 6.0, max: 7.5 },
    optimal_nitrogen: { min: 80, max: 120 },
    optimal_phosphorus: { min: 40, max: 60 },
    optimal_potassium: { min: 40, max: 60 },
    optimal_moisture: { min: 50, max: 70 },
    optimal_temperature: { min: 15, max: 25 },
    optimal_rainfall: { min: 500, max: 1000 },
    yield_per_hectare: 3000,
    market_price_per_kg: 20,
    planting_season: 'Rabi (October-December)',
    harvest_time: 'March-May',
    profitability_score: 0.80
  },
  'Maize': {
    optimal_ph: { min: 5.5, max: 7.0 },
    optimal_nitrogen: { min: 120, max: 180 },
    optimal_phosphorus: { min: 60, max: 90 },
    optimal_potassium: { min: 60, max: 90 },
    optimal_moisture: { min: 50, max: 70 },
    optimal_temperature: { min: 18, max: 30 },
    optimal_rainfall: { min: 600, max: 1200 },
    yield_per_hectare: 3500,
    market_price_per_kg: 18,
    planting_season: 'Kharif (June-August)',
    harvest_time: 'September-November',
    profitability_score: 0.75
  },
  'Sugarcane': {
    optimal_ph: { min: 6.0, max: 7.5 },
    optimal_nitrogen: { min: 150, max: 250 },
    optimal_phosphorus: { min: 80, max: 120 },
    optimal_potassium: { min: 80, max: 120 },
    optimal_moisture: { min: 70, max: 85 },
    optimal_temperature: { min: 25, max: 35 },
    optimal_rainfall: { min: 1200, max: 2500 },
    yield_per_hectare: 80000,
    market_price_per_kg: 3,
    planting_season: 'October-December',
    harvest_time: 'October-March (12-18 months)',
    profitability_score: 0.90
  },
  'Cotton': {
    optimal_ph: { min: 5.5, max: 8.0 },
    optimal_nitrogen: { min: 60, max: 100 },
    optimal_phosphorus: { min: 30, max: 50 },
    optimal_potassium: { min: 30, max: 50 },
    optimal_moisture: { min: 40, max: 60 },
    optimal_temperature: { min: 20, max: 30 },
    optimal_rainfall: { min: 500, max: 1000 },
    yield_per_hectare: 500,
    market_price_per_kg: 60,
    planting_season: 'Kharif (June-July)',
    harvest_time: 'October-December',
    profitability_score: 0.70
  },
  'Soybean': {
    optimal_ph: { min: 6.0, max: 7.0 },
    optimal_nitrogen: { min: 40, max: 80 },
    optimal_phosphorus: { min: 20, max: 40 },
    optimal_potassium: { min: 20, max: 40 },
    optimal_moisture: { min: 50, max: 70 },
    optimal_temperature: { min: 20, max: 30 },
    optimal_rainfall: { min: 600, max: 1000 },
    yield_per_hectare: 2000,
    market_price_per_kg: 35,
    planting_season: 'Kharif (June-July)',
    harvest_time: 'September-October',
    profitability_score: 0.65
  },
  'Potato': {
    optimal_ph: { min: 4.5, max: 6.5 },
    optimal_nitrogen: { min: 80, max: 120 },
    optimal_phosphorus: { min: 40, max: 60 },
    optimal_potassium: { min: 120, max: 180 },
    optimal_moisture: { min: 60, max: 80 },
    optimal_temperature: { min: 15, max: 25 },
    optimal_rainfall: { min: 400, max: 800 },
    yield_per_hectare: 25000,
    market_price_per_kg: 15,
    planting_season: 'October-December',
    harvest_time: 'February-April',
    profitability_score: 0.75
  },
  'Tomato': {
    optimal_ph: { min: 6.0, max: 7.0 },
    optimal_nitrogen: { min: 60, max: 100 },
    optimal_phosphorus: { min: 30, max: 50 },
    optimal_potassium: { min: 60, max: 100 },
    optimal_moisture: { min: 60, max: 80 },
    optimal_temperature: { min: 20, max: 30 },
    optimal_rainfall: { min: 400, max: 800 },
    yield_per_hectare: 40000,
    market_price_per_kg: 20,
    planting_season: 'October-December',
    harvest_time: 'February-May',
    profitability_score: 0.80
  }
};

// Calculate compatibility score for a crop based on soil conditions
function calculateCompatibilityScore(soilData, cropRequirements) {
  let totalScore = 0;
  let factors = 0;

  // pH compatibility (weight: 20%)
  const phScore = calculateRangeScore(soilData.ph, cropRequirements.optimal_ph);
  totalScore += phScore * 0.2;
  factors += 0.2;

  // Nitrogen compatibility (weight: 15%)
  const nitrogenScore = calculateRangeScore(soilData.nitrogen, cropRequirements.optimal_nitrogen);
  totalScore += nitrogenScore * 0.15;
  factors += 0.15;

  // Phosphorus compatibility (weight: 15%)
  const phosphorusScore = calculateRangeScore(soilData.phosphorus, cropRequirements.optimal_phosphorus);
  totalScore += phosphorusScore * 0.15;
  factors += 0.15;

  // Potassium compatibility (weight: 15%)
  const potassiumScore = calculateRangeScore(soilData.potassium, cropRequirements.optimal_potassium);
  totalScore += potassiumScore * 0.15;
  factors += 0.15;

  // Moisture compatibility (weight: 10%)
  const moistureScore = calculateRangeScore(soilData.moisture, cropRequirements.optimal_moisture);
  totalScore += moistureScore * 0.1;
  factors += 0.1;

  // Temperature compatibility (weight: 10%)
  const temperatureScore = calculateRangeScore(soilData.temperature, cropRequirements.optimal_temperature);
  totalScore += temperatureScore * 0.1;
  factors += 0.1;

  // Rainfall compatibility (weight: 10%)
  const rainfallScore = calculateRangeScore(soilData.rainfall, cropRequirements.optimal_rainfall);
  totalScore += rainfallScore * 0.1;
  factors += 0.1;

  // Soil type bonus (if specified)
  if (soilData.soil_type) {
    const soilTypeBonus = getSoilTypeBonus(soilData.soil_type, cropRequirements);
    totalScore += soilTypeBonus * 0.05;
    factors += 0.05;
  }

  return totalScore / factors;
}

// Calculate score based on how well a value fits within a range
function calculateRangeScore(value, range) {
  if (value >= range.min && value <= range.max) {
    return 1.0; // Perfect match
  } else if (value < range.min) {
    const distance = range.min - value;
    const rangeSize = range.max - range.min;
    return Math.max(0, 1 - (distance / rangeSize));
  } else {
    const distance = value - range.max;
    const rangeSize = range.max - range.min;
    return Math.max(0, 1 - (distance / rangeSize));
  }
}

// Get soil type bonus for specific crops
function getSoilTypeBonus(soilType, cropRequirements) {
  const soilTypeBonuses = {
    'Rice': { 'clay': 0.1, 'loamy': 0.05, 'sandy': -0.1 },
    'Wheat': { 'loamy': 0.1, 'clay': 0.05, 'sandy': -0.05 },
    'Maize': { 'loamy': 0.1, 'sandy': 0.05, 'clay': -0.05 },
    'Sugarcane': { 'clay': 0.1, 'loamy': 0.05, 'sandy': -0.1 },
    'Cotton': { 'sandy': 0.1, 'loamy': 0.05, 'clay': -0.05 },
    'Soybean': { 'loamy': 0.1, 'sandy': 0.05, 'clay': 0.0 },
    'Potato': { 'sandy': 0.1, 'loamy': 0.05, 'clay': -0.1 },
    'Tomato': { 'loamy': 0.1, 'sandy': 0.05, 'clay': 0.0 }
  };

  const cropName = Object.keys(cropDatabase).find(crop => 
    cropDatabase[crop] === cropRequirements
  );

  if (cropName && soilTypeBonuses[cropName] && soilTypeBonuses[cropName][soilType]) {
    return soilTypeBonuses[cropName][soilType];
  }

  return 0;
}

// Calculate expected yield based on soil conditions
function calculateExpectedYield(soilData, cropRequirements, compatibilityScore) {
  const baseYield = cropRequirements.yield_per_hectare;
  const yieldMultiplier = Math.max(0.3, compatibilityScore); // Minimum 30% yield
  return Math.round(baseYield * yieldMultiplier);
}

// Calculate profitability score
function calculateProfitabilityScore(cropRequirements, expectedYield, compatibilityScore) {
  const baseProfitability = cropRequirements.profitability_score;
  const yieldFactor = expectedYield / cropRequirements.yield_per_hectare;
  const compatibilityFactor = compatibilityScore;
  
  return Math.min(1.0, baseProfitability * yieldFactor * compatibilityFactor);
}

// Generate fertilizer recommendations
function generateFertilizerRecommendation(soilData, cropRequirements) {
  const nitrogenDeficit = Math.max(0, cropRequirements.optimal_nitrogen.min - soilData.nitrogen);
  const phosphorusDeficit = Math.max(0, cropRequirements.optimal_phosphorus.min - soilData.phosphorus);
  const potassiumDeficit = Math.max(0, cropRequirements.optimal_potassium.min - soilData.potassium);

  return {
    nitrogen: {
      required: nitrogenDeficit,
      recommendation: nitrogenDeficit > 0 ? `Apply ${(nitrogenDeficit / 0.46).toFixed(1)} kg/hectare of Urea` : 'No additional nitrogen needed'
    },
    phosphorus: {
      required: phosphorusDeficit,
      recommendation: phosphorusDeficit > 0 ? `Apply ${(phosphorusDeficit / 0.46).toFixed(1)} kg/hectare of DAP` : 'No additional phosphorus needed'
    },
    potassium: {
      required: potassiumDeficit,
      recommendation: potassiumDeficit > 0 ? `Apply ${(potassiumDeficit / 0.60).toFixed(1)} kg/hectare of MOP` : 'No additional potassium needed'
    }
  };
}

// Generate irrigation advice
function generateIrrigationAdvice(soilData, cropRequirements) {
  const moistureDeficit = Math.max(0, cropRequirements.optimal_moisture.min - soilData.moisture);
  
  if (moistureDeficit > 20) {
    return 'Immediate irrigation required. Apply 50-75mm of water to bring soil moisture to optimal levels.';
  } else if (moistureDeficit > 10) {
    return 'Moderate irrigation needed. Apply 25-50mm of water within the next week.';
  } else if (moistureDeficit > 0) {
    return 'Light irrigation recommended. Apply 10-25mm of water to maintain optimal moisture.';
  } else {
    return 'Soil moisture is adequate. Monitor regularly and irrigate when moisture drops below 60%.';
  }
}

// Main function to get crop recommendations
async function getCropRecommendations(soilData) {
  try {
    const recommendations = [];

    // Calculate compatibility scores for all crops
    for (const [cropName, cropRequirements] of Object.entries(cropDatabase)) {
      const compatibilityScore = calculateCompatibilityScore(soilData, cropRequirements);
      
      // Only include crops with compatibility score > 0.3
      if (compatibilityScore > 0.3) {
        const expectedYield = calculateExpectedYield(soilData, cropRequirements, compatibilityScore);
        const profitabilityScore = calculateProfitabilityScore(cropRequirements, expectedYield, compatibilityScore);
        const fertilizerRecommendation = generateFertilizerRecommendation(soilData, cropRequirements);
        const irrigationAdvice = generateIrrigationAdvice(soilData, cropRequirements);

        recommendations.push({
          crop_name: cropName,
          confidence_score: Math.round(compatibilityScore * 100) / 100,
          expected_yield: expectedYield,
          profitability_score: Math.round(profitabilityScore * 100) / 100,
          fertilizer_recommendation: fertilizerRecommendation,
          irrigation_advice: irrigationAdvice,
          planting_season: cropRequirements.planting_season,
          harvest_time: cropRequirements.harvest_time,
          market_price: cropRequirements.market_price_per_kg,
          total_revenue: Math.round(expectedYield * cropRequirements.market_price_per_kg)
        });
      }
    }

    // Sort by profitability score and return top 3
    recommendations.sort((a, b) => b.profitability_score - a.profitability_score);
    
    return recommendations.slice(0, 3);

  } catch (error) {
    console.error('Error in getCropRecommendations:', error);
    throw new Error('Failed to generate crop recommendations');
  }
}

module.exports = {
  getCropRecommendations,
  cropDatabase
};
