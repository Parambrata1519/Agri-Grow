const { Pool } = require('pg');

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'agroai_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
};

// Create connection pool
const pool = new Pool(dbConfig);

// Handle pool errors
pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

// Test database connection
const testConnection = async () => {
  try {
    const client = await pool.connect();
    console.log('✅ Database connected successfully');
    client.release();
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
    process.exit(1);
  }
};

// Initialize database tables
const initializeDatabase = async () => {
  try {
    const client = await pool.connect();
    
    // Create farmers table
    await client.query(`
      CREATE TABLE IF NOT EXISTS farmers (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        phone VARCHAR(20),
        location POINT,
        address TEXT,
        language_preference VARCHAR(10) DEFAULT 'en',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create soil_data table
    await client.query(`
      CREATE TABLE IF NOT EXISTS soil_data (
        id SERIAL PRIMARY KEY,
        farmer_id INTEGER REFERENCES farmers(id) ON DELETE CASCADE,
        ph DECIMAL(3,1) NOT NULL CHECK (ph >= 0 AND ph <= 14),
        nitrogen DECIMAL(8,2) NOT NULL CHECK (nitrogen >= 0),
        phosphorus DECIMAL(8,2) NOT NULL CHECK (phosphorus >= 0),
        potassium DECIMAL(8,2) NOT NULL CHECK (potassium >= 0),
        moisture DECIMAL(5,2) NOT NULL CHECK (moisture >= 0 AND moisture <= 100),
        temperature DECIMAL(5,2) NOT NULL,
        rainfall DECIMAL(8,2) NOT NULL CHECK (rainfall >= 0),
        location POINT,
        soil_type VARCHAR(100),
        organic_matter DECIMAL(5,2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create recommendations table
    await client.query(`
      CREATE TABLE IF NOT EXISTS recommendations (
        id SERIAL PRIMARY KEY,
        farmer_id INTEGER REFERENCES farmers(id) ON DELETE CASCADE,
        soil_data_id INTEGER REFERENCES soil_data(id) ON DELETE CASCADE,
        crop_name VARCHAR(255) NOT NULL,
        confidence_score DECIMAL(5,4) NOT NULL CHECK (confidence_score >= 0 AND confidence_score <= 1),
        expected_yield DECIMAL(10,2),
        profitability_score DECIMAL(5,4),
        fertilizer_recommendation JSONB,
        irrigation_advice TEXT,
        planting_season VARCHAR(50),
        harvest_time VARCHAR(50),
        market_price DECIMAL(8,2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create disease_logs table
    await client.query(`
      CREATE TABLE IF NOT EXISTS disease_logs (
        id SERIAL PRIMARY KEY,
        farmer_id INTEGER REFERENCES farmers(id) ON DELETE CASCADE,
        image_path VARCHAR(500) NOT NULL,
        predicted_disease VARCHAR(255),
        confidence_score DECIMAL(5,4),
        treatment_recommendation TEXT,
        severity_level VARCHAR(20),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create chat_sessions table
    await client.query(`
      CREATE TABLE IF NOT EXISTS chat_sessions (
        id SERIAL PRIMARY KEY,
        farmer_id INTEGER REFERENCES farmers(id) ON DELETE CASCADE,
        session_id VARCHAR(255) UNIQUE NOT NULL,
        language VARCHAR(10) DEFAULT 'en',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create chat_messages table
    await client.query(`
      CREATE TABLE IF NOT EXISTS chat_messages (
        id SERIAL PRIMARY KEY,
        session_id VARCHAR(255) REFERENCES chat_sessions(session_id) ON DELETE CASCADE,
        message_type VARCHAR(20) NOT NULL CHECK (message_type IN ('user', 'assistant')),
        content TEXT NOT NULL,
        language VARCHAR(10) DEFAULT 'en',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create indexes for better performance
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_soil_data_farmer_id ON soil_data(farmer_id);
      CREATE INDEX IF NOT EXISTS idx_recommendations_farmer_id ON recommendations(farmer_id);
      CREATE INDEX IF NOT EXISTS idx_disease_logs_farmer_id ON disease_logs(farmer_id);
      CREATE INDEX IF NOT EXISTS idx_chat_sessions_farmer_id ON chat_sessions(farmer_id);
      CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id ON chat_messages(session_id);
    `);

    client.release();
    console.log('✅ Database tables initialized successfully');
  } catch (err) {
    console.error('❌ Database initialization failed:', err.message);
    throw err;
  }
};

module.exports = {
  pool,
  testConnection,
  initializeDatabase
};
