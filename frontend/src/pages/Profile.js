import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { User, Settings, Bell, Globe, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const Profile = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const [profile, setProfile] = useState({
    name: 'राम कुमार / Ram Kumar',
    phone: '+91 98765 43210',
    email: 'ram.kumar@example.com',
    location: 'रांची, झारखंड / Ranchi, Jharkhand',
    farmSize: '5 हेक्टेयर / 5 Hectares',
    crops: ['रागी / Ragi', 'अरहर / Arhar', 'धान / Paddy']
  });

  const [settings, setSettings] = useState({
    notifications: true,
    voiceEnabled: true,
    language: language
  });

  const handleSave = () => {
    toast.success('Profile updated successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 hindi-text">
            {t('profile')}
          </h1>
          <p className="text-lg text-gray-600">
            Manage your profile and settings
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Info */}
            <div className="card">
              <div className="flex items-center space-x-2 mb-6">
                <User className="w-6 h-6 text-green-600" />
                <h2 className="text-xl font-semibold text-gray-900 hindi-text">
                  व्यक्तिगत जानकारी / Personal Information
                </h2>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name / नाम
                    </label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                      className="input-field"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone / फोन
                    </label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                      className="input-field"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email / ईमेल
                    </label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                      className="input-field"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location / स्थान
                    </label>
                    <input
                      type="text"
                      value={profile.location}
                      onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
                      className="input-field"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Farm Size / खेत का आकार
                    </label>
                    <input
                      type="text"
                      value={profile.farmSize}
                      onChange={(e) => setProfile(prev => ({ ...prev, farmSize: e.target.value }))}
                      className="input-field"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Farm Crops */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 hindi-text">
                फसलें / Crops
              </h2>
              
              <div className="space-y-3">
                {profile.crops.map((crop, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="hindi-text">{crop}</span>
                    <button className="text-red-600 hover:text-red-800">
                      Remove
                    </button>
                  </div>
                ))}
                
                <button className="w-full btn-outline text-sm">
                  Add New Crop
                </button>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="space-y-6">
            {/* App Settings */}
            <div className="card">
              <div className="flex items-center space-x-2 mb-6">
                <Settings className="w-6 h-6 text-green-600" />
                <h2 className="text-xl font-semibold text-gray-900 hindi-text">
                  {t('settings')}
                </h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900 hindi-text">
                      सूचनाएं / Notifications
                    </h3>
                    <p className="text-sm text-gray-600">
                      Receive weather and market alerts
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.notifications}
                      onChange={(e) => setSettings(prev => ({
                        ...prev,
                        notifications: e.target.checked
                      }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900 hindi-text">
                      आवाज सहायता / Voice Assistant
                    </h3>
                    <p className="text-sm text-gray-600">
                      Enable voice input and output
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.voiceEnabled}
                      onChange={(e) => setSettings(prev => ({
                        ...prev,
                        voiceEnabled: e.target.checked
                      }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Language Settings */}
            <div className="card">
              <div className="flex items-center space-x-2 mb-6">
                <Globe className="w-6 h-6 text-green-600" />
                <h2 className="text-xl font-semibold text-gray-900 hindi-text">
                  {t('language')}
                </h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900 hindi-text">
                      वर्तमान भाषा / Current Language
                    </h3>
                    <p className="text-sm text-gray-600">
                      {language === 'hi' ? 'हिंदी / Hindi' : 'English'}
                    </p>
                  </div>
                  <button
                    onClick={toggleLanguage}
                    className="btn-outline text-sm"
                  >
                    Switch
                  </button>
                </div>
                
                <div className="space-y-2">
                  <div className="text-sm text-gray-600">
                    <p className="hindi-text">• हिंदी (Hindi) - समर्थित</p>
                    <p>• English - Supported</p>
                    <p className="hindi-text">• नागपुरी (Nagpuri) - जल्द आ रहा</p>
                    <p>• Kurmali - Coming Soon</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <button
              onClick={handleSave}
              className="w-full btn-primary flex items-center justify-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
