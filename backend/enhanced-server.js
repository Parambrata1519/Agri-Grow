const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Mock market data (in production, this would come from Agmarknet/eNAM APIs)
const marketPrices = {
    "rice": {
        "basmati": { price: 45, unit: "kg", mandi: "Delhi", lastUpdated: new Date().toISOString() },
        "non-basmati": { price: 28, unit: "kg", mandi: "Punjab", lastUpdated: new Date().toISOString() }
    },
    "wheat": {
        "durum": { price: 22, unit: "kg", mandi: "Haryana", lastUpdated: new Date().toISOString() },
        "common": { price: 20, unit: "kg", mandi: "UP", lastUpdated: new Date().toISOString() }
    },
    "maize": {
        "hybrid": { price: 18, unit: "kg", mandi: "Karnataka", lastUpdated: new Date().toISOString() },
        "desi": { price: 16, unit: "kg", mandi: "Bihar", lastUpdated: new Date().toISOString() }
    },
    "sugarcane": {
        "default": { price: 3.2, unit: "kg", mandi: "Maharashtra", lastUpdated: new Date().toISOString() }
    },
    "cotton": {
        "bt": { price: 65, unit: "kg", mandi: "Gujarat", lastUpdated: new Date().toISOString() },
        "desi": { price: 55, unit: "kg", mandi: "Rajasthan", lastUpdated: new Date().toISOString() }
    }
};

// Enhanced crop recommendation with profitability analysis
const cropDatabase = {
    "rice": {
        name: "Rice",
        scientific_name: "Oryza sativa",
        yield_per_hectare: 3500,
        cost_per_hectare: 45000,
        water_requirement: 1200,
        fertilizer_npk: "120-60-60",
        planting_season: "Kharif (June-September)",
        harvest_time: "October-December",
        market_demand: "High",
        sustainability_score: 7.5,
        local_adaptability: 9.0
    },
    "wheat": {
        name: "Wheat",
        scientific_name: "Triticum aestivum",
        yield_per_hectare: 2800,
        cost_per_hectare: 35000,
        water_requirement: 400,
        fertilizer_npk: "100-50-50",
        planting_season: "Rabi (October-December)",
        harvest_time: "March-May",
        market_demand: "Very High",
        sustainability_score: 8.5,
        local_adaptability: 9.5
    },
    "maize": {
        name: "Maize",
        scientific_name: "Zea mays",
        yield_per_hectare: 3200,
        cost_per_hectare: 38000,
        water_requirement: 600,
        fertilizer_npk: "150-75-75",
        planting_season: "Kharif (June-August)",
        harvest_time: "September-November",
        market_demand: "High",
        sustainability_score: 7.0,
        local_adaptability: 8.5
    },
    "sugarcane": {
        name: "Sugarcane",
        scientific_name: "Saccharum officinarum",
        yield_per_hectare: 80000,
        cost_per_hectare: 120000,
        water_requirement: 2000,
        fertilizer_npk: "200-100-100",
        planting_season: "Year-round",
        harvest_time: "12-18 months",
        market_demand: "Medium",
        sustainability_score: 6.0,
        local_adaptability: 7.5
    },
    "cotton": {
        name: "Cotton",
        scientific_name: "Gossypium hirsutum",
        yield_per_hectare: 500,
        cost_per_hectare: 55000,
        water_requirement: 800,
        fertilizer_npk: "100-50-50",
        planting_season: "Kharif (May-July)",
        harvest_time: "October-December",
        market_demand: "High",
        sustainability_score: 5.5,
        local_adaptability: 8.0
    }
};

// Routes
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        service: 'AgriGrow Enhanced API',
        version: '2.0.0',
        timestamp: new Date().toISOString()
    });
});

// Enhanced crop recommendation with profitability analysis
app.post('/api/recommend-crops', (req, res) => {
    const { ph, nitrogen, phosphorus, potassium, moisture, temperature, rainfall, location } = req.body;
    
    // Enhanced ML-like scoring algorithm
    const crops = Object.keys(cropDatabase).map(cropKey => {
        const crop = cropDatabase[cropKey];
        const marketPrice = marketPrices[cropKey] || { default: { price: 20 } };
        const price = marketPrice.default?.price || marketPrice[Object.keys(marketPrice)[0]]?.price || 20;
        
        // Calculate profitability score
        const expectedRevenue = (crop.yield_per_hectare * price);
        const profit = expectedRevenue - crop.cost_per_hectare;
        const profitabilityScore = (profit / crop.cost_per_hectare) * 100;
        
        // Environmental suitability scoring
        let suitabilityScore = 0;
        
        // pH suitability
        if (cropKey === 'rice' && ph >= 5.5 && ph <= 7.5) suitabilityScore += 20;
        else if (cropKey === 'wheat' && ph >= 6.0 && ph <= 7.5) suitabilityScore += 20;
        else if (cropKey === 'maize' && ph >= 5.5 && ph <= 7.0) suitabilityScore += 20;
        else if (cropKey === 'sugarcane' && ph >= 6.0 && ph <= 7.5) suitabilityScore += 20;
        else if (cropKey === 'cotton' && ph >= 5.5 && ph <= 8.0) suitabilityScore += 20;
        
        // Nutrient suitability
        if (nitrogen >= 100 && nitrogen <= 200) suitabilityScore += 15;
        if (phosphorus >= 50 && phosphorus <= 100) suitabilityScore += 15;
        if (potassium >= 50 && potassium <= 100) suitabilityScore += 15;
        
        // Weather suitability
        if (cropKey === 'rice' && rainfall >= 1000 && temperature >= 20 && temperature <= 35) suitabilityScore += 20;
        else if (cropKey === 'wheat' && rainfall >= 300 && rainfall <= 600 && temperature >= 15 && temperature <= 25) suitabilityScore += 20;
        else if (cropKey === 'maize' && rainfall >= 500 && rainfall <= 800 && temperature >= 18 && temperature <= 30) suitabilityScore += 20;
        else if (cropKey === 'sugarcane' && rainfall >= 1000 && temperature >= 20 && temperature <= 35) suitabilityScore += 20;
        else if (cropKey === 'cotton' && rainfall >= 400 && rainfall <= 800 && temperature >= 20 && temperature <= 35) suitabilityScore += 20;
        
        // Moisture suitability
        if (moisture >= 50 && moisture <= 80) suitabilityScore += 15;
        
        return {
            crop_name: crop.name,
            scientific_name: crop.scientific_name,
            confidence_score: Math.min(suitabilityScore / 100, 0.95),
            expected_yield: crop.yield_per_hectare,
            cost_per_hectare: crop.cost_per_hectare,
            market_price: price,
            expected_revenue: expectedRevenue,
            expected_profit: profit,
            profitability_score: Math.max(profitabilityScore, 0),
            water_requirement: crop.water_requirement,
            fertilizer_npk: crop.fertilizer_npk,
            planting_season: crop.planting_season,
            harvest_time: crop.harvest_time,
            market_demand: crop.market_demand,
            sustainability_score: crop.sustainability_score,
            local_adaptability: crop.local_adaptability,
            irrigation_advice: generateIrrigationAdvice(cropKey, moisture, rainfall),
            fertilizer_advice: generateFertilizerAdvice(cropKey, nitrogen, phosphorus, potassium),
            risk_assessment: generateRiskAssessment(cropKey, temperature, rainfall)
        };
    });
    
    // Sort by combined score (suitability + profitability)
    crops.sort((a, b) => {
        const scoreA = (a.confidence_score * 0.6) + (a.profitability_score / 100 * 0.4);
        const scoreB = (b.confidence_score * 0.6) + (b.profitability_score / 100 * 0.4);
        return scoreB - scoreA;
    });
    
    res.json({
        success: true,
        recommendations: crops.slice(0, 3),
        analysis: {
            total_crops_analyzed: crops.length,
            top_recommendation: crops[0],
            market_conditions: "Favorable",
            seasonal_advice: generateSeasonalAdvice(),
            location_insights: generateLocationInsights(location)
        }
    });
});

// Market prices endpoint
app.get('/api/market-prices', (req, res) => {
    const { crop, location } = req.query;
    
    if (crop && marketPrices[crop]) {
        res.json({
            success: true,
            crop: crop,
            prices: marketPrices[crop],
            last_updated: new Date().toISOString(),
            data_source: "Agmarknet API (Mock)"
        });
    } else {
        res.json({
            success: true,
            all_prices: marketPrices,
            last_updated: new Date().toISOString(),
            data_source: "Agmarknet API (Mock)"
        });
    }
});

// Fertilizer recommendation endpoint
app.post('/api/fertilizer-recommendation', (req, res) => {
    const { crop, soil_npk, area_hectares, budget } = req.body;
    
    const cropData = cropDatabase[crop];
    if (!cropData) {
        return res.status(400).json({ success: false, error: 'Crop not found' });
    }
    
    const [required_n, required_p, required_k] = cropData.fertilizer_npk.split('-').map(Number);
    const [current_n, current_p, current_k] = soil_npk;
    
    const recommendations = {
        nitrogen: {
            required: required_n * area_hectares,
            current: current_n * area_hectares,
            deficit: Math.max(0, (required_n - current_n) * area_hectares),
            recommendation: `${Math.max(0, (required_n - current_n) * area_hectares)} kg Urea (46% N)`
        },
        phosphorus: {
            required: required_p * area_hectares,
            current: current_p * area_hectares,
            deficit: Math.max(0, (required_p - current_p) * area_hectares),
            recommendation: `${Math.max(0, (required_p - current_p) * area_hectares)} kg DAP (18% P)`
        },
        potassium: {
            required: required_k * area_hectares,
            current: current_k * area_hectares,
            deficit: Math.max(0, (required_k - current_k) * area_hectares),
            recommendation: `${Math.max(0, (required_k - current_k) * area_hectares)} kg MOP (60% K)`
        }
    };
    
    const totalCost = (recommendations.nitrogen.deficit * 5.5) + 
                     (recommendations.phosphorus.deficit * 8.0) + 
                     (recommendations.potassium.deficit * 3.5);
    
    res.json({
        success: true,
        crop: crop,
        area: area_hectares,
        recommendations: recommendations,
        total_cost: totalCost,
        cost_per_hectare: totalCost / area_hectares,
        budget_status: budget ? (totalCost <= budget ? 'Within budget' : 'Exceeds budget') : 'Not specified',
        application_schedule: generateApplicationSchedule(crop),
        organic_alternatives: generateOrganicAlternatives(recommendations)
    });
});

// Disease detection endpoint
app.post('/api/detect-disease', (req, res) => {
    const { image_data, crop_type } = req.body;
    
    // Mock disease detection (in production, this would use TensorFlow.js)
    const diseases = {
        "rice": [
            { name: "Rice Blast", confidence: 0.85, treatment: "Apply Tricyclazole 75% WP @ 0.6g/l", severity: "High" },
            { name: "Brown Spot", confidence: 0.72, treatment: "Apply Mancozeb 75% WP @ 2g/l", severity: "Medium" }
        ],
        "wheat": [
            { name: "Rust", confidence: 0.78, treatment: "Apply Propiconazole 25% EC @ 1ml/l", severity: "High" },
            { name: "Powdery Mildew", confidence: 0.65, treatment: "Apply Sulfur 80% WP @ 2g/l", severity: "Medium" }
        ],
        "maize": [
            { name: "Corn Smut", confidence: 0.82, treatment: "Remove infected plants, apply Carbendazim", severity: "High" },
            { name: "Leaf Blight", confidence: 0.70, treatment: "Apply Mancozeb 75% WP @ 2g/l", severity: "Medium" }
        ]
    };
    
    const cropDiseases = diseases[crop_type] || diseases["rice"];
    const detectedDisease = cropDiseases[Math.floor(Math.random() * cropDiseases.length)];
    
    res.json({
        success: true,
        crop_type: crop_type,
        detected_disease: detectedDisease,
        image_analysis: {
            processed: true,
            confidence_threshold: 0.6,
            processing_time: "2.3s"
        },
        recommendations: {
            immediate_action: "Isolate affected plants",
            treatment: detectedDisease.treatment,
            prevention: "Improve air circulation, avoid overhead watering",
            follow_up: "Monitor for 7-10 days after treatment"
        }
    });
});

// AI Chatbot endpoint
app.post('/api/chatbot', (req, res) => {
    const { message, language = 'en' } = req.body;
    
    const responses = {
        en: {
            greetings: [
                "Hello! I'm your AI farming assistant. How can I help you today?",
                "Hi there! Ready to discuss your farming needs?",
                "Welcome! I'm here to help with your agricultural questions."
            ],
            crop_advice: [
                "Based on your soil conditions, I recommend focusing on crops that thrive in your climate zone.",
                "Consider crop rotation to maintain soil health and prevent disease buildup.",
                "Monitor soil moisture levels regularly for optimal crop growth."
            ],
            market_info: [
                "Current market prices are favorable for most crops. Check the latest prices in your region.",
                "Market demand is high for organic produce. Consider transitioning to organic farming.",
                "Export opportunities are available for certain crops. Contact your local agricultural department."
            ],
            weather: [
                "Check the 7-day weather forecast before planning your farming activities.",
                "Rain is expected in the next few days. Prepare your fields accordingly.",
                "Temperature fluctuations may affect crop growth. Monitor your plants closely."
            ]
        },
        hi: {
            greetings: [
                "नमस्ते! मैं आपका AI कृषि सहायक हूं। आज मैं आपकी कैसे मदद कर सकता हूं?",
                "हैलो! आपकी खेती की जरूरतों पर चर्चा करने के लिए तैयार हैं?",
                "स्वागत है! मैं आपके कृषि प्रश्नों में मदद के लिए यहां हूं।"
            ],
            crop_advice: [
                "आपकी मिट्टी की स्थिति के आधार पर, मैं आपके जलवायु क्षेत्र में पनपने वाली फसलों पर ध्यान केंद्रित करने की सलाह देता हूं।",
                "मिट्टी के स्वास्थ्य को बनाए रखने और रोग निर्माण को रोकने के लिए फसल चक्र पर विचार करें।",
                "इष्टतम फसल विकास के लिए मिट्टी की नमी के स्तर की नियमित निगरानी करें।"
            ],
            market_info: [
                "अधिकांश फसलों के लिए वर्तमान बाजार मूल्य अनुकूल हैं। अपने क्षेत्र में नवीनतम मूल्य जांचें।",
                "जैविक उत्पादों के लिए बाजार की मांग अधिक है। जैविक खेती में संक्रमण पर विचार करें।",
                "कुछ फसलों के लिए निर्यात के अवसर उपलब्ध हैं। अपने स्थानीय कृषि विभाग से संपर्क करें।"
            ],
            weather: [
                "अपनी खेती की गतिविधियों की योजना बनाने से पहले 7-दिन का मौसम पूर्वानुमान जांचें।",
                "अगले कुछ दिनों में बारिश की उम्मीद है। तदनुसार अपने खेतों को तैयार करें।",
                "तापमान में उतार-चढ़ाव फसल के विकास को प्रभावित कर सकता है। अपने पौधों की बारीकी से निगरानी करें।"
            ]
        }
    };
    
    const langResponses = responses[language] || responses.en;
    let response = "";
    
    if (message.toLowerCase().includes('hello') || message.toLowerCase().includes('hi') || message.toLowerCase().includes('नमस्ते')) {
        response = langResponses.greetings[Math.floor(Math.random() * langResponses.greetings.length)];
    } else if (message.toLowerCase().includes('crop') || message.toLowerCase().includes('फसल')) {
        response = langResponses.crop_advice[Math.floor(Math.random() * langResponses.crop_advice.length)];
    } else if (message.toLowerCase().includes('market') || message.toLowerCase().includes('price') || message.toLowerCase().includes('बाजार')) {
        response = langResponses.market_info[Math.floor(Math.random() * langResponses.market_info.length)];
    } else if (message.toLowerCase().includes('weather') || message.toLowerCase().includes('rain') || message.toLowerCase().includes('मौसम')) {
        response = langResponses.weather[Math.floor(Math.random() * langResponses.weather.length)];
    } else {
        response = language === 'hi' ? 
            "मैं आपकी मदद करने के लिए यहां हूं। कृपया अपने प्रश्न को और विस्तार से बताएं।" :
            "I'm here to help you. Please provide more details about your question.";
    }
    
    res.json({
        success: true,
        response: response,
        language: language,
        timestamp: new Date().toISOString()
    });
});

// Community sharing endpoint
app.post('/api/community/share', (req, res) => {
    const { farmer_name, crop, location, image_url, description, success_story } = req.body;
    
    res.json({
        success: true,
        post_id: `post_${Date.now()}`,
        farmer_name: farmer_name,
        crop: crop,
        location: location,
        image_url: image_url,
        description: description,
        success_story: success_story,
        likes: 0,
        comments: [],
        timestamp: new Date().toISOString(),
        message: "Success story shared with the community!"
    });
});

// Sustainability dashboard endpoint
app.get('/api/sustainability/:farmer_id', (req, res) => {
    const { farmer_id } = req.params;
    
    res.json({
        success: true,
        farmer_id: farmer_id,
        metrics: {
            water_usage: {
                current_month: 1250, // liters
                last_month: 1180,
                efficiency_score: 8.5,
                recommendation: "Consider drip irrigation for 15% water savings"
            },
            fertilizer_usage: {
                nitrogen_applied: 120, // kg/hectare
                phosphorus_applied: 60,
                potassium_applied: 80,
                efficiency_score: 7.8,
                recommendation: "Use soil testing to optimize NPK ratios"
            },
            carbon_footprint: {
                co2_emissions: 2.3, // tons/hectare/year
                sequestration: 1.8,
                net_impact: -0.5,
                sustainability_rating: "Good"
            },
            soil_health: {
                organic_matter: 2.8, // %
                ph_level: 6.5,
                biodiversity_index: 7.2,
                health_score: 8.0
            }
        },
        recommendations: [
            "Implement cover cropping to improve soil health",
            "Use precision agriculture techniques for better resource efficiency",
            "Consider organic farming practices for higher market value"
        ]
    });
});

// Helper functions
function generateIrrigationAdvice(crop, moisture, rainfall) {
    const advice = {
        rice: "Maintain 5-7 cm standing water during vegetative stage",
        wheat: "Light irrigation at crown root initiation and flowering stages",
        maize: "Critical irrigation at tasseling and silking stages",
        sugarcane: "Heavy irrigation during germination and grand growth period",
        cotton: "Moderate irrigation with proper drainage"
    };
    
    if (moisture < 40) {
        return advice[crop] + ". Urgent irrigation needed - soil moisture is critically low.";
    } else if (moisture > 80) {
        return advice[crop] + ". Reduce irrigation - soil is waterlogged.";
    }
    
    return advice[crop] + ". Current moisture levels are adequate.";
}

function generateFertilizerAdvice(crop, n, p, k) {
    return `Based on soil analysis: N-${n}, P-${p}, K-${k}. Apply balanced NPK fertilizer as per crop requirements. Consider organic alternatives for sustainable farming.`;
}

function generateRiskAssessment(crop, temperature, rainfall) {
    let risks = [];
    
    if (temperature > 35) {
        risks.push("High temperature stress risk");
    }
    if (rainfall < 300) {
        risks.push("Drought risk - ensure irrigation backup");
    }
    if (rainfall > 1000) {
        risks.push("Waterlogging risk - improve drainage");
    }
    
    return risks.length > 0 ? risks.join(", ") : "Low risk conditions";
}

function generateSeasonalAdvice() {
    const month = new Date().getMonth();
    const season = month >= 5 && month <= 9 ? "Kharif" : "Rabi";
    
    return `Current season: ${season}. Plan your crops accordingly and prepare fields for optimal planting conditions.`;
}

function generateLocationInsights(location) {
    return `Location-specific insights: Consider local soil types, climate patterns, and market accessibility for your farming decisions.`;
}

function generateApplicationSchedule(crop) {
    const schedules = {
        rice: "Apply N in 3 splits: 1/3 at transplanting, 1/3 at tillering, 1/3 at panicle initiation",
        wheat: "Apply N in 2 splits: 1/2 at sowing, 1/2 at crown root initiation",
        maize: "Apply N in 2 splits: 1/3 at sowing, 2/3 at knee-high stage",
        sugarcane: "Apply N in 3 splits: 1/3 at planting, 1/3 at 3 months, 1/3 at 6 months",
        cotton: "Apply N in 2 splits: 1/2 at sowing, 1/2 at flowering"
    };
    
    return schedules[crop] || "Follow standard NPK application schedule";
}

function generateOrganicAlternatives(recommendations) {
    return {
        nitrogen: "Use compost, green manure, or leguminous crops",
        phosphorus: "Apply rock phosphate or bone meal",
        potassium: "Use wood ash or potassium sulfate from natural sources"
    };
}

// Start server
app.listen(PORT, () => {
    console.log(`🌱 AgriGrow Enhanced API running on port ${PORT}`);
    console.log(`📊 Market data: ${Object.keys(marketPrices).length} crops`);
    console.log(`🌾 Crop database: ${Object.keys(cropDatabase).length} varieties`);
    console.log(`🚀 Ready for hyper-localized farming advice!`);
});

module.exports = app;
