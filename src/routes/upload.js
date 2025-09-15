const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();
const { pool } = require('../db');
const { mapToInternalSchema } = require('../schema/internalSchema');
const { tagMetadata } = require('../schema/tagMetadata');

// ✅ Import parser modules
const { parseCSV } = require('../parsers/parseCSV');
const { parseJSON } = require('../parsers/parseJSON');
const { parseXML } = require('../parsers/parseXML');

const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

router.post('/', upload.single('file'), async (req, res) => {
  try {
    console.log("Upload received:", req.body, req.file);

    const file = req.file;
    const { type, name, metadata } = req.body;

    if (!file) {
      console.error("❌ No file received");
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Safely parse metadata
    let parsedMeta = {};
    try {
      parsedMeta = metadata ? JSON.parse(metadata) : {};
    } catch (err) {
      console.error("❌ Metadata JSON parse error:", err.message);
      return res.status(400).json({ error: "Invalid metadata format" });
    }

    // ✅ Tag metadata using domain standards
    const taggedMeta = tagMetadata(parsedMeta, type);

    // Insert metadata into datasets table
    const q = `INSERT INTO datasets (name, type, filename, metadata) VALUES ($1,$2,$3,$4) RETURNING *`;
    const values = [name || file.originalname, type || 'unknown', file.filename, taggedMeta];

    let result;
    try {
      console.log("📥 Inserting into DB:", values);
      result = await pool.query(q, values);
      console.log("✅ DB insert result:", result.rows);
    } catch (err) {
      console.error("❌ DB insert error:", err.message);
      return res.status(500).json({ error: "Database insert failed" });
    }

    // ✅ Format-aware parsing
    const fileType = file.mimetype;
    const filePath = path.join(uploadDir, file.filename);
    let parsedRows = [];

    try {
      switch (fileType) {
        case 'application/json':
          parsedRows = await parseJSON(filePath);
          break;
        case 'application/xml':
        case 'text/xml':
          parsedRows = await parseXML(filePath);
          break;
        case 'text/csv':
        case 'application/vnd.ms-excel':
          parsedRows = await parseCSV(filePath);
          break;
        default:
          throw new Error(`Unsupported file type: ${fileType}`);
      }
    } catch (err) {
      console.error("❌ File parsing error:", err.message);
      return res.status(400).json({ error: "Unsupported or malformed file" });
    }

    // ✅ Map to internal schema
    const unifiedData = parsedRows.map((row) => {
      try {
        return mapToInternalSchema(row, type, name);
      } catch (err) {
        console.error("⚠️ Row mapping error:", err.message);
        return null;
      }
    }).filter(Boolean);

    // Emit socket event (optional)
    const io = req.app.locals.io;
    if (io) io.emit('dataset_uploaded', result.rows);

    res.json({
      success: true,
      dataset: result.rows,
      unifiedData
    });
  } catch (err) {
    console.error("❌ Upload route error:", err.message);
    res.status(500).json({ error: 'Upload failed' });
  }
});

module.exports = router;