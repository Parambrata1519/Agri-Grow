const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

// Load Jharkhand crops data
const cropsData = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/jharkhand_crops.json'), 'utf8')
);

// GET /api/crops/jharkhand - Get all Jharkhand crops
router.get('/jharkhand', (req, res) => {
  try {
    res.json({
      success: true,
      data: cropsData.crops,
      count: cropsData.crops.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to load crops data'
    });
  }
});

// GET /api/crops/search - Search crops by name
router.get('/search', (req, res) => {
  try {
    const { q, season, soil_type } = req.query;
    let filteredCrops = cropsData.crops;

    // Filter by search query
    if (q) {
      const query = q.toLowerCase();
      filteredCrops = filteredCrops.filter(crop => 
        crop.name.toLowerCase().includes(query) ||
        crop.local_name.includes(query) ||
        crop.id.toLowerCase().includes(query)
      );
    }

    // Filter by season
    if (season) {
      filteredCrops = filteredCrops.filter(crop => 
        crop.season.toLowerCase().includes(season.toLowerCase())
      );
    }

    // Filter by soil type
    if (soil_type) {
      filteredCrops = filteredCrops.filter(crop => 
        crop.soil_type.toLowerCase().includes(soil_type.toLowerCase())
      );
    }

    res.json({
      success: true,
      data: filteredCrops,
      count: filteredCrops.length,
      filters: { q, season, soil_type }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to search crops'
    });
  }
});

// GET /api/crops/:id - Get specific crop details
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const crop = cropsData.crops.find(c => c.id === id);
    
    if (!crop) {
      return res.status(404).json({
        success: false,
        error: 'Crop not found'
      });
    }

    res.json({
      success: true,
      data: crop
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to get crop details'
    });
  }
});

// GET /api/crops/autocomplete/:query - Autocomplete for crop names
router.get('/autocomplete/:query', (req, res) => {
  try {
    const { query } = req.params;
    const searchQuery = query.toLowerCase();
    
    const suggestions = cropsData.crops
      .filter(crop => 
        crop.name.toLowerCase().includes(searchQuery) ||
        crop.local_name.includes(searchQuery)
      )
      .slice(0, 10)
      .map(crop => ({
        id: crop.id,
        name: crop.name,
        local_name: crop.local_name,
        season: crop.season
      }));

    res.json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to get autocomplete suggestions'
    });
  }
});

module.exports = router;
