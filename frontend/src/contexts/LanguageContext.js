import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  hi: {
    // Navigation
    home: 'होम',
    recommend: 'फसल सुझाव',
    disease: 'रोग जांच',
    marketplace: 'बाजार',
    articles: 'लेख',
    chatbot: 'सहायक',
    satellite: 'उपग्रह मानचित्र',
    alerts: 'चेतावनियां',
    profile: 'प्रोफाइल',
    
    // Common
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    success: 'सफल',
    save: 'सहेजें',
    cancel: 'रद्द करें',
    submit: 'जमा करें',
    search: 'खोजें',
    filter: 'फिल्टर',
    clear: 'साफ करें',
    back: 'वापस',
    next: 'आगे',
    previous: 'पिछला',
    
    // Home page
    welcome: 'आपका स्वागत है',
    welcomeMessage: 'AgroAI झारखंड संस्करण में आपका स्वागत है',
    getStarted: 'शुरू करें',
    features: 'विशेषताएं',
    
    // Crop recommendation
    cropRecommendation: 'फसल सुझाव',
    enterLocation: 'अपना स्थान दर्ज करें',
    soilDetails: 'मिट्टी का विवरण',
    season: 'मौसम',
    area: 'क्षेत्र (हेक्टेयर)',
    getRecommendations: 'सुझाव प्राप्त करें',
    
    // Disease detection
    diseaseDetection: 'रोग जांच',
    uploadImage: 'छवि अपलोड करें',
    selectCrop: 'फसल चुनें',
    detectDisease: 'रोग जांचें',
    
    // Marketplace
    marketplace: 'बाजार',
    products: 'उत्पाद',
    addToCart: 'कार्ट में जोड़ें',
    price: 'कीमत',
    quantity: 'मात्रा',
    
    // Articles
    articles: 'लेख',
    readMore: 'और पढ़ें',
    categories: 'श्रेणियां',
    
    // Chatbot
    chatbot: 'सहायक',
    typeMessage: 'संदेश टाइप करें',
    voiceInput: 'आवाज इनपुट',
    send: 'भेजें',
    
    // Alerts
    alerts: 'चेतावनियां',
    weatherAlerts: 'मौसम चेतावनियां',
    subscribe: 'सदस्यता लें',
    
    // Profile
    profile: 'प्रोफाइल',
    settings: 'सेटिंग्स',
    language: 'भाषा',
    notifications: 'सूचनाएं',
    
    // Voice
    startRecording: 'रिकॉर्डिंग शुरू करें',
    stopRecording: 'रिकॉर्डिंग रोकें',
    listening: 'सुन रहा हूं...',
    
    // Soil health
    soilHealth: 'मिट्टी की सेहत',
    excellent: 'उत्कृष्ट',
    good: 'अच्छा',
    fair: 'ठीक',
    poor: 'खराब',
    
    // Weather
    temperature: 'तापमान',
    humidity: 'नमी',
    windSpeed: 'हवा की गति',
    precipitation: 'वर्षा',
    
    // Market prices
    marketPrices: 'बाजार की कीमतें',
    currentPrice: 'वर्तमान कीमत',
    priceTrend: 'कीमत का रुझान',
    increasing: 'बढ़ रहा',
    decreasing: 'घट रहा',
    stable: 'स्थिर'
  },
  en: {
    // Navigation
    home: 'Home',
    recommend: 'Crop Recommend',
    disease: 'Disease Check',
    marketplace: 'Marketplace',
    articles: 'Articles',
    chatbot: 'Assistant',
    satellite: 'Satellite Map',
    alerts: 'Alerts',
    profile: 'Profile',
    
    // Common
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    save: 'Save',
    cancel: 'Cancel',
    submit: 'Submit',
    search: 'Search',
    filter: 'Filter',
    clear: 'Clear',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    
    // Home page
    welcome: 'Welcome',
    welcomeMessage: 'Welcome to AgroAI Jharkhand Edition',
    getStarted: 'Get Started',
    features: 'Features',
    
    // Crop recommendation
    cropRecommendation: 'Crop Recommendation',
    enterLocation: 'Enter your location',
    soilDetails: 'Soil Details',
    season: 'Season',
    area: 'Area (Hectares)',
    getRecommendations: 'Get Recommendations',
    
    // Disease detection
    diseaseDetection: 'Disease Detection',
    uploadImage: 'Upload Image',
    selectCrop: 'Select Crop',
    detectDisease: 'Detect Disease',
    
    // Marketplace
    marketplace: 'Marketplace',
    products: 'Products',
    addToCart: 'Add to Cart',
    price: 'Price',
    quantity: 'Quantity',
    
    // Articles
    articles: 'Articles',
    readMore: 'Read More',
    categories: 'Categories',
    
    // Chatbot
    chatbot: 'Assistant',
    typeMessage: 'Type your message',
    voiceInput: 'Voice Input',
    send: 'Send',
    
    // Alerts
    alerts: 'Alerts',
    weatherAlerts: 'Weather Alerts',
    subscribe: 'Subscribe',
    
    // Profile
    profile: 'Profile',
    settings: 'Settings',
    language: 'Language',
    notifications: 'Notifications',
    
    // Voice
    startRecording: 'Start Recording',
    stopRecording: 'Stop Recording',
    listening: 'Listening...',
    
    // Soil health
    soilHealth: 'Soil Health',
    excellent: 'Excellent',
    good: 'Good',
    fair: 'Fair',
    poor: 'Poor',
    
    // Weather
    temperature: 'Temperature',
    humidity: 'Humidity',
    windSpeed: 'Wind Speed',
    precipitation: 'Precipitation',
    
    // Market prices
    marketPrices: 'Market Prices',
    currentPrice: 'Current Price',
    priceTrend: 'Price Trend',
    increasing: 'Increasing',
    decreasing: 'Decreasing',
    stable: 'Stable'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('agroai-language');
    return saved || 'hi';
  });

  useEffect(() => {
    localStorage.setItem('agroai-language', language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (key) => {
    return translations[language][key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'hi' ? 'en' : 'hi');
  };

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    t
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
