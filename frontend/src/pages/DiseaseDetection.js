import React, { useState } from 'react';
import { useQuery, useMutation } from 'react-query';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Upload, 
  Search, 
  Camera, 
  AlertTriangle, 
  CheckCircle,
  ArrowLeft,
  Download
} from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const DiseaseDetection = () => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(null);
  const [cropQuery, setCropQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [showResults, setShowResults] = useState(false);

  // Fetch crop suggestions from Jharkhand crops
  const { data: cropSuggestions, isLoading: suggestionsLoading } = useQuery(
    ['cropSuggestions', cropQuery],
    async () => {
      if (cropQuery.length < 2) return [];
      const response = await axios.get(`/api/crops/jharkhand`);
      const crops = response.data.data;
      
      // Filter crops based on query
      const filteredCrops = crops.filter(crop => 
        crop.name.toLowerCase().includes(cropQuery.toLowerCase()) ||
        crop.local_names.some(name => name.toLowerCase().includes(cropQuery.toLowerCase())) ||
        crop.scientific_name.toLowerCase().includes(cropQuery.toLowerCase())
      );
      
      return filteredCrops.slice(0, 10); // Return top 10 matches
    },
    {
      enabled: cropQuery.length >= 2,
      staleTime: 300000, // 5 minutes
    }
  );

  // Disease detection mutation
  const detectDisease = useMutation(async (data) => {
    const response = await axios.post('/api/disease-detect', {
      image: data.image,
      crop_textbox_value: data.crop_textbox_value
    });
    return response.data;
  }, {
    onSuccess: (data) => {
      setShowResults(true);
      toast.success('Disease detection completed!');
    },
    onError: (error) => {
      toast.error('Failed to detect disease');
    }
  });

  const handleImageSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      setSelectedImage(file);
      setShowResults(false);
    }
  };

  const handleCropQueryChange = (value) => {
    setCropQuery(value);
    setShowSuggestions(value.length >= 2);
    if (value.length < 2) {
      setSelectedCrop(null);
    }
  };

  const handleCropSelect = (crop) => {
    setCropQuery(crop.name);
    setSelectedCrop(crop);
    setShowSuggestions(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedImage) {
      toast.error('Please select an image');
      return;
    }
    
    if (!cropQuery) {
      toast.error('Please enter crop name');
      return;
    }

    // Convert image to base64 for API
    const reader = new FileReader();
    reader.onload = () => {
      detectDisease.mutate({
        image: reader.result,
        crop_textbox_value: cropQuery
      });
    };
    reader.readAsDataURL(selectedImage);
  };

  const resetForm = () => {
    setSelectedImage(null);
    setCropQuery('');
    setSelectedCrop(null);
    setShowResults(false);
  };

  if (showResults && detectDisease.data) {
    const result = detectDisease.data.data;
    
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 hindi-text">
              {t('diseaseDetection')}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Results */}
            <div className="space-y-6">
              <div className="card">
                <div className="flex items-center space-x-2 mb-4">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                  <h2 className="text-xl font-semibold text-gray-900 hindi-text">
                    रोग जांच परिणाम / Disease Detection Results
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2 hindi-text">
                      फसल / Crop
                    </h3>
                    <p className="text-gray-700 hindi-text">
                      {result.crop.local_name} ({result.crop.name})
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2 hindi-text">
                      रोग / Disease
                    </h3>
                    <p className="text-lg font-medium text-red-600">
                      {result.prediction.disease}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-sm text-gray-600">Confidence:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {result.prediction.confidence}%
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2 hindi-text">
                      गंभीरता / Severity
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      result.prediction.severity === 'high' ? 'bg-red-100 text-red-800' :
                      result.prediction.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {result.prediction.severity}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2 hindi-text">
                      लक्षण / Symptoms
                    </h3>
                    <p className="text-gray-700 text-sm">
                      {result.prediction.symptoms}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2 hindi-text">
                      उपचार / Treatment
                    </h3>
                    <p className="text-gray-700 text-sm">
                      {result.prediction.treatment}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2 hindi-text">
                      रोकथाम / Prevention
                    </h3>
                    <p className="text-gray-700 text-sm">
                      {result.prediction.prevention}
                    </p>
                  </div>
                </div>
              </div>

              {/* Related Articles */}
              {result.related_articles && result.related_articles.length > 0 && (
                <div className="card">
                  <h3 className="font-semibold text-gray-900 mb-4 hindi-text">
                    संबंधित लेख / Related Articles
                  </h3>
                  <div className="space-y-2">
                    {result.related_articles.map((article, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg">
                        <h4 className="font-medium text-gray-900 hindi-text">
                          {article.title}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {article.title_en}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Image and Actions */}
            <div className="space-y-6">
              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-4 hindi-text">
                  अपलोड की गई छवि / Uploaded Image
                </h3>
                {selectedImage && (
                  <div className="space-y-4">
                    <img
                      src={URL.createObjectURL(selectedImage)}
                      alt="Uploaded crop"
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <div className="text-sm text-gray-600">
                      <p>File: {selectedImage.name}</p>
                      <p>Size: {(selectedImage.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <button
                  onClick={resetForm}
                  className="w-full btn-secondary flex items-center justify-center space-x-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>नई जांच / New Detection</span>
                </button>
                
                <button
                  onClick={() => window.print()}
                  className="w-full btn-outline flex items-center justify-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>रिपोर्ट डाउनलोड / Download Report</span>
                </button>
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
            {t('diseaseDetection')}
          </h1>
          <p className="text-lg text-gray-600">
            Upload crop image and select crop type to detect diseases
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Image Upload */}
          <div className="card">
            <div className="flex items-center space-x-2 mb-6">
              <Upload className="w-6 h-6 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900 hindi-text">
                {t('uploadImage')}
              </h2>
            </div>
            
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="cursor-pointer flex flex-col items-center space-y-4"
                >
                  <Camera className="w-12 h-12 text-gray-400" />
                  <div>
                    <p className="text-lg font-medium text-gray-900 hindi-text">
                      छवि अपलोड करें / Upload Image
                    </p>
                    <p className="text-sm text-gray-500">
                      Click to select or drag and drop
                    </p>
                  </div>
                </label>
              </div>
              
              {selectedImage && (
                <div className="flex items-center space-x-2 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-green-800">
                    {selectedImage.name} selected
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Crop Selection */}
          <div className="card">
            <div className="flex items-center space-x-2 mb-6">
              <Search className="w-6 h-6 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900 hindi-text">
                {t('selectCrop')}
              </h2>
            </div>
            
            <div className="relative">
              <input
                type="text"
                value={cropQuery}
                onChange={(e) => handleCropQueryChange(e.target.value)}
                placeholder="Type crop name (e.g., ragi, arhar, paddy)..."
                className="input-field w-full"
                autoComplete="off"
              />
              
              {showSuggestions && cropSuggestions && cropSuggestions.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {suggestionsLoading ? (
                    <div className="p-4 text-center text-gray-500">
                      Loading suggestions...
                    </div>
                  ) : (
                    cropSuggestions.map((crop, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleCropSelect(crop)}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                      >
                        <div className="font-medium text-gray-900 hindi-text">
                          {crop.local_name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {crop.name} • {crop.season}
                        </div>
                      </button>
                    ))
                  )}
                </div>
              )}
              
              {selectedCrop && (
                <div className="mt-2 p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm text-green-800 hindi-text">
                      चयनित: {selectedCrop.local_name} ({selectedCrop.name})
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!selectedImage || !selectedCrop || detectDisease.isLoading}
            className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {detectDisease.isLoading ? (
              <>
                <div className="spinner w-4 h-4" />
                <span>Detecting Disease...</span>
              </>
            ) : (
              <>
                <span>{t('detectDisease')}</span>
                <Search className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default DiseaseDetection;
