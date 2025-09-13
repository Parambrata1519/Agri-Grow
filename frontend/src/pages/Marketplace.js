import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { useLanguage } from '../contexts/LanguageContext';
import { ShoppingCart, Search, Filter, Star, Plus, Minus } from 'lucide-react';
import axios from 'axios';

const Marketplace = () => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [cart, setCart] = useState({});

  const { data: products, isLoading } = useQuery(
    ['products', searchQuery, selectedCategory],
    async () => {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (selectedCategory) params.append('category', selectedCategory);
      
      const response = await axios.get(`/api/market/products?${params}`);
      return response.data.data;
    }
  );

  const addToCart = (productId) => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
  };

  const removeFromCart = (productId) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[productId] > 1) {
        newCart[productId] -= 1;
      } else {
        delete newCart[productId];
      }
      return newCart;
    });
  };

  const categories = [
    { value: '', label: 'All Categories', labelHindi: 'सभी श्रेणियां' },
    { value: 'seeds', label: 'Seeds', labelHindi: 'बीज' },
    { value: 'fertilizer', label: 'Fertilizer', labelHindi: 'उर्वरक' },
    { value: 'tools', label: 'Tools', labelHindi: 'उपकरण' }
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
            {t('marketplace')}
          </h1>
          <p className="text-lg text-gray-600">
            Buy seeds, fertilizers, and farming tools
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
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
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products?.products?.map((product) => (
            <div key={product.id} className="card-hover">
              <div className="aspect-w-16 aspect-h-9 mb-4">
                <img
                  src={product.image || '/images/placeholder-product.jpg'}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-gray-900 hindi-text">
                    {product.name_hindi}
                  </h3>
                  <h3 className="font-semibold text-gray-900">
                    {product.name}
                  </h3>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.seller.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.seller.rating}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-green-600">
                      ₹{product.price}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">
                      /{product.unit}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {cart[product.id] ? (
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="p-1 rounded-full bg-gray-100 hover:bg-gray-200"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-medium">{cart[product.id]}</span>
                        <button
                          onClick={() => addToCart(product.id)}
                          className="p-1 rounded-full bg-gray-100 hover:bg-gray-200"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(product.id)}
                        className="btn-primary flex items-center space-x-1"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>{t('addToCart')}</span>
                      </button>
                    )}
                  </div>
                </div>
                
                <div className="text-sm text-gray-600">
                  <p className="hindi-text">विक्रेता: {product.seller.name}</p>
                  <p>Seller: {product.seller.name}</p>
                  <p>Location: {product.seller.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        {Object.keys(cart).length > 0 && (
          <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 border">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="w-5 h-5 text-green-600" />
              <span className="font-medium">
                {Object.values(cart).reduce((sum, qty) => sum + qty, 0)} items
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Marketplace;
