import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Sprout, 
  Stethoscope, 
  ShoppingCart, 
  BookOpen, 
  MessageCircle, 
  Map, 
  Bell,
  TrendingUp,
  Shield,
  Globe,
  ArrowRight
} from 'lucide-react';

const Home = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Sprout,
      title: t('recommend'),
      titleHindi: 'फसल सुझाव',
      description: 'AI-powered crop recommendations based on soil, weather, and location',
      descriptionHindi: 'मिट्टी, मौसम और स्थान के आधार पर AI-संचालित फसल सुझाव',
      link: '/recommend',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: Stethoscope,
      title: t('disease'),
      titleHindi: 'रोग जांच',
      description: 'Upload crop images to detect diseases and get treatment advice',
      descriptionHindi: 'रोग जांचने और उपचार सलाह के लिए फसल की तस्वीर अपलोड करें',
      link: '/disease',
      color: 'bg-red-100 text-red-600'
    },
    {
      icon: ShoppingCart,
      title: t('marketplace'),
      titleHindi: 'बाजार',
      description: 'Buy seeds, fertilizers, and farming tools from verified sellers',
      descriptionHindi: 'सत्यापित विक्रेताओं से बीज, उर्वरक और कृषि उपकरण खरीदें',
      link: '/marketplace',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: BookOpen,
      title: t('articles'),
      titleHindi: 'लेख',
      description: 'Access farming guides and crop-specific knowledge articles',
      descriptionHindi: 'कृषि गाइड और फसल-विशिष्ट ज्ञान लेखों तक पहुंचें',
      link: '/articles',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: MessageCircle,
      title: t('chatbot'),
      titleHindi: 'सहायक',
      description: 'Voice-enabled AI assistant in Hindi and local languages',
      descriptionHindi: 'हिंदी और स्थानीय भाषाओं में आवाज-सक्षम AI सहायक',
      link: '/chatbot',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: Map,
      title: t('satellite'),
      titleHindi: 'उपग्रह मानचित्र',
      description: 'Monitor soil health using satellite data and NDVI analysis',
      descriptionHindi: 'उपग्रह डेटा और NDVI विश्लेषण का उपयोग करके मिट्टी की सेहत की निगरानी करें',
      link: '/satellite',
      color: 'bg-teal-100 text-teal-600'
    }
  ];

  const stats = [
    { label: 'Active Farmers', labelHindi: 'सक्रिय किसान', value: '10,000+' },
    { label: 'Crop Varieties', labelHindi: 'फसल किस्में', value: '14+' },
    { label: 'Success Rate', labelHindi: 'सफलता दर', value: '95%' },
    { label: 'Coverage', labelHindi: 'कवरेज', value: 'All Jharkhand' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-blue-50 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 hindi-text">
              {t('welcome')} AgroAI
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 hindi-text">
              झारखंड के किसानों के लिए AI-संचालित कृषि मंच
            </p>
            <p className="text-lg text-gray-600 mb-8">
              AI-powered agricultural platform for Jharkhand farmers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/recommend"
                className="btn-primary text-lg px-8 py-3 flex items-center justify-center space-x-2"
              >
                <span>{t('getStarted')}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/chatbot"
                className="btn-outline text-lg px-8 py-3 flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{t('chatbot')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 hindi-text">
                  {stat.labelHindi}
                </div>
                <div className="text-sm text-gray-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 hindi-text">
              {t('features')}
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need for modern farming
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={index}
                  to={feature.link}
                  className="card-hover group"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${feature.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 hindi-text">
                        {feature.titleHindi}
                      </h3>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-2 hindi-text">
                        {feature.descriptionHindi}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 hindi-text">
            आज ही शुरू करें अपनी कृषि यात्रा
          </h2>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Start Your Farming Journey Today
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Join thousands of farmers using AI to improve their crops
          </p>
          <Link
            to="/recommend"
            className="bg-white text-green-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg text-lg transition-colors duration-200 inline-flex items-center space-x-2"
          >
            <span>{t('getStarted')}</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
