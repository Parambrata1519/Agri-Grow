const express = require('express');
const router = express.Router();

// Mock ads database
let adsData = {
  templates: [
    {
      id: 'ad_template_001',
      name: 'Seed Promotion Template',
      category: 'seeds',
      target_crops: ['ragi', 'arhar', 'maize'],
      template: {
        title: 'उच्च गुणवत्ता के बीज - अधिक उत्पादन',
        title_en: 'High Quality Seeds - More Production',
        description: 'हमारे बीजों से पाएं 30% अधिक उत्पादन',
        description_en: 'Get 30% more production with our seeds',
        cta: 'अभी ऑर्डर करें',
        cta_en: 'Order Now',
        image_url: '/images/ads/seed_promotion.jpg'
      },
      created_at: '2024-01-15T10:00:00Z'
    },
    {
      id: 'ad_template_002',
      name: 'Fertilizer Promotion Template',
      category: 'fertilizer',
      target_crops: ['general'],
      template: {
        title: 'संतुलित उर्वरक - स्वस्थ फसल',
        title_en: 'Balanced Fertilizer - Healthy Crops',
        description: 'सही पोषण से बढ़ाएं फसल की गुणवत्ता',
        description_en: 'Improve crop quality with right nutrition',
        cta: 'जानकारी लें',
        cta_en: 'Get Info',
        image_url: '/images/ads/fertilizer_promotion.jpg'
      },
      created_at: '2024-01-15T10:30:00Z'
    }
  ],
  campaigns: [],
  served_ads: []
};

// AI-generated ad copy function (mock)
function generateAdCopy(farmerProfile, template) {
  const { location, cropping_history, market_behavior } = farmerProfile;
  
  // Mock AI generation based on farmer profile
  const personalizedTitle = template.title.replace('बीज', `${cropping_history[0] || 'फसल'} के बीज`);
  const personalizedDescription = `${template.description} ${location} के किसानों के लिए विशेष रूप से तैयार।`;
  
  return {
    ...template,
    title: personalizedTitle,
    description: personalizedDescription,
    personalized: true,
    generated_at: new Date().toISOString()
  };
}

// POST /api/ads/serve - Serve targeted ads to farmer
router.post('/serve', (req, res) => {
  try {
    const { farmer_profile } = req.body;

    if (!farmer_profile) {
      return res.status(400).json({
        success: false,
        error: 'Farmer profile is required'
      });
    }

    const { location, cropping_history = [], market_behavior = 'regular' } = farmer_profile;

    // Select relevant ad templates based on farmer profile
    let relevantTemplates = adsData.templates;

    // Filter by cropping history
    if (cropping_history.length > 0) {
      relevantTemplates = relevantTemplates.filter(template => 
        template.target_crops.includes('general') ||
        cropping_history.some(crop => template.target_crops.includes(crop))
      );
    }

    // Select top 3 templates
    const selectedTemplates = relevantTemplates.slice(0, 3);

    // Generate personalized ads
    const ads = selectedTemplates.map(template => {
      const personalizedAd = generateAdCopy(farmer_profile, template.template);
      
      // Track ad serving
      adsData.served_ads.push({
        ad_id: `ad_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        template_id: template.id,
        farmer_profile,
        served_at: new Date().toISOString()
      });

      return {
        id: `ad_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        template_id: template.id,
        category: template.category,
        content: personalizedAd,
        click_url: `/market/products?category=${template.category}`,
        created_at: new Date().toISOString()
      };
    });

    res.json({
      success: true,
      data: {
        ads,
        count: ads.length,
        generated_at: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to serve ads'
    });
  }
});

// GET /api/ads/templates - Get ad templates (Admin)
router.get('/templates', (req, res) => {
  try {
    res.json({
      success: true,
      data: adsData.templates
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch ad templates'
    });
  }
});

// POST /api/ads/templates - Create ad template (Admin)
router.post('/templates', (req, res) => {
  try {
    const { name, category, target_crops, template } = req.body;

    if (!name || !category || !template) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: name, category, template'
      });
    }

    const newTemplate = {
      id: `ad_template_${Date.now()}`,
      name,
      category,
      target_crops: target_crops || ['general'],
      template,
      created_at: new Date().toISOString()
    };

    adsData.templates.push(newTemplate);

    res.status(201).json({
      success: true,
      data: newTemplate,
      message: 'Ad template created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create ad template'
    });
  }
});

// PUT /api/ads/templates/:id - Update ad template (Admin)
router.put('/templates/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const templateIndex = adsData.templates.findIndex(t => t.id === id);
    if (templateIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Ad template not found'
      });
    }

    adsData.templates[templateIndex] = {
      ...adsData.templates[templateIndex],
      ...updates,
      updated_at: new Date().toISOString()
    };

    res.json({
      success: true,
      data: adsData.templates[templateIndex],
      message: 'Ad template updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update ad template'
    });
  }
});

// DELETE /api/ads/templates/:id - Delete ad template (Admin)
router.delete('/templates/:id', (req, res) => {
  try {
    const { id } = req.params;

    const templateIndex = adsData.templates.findIndex(t => t.id === id);
    if (templateIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Ad template not found'
      });
    }

    const deletedTemplate = adsData.templates.splice(templateIndex, 1)[0];

    res.json({
      success: true,
      data: deletedTemplate,
      message: 'Ad template deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete ad template'
    });
  }
});

// GET /api/ads/analytics - Get ad analytics (Admin)
router.get('/analytics', (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    
    let servedAds = adsData.served_ads;
    
    // Filter by date range if provided
    if (start_date && end_date) {
      servedAds = servedAds.filter(ad => 
        new Date(ad.served_at) >= new Date(start_date) &&
        new Date(ad.served_at) <= new Date(end_date)
      );
    }

    // Calculate analytics
    const totalAdsServed = servedAds.length;
    const templatesUsed = [...new Set(servedAds.map(ad => ad.template_id))];
    const categoriesServed = [...new Set(servedAds.map(ad => {
      const template = adsData.templates.find(t => t.id === ad.template_id);
      return template ? template.category : 'unknown';
    }))];

    res.json({
      success: true,
      data: {
        total_ads_served: totalAdsServed,
        templates_used: templatesUsed.length,
        categories_served: categoriesServed,
        recent_ads: servedAds.slice(-10),
        date_range: { start_date, end_date }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch ad analytics'
    });
  }
});

module.exports = router;
