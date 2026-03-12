require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const routes = require('./routes');
const { getDb } = require('./config/database');
const { getQueue } = require('./config/queue');
const { startWorker } = require('./workers/fileProcessor');

const app = express();
const PORT = process.env.PORT || 5000;
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(__dirname, 'uploads');

// Ensure uploads directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  const { isRedisAvailable } = require('./config/queue');
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    redis: isRedisAvailable() ? 'connected' : 'mock (in-memory)',
    database: 'sqlite (connected)',
  });
});

// API routes
app.use('/api', routes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

async function start() {
  try {
    // Initialize DB (creates tables if not exist)
    getDb();
    console.log('📦 Database initialized (SQLite)');

    // Initialize queue and start worker
    const queue = await getQueue();
    await startWorker(queue);

    app.listen(PORT, () => {
      console.log(`🚀 SniperThink backend running on http://localhost:${PORT}`);
      console.log(`📁 Upload directory: ${UPLOAD_DIR}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
