import React, { useState } from 'react';
import { useMutation } from 'react-query';
import { useLanguage } from '../contexts/LanguageContext';
import { MapPin, Droplets, Calendar, TrendingUp, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const CropRecommendation = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    location: { lat: 23.3441, lng: 85.3096 },
    soil: { pH: 6.5, nitrogen: 50, phosphorus: 30, potassium: 40, moisture: 60 },
    season: 'kharif',
    area_ha: 1
  });
  const [showResults, setShowResults] = useState(false);

  const getRecommendations = useMutation(async (data) => {
    const response = await axios.post('/api/recommend', data);
    return response.data;
  }, {
    onSuccess: (data) => {
      setShowResults(true);
      toast.success('Recommendations generated successfully!');
    },
    onError: (error) => {
      toast.error('Failed to get recommendations');
    }
  });

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    getRecommendations.mutate(formData);
  };

  if (showResults && getRecommendations.data) {
    const recommendations = getRecommendations.data.data.recommendations;
    
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 hindi-text">
              {t('cropRecommendation')}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {recommendations.map((rec, index) => (
                <div key={index} className="card">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1 hindi-text">
                        {rec.local_name}
                      </h3>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {rec.crop_name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">
                        {rec.confidence_score}%
                      </div>
                      <div className="text-sm text-gray-600">Confidence</div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2 hindi-text">
                      अपेक्षित आय / Expected Revenue
                    </h4>
                    <div className="text-sm text-gray-600">
                      <span className="hindi-text">उत्पादन: {rec.expected_yield}</span>
                      <br />
                      <span className="text-green-600 font-medium">
                        ₹{rec.expected_revenue.expected_revenue.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2 hindi-text">
                      खाद योजना / Fertilizer Plan
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>N: {rec.fertilizer_plan.nitrogen}</div>
                      <div>P: {rec.fertilizer_plan.phosphorus}</div>
                      <div>K: {rec.fertilizer_plan.potassium}</div>
                      <div className="hindi-text">जैविक: {rec.fertilizer_plan.organic}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 hindi-text">
                  आपका इनपुट / Your Input
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">pH:</span>
                    <span>{formData.soil.pH}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">N:</span>
                    <span>{formData.soil.nitrogen} kg/ha</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">P:</span>
                    <span>{formData.soil.phosphorus} kg/ha</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">K:</span>
                    <span>{formData.soil.potassium} kg/ha</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 hindi-text">नमी:</span>
                    <span>{formData.soil.moisture}%</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowResults(false)}
                className="w-full btn-secondary"
              >
                {t('back')} - नया सुझाव
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 hindi-text">
            {t('cropRecommendation')}
          </h1>
          <p className="text-lg text-gray-600">
            Get AI-powered crop recommendations for your field
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="card">
            <div className="flex items-center space-x-2 mb-6">
              <MapPin className="w-6 h-6 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900 hindi-text">
                {t('enterLocation')}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="number"
                step="0.0001"
                value={formData.location.lat}
                onChange={(e) => handleInputChange('location.lat', parseFloat(e.target.value))}
                placeholder="Latitude"
                className="input-field"
              />
              <input
                type="number"
                step="0.0001"
                value={formData.location.lng}
                onChange={(e) => handleInputChange('location.lng', parseFloat(e.target.value))}
                placeholder="Longitude"
                className="input-field"
              />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center space-x-2 mb-6">
              <Droplets className="w-6 h-6 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900 hindi-text">
                {t('soilDetails')}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="number"
                step="0.1"
                value={formData.soil.pH}
                onChange={(e) => handleInputChange('soil.pH', parseFloat(e.target.value))}
                placeholder="pH Level"
                className="input-field"
              />
              <input
                type="number"
                value={formData.soil.nitrogen}
                onChange={(e) => handleInputChange('soil.nitrogen', parseInt(e.target.value))}
                placeholder="Nitrogen (kg/ha)"
                className="input-field"
              />
              <input
                type="number"
                value={formData.soil.phosphorus}
                onChange={(e) => handleInputChange('soil.phosphorus', parseInt(e.target.value))}
                placeholder="Phosphorus (kg/ha)"
                className="input-field"
              />
              <input
                type="number"
                value={formData.soil.potassium}
                onChange={(e) => handleInputChange('soil.potassium', parseInt(e.target.value))}
                placeholder="Potassium (kg/ha)"
                className="input-field"
              />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center space-x-2 mb-6">
              <Calendar className="w-6 h-6 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900 hindi-text">
                मौसम और क्षेत्र / Season & Area
              </h2>
            </div>
            
            <div className="space-y-4">
              <select
                value={formData.season}
                onChange={(e) => handleInputChange('season', e.target.value)}
                className="input-field"
              >
                <option value="kharif">खरीफ (Kharif)</option>
                <option value="rabi">रबी (Rabi)</option>
                <option value="zaid">जायद (Zaid)</option>
              </select>
              
              <input
                type="number"
                step="0.1"
                value={formData.area_ha}
                onChange={(e) => handleInputChange('area_ha', parseFloat(e.target.value))}
                placeholder="Area (Hectares)"
                className="input-field"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={getRecommendations.isLoading}
            className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {getRecommendations.isLoading ? (
              <>
                <div className="spinner w-4 h-4" />
                <span>{t('loading')}</span>
              </>
            ) : (
              <>
                <span>{t('getRecommendations')}</span>
                <TrendingUp className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CropRecommendation;