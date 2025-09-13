import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { useLanguage } from '../contexts/LanguageContext';
import { BookOpen, Search, Filter, Calendar, User } from 'lucide-react';
import axios from 'axios';

const Articles = () => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('');

  const { data: articles, isLoading } = useQuery(
    ['articles', searchQuery, selectedCategory, selectedCrop],
    async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (selectedCategory) params.append('category', selectedCategory);
      if (selectedCrop) params.append('crop', selectedCrop);
      
      const response = await axios.get(`/api/articles?${params}`);
      return response.data.data;
    }
  );

  const categories = [
    { value: '', label: 'All Categories', labelHindi: 'सभी श्रेणियां' },
    { value: 'cultivation', label: 'Cultivation', labelHindi: 'खेती' },
    { value: 'pest_management', label: 'Pest Management', labelHindi: 'कीट प्रबंधन' },
    { value: 'soil_management', label: 'Soil Management', labelHindi: 'मिट्टी प्रबंधन' },
    { value: 'marketing', label: 'Marketing', labelHindi: 'बाजार' }
  ];

  const crops = [
    { value: '', label: 'All Crops', labelHindi: 'सभी फसलें' },
    { value: 'ragi', label: 'Ragi', labelHindi: 'रागी' },
    { value: 'arhar', label: 'Arhar', labelHindi: 'अरहर' },
    { value: 'paddy', label: 'Paddy', labelHindi: 'धान' },
    { value: 'maize', label: 'Maize', labelHindi: 'मक्का' },
    { value: 'general', label: 'General', labelHindi: 'सामान्य' }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="spinner mx-auto mb-4"></div>
            <p className="text-gray-600">{t('loading')}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 hindi-text">
            {t('articles')}
          </h1>
          <p className="text-lg text-gray-600">
            Farming guides and crop knowledge
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.labelHindi} / {category.label}
                </option>
              ))}
            </select>
            
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {crops.map(crop => (
                <option key={crop.value} value={crop.value}>
                  {crop.labelHindi} / {crop.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles?.articles?.map((article) => (
            <div key={article.id} className="card-hover">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 hindi-text">
                      {article.title}
                    </h3>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {article.title_en}
                    </h3>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    article.category === 'cultivation' ? 'bg-green-100 text-green-800' :
                    article.category === 'pest_management' ? 'bg-red-100 text-red-800' :
                    article.category === 'soil_management' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {article.category}
                  </span>
                </div>
                
                <div className="text-sm text-gray-600 space-y-1">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(article.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="text-gray-700 text-sm line-clamp-3">
                  <p className="hindi-text mb-2">
                    {article.content.substring(0, 150)}...
                  </p>
                  <p>
                    {article.content_en.substring(0, 150)}...
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <button className="w-full btn-outline text-sm">
                  {t('readMore')}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Articles */}
        {articles?.articles?.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No articles found
            </h3>
            <p className="text-gray-600">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Articles;
