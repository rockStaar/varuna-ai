// src/db.js
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false, // ✅ Disable SSL for local dev
});

async function initDB() {
  try {
    const client = await pool.connect();
    console.log("✅ Connected to PostgreSQL");
    client.release();
  } catch (err) {
    console.error("❌ DB connection error:", err);
    process.exit(1);
  }
}

module.exports = { pool, initDB };