const { getQueue } = require('../config/queue');

/**
 * Queue Service
 * Wraps the Bull / mock queue so controllers never touch
 * queue internals directly. Keeps the queue implementation
 * detail confined to config/queue.js and this service.
 */

/**
 * Add a file-processing job to the queue.
 *
 * @param {{ jobId: string, fileId: string, filePath: string, originalName: string }} payload
 * @returns {Promise<{ id: string }>}  The Bull / mock job reference
 */
async function enqueueFileJob(payload) {
  const queue = await getQueue();
  const bullJob = await queue.add(payload);
  return bullJob;
}

/**
 * Retrieve the raw Bull / mock job object for a given queue job ID.
 * Note: this is the Bull-level job ID, not your application-level jobId UUID.
 *
 * @param {string} bullJobId
 * @returns {Promise<object|null>}
 */
async function getQueueJob(bullJobId) {
  const queue = await getQueue();
  return queue.getJob(bullJobId);
}

module.exports = { enqueueFileJob, getQueueJob };
