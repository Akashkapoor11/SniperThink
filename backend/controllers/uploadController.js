const File = require('../models/File');
const Job = require('../models/Job');
const { enqueueFileJob } = require('../services/queueService');

/**
 * POST /api/upload
 * Accepts a single PDF or TXT file, persists it, creates a processing job,
 * and enqueues that job for async background processing.
 */
async function uploadFile(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const userId = req.body.userId || null;

    // Persist file record
    const fileRecord = File.create(req.file.path, req.file.originalname, userId);

    // Create processing job
    const jobRecord = Job.create(fileRecord.id);

    // Enqueue job for background worker
    await enqueueFileJob({
      jobId: jobRecord.id,
      fileId: fileRecord.id,
      filePath: req.file.path,
      originalName: req.file.originalname,
    });

    return res.status(201).json({
      message: 'File uploaded. Processing started.',
      jobId: jobRecord.id,
      fileId: fileRecord.id,
      fileName: req.file.originalname,
    });
  } catch (err) {
    console.error('Upload error:', err);
    return res.status(500).json({ error: 'Upload failed', details: err.message });
  }
}

module.exports = { uploadFile };
