const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();

const { uploadFile } = require('../controllers/uploadController');
const { getJobStatus, getJobResults } = require('../controllers/jobController');
const { submitInterest } = require('../controllers/interestController');

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = process.env.UPLOAD_DIR || path.join(__dirname, '..', 'uploads');
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['.pdf', '.txt'];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedTypes.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Only PDF and TXT files are allowed'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE_MB || 10) * 1024 * 1024 },
});

// Routes
router.post('/interest', submitInterest);
router.post('/upload', upload.single('file'), uploadFile);
router.get('/jobs/:jobId', getJobStatus);
router.get('/results/:jobId', getJobResults);

// Error handler for multer
router.use((err, req, res, next) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ error: `File too large. Max size: ${process.env.MAX_FILE_SIZE_MB || 10}MB` });
  }
  if (err.message.includes('Only PDF')) {
    return res.status(400).json({ error: err.message });
  }
  next(err);
});

module.exports = router;
