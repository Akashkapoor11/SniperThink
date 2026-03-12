const { processFile } = require('../services/fileProcessingService');
const Job = require('../models/Job');

/**
 * File Processor Worker
 * Listens on the Bull / mock queue and delegates actual processing
 * to fileProcessingService. Handles retry logic and failure marking.
 */

/**
 * Queue job handler — called by Bull for each dequeued job.
 * @param {object} job  - Bull job object
 * @param {Function} done - Bull done callback (Bull v3 style)
 */
async function processJob(job, done) {
  const { jobId, fileId, filePath, originalName } = job.data;
  try {
    const result = await processFile(jobId, fileId, filePath, originalName);
    if (done) done(null, result);
  } catch (err) {
    console.error(`❌ Job ${jobId} failed:`, err.message);
    Job.markFailed(jobId);
    if (done) done(err);
    else throw err;
  }
}

/**
 * Start the background worker.
 * Processes one job at a time (concurrency: 1).
 * @param {object} queue - Bull or mock queue instance
 */
async function startWorker(queue) {
  console.log('🔧 File processing worker started');

  // concurrency: 1 — prevents the same job being processed by two workers
  queue.process(1, processJob);

  // Permanent failure handler (after all retries exhausted)
  queue.on('failed', (job, err) => {
    console.error(
      `Job ${job.id} failed after ${job.attemptsMade} attempt(s): ${err.message}`
    );
    const { jobId } = job.data;
    if (job.attemptsMade >= (job.opts?.attempts || 3)) {
      Job.markFailed(jobId);
    }
  });

  queue.on('completed', (job) => {
    console.log(`✅ Bull job ${job.id} completed`);
  });
}

module.exports = { startWorker, processJob };

