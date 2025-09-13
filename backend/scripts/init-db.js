#!/usr/bin/env node

/**
 * Database Initialization Script for AgroAI
 * This script initializes the PostgreSQL database with required tables and sample data
 */

require('dotenv').config();
const { testConnection, initializeDatabase } = require('../config/database');

async function main() {
  console.log('🚀 Starting AgroAI Database Initialization...\n');
  
  try {
    // Test database connection
    console.log('📡 Testing database connection...');
    await testConnection();
    
    // Initialize database tables
    console.log('\n🗄️  Initializing database tables...');
    await initializeDatabase();
    
    // Insert sample data
    console.log('\n📊 Inserting sample data...');
    await insertSampleData();
    
    console.log('\n✅ Database initialization completed successfully!');
    console.log('\n📋 Next steps:');
    console.log('   1. Start the backend server: npm run dev');
    console.log('   2. Test the API endpoints');
    console.log('   3. Set up the frontend application');
    
  } catch (error) {
    console.error('\n❌ Database initialization failed:', error.message);
    process.exit(1);
  }
}

async function insertSampleData() {
  const { pool } = require('../config/database');
  
  try {
    // Insert sample farmer
    const farmerResult = await pool.query(
      `INSERT INTO farmers (name, email, phone, location, address, language_preference)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (email) DO NOTHING
       RETURNING id`,
      [
        'Rajesh Kumar',
        'rajesh@example.com',
        '+91-9876543210',
        'POINT(77.2090 28.6139)', // Delhi coordinates
        'Village: Sample Village, District: Sample District, State: Sample State',
        'hi'
      ]
    );
    
    let farmerId = farmerResult.rows[0]?.id;
    
    if (!farmerId) {
      // Get existing farmer ID
      const existingFarmer = await pool.query(
        'SELECT id FROM farmers WHERE email = $1',
        ['rajesh@example.com']
      );
      farmerId = existingFarmer.rows[0].id;
    }
    
    console.log(`   ✅ Sample farmer created with ID: ${farmerId}`);
    
    // Insert sample soil data
    const soilDataResult = await pool.query(
      `INSERT INTO soil_data 
       (farmer_id, ph, nitrogen, phosphorus, potassium, moisture, temperature, rainfall, soil_type, organic_matter)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING id`,
      [
        farmerId,
        6.5, // pH
        120, // nitrogen
        60,  // phosphorus
        80,  // potassium
        65,  // moisture
        28,  // temperature
        800, // rainfall
        'loamy',
        2.5
      ]
    );
    
    const soilDataId = soilDataResult.rows[0].id;
    console.log(`   ✅ Sample soil data created with ID: ${soilDataId}`);
    
    // Insert sample recommendations
    const recommendations = [
      {
        crop_name: 'Rice',
        confidence_score: 0.85,
        expected_yield: 3500,
        profitability_score: 0.80,
        fertilizer_recommendation: {
          nitrogen: { required: 30, recommendation: 'Apply 65.2 kg/hectare of Urea' },
          phosphorus: { required: 0, recommendation: 'No additional phosphorus needed' },
          potassium: { required: 0, recommendation: 'No additional potassium needed' }
        },
        irrigation_advice: 'Soil moisture is adequate. Monitor regularly and irrigate when moisture drops below 60%.',
        planting_season: 'Kharif (June-September)',
        harvest_time: 'October-December',
        market_price: 25
      },
      {
        crop_name: 'Wheat',
        confidence_score: 0.78,
        expected_yield: 2800,
        profitability_score: 0.75,
        fertilizer_recommendation: {
          nitrogen: { required: 0, recommendation: 'No additional nitrogen needed' },
          phosphorus: { required: 0, recommendation: 'No additional phosphorus needed' },
          potassium: { required: 0, recommendation: 'No additional potassium needed' }
        },
        irrigation_advice: 'Light irrigation recommended. Apply 10-25mm of water to maintain optimal moisture.',
        planting_season: 'Rabi (October-December)',
        harvest_time: 'March-May',
        market_price: 20
      }
    ];
    
    for (const rec of recommendations) {
      await pool.query(
        `INSERT INTO recommendations 
         (farmer_id, soil_data_id, crop_name, confidence_score, expected_yield, profitability_score, 
          fertilizer_recommendation, irrigation_advice, planting_season, harvest_time, market_price)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        [
          farmerId, soilDataId, rec.crop_name, rec.confidence_score, rec.expected_yield,
          rec.profitability_score, JSON.stringify(rec.fertilizer_recommendation), 
          rec.irrigation_advice, rec.planting_season, rec.harvest_time, rec.market_price
        ]
      );
    }
    
    console.log(`   ✅ Sample recommendations created`);
    
    // Insert sample chat session
    const sessionId = `sample_session_${Date.now()}`;
    await pool.query(
      `INSERT INTO chat_sessions (farmer_id, session_id, language)
       VALUES ($1, $2, $3)`,
      [farmerId, sessionId, 'hi']
    );
    
    // Insert sample chat messages
    const sampleMessages = [
      {
        message_type: 'user',
        content: 'मुझे अपने खेत के लिए सबसे अच्छी फसल की सिफारिश चाहिए',
        language: 'hi'
      },
      {
        message_type: 'assistant',
        content: 'आपकी मिट्टी की स्थिति के आधार पर, मैं चावल और गेहूं की सिफारिश करता हूं। कृपया अपनी मिट्टी का परीक्षण करें या मिट्टी की जानकारी साझा करें।',
        language: 'hi'
      }
    ];
    
    for (const msg of sampleMessages) {
      await pool.query(
        `INSERT INTO chat_messages (session_id, message_type, content, language)
         VALUES ($1, $2, $3, $4)`,
        [sessionId, msg.message_type, msg.content, msg.language]
      );
    }
    
    console.log(`   ✅ Sample chat session created`);
    
  } catch (error) {
    console.error('   ❌ Error inserting sample data:', error.message);
    throw error;
  }
}

// Run the initialization
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { main };
