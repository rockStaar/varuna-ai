const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM datasets ORDER BY uploaded_at DESC');
    res.json({ success: true, datasets: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch datasets' });
  }
});

module.exports = router;