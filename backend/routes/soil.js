const express = require('express');
const Joi = require('joi');
const { pool } = require('../config/database');

const router = express.Router();

// Validation schema for soil data
const soilDataSchema = Joi.object({
  ph: Joi.number().min(0).max(14).required(),
  nitrogen: Joi.number().min(0).required(),
  phosphorus: Joi.number().min(0).required(),
  potassium: Joi.number().min(0).required(),
  moisture: Joi.number().min(0).max(100).required(),
  temperature: Joi.number().required(),
  rainfall: Joi.number().min(0).required(),
  location: Joi.object({
    latitude: Joi.number().min(-90).max(90).required(),
    longitude: Joi.number().min(-180).max(180).required()
  }).optional(),
  soil_type: Joi.string().max(100).optional(),
  organic_matter: Joi.number().min(0).max(100).optional()
});

// Submit soil data
router.post('/submit', async (req, res) => {
  try {
    const { error, value } = soilDataSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: 'Validation error',
        details: error.details[0].message
      });
    }

    const {
      ph, nitrogen, phosphorus, potassium, moisture, temperature, rainfall,
      location, soil_type, organic_matter
    } = value;

    // For MVP, we'll use a default farmer ID (in production, get from JWT)
    const farmerId = req.farmerId || 1;
    const locationPoint = location ? `POINT(${location.longitude} ${location.latitude})` : null;

    const result = await pool.query(
      `INSERT INTO soil_data 
       (farmer_id, ph, nitrogen, phosphorus, potassium, moisture, temperature, rainfall, location, soil_type, organic_matter)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING id, created_at`,
      [farmerId, ph, nitrogen, phosphorus, potassium, moisture, temperature, rainfall, locationPoint, soil_type, organic_matter]
    );

    const soilData = result.rows[0];

    res.status(201).json({
      message: 'Soil data submitted successfully',
      soil_data_id: soilData.id,
      created_at: soilData.created_at
    });

  } catch (err) {
    console.error('Soil data submission error:', err);
    res.status(500).json({
      error: 'Internal server error during soil data submission'
    });
  }
});

// Get soil data history for a farmer
router.get('/history', async (req, res) => {
  try {
    const farmerId = req.farmerId || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = parseInt(req.query.offset) || 0;

    const result = await pool.query(
      `SELECT id, ph, nitrogen, phosphorus, potassium, moisture, temperature, rainfall, 
              soil_type, organic_matter, created_at
       FROM soil_data 
       WHERE farmer_id = $1 
       ORDER BY created_at DESC 
       LIMIT $2 OFFSET $3`,
      [farmerId, limit, offset]
    );

    res.json({
      soil_data: result.rows,
      pagination: {
        limit,
        offset,
        total: result.rows.length
      }
    });

  } catch (err) {
    console.error('Soil data history error:', err);
    res.status(500).json({
      error: 'Internal server error while fetching soil data history'
    });
  }
});

// Get specific soil data entry
router.get('/:id', async (req, res) => {
  try {
    const soilDataId = req.params.id;
    const farmerId = req.farmerId || 1;

    const result = await pool.query(
      `SELECT id, ph, nitrogen, phosphorus, potassium, moisture, temperature, rainfall, 
              location, soil_type, organic_matter, created_at
       FROM soil_data 
       WHERE id = $1 AND farmer_id = $2`,
      [soilDataId, farmerId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'Soil data not found'
      });
    }

    res.json({
      soil_data: result.rows[0]
    });

  } catch (err) {
    console.error('Soil data fetch error:', err);
    res.status(500).json({
      error: 'Internal server error while fetching soil data'
    });
  }
});

// Get soil data statistics
router.get('/stats/summary', async (req, res) => {
  try {
    const farmerId = req.farmerId || 1;

    const result = await pool.query(
      `SELECT 
         COUNT(*) as total_entries,
         AVG(ph) as avg_ph,
         AVG(nitrogen) as avg_nitrogen,
         AVG(phosphorus) as avg_phosphorus,
         AVG(potassium) as avg_potassium,
         AVG(moisture) as avg_moisture,
         AVG(temperature) as avg_temperature,
         AVG(rainfall) as avg_rainfall,
         MIN(created_at) as first_entry,
         MAX(created_at) as last_entry
       FROM soil_data 
       WHERE farmer_id = $1`,
      [farmerId]
    );

    res.json({
      statistics: result.rows[0]
    });

  } catch (err) {
    console.error('Soil data statistics error:', err);
    res.status(500).json({
      error: 'Internal server error while fetching soil data statistics'
    });
  }
});

module.exports = router;
