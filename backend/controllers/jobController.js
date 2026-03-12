const Job = require('../models/Job');
const Result = require('../models/Result');

/**
 * GET /api/jobs/:jobId
 * Returns the current status and progress of a processing job.
 */
function getJobStatus(req, res) {
  try {
    const { jobId } = req.params;
    const job = Job.findById(jobId);

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    return res.json({
      jobId: job.id,
      status: job.status,
      progress: job.progress,
      createdAt: job.created_at,
      updatedAt: job.updated_at,
    });
  } catch (err) {
    console.error('Job status error:', err);
    return res.status(500).json({ error: 'Failed to get job status' });
  }
}

/**
 * GET /api/results/:jobId
 * Returns the processed results for a completed job.
 */
function getJobResults(req, res) {
  try {
    const { jobId } = req.params;
    const job = Job.findById(jobId);

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    if (job.status !== 'completed') {
      return res.json({
        jobId,
        status: job.status,
        progress: job.progress,
        message: `Job is ${job.status}. Results not yet available.`,
      });
    }

    const result = Result.findByJobId(jobId);
    if (!result) {
      return res.status(404).json({ error: 'Results not found' });
    }

    return res.json({
      jobId,
      status: job.status,
      wordCount: result.word_count,
      paragraphCount: result.paragraph_count,
      topKeywords: result.keywords,
    });
  } catch (err) {
    console.error('Results error:', err);
    return res.status(500).json({ error: 'Failed to get results' });
  }
}

module.exports = { getJobStatus, getJobResults };

