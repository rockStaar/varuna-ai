const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ status: 'OK', message: 'Varuna-AI backend is alive' });
});

module.exports = router;