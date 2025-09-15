require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { initDB } = require('./db');

const healthRoute = require('./routes/health');
const uploadRoute = require('./routes/upload'); // ✅ CSV ingestion route
const datasetsRoute = require('./routes/datasets'); // optional

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Route bindings
app.use('/health', healthRoute);
app.use('/api/upload', uploadRoute); // main route for CSV ingestion
app.use('/api/datasets', datasetsRoute); // optional for fetching metadata

// ✅ Socket setup (optional for real-time updates)
const server = http.createServer(app);
const io = require('socket.io')(server, { cors: { origin: '*' } });
app.locals.io = io;

const PORT = process.env.PORT || 5000;

// ✅ Start server after DB is ready
initDB()
  .then(() => {
    server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error("❌ DB init error", err);
    process.exit(1);
  });