const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Joi = require('joi');
const { pool } = require('../config/database');

const router = express.Router();

// Validation schemas
const registerSchema = Joi.object({
  name: Joi.string().min(2).max(255).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().pattern(/^[0-9+\-\s()]+$/).optional(),
  location: Joi.object({
    latitude: Joi.number().min(-90).max(90).required(),
    longitude: Joi.number().min(-180).max(180).required()
  }).optional(),
  address: Joi.string().max(500).optional(),
  language_preference: Joi.string().valid('en', 'hi').default('en')
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

// Register new farmer
router.post('/register', async (req, res) => {
  try {
    const { error, value } = registerSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: 'Validation error',
        details: error.details[0].message
      });
    }

    const { name, email, phone, location, address, language_preference } = value;

    // Check if farmer already exists
    const existingFarmer = await pool.query(
      'SELECT id FROM farmers WHERE email = $1',
      [email]
    );

    if (existingFarmer.rows.length > 0) {
      return res.status(409).json({
        error: 'Farmer already exists with this email'
      });
    }

    // For MVP, we'll use a simple password (in production, implement proper auth)
    const hashedPassword = await bcrypt.hash('farmer123', 10);

    // Insert farmer data
    const locationPoint = location ? `POINT(${location.longitude} ${location.latitude})` : null;
    
    const result = await pool.query(
      `INSERT INTO farmers (name, email, phone, location, address, language_preference) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING id, name, email, phone, language_preference, created_at`,
      [name, email, phone, locationPoint, address, language_preference]
    );

    const farmer = result.rows[0];

    // Generate JWT token
    const token = jwt.sign(
      { farmerId: farmer.id, email: farmer.email },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.status(201).json({
      message: 'Farmer registered successfully',
      farmer: {
        id: farmer.id,
        name: farmer.name,
        email: farmer.email,
        phone: farmer.phone,
        language_preference: farmer.language_preference,
        created_at: farmer.created_at
      },
      token
    });

  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({
      error: 'Internal server error during registration'
    });
  }
});

// Login farmer
router.post('/login', async (req, res) => {
  try {
    const { error, value } = loginSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: 'Validation error',
        details: error.details[0].message
      });
    }

    const { email, password } = value;

    // For MVP, we'll use a simple password check
    // In production, implement proper password storage and verification
    if (password !== 'farmer123') {
      return res.status(401).json({
        error: 'Invalid credentials'
      });
    }

    // Find farmer by email
    const result = await pool.query(
      'SELECT id, name, email, phone, language_preference FROM farmers WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        error: 'Invalid credentials'
      });
    }

    const farmer = result.rows[0];

    // Generate JWT token
    const token = jwt.sign(
      { farmerId: farmer.id, email: farmer.email },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.json({
      message: 'Login successful',
      farmer: {
        id: farmer.id,
        name: farmer.name,
        email: farmer.email,
        phone: farmer.phone,
        language_preference: farmer.language_preference
      },
      token
    });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({
      error: 'Internal server error during login'
    });
  }
});

// Get farmer profile
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, phone, location, address, language_preference, created_at FROM farmers WHERE id = $1',
      [req.farmerId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'Farmer not found'
      });
    }

    const farmer = result.rows[0];
    res.json({
      farmer: {
        id: farmer.id,
        name: farmer.name,
        email: farmer.email,
        phone: farmer.phone,
        location: farmer.location,
        address: farmer.address,
        language_preference: farmer.language_preference,
        created_at: farmer.created_at
      }
    });

  } catch (err) {
    console.error('Profile fetch error:', err);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

// Middleware to authenticate JWT token
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      error: 'Access token required'
    });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret', (err, decoded) => {
    if (err) {
      return res.status(403).json({
        error: 'Invalid or expired token'
      });
    }
    req.farmerId = decoded.farmerId;
    req.farmerEmail = decoded.email;
    next();
  });
}

module.exports = router;
