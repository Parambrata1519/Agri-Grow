const express = require('express');
const router = express.Router();

// Mock chatbot responses database
const chatbotResponses = {
  greetings: {
    hindi: [
      'नमस्ते! मैं आपकी कैसे मदद कर सकता हूं?',
      'आपका स्वागत है! कृषि से जुड़े किसी भी सवाल के लिए पूछें।',
      'हैलो! आज आपके खेत के बारे में क्या जानना चाहते हैं?'
    ],
    english: [
      'Hello! How can I help you today?',
      'Welcome! Feel free to ask any agriculture-related questions.',
      'Hi there! What would you like to know about farming?'
    ]
  },
  crop_advice: {
    hindi: {
      'ragi': 'रागी की खेती के लिए जून-जुलाई में बुवाई करें। मिट्टी का pH 6.0 होना चाहिए।',
      'arhar': 'अरहर की बुवाई खरीफ सीजन में करें। यह सूखा सहनशील है।',
      'paddy': 'धान के लिए नमी वाली मिट्टी चाहिए। नियमित सिंचाई जरूरी है।',
      'maize': 'मक्का की खेती के लिए अच्छी जल निकासी वाली मिट्टी उपयुक्त है।'
    },
    english: {
      'ragi': 'For ragi cultivation, sow in June-July. Soil pH should be 6.0.',
      'arhar': 'Sow arhar in Kharif season. It is drought tolerant.',
      'paddy': 'Paddy needs moist soil. Regular irrigation is essential.',
      'maize': 'Maize requires well-drained soil for cultivation.'
    }
  },
  disease_help: {
    hindi: [
      'रोग की पहचान के लिए पत्तियों की तस्वीर भेजें।',
      'कीटनाशक का उपयोग करने से पहले विशेषज्ञ से सलाह लें।',
      'रोगरोधी किस्मों का उपयोग करें।'
    ],
    english: [
      'Send a photo of the leaves for disease identification.',
      'Consult an expert before using pesticides.',
      'Use disease-resistant varieties.'
    ]
  },
  weather: {
    hindi: [
      'आज का मौसम कृषि के लिए अनुकूल है।',
      'बारिश की संभावना है, सिंचाई की जरूरत नहीं।',
      'तापमान बढ़ रहा है, फसलों की निगरानी करें।'
    ],
    english: [
      'Today\'s weather is favorable for agriculture.',
      'Rain is expected, no irrigation needed.',
      'Temperature is rising, monitor your crops.'
    ]
  },
  market: {
    hindi: [
      'आज रागी की कीमत 3000 रुपये प्रति क्विंटल है।',
      'अरहर की मांग बढ़ रही है।',
      'मंडी में अच्छी कीमत मिल रही है।'
    ],
    english: [
      'Today ragi price is 3000 rupees per quintal.',
      'Arhar demand is increasing.',
      'Good prices available in mandi.'
    ]
  }
};

// Simple keyword matching function
function findResponse(message, language = 'hindi') {
  const lowerMessage = message.toLowerCase();
  
  // Greeting detection
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || 
      lowerMessage.includes('नमस्ते') || lowerMessage.includes('हैलो')) {
    const greetings = chatbotResponses.greetings[language];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }
  
  // Crop advice detection
  const cropAdvice = chatbotResponses.crop_advice[language];
  for (const [crop, advice] of Object.entries(cropAdvice)) {
    if (lowerMessage.includes(crop) || lowerMessage.includes('खेती') || lowerMessage.includes('cultivation')) {
      return advice;
    }
  }
  
  // Disease help detection
  if (lowerMessage.includes('रोग') || lowerMessage.includes('disease') || 
      lowerMessage.includes('कीट') || lowerMessage.includes('pest')) {
    const diseaseHelp = chatbotResponses.disease_help[language];
    return diseaseHelp[Math.floor(Math.random() * diseaseHelp.length)];
  }
  
  // Weather detection
  if (lowerMessage.includes('मौसम') || lowerMessage.includes('weather') || 
      lowerMessage.includes('बारिश') || lowerMessage.includes('rain')) {
    const weather = chatbotResponses.weather[language];
    return weather[Math.floor(Math.random() * weather.length)];
  }
  
  // Market detection
  if (lowerMessage.includes('बाजार') || lowerMessage.includes('market') || 
      lowerMessage.includes('कीमत') || lowerMessage.includes('price')) {
    const market = chatbotResponses.market[language];
    return market[Math.floor(Math.random() * market.length)];
  }
  
  // Default response
  const defaultResponses = {
    hindi: [
      'मुझे समझ नहीं आया। कृपया दोबारा पूछें।',
      'आप किसी विशिष्ट फसल के बारे में पूछ सकते हैं।',
      'मैं आपकी कैसे मदद कर सकता हूं?'
    ],
    english: [
      'I didn\'t understand. Please ask again.',
      'You can ask about specific crops.',
      'How can I help you?'
    ]
  };
  
  const defaults = defaultResponses[language];
  return defaults[Math.floor(Math.random() * defaults.length)];
}

// POST /api/chatbot - Chat with AI assistant
router.post('/', (req, res) => {
  try {
    const { message, language = 'hindi', farmer_id } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        error: 'Message is required'
      });
    }

    // Generate response
    const response = findResponse(message, language);
    
    // Log conversation (in production, this would be stored in database)
    const conversation = {
      id: `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      farmer_id: farmer_id || 'anonymous',
      message,
      response,
      language,
      timestamp: new Date().toISOString()
    };

    res.json({
      success: true,
      data: {
        response,
        conversation_id: conversation.id,
        language,
        timestamp: conversation.timestamp
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to process chat message'
    });
  }
});

// POST /api/chatbot/voice - Process voice input
router.post('/voice', (req, res) => {
  try {
    const { audio_data, language = 'hindi', farmer_id } = req.body;

    if (!audio_data) {
      return res.status(400).json({
        success: false,
        error: 'Audio data is required'
      });
    }

    // Mock voice processing (in production, this would use speech-to-text API)
    const mockTranscription = 'मेरी फसल में रोग लग गया है';
    
    // Generate response based on transcribed text
    const response = findResponse(mockTranscription, language);
    
    res.json({
      success: true,
      data: {
        transcription: mockTranscription,
        response,
        language,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to process voice input'
    });
  }
});

// GET /api/chatbot/languages - Get supported languages
router.get('/languages', (req, res) => {
  try {
    const languages = [
      {
        code: 'hindi',
        name: 'हिंदी',
        name_en: 'Hindi',
        supported: true
      },
      {
        code: 'english',
        name: 'English',
        name_en: 'English',
        supported: true
      },
      {
        code: 'nagpuri',
        name: 'नागपुरी',
        name_en: 'Nagpuri',
        supported: false,
        note: 'Coming soon'
      },
      {
        code: 'kurmali',
        name: 'कुर्माली',
        name_en: 'Kurmali',
        supported: false,
        note: 'Coming soon'
      }
    ];

    res.json({
      success: true,
      data: languages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch supported languages'
    });
  }
});

// GET /api/chatbot/help - Get chatbot help topics
router.get('/help', (req, res) => {
  try {
    const helpTopics = {
      hindi: [
        'फसल की खेती के बारे में पूछें',
        'रोग और कीट प्रबंधन',
        'मौसम की जानकारी',
        'बाजार की कीमतें',
        'खाद और उर्वरक सलाह'
      ],
      english: [
        'Ask about crop cultivation',
        'Disease and pest management',
        'Weather information',
        'Market prices',
        'Fertilizer and manure advice'
      ]
    };

    res.json({
      success: true,
      data: helpTopics
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch help topics'
    });
  }
});

module.exports = router;