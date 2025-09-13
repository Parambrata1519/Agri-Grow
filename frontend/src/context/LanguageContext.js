import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  const [translations, setTranslations] = useState({});

  // Load saved language preference
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setLanguage(savedLanguage);
  }, []);

  // Save language preference when changed
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // Translation dictionary
  const translations_data = {
    en: {
      // Navigation
      'nav.home': 'Home',
      'nav.dashboard': 'Dashboard',
      'nav.cropRecommendation': 'Crop Recommendation',
      'nav.diseaseDetection': 'Disease Detection',
      'nav.chatbot': 'AI Assistant',
      'nav.weather': 'Weather',
      'nav.profile': 'Profile',
      'nav.login': 'Sign In',
      'nav.register': 'Sign Up',
      'nav.logout': 'Sign Out',

      // Common
      'common.loading': 'Loading...',
      'common.error': 'Error',
      'common.success': 'Success',
      'common.save': 'Save',
      'common.cancel': 'Cancel',
      'common.submit': 'Submit',
      'common.back': 'Back',
      'common.next': 'Next',
      'common.previous': 'Previous',
      'common.close': 'Close',
      'common.yes': 'Yes',
      'common.no': 'No',
      'common.confirm': 'Confirm',

      // Home page
      'home.title': 'AgroAI - Smart Crop Recommender',
      'home.subtitle': 'Empowering farmers with AI-driven agricultural insights',
      'home.description': 'Get personalized crop recommendations, disease detection, and farming advice powered by artificial intelligence.',
      'home.getStarted': 'Get Started',
      'home.learnMore': 'Learn More',

      // Features
      'features.cropRecommendation.title': 'Smart Crop Recommendations',
      'features.cropRecommendation.description': 'Get AI-powered crop suggestions based on your soil conditions and weather data.',
      'features.diseaseDetection.title': 'Disease Detection',
      'features.diseaseDetection.description': 'Upload leaf images to detect plant diseases and get treatment recommendations.',
      'features.chatbot.title': 'AI Farming Assistant',
      'features.chatbot.description': 'Chat with our AI assistant in Hindi or English for personalized farming advice.',
      'features.weather.title': 'Weather Insights',
      'features.weather.description': 'Get weather-based farming recommendations and seasonal advice.',

      // Forms
      'form.email': 'Email Address',
      'form.password': 'Password',
      'form.confirmPassword': 'Confirm Password',
      'form.name': 'Full Name',
      'form.phone': 'Phone Number',
      'form.address': 'Address',
      'form.language': 'Language Preference',

      // Soil data
      'soil.ph': 'Soil pH',
      'soil.nitrogen': 'Nitrogen (kg/hectare)',
      'soil.phosphorus': 'Phosphorus (kg/hectare)',
      'soil.potassium': 'Potassium (kg/hectare)',
      'soil.moisture': 'Soil Moisture (%)',
      'soil.temperature': 'Temperature (°C)',
      'soil.rainfall': 'Rainfall (mm)',
      'soil.organicMatter': 'Organic Matter (%)',
      'soil.type': 'Soil Type',

      // Results
      'results.cropRecommendations': 'Crop Recommendations',
      'results.confidence': 'Confidence',
      'results.expectedYield': 'Expected Yield',
      'results.profitability': 'Profitability Score',
      'results.plantingSeason': 'Planting Season',
      'results.harvestTime': 'Harvest Time',
      'results.marketPrice': 'Market Price',

      // Chat
      'chat.placeholder': 'Type your message...',
      'chat.send': 'Send',
      'chat.newChat': 'New Chat',
      'chat.clearHistory': 'Clear History',

      // Weather
      'weather.current': 'Current Weather',
      'weather.forecast': 'Weather Forecast',
      'weather.temperature': 'Temperature',
      'weather.humidity': 'Humidity',
      'weather.rainfall': 'Rainfall',
      'weather.windSpeed': 'Wind Speed',
      'weather.advice': 'Farming Advice',

      // Disease detection
      'disease.uploadImage': 'Upload Leaf Image',
      'disease.dragDrop': 'Drag and drop an image here, or click to select',
      'disease.analyzing': 'Analyzing image...',
      'disease.result': 'Disease Detection Result',
      'disease.treatment': 'Treatment Recommendation',
      'disease.prevention': 'Prevention Tips',
      'disease.severity': 'Severity Level'
    },
    hi: {
      // Navigation
      'nav.home': 'होम',
      'nav.dashboard': 'डैशबोर्ड',
      'nav.cropRecommendation': 'फसल सिफारिश',
      'nav.diseaseDetection': 'रोग पहचान',
      'nav.chatbot': 'AI सहायक',
      'nav.weather': 'मौसम',
      'nav.profile': 'प्रोफाइल',
      'nav.login': 'साइन इन',
      'nav.register': 'साइन अप',
      'nav.logout': 'साइन आउट',

      // Common
      'common.loading': 'लोड हो रहा है...',
      'common.error': 'त्रुटि',
      'common.success': 'सफलता',
      'common.save': 'सेव करें',
      'common.cancel': 'रद्द करें',
      'common.submit': 'जमा करें',
      'common.back': 'वापस',
      'common.next': 'आगे',
      'common.previous': 'पिछला',
      'common.close': 'बंद करें',
      'common.yes': 'हाँ',
      'common.no': 'नहीं',
      'common.confirm': 'पुष्टि करें',

      // Home page
      'home.title': 'AgroAI - स्मार्ट फसल सुझावकर्ता',
      'home.subtitle': 'किसानों को AI-संचालित कृषि अंतर्दृष्टि के साथ सशक्त बनाना',
      'home.description': 'कृत्रिम बुद्धिमत्ता द्वारा संचालित व्यक्तिगत फसल सिफारिशें, रोग पहचान और कृषि सलाह प्राप्त करें।',
      'home.getStarted': 'शुरू करें',
      'home.learnMore': 'और जानें',

      // Features
      'features.cropRecommendation.title': 'स्मार्ट फसल सिफारिशें',
      'features.cropRecommendation.description': 'अपनी मिट्टी की स्थिति और मौसम डेटा के आधार पर AI-संचालित फसल सुझाव प्राप्त करें।',
      'features.diseaseDetection.title': 'रोग पहचान',
      'features.diseaseDetection.description': 'पौधों के रोगों का पता लगाने और उपचार सिफारिशें प्राप्त करने के लिए पत्ती की छवियां अपलोड करें।',
      'features.chatbot.title': 'AI कृषि सहायक',
      'features.chatbot.description': 'व्यक्तिगत कृषि सलाह के लिए हिंदी या अंग्रेजी में हमारे AI सहायक से चैट करें।',
      'features.weather.title': 'मौसम अंतर्दृष्टि',
      'features.weather.description': 'मौसम-आधारित कृषि सिफारिशें और मौसमी सलाह प्राप्त करें।',

      // Forms
      'form.email': 'ईमेल पता',
      'form.password': 'पासवर्ड',
      'form.confirmPassword': 'पासवर्ड की पुष्टि करें',
      'form.name': 'पूरा नाम',
      'form.phone': 'फोन नंबर',
      'form.address': 'पता',
      'form.language': 'भाषा वरीयता',

      // Soil data
      'soil.ph': 'मिट्टी का पीएच',
      'soil.nitrogen': 'नाइट्रोजन (किलो/हेक्टेयर)',
      'soil.phosphorus': 'फॉस्फोरस (किलो/हेक्टेयर)',
      'soil.potassium': 'पोटेशियम (किलो/हेक्टेयर)',
      'soil.moisture': 'मिट्टी की नमी (%)',
      'soil.temperature': 'तापमान (°C)',
      'soil.rainfall': 'वर्षा (मिमी)',
      'soil.organicMatter': 'कार्बनिक पदार्थ (%)',
      'soil.type': 'मिट्टी का प्रकार',

      // Results
      'results.cropRecommendations': 'फसल सिफारिशें',
      'results.confidence': 'आत्मविश्वास',
      'results.expectedYield': 'अपेक्षित उपज',
      'results.profitability': 'लाभप्रदता स्कोर',
      'results.plantingSeason': 'रोपण का मौसम',
      'results.harvestTime': 'कटाई का समय',
      'results.marketPrice': 'बाजार मूल्य',

      // Chat
      'chat.placeholder': 'अपना संदेश टाइप करें...',
      'chat.send': 'भेजें',
      'chat.newChat': 'नई चैट',
      'chat.clearHistory': 'इतिहास साफ करें',

      // Weather
      'weather.current': 'वर्तमान मौसम',
      'weather.forecast': 'मौसम पूर्वानुमान',
      'weather.temperature': 'तापमान',
      'weather.humidity': 'आर्द्रता',
      'weather.rainfall': 'वर्षा',
      'weather.windSpeed': 'हवा की गति',
      'weather.advice': 'कृषि सलाह',

      // Disease detection
      'disease.uploadImage': 'पत्ती की छवि अपलोड करें',
      'disease.dragDrop': 'यहां एक छवि खींचें और छोड़ें, या चुनने के लिए क्लिक करें',
      'disease.analyzing': 'छवि का विश्लेषण कर रहे हैं...',
      'disease.result': 'रोग पहचान परिणाम',
      'disease.treatment': 'उपचार सिफारिश',
      'disease.prevention': 'रोकथाम सुझाव',
      'disease.severity': 'गंभीरता स्तर'
    }
  };

  const t = (key) => {
    return translations_data[language]?.[key] || key;
  };

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
  };

  const value = {
    language,
    translations,
    t,
    changeLanguage,
    isHindi: language === 'hi'
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
