import React, { useState } from 'react';
import { useMutation } from 'react-query';
import { useLanguage } from '../contexts/LanguageContext';
import { Map, Satellite, TrendingUp, Droplets, Leaf } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const SatelliteMap = () => {
  const { t } = useLanguage();
  const [selectedLocation, setSelectedLocation] = useState({ lat: 23.3441, lng: 85.3096 });
  const [showResults, setShowResults] = useState(false);

  const getSatelliteData = useMutation(async (location) => {
    const response = await axios.post('/api/satsoil', {
      point: location,
      start_date: '2024-01-01',
      end_date: '2024-03-01'
    });
    return response.data;
  }, {
    onSuccess: (data) => {
      setShowResults(true);
      toast.success('Satellite data loaded successfully!');
    },
    onError: (error) => {
      toast.error('Failed to load satellite data');
    }
  });

  const handleLocationSelect = () => {
    getSatelliteData.mutate(selectedLocation);
  };

  const getHealthColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthBgColor = (score) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-blue-100';
    if (score >= 40) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  if (showResults && getSatelliteData.data) {
    const data = getSatelliteData.data.data;
    
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 hindi-text">
              उपग्रह मानचित्र / Satellite Map
            </h1>
            <p className="text-lg text-gray-600">
              Monitor soil health using satellite data
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Map Placeholder */}
            <div className="lg:col-span-2">
              <div className="card h-96">
                <div className="flex items-center justify-center h-full bg-gray-100 rounded-lg">
                  <div className="text-center">
                    <Map className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Interactive map would be here</p>
                    <p className="text-sm text-gray-500">Location: {selectedLocation.lat}, {selectedLocation.lng}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Data Summary */}
            <div className="space-y-6">
              {/* Soil Health Score */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 hindi-text">
                  मिट्टी की सेहत / Soil Health
                </h3>
                <div className={`p-4 rounded-lg ${getHealthBgColor(data.soil_health.score)}`}>
                  <div className="text-center">
                    <div className={`text-4xl font-bold ${getHealthColor(data.soil_health.score)}`}>
                      {data.soil_health.score}
                    </div>
                    <div className="text-sm text-gray-600">/ 100</div>
                    <div className="text-lg font-medium text-gray-900 mt-2">
                      {data.soil_health.status}
                    </div>
                  </div>
                </div>
              </div>

              {/* NDVI Data */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Leaf className="w-5 h-5 text-green-600 mr-2" />
                  NDVI
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Current:</span>
                    <span className="font-medium">{data.ndvi.current}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Quality:</span>
                    <span className="font-medium">{data.ndvi.quality}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {data.ndvi.interpretation}
                  </div>
                </div>
              </div>

              {/* Soil Moisture */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Droplets className="w-5 h-5 text-blue-600 mr-2" />
                  Soil Moisture
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Current:</span>
                    <span className="font-medium">{data.soil_moisture.current}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Unit:</span>
                    <span className="font-medium">{data.soil_moisture.unit}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {data.soil_moisture.interpretation}
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 hindi-text">
                  सुझाव / Recommendations
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  {data.soil_health.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span className="hindi-text">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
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
            उपग्रह मानचित्र / Satellite Map
          </h1>
          <p className="text-lg text-gray-600">
            Monitor soil health using satellite data
          </p>
        </div>

        <div className="card">
          <div className="flex items-center space-x-2 mb-6">
            <Satellite className="w-6 h-6 text-green-600" />
            <h2 className="text-xl font-semibold text-gray-900 hindi-text">
              स्थान चुनें / Select Location
            </h2>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Latitude
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={selectedLocation.lat}
                  onChange={(e) => setSelectedLocation(prev => ({
                    ...prev,
                    lat: parseFloat(e.target.value)
                  }))}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Longitude
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={selectedLocation.lng}
                  onChange={(e) => setSelectedLocation(prev => ({
                    ...prev,
                    lng: parseFloat(e.target.value)
                  }))}
                  className="input-field"
                />
              </div>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 mb-2 hindi-text">
                उपलब्ध डेटा / Available Data
              </h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• NDVI (Normalized Difference Vegetation Index)</li>
                <li>• Soil Moisture Index</li>
                <li>• Land Cover Classification</li>
                <li>• Soil Health Score</li>
              </ul>
            </div>
            
            <button
              onClick={handleLocationSelect}
              disabled={getSatelliteData.isLoading}
              className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {getSatelliteData.isLoading ? (
                <>
                  <div className="spinner w-4 h-4" />
                  <span>Loading Data...</span>
                </>
              ) : (
                <>
                  <span>Get Satellite Data</span>
                  <TrendingUp className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SatelliteMap;
