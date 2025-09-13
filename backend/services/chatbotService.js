// Chatbot Service for AgroAI
// This service provides AI-powered chatbot functionality with multilingual support

// Knowledge base for agricultural advice
const agriculturalKnowledge = {
  'crop_recommendation': {
    en: 'Based on your soil conditions, I recommend crops that are suitable for your area. Consider factors like soil pH, nutrient levels, and weather conditions.',
    hi: 'आपकी मिट्टी की स्थिति के आधार पर, मैं आपके क्षेत्र के लिए उपयुक्त फसलों की सिफारिश करता हूं। मिट्टी का पीएच, पोषक तत्वों के स्तर और मौसम की स्थिति जैसे कारकों पर विचार करें।'
  },
  'fertilizer_advice': {
    en: 'For optimal crop growth, ensure balanced nutrition. Test your soil regularly and apply fertilizers based on crop requirements and soil deficiencies.',
    hi: 'इष्टतम फसल वृद्धि के लिए, संतुलित पोषण सुनिश्चित करें। अपनी मिट्टी का नियमित रूप से परीक्षण करें और फसल की आवश्यकताओं और मिट्टी की कमियों के आधार पर उर्वरक लगाएं।'
  },
  'irrigation_tips': {
    en: 'Water your crops efficiently by monitoring soil moisture levels. Avoid overwatering and ensure proper drainage to prevent waterlogging.',
    hi: 'मिट्टी की नमी के स्तर की निगरानी करके अपनी फसलों को कुशलता से पानी दें। अधिक पानी देने से बचें और जलभराव को रोकने के लिए उचित जल निकासी सुनिश्चित करें।'
  },
  'pest_management': {
    en: 'Implement integrated pest management (IPM) strategies. Use biological controls, crop rotation, and chemical treatments as a last resort.',
    hi: 'एकीकृत कीट प्रबंधन (आईपीएम) रणनीतियों को लागू करें। जैविक नियंत्रण, फसल चक्र और अंतिम उपाय के रूप में रासायनिक उपचार का उपयोग करें।'
  },
  'weather_impact': {
    en: 'Weather conditions significantly affect crop growth. Monitor forecasts and adjust farming practices accordingly to minimize weather-related risks.',
    hi: 'मौसम की स्थिति फसल की वृद्धि को महत्वपूर्ण रूप से प्रभावित करती है। पूर्वानुमान की निगरानी करें और मौसम संबंधी जोखिमों को कम करने के लिए कृषि प्रथाओं को तदनुसार समायोजित करें।'
  }
};

// Common questions and responses
const commonResponses = {
  'greeting': {
    en: 'Hello! I\'m your AI farming assistant. How can I help you with your agricultural needs today?',
    hi: 'नमस्ते! मैं आपका AI कृषि सहायक हूं। आज मैं आपकी कृषि संबंधी जरूरतों में कैसे मदद कर सकता हूं?'
  },
  'crop_help': {
    en: 'I can help you with crop recommendations, fertilizer advice, irrigation tips, pest management, and weather-related farming decisions.',
    hi: 'मैं आपकी फसल सिफारिशें, उर्वरक सलाह, सिंचाई सुझाव, कीट प्रबंधन और मौसम संबंधी कृषि निर्णयों में मदद कर सकता हूं।'
  },
  'soil_help': {
    en: 'For soil-related questions, I can help with soil testing, pH adjustment, nutrient management, and soil health improvement.',
    hi: 'मिट्टी संबंधी प्रश्नों के लिए, मैं मिट्टी परीक्षण, पीएच समायोजन, पोषक तत्व प्रबंधन और मिट्टी के स्वास्थ्य में सुधार में मदद कर सकता हूं।'
  },
  'weather_help': {
    en: 'I can provide weather-based farming advice, including irrigation scheduling, planting timing, and weather risk management.',
    hi: 'मैं मौसम आधारित कृषि सलाह प्रदान कर सकता हूं, जिसमें सिंचाई अनुसूची, रोपण समय और मौसम जोखिम प्रबंधन शामिल है।'
  },
  'fallback': {
    en: 'I understand you\'re asking about farming. Could you please provide more specific details about your question? I\'m here to help with crop recommendations, soil management, pest control, and weather advice.',
    hi: 'मैं समझता हूं कि आप कृषि के बारे में पूछ रहे हैं। क्या आप कृपया अपने प्रश्न के बारे में अधिक विशिष्ट विवरण प्रदान कर सकते हैं? मैं फसल सिफारिशें, मिट्टी प्रबंधन, कीट नियंत्रण और मौसम सलाह में मदद के लिए यहां हूं।'
  }
};

// Generate AI response based on user message
async function generateChatResponse(message, language = 'en', farmerId = null) {
  try {
    const normalizedMessage = message.toLowerCase().trim();
    
    // Detect intent and generate appropriate response
    const intent = detectIntent(normalizedMessage, language);
    const response = generateResponseByIntent(intent, language, farmerId);
    
    return {
      content: response,
      intent: intent,
      language: language,
      timestamp: new Date().toISOString()
    };
    
  } catch (error) {
    console.error('Chat response generation error:', error);
    
    // Return fallback response
    return {
      content: commonResponses.fallback[language] || commonResponses.fallback.en,
      intent: 'fallback',
      language: language,
      timestamp: new Date().toISOString()
    };
  }
}

// Detect user intent from message
function detectIntent(message, language) {
  const intents = {
    'greeting': {
      en: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
      hi: ['नमस्ते', 'नमस्कार', 'हैलो', 'सुप्रभात', 'शुभ दोपहर', 'शुभ संध्या']
    },
    'crop_recommendation': {
      en: ['crop', 'plant', 'grow', 'recommend', 'suitable', 'best crop', 'what to plant'],
      hi: ['फसल', 'पौधा', 'उगाना', 'सिफारिश', 'उपयुक्त', 'सबसे अच्छी फसल', 'क्या लगाएं']
    },
    'fertilizer_advice': {
      en: ['fertilizer', 'nutrient', 'npk', 'manure', 'compost', 'fertilize'],
      hi: ['उर्वरक', 'पोषक तत्व', 'एनपीके', 'खाद', 'कम्पोस्ट', 'उर्वरक डालना']
    },
    'irrigation_tips': {
      en: ['water', 'irrigation', 'irrigate', 'moisture', 'drought', 'watering'],
      hi: ['पानी', 'सिंचाई', 'सिंचाई करना', 'नमी', 'सूखा', 'पानी देना']
    },
    'pest_management': {
      en: ['pest', 'insect', 'disease', 'bug', 'worm', 'caterpillar', 'aphid'],
      hi: ['कीट', 'कीड़ा', 'रोग', 'बग', 'कीड़ा', 'कैटरपिलर', 'एफिड']
    },
    'weather_impact': {
      en: ['weather', 'rain', 'temperature', 'climate', 'forecast', 'season'],
      hi: ['मौसम', 'बारिश', 'तापमान', 'जलवायु', 'पूर्वानुमान', 'मौसम']
    },
    'soil_help': {
      en: ['soil', 'ph', 'acidic', 'alkaline', 'drainage', 'soil test'],
      hi: ['मिट्टी', 'पीएच', 'अम्लीय', 'क्षारीय', 'जल निकासी', 'मिट्टी परीक्षण']
    }
  };
  
  // Check for intent matches
  for (const [intentName, keywords] of Object.entries(intents)) {
    const langKeywords = keywords[language] || keywords.en;
    if (langKeywords.some(keyword => message.includes(keyword))) {
      return intentName;
    }
  }
  
  return 'general';
}

// Generate response based on detected intent
function generateResponseByIntent(intent, language, farmerId) {
  switch (intent) {
    case 'greeting':
      return commonResponses.greeting[language] || commonResponses.greeting.en;
      
    case 'crop_recommendation':
      return generateCropRecommendationResponse(language);
      
    case 'fertilizer_advice':
      return generateFertilizerAdviceResponse(language);
      
    case 'irrigation_tips':
      return generateIrrigationTipsResponse(language);
      
    case 'pest_management':
      return generatePestManagementResponse(language);
      
    case 'weather_impact':
      return generateWeatherAdviceResponse(language);
      
    case 'soil_help':
      return generateSoilHelpResponse(language);
      
    default:
      return generateGeneralResponse(language);
  }
}

// Generate specific responses for different intents
function generateCropRecommendationResponse(language) {
  if (language === 'hi') {
    return `फसल सिफारिश के लिए, मुझे आपकी मिट्टी की जानकारी चाहिए:
    
• मिट्टी का पीएच स्तर
• नाइट्रोजन, फॉस्फोरस, पोटेशियम की मात्रा
• मिट्टी की नमी
• तापमान और बारिश की जानकारी

कृपया अपनी मिट्टी का परीक्षण करें या मिट्टी की जानकारी साझा करें ताकि मैं आपके लिए सबसे अच्छी फसलों की सिफारिश कर सकूं।`;
  }
  
  return `For crop recommendations, I need information about your soil conditions:

• Soil pH level
• Nitrogen, Phosphorus, Potassium levels
• Soil moisture content
• Temperature and rainfall data

Please conduct a soil test or share your soil information so I can recommend the best crops for your area.`;
}

function generateFertilizerAdviceResponse(language) {
  if (language === 'hi') {
    return `उर्वरक सलाह के लिए:

• मिट्टी परीक्षण करके पोषक तत्वों की कमी का पता लगाएं
• फसल की आवश्यकताओं के अनुसार उर्वरक चुनें
• जैविक उर्वरक (खाद, कम्पोस्ट) का प्रयोग करें
• उर्वरक को सही समय और मात्रा में लगाएं

किसी विशिष्ट फसल के लिए उर्वरक सलाह चाहिए तो बताएं।`;
  }
  
  return `For fertilizer advice:

• Test your soil to identify nutrient deficiencies
• Choose fertilizers based on crop requirements
• Use organic fertilizers (manure, compost) when possible
• Apply fertilizers at the right time and in correct amounts

Let me know if you need specific fertilizer advice for any particular crop.`;
}

function generateIrrigationTipsResponse(language) {
  if (language === 'hi') {
    return `सिंचाई के लिए सुझाव:

• मिट्टी की नमी की नियमित जांच करें
• सुबह या शाम को पानी दें
• ड्रिप सिंचाई या स्प्रिंकलर का उपयोग करें
• जलभराव से बचें
• मौसम के अनुसार सिंचाई की आवृत्ति समायोजित करें

किसी विशिष्ट फसल के लिए सिंचाई सलाह चाहिए तो बताएं।`;
  }
  
  return `Irrigation tips:

• Regularly check soil moisture levels
• Water in the morning or evening
• Use drip irrigation or sprinklers when possible
• Avoid waterlogging
• Adjust irrigation frequency based on weather

Let me know if you need specific irrigation advice for any particular crop.`;
}

function generatePestManagementResponse(language) {
  if (language === 'hi') {
    return `कीट प्रबंधन के लिए:

• नियमित रूप से फसलों की जांच करें
• जैविक कीटनाशक का प्रयोग करें
• फसल चक्र अपनाएं
• स्वस्थ मिट्टी बनाए रखें
• कीटों के प्राकृतिक शत्रुओं को बढ़ावा दें

किसी विशिष्ट कीट या रोग की समस्या है तो विस्तार से बताएं।`;
  }
  
  return `For pest management:

• Regularly inspect your crops
• Use biological pesticides when possible
• Practice crop rotation
• Maintain healthy soil
• Encourage natural predators

If you have a specific pest or disease problem, please describe it in detail.`;
}

function generateWeatherAdviceResponse(language) {
  if (language === 'hi') {
    return `मौसम आधारित कृषि सलाह:

• मौसम पूर्वानुमान की नियमित जांच करें
• बारिश के अनुसार सिंचाई समायोजित करें
• तापमान के अनुसार फसल चुनें
• चरम मौसम की स्थिति के लिए तैयार रहें
• मौसम संबंधी जोखिमों को कम करने के लिए बीमा करवाएं

आपके क्षेत्र का मौसम कैसा है, बताएं तो मैं बेहतर सलाह दे सकूं।`;
  }
  
  return `Weather-based farming advice:

• Regularly check weather forecasts
• Adjust irrigation based on rainfall
• Choose crops suitable for your temperature range
• Be prepared for extreme weather conditions
• Consider crop insurance for weather-related risks

Let me know about your local weather conditions for more specific advice.`;
}

function generateSoilHelpResponse(language) {
  if (language === 'hi') {
    return `मिट्टी के स्वास्थ्य के लिए:

• मिट्टी का पीएच 6.0-7.5 के बीच रखें
• जैविक पदार्थ (कम्पोस्ट, खाद) मिलाएं
• उचित जल निकासी सुनिश्चित करें
• मिट्टी का नियमित परीक्षण करें
• फसल चक्र अपनाकर मिट्टी की उर्वरता बनाए रखें

मिट्टी की कोई विशिष्ट समस्या है तो बताएं।`;
  }
  
  return `For soil health:

• Maintain soil pH between 6.0-7.5
• Add organic matter (compost, manure)
• Ensure proper drainage
• Test soil regularly
• Maintain soil fertility through crop rotation

Let me know if you have any specific soil problems.`;
}

function generateGeneralResponse(language) {
  if (language === 'hi') {
    return `मैं आपकी कृषि संबंधी जरूरतों में मदद कर सकता हूं:

• फसल सिफारिशें
• उर्वरक और पोषक तत्व सलाह
• सिंचाई सुझाव
• कीट और रोग प्रबंधन
• मौसम आधारित कृषि सलाह
• मिट्टी स्वास्थ्य सुधार

कोई विशिष्ट प्रश्न है तो पूछें!`;
  }
  
  return `I can help you with various agricultural needs:

• Crop recommendations
• Fertilizer and nutrient advice
• Irrigation tips
• Pest and disease management
• Weather-based farming advice
• Soil health improvement

Feel free to ask any specific questions!`;
}

module.exports = {
  generateChatResponse,
  detectIntent,
  agriculturalKnowledge,
  commonResponses
};
