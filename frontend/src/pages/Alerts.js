import React, { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import { useLanguage } from '../contexts/LanguageContext';
import { Bell, AlertTriangle, Cloud, Wind, Droplets, Thermometer } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const Alerts = () => {
  const { t } = useLanguage();
  const [subscriptionForm, setSubscriptionForm] = useState({
    location: 'Ranchi',
    phone_number: '',
    email: '',
    alert_types: ['flood', 'drought', 'heat_wave']
  });

  const { data: alerts } = useQuery('alerts', async () => {
    const response = await axios.get('/api/alerts');
    return response.data.data;
  });

  const { data: weather } = useQuery('weather', async () => {
    const response = await axios.get('/api/alerts/weather');
    return response.data.data;
  });

  const subscribeToAlerts = useMutation(async (data) => {
    const response = await axios.post('/api/alerts/subscribe', data);
    return response.data;
  }, {
    onSuccess: () => {
      toast.success('Successfully subscribed to alerts!');
    },
    onError: () => {
      toast.error('Failed to subscribe to alerts');
    }
  });

  const generateMockAlert = useMutation(async (data) => {
    const response = await axios.post('/api/alerts/mock', data);
    return response.data;
  }, {
    onSuccess: () => {
      toast.success('Mock alert generated!');
    }
  });

  const handleSubscribe = (e) => {
    e.preventDefault();
    subscribeToAlerts.mutate({
      ...subscriptionForm,
      farmer_id: 'demo_farmer'
    });
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'flood': return <Droplets className="w-5 h-5 text-blue-600" />;
      case 'drought': return <Thermometer className="w-5 h-5 text-orange-600" />;
      case 'heat_wave': return <Thermometer className="w-5 h-5 text-red-600" />;
      case 'high_wind': return <Wind className="w-5 h-5 text-gray-600" />;
      default: return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 hindi-text">
            {t('alerts')}
          </h1>
          <p className="text-lg text-gray-600">
            Weather alerts and notifications
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Current Weather */}
          <div className="lg:col-span-1">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Cloud className="w-5 h-5 text-blue-600 mr-2" />
                Current Weather
              </h3>
              
              {weather && (
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Temperature:</span>
                    <span className="font-medium">{weather.current.temperature}°C</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Humidity:</span>
                    <span className="font-medium">{weather.current.humidity}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Wind Speed:</span>
                    <span className="font-medium">{weather.current.wind_speed} km/h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Precipitation:</span>
                    <span className="font-medium">{weather.current.precipitation} mm</span>
                  </div>
                </div>
              )}
            </div>

            {/* Subscribe to Alerts */}
            <div className="card mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 hindi-text">
                सूचनाएं प्राप्त करें / Subscribe to Alerts
              </h3>
              
              <form onSubmit={handleSubscribe} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    value={subscriptionForm.location}
                    onChange={(e) => setSubscriptionForm(prev => ({
                      ...prev,
                      location: e.target.value
                    }))}
                    className="input-field"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={subscriptionForm.phone_number}
                    onChange={(e) => setSubscriptionForm(prev => ({
                      ...prev,
                      phone_number: e.target.value
                    }))}
                    className="input-field"
                    placeholder="+91 98765 43210"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={subscriptionForm.email}
                    onChange={(e) => setSubscriptionForm(prev => ({
                      ...prev,
                      email: e.target.value
                    }))}
                    className="input-field"
                    placeholder="farmer@example.com"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={subscribeToAlerts.isLoading}
                  className="w-full btn-primary disabled:opacity-50"
                >
                  {subscribeToAlerts.isLoading ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
            </div>

            {/* Demo Actions */}
            <div className="card mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 hindi-text">
                डेमो / Demo
              </h3>
              
              <div className="space-y-2">
                <button
                  onClick={() => generateMockAlert.mutate({ type: 'flood', location: 'Ranchi' })}
                  className="w-full btn-outline text-sm"
                >
                  Generate Flood Alert
                </button>
                <button
                  onClick={() => generateMockAlert.mutate({ type: 'drought', location: 'Ranchi' })}
                  className="w-full btn-outline text-sm"
                >
                  Generate Drought Alert
                </button>
                <button
                  onClick={() => generateMockAlert.mutate({ type: 'heat_wave', location: 'Ranchi' })}
                  className="w-full btn-outline text-sm"
                >
                  Generate Heat Wave Alert
                </button>
              </div>
            </div>
          </div>

          {/* Active Alerts */}
          <div className="lg:col-span-2">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <Bell className="w-5 h-5 text-red-600 mr-2" />
                Active Alerts
              </h3>
              
              {alerts?.alerts?.length > 0 ? (
                <div className="space-y-4">
                  {alerts.alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-4 rounded-lg border ${getSeverityColor(alert.severity)}`}
                    >
                      <div className="flex items-start space-x-3">
                        {getAlertIcon(alert.type)}
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold hindi-text">
                              {alert.title_hindi}
                            </h4>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              alert.severity === 'high' ? 'bg-red-200 text-red-800' :
                              alert.severity === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                              'bg-green-200 text-green-800'
                            }`}>
                              {alert.severity}
                            </span>
                          </div>
                          
                          <h4 className="font-semibold mb-2">
                            {alert.title}
                          </h4>
                          
                          <p className="text-sm mb-3 hindi-text">
                            {alert.description_hindi}
                          </p>
                          
                          <p className="text-sm mb-3">
                            {alert.description}
                          </p>
                          
                          <div className="text-xs text-gray-600">
                            <p>Affected Areas: {alert.affected_areas.join(', ')}</p>
                            <p>Valid Until: {new Date(alert.valid_until).toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No Active Alerts
                  </h3>
                  <p className="text-gray-600">
                    No weather alerts at this time
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;
