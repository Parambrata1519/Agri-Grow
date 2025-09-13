// Disease Detection Service for AgroAI
// This service provides disease detection functionality using image analysis

// Mock disease database with symptoms and treatments
const diseaseDatabase = {
  'Leaf Blight': {
    symptoms: ['Brown spots on leaves', 'Yellowing of leaf edges', 'Premature leaf drop'],
    treatment: 'Apply copper-based fungicide every 7-10 days. Remove infected leaves and improve air circulation.',
    prevention: 'Avoid overhead watering, ensure proper spacing between plants, and maintain good soil drainage.',
    severity_levels: {
      low: { threshold: 0.3, description: 'Early stage infection' },
      medium: { threshold: 0.6, description: 'Moderate infection spreading' },
      high: { threshold: 0.8, description: 'Severe infection requiring immediate treatment' }
    }
  },
  'Powdery Mildew': {
    symptoms: ['White powdery coating on leaves', 'Stunted growth', 'Leaf curling'],
    treatment: 'Apply sulfur-based fungicide or neem oil. Increase air circulation and reduce humidity.',
    prevention: 'Plant resistant varieties, maintain proper spacing, and avoid overhead watering.',
    severity_levels: {
      low: { threshold: 0.3, description: 'Light powdery coating visible' },
      medium: { threshold: 0.6, description: 'Moderate coverage affecting plant growth' },
      high: { threshold: 0.8, description: 'Heavy coating causing significant damage' }
    }
  },
  'Rust': {
    symptoms: ['Orange or brown pustules on leaves', 'Yellow halos around spots', 'Leaf drop'],
    treatment: 'Apply fungicide containing myclobutanil or propiconazole. Remove and destroy infected plant material.',
    prevention: 'Plant rust-resistant varieties, avoid overhead watering, and maintain good air circulation.',
    severity_levels: {
      low: { threshold: 0.3, description: 'Few rust pustules visible' },
      medium: { threshold: 0.6, description: 'Moderate rust infection' },
      high: { threshold: 0.8, description: 'Heavy rust infection covering most leaves' }
    }
  },
  'Bacterial Spot': {
    symptoms: ['Small dark spots on leaves', 'Water-soaked lesions', 'Yellowing around spots'],
    treatment: 'Apply copper-based bactericide. Remove infected plant material and improve drainage.',
    prevention: 'Use disease-free seeds, avoid overhead watering, and maintain proper plant spacing.',
    severity_levels: {
      low: { threshold: 0.3, description: 'Few bacterial spots visible' },
      medium: { threshold: 0.6, description: 'Moderate bacterial infection' },
      high: { threshold: 0.8, description: 'Severe bacterial infection' }
    }
  },
  'Healthy': {
    symptoms: ['Green, healthy leaves', 'Normal growth pattern', 'No visible disease symptoms'],
    treatment: 'No treatment needed. Continue current care practices.',
    prevention: 'Maintain good cultural practices: proper watering, fertilization, and pest management.',
    severity_levels: {
      low: { threshold: 0.9, description: 'Plant appears healthy' }
    }
  }
};

// Mock crop types for disease detection
const cropTypes = ['Rice', 'Wheat', 'Maize', 'Tomato', 'Potato', 'Cotton', 'Soybean', 'Sugarcane'];

// Simulate disease prediction using image analysis
async function predictDisease(imagePath) {
  try {
    // In a real implementation, this would use a trained CNN model
    // For MVP, we'll simulate the prediction with mock data
    
    // Simulate image processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock prediction logic based on image characteristics
    const diseases = Object.keys(diseaseDatabase);
    const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
    const confidence = Math.random() * 0.4 + 0.6; // 60-100% confidence
    
    const disease = diseaseDatabase[randomDisease];
    
    // Determine severity level
    let severity = 'low';
    if (confidence > disease.severity_levels.high?.threshold) {
      severity = 'high';
    } else if (confidence > disease.severity_levels.medium?.threshold) {
      severity = 'medium';
    }
    
    // Generate treatment recommendation based on severity
    let treatment = disease.treatment;
    if (severity === 'high') {
      treatment += ' URGENT: Apply treatment immediately to prevent further spread.';
    } else if (severity === 'medium') {
      treatment += ' Monitor closely and apply treatment within 2-3 days.';
    }
    
    return {
      disease: randomDisease,
      confidence: Math.round(confidence * 100) / 100,
      severity: severity,
      treatment: treatment,
      prevention: disease.prevention,
      symptoms: disease.symptoms,
      crop_type: cropTypes[Math.floor(Math.random() * cropTypes.length)]
    };
    
  } catch (error) {
    console.error('Disease prediction error:', error);
    throw new Error('Failed to predict disease from image');
  }
}

// Get disease information by name
function getDiseaseInfo(diseaseName) {
  return diseaseDatabase[diseaseName] || null;
}

// Get all available diseases
function getAllDiseases() {
  return Object.keys(diseaseDatabase).filter(disease => disease !== 'Healthy');
}

// Get treatment recommendations based on disease and severity
function getTreatmentRecommendation(diseaseName, severity) {
  const disease = diseaseDatabase[diseaseName];
  if (!disease) {
    return null;
  }
  
  let treatment = disease.treatment;
  
  // Add severity-specific recommendations
  switch (severity) {
    case 'high':
      treatment += ' URGENT: Apply treatment immediately. Consider removing severely infected plants.';
      break;
    case 'medium':
      treatment += ' Apply treatment within 2-3 days. Monitor for spread.';
      break;
    case 'low':
      treatment += ' Apply treatment as preventive measure. Monitor for progression.';
      break;
  }
  
  return {
    treatment: treatment,
    prevention: disease.prevention,
    symptoms: disease.symptoms,
    severity_description: disease.severity_levels[severity]?.description || 'Unknown severity'
  };
}

// Validate image for disease detection
function validateImage(imagePath) {
  // In a real implementation, this would validate image format, size, quality, etc.
  const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif'];
  const fileExtension = imagePath.toLowerCase().substring(imagePath.lastIndexOf('.'));
  
  if (!allowedExtensions.includes(fileExtension)) {
    throw new Error('Invalid image format. Please upload JPG, PNG, or GIF images.');
  }
  
  return true;
}

// Preprocess image for ML model (mock implementation)
function preprocessImage(imagePath) {
  // In a real implementation, this would:
  // 1. Resize image to model input size
  // 2. Normalize pixel values
  // 3. Apply data augmentation if needed
  // 4. Convert to tensor format
  
  console.log(`Preprocessing image: ${imagePath}`);
  return {
    processed: true,
    original_size: '1024x768',
    model_input_size: '224x224',
    preprocessing_time: '0.5s'
  };
}

module.exports = {
  predictDisease,
  getDiseaseInfo,
  getAllDiseases,
  getTreatmentRecommendation,
  validateImage,
  preprocessImage,
  diseaseDatabase
};
