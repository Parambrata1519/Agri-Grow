const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads/disease');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'disease-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Mock disease detection results
const diseaseDatabase = {
  'ragi': {
    'blast': {
      name: 'Blast Disease',
      severity: 'high',
      confidence: 0.85,
      symptoms: 'Brown spots on leaves, reduced yield',
      treatment: 'Apply Tricyclazole fungicide, use resistant varieties',
      prevention: 'Avoid water stress, proper spacing, balanced nutrition'
    },
    'stem_borer': {
      name: 'Stem Borer',
      severity: 'medium',
      confidence: 0.78,
      symptoms: 'Dead hearts, white heads, reduced tillering',
      treatment: 'Apply Cartap hydrochloride or Chlorantraniliprole',
      prevention: 'Early sowing, balanced fertilizer, field sanitation'
    }
  },
  'paddy': {
    'brown_spot': {
      name: 'Brown Spot',
      severity: 'medium',
      confidence: 0.82,
      symptoms: 'Brown spots on leaves and grains',
      treatment: 'Apply Mancozeb or Propiconazole',
      prevention: 'Seed treatment, balanced nutrition, proper drainage'
    },
    'bacterial_blight': {
      name: 'Bacterial Blight',
      severity: 'high',
      confidence: 0.88,
      symptoms: 'Water-soaked lesions, yellowing of leaves',
      treatment: 'Apply Copper oxychloride or Streptomycin',
      prevention: 'Seed treatment, avoid overhead irrigation'
    }
  },
  'maize': {
    'downy_mildew': {
      name: 'Downy Mildew',
      severity: 'high',
      confidence: 0.90,
      symptoms: 'Yellow streaks on leaves, stunted growth',
      treatment: 'Apply Metalaxyl or Mancozeb',
      prevention: 'Use resistant varieties, proper drainage'
    },
    'fall_armyworm': {
      name: 'Fall Armyworm',
      severity: 'high',
      confidence: 0.85,
      symptoms: 'Holes in leaves, defoliation',
      treatment: 'Apply Emamectin benzoate or Spinosad',
      prevention: 'Early detection, biological control agents'
    }
  }
};

// Mock ML model prediction (replace with actual model)
function predictDisease(imagePath, cropName) {
  // Simulate processing time
  const processingTime = Math.random() * 2000 + 1000; // 1-3 seconds
  
  return new Promise((resolve) => {
    setTimeout(() => {
      const cropDiseases = diseaseDatabase[cropName.toLowerCase()];
      if (!cropDiseases) {
        resolve({
          disease: 'unknown',
          confidence: 0.0,
          message: 'No disease data available for this crop'
        });
        return;
      }

      // Randomly select a disease (in real implementation, this would be ML model output)
      const diseases = Object.keys(cropDiseases);
      const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
      const diseaseInfo = cropDiseases[randomDisease];

      resolve({
        disease: diseaseInfo.name,
        confidence: diseaseInfo.confidence,
        severity: diseaseInfo.severity,
        symptoms: diseaseInfo.symptoms,
        treatment: diseaseInfo.treatment,
        prevention: diseaseInfo.prevention
      });
    }, processingTime);
  });
}

// POST /api/disease-detect - Detect disease from image
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { crop_textbox_value } = req.body;
    const imageFile = req.file;

    if (!imageFile) {
      return res.status(400).json({
        success: false,
        error: 'No image file provided'
      });
    }

    if (!crop_textbox_value) {
      return res.status(400).json({
        success: false,
        error: 'Crop name is required'
      });
    }

    // Validate crop name against Jharkhand crops
    const cropsData = JSON.parse(
      fs.readFileSync(path.join(__dirname, '../data/jharkhand_crops.json'), 'utf8')
    );
    
    const validCrop = cropsData.crops.find(crop => 
      crop.name.toLowerCase().includes(crop_textbox_value.toLowerCase()) ||
      crop.local_name.includes(crop_textbox_value) ||
      crop.id.toLowerCase().includes(crop_textbox_value.toLowerCase())
    );

    if (!validCrop) {
      return res.status(400).json({
        success: false,
        error: 'Invalid crop name. Please select from Jharkhand crops list.',
        suggestions: cropsData.crops.slice(0, 5).map(crop => crop.name)
      });
    }

    // Process image and predict disease
    const imagePath = imageFile.path;
    const prediction = await predictDisease(imagePath, validCrop.id);

    // Get related articles
    const articlesData = JSON.parse(
      fs.readFileSync(path.join(__dirname, '../data/sample_articles.json'), 'utf8')
    );
    
    const relatedArticles = articlesData.articles.filter(article => 
      article.crop === validCrop.id || 
      article.category === 'pest_management' ||
      article.tags.some(tag => tag.includes('disease'))
    );

    res.json({
      success: true,
      data: {
        crop: {
          id: validCrop.id,
          name: validCrop.name,
          local_name: validCrop.local_name
        },
        prediction: {
          disease: prediction.disease,
          confidence: Math.round(prediction.confidence * 100),
          severity: prediction.severity,
          symptoms: prediction.symptoms,
          treatment: prediction.treatment,
          prevention: prediction.prevention
        },
        image: {
          filename: imageFile.filename,
          original_name: imageFile.originalname,
          size: imageFile.size,
          uploaded_at: new Date().toISOString()
        },
        related_articles: relatedArticles.map(article => ({
          id: article.id,
          title: article.title,
          title_en: article.title_en,
          category: article.category
        })),
        generated_at: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Disease detection error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process disease detection'
    });
  }
});

// GET /api/disease-detect/crops - Get crop suggestions for autocomplete
router.get('/crops', (req, res) => {
  try {
    const { q } = req.query;
    
    const cropsData = JSON.parse(
      fs.readFileSync(path.join(__dirname, '../data/jharkhand_crops.json'), 'utf8')
    );

    let suggestions = cropsData.crops;

    if (q) {
      const query = q.toLowerCase();
      suggestions = cropsData.crops.filter(crop => 
        crop.name.toLowerCase().includes(query) ||
        crop.local_name.includes(query) ||
        crop.id.toLowerCase().includes(query)
      );
    }

    const cropSuggestions = suggestions.slice(0, 10).map(crop => ({
      id: crop.id,
      name: crop.name,
      local_name: crop.local_name,
      season: crop.season
    }));

    res.json({
      success: true,
      data: cropSuggestions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to get crop suggestions'
    });
  }
});

// GET /api/disease-detect/diseases/:cropId - Get common diseases for a crop
router.get('/diseases/:cropId', (req, res) => {
  try {
    const { cropId } = req.params;
    const cropDiseases = diseaseDatabase[cropId.toLowerCase()];

    if (!cropDiseases) {
      return res.json({
        success: true,
        data: [],
        message: 'No disease data available for this crop'
      });
    }

    const diseases = Object.values(cropDiseases).map(disease => ({
      name: disease.name,
      severity: disease.severity,
      symptoms: disease.symptoms,
      treatment: disease.treatment
    }));

    res.json({
      success: true,
      data: diseases
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to get disease information'
    });
  }
});

module.exports = router;