const { v4: uuidv4 } = require('uuid');
const { getDb } = require('../config/database');

/**
 * Job Model
 * Abstracts all database operations for the jobs table.
 * Job states: 'pending' → 'processing' → 'completed' | 'failed'
 */
class Job {
  /**
   * Create a new job record with 'pending' status.
   * @param {string} fileId
   * @returns {{ id: string, fileId: string, status: string, progress: number }}
   */
  static create(fileId) {
    const db = getDb();
    const id = uuidv4();
    db.prepare(
      'INSERT INTO jobs (id, file_id, status, progress) VALUES (?, ?, ?, ?)'
    ).run(id, fileId, 'pending', 0);
    return { id, fileId, status: 'pending', progress: 0 };
  }

  /**
   * Find a job by ID.
   * @param {string} id
   * @returns {object|undefined}
   */
  static findById(id) {
    const db = getDb();
    return db.prepare('SELECT * FROM jobs WHERE id = ?').get(id);
  }

  /**
   * Update the status and progress of a job.
   * @param {string} id
   * @param {string} status  - 'pending' | 'processing' | 'completed' | 'failed'
   * @param {number} progress - 0–100
   */
  static updateStatus(id, status, progress) {
    const db = getDb();
    db.prepare(
      'UPDATE jobs SET status = ?, progress = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    ).run(status, progress, id);
  }

  /**
   * Mark a job as failed.
   * @param {string} id
   */
  static markFailed(id) {
    Job.updateStatus(id, 'failed', 0);
  }

  /**
   * Find all jobs for a given file.
   * @param {string} fileId
   * @returns {object[]}
   */
  static findByFileId(fileId) {
    const db = getDb();
    return db.prepare('SELECT * FROM jobs WHERE file_id = ? ORDER BY created_at DESC').all(fileId);
  }
}

module.exports = Job;
