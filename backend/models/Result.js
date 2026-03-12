const { v4: uuidv4 } = require('uuid');
const { getDb } = require('../config/database');

/**
 * Result Model
 * Abstracts all database operations for the results table.
 */
class Result {
  /**
   * Save processed file results to the database.
   * @param {string} jobId
   * @param {number} wordCount
   * @param {number} paragraphCount
   * @param {string[]} keywords
   * @returns {{ id: string, jobId: string, wordCount: number, paragraphCount: number, keywords: string[] }}
   */
  static create(jobId, wordCount, paragraphCount, keywords) {
    const db = getDb();
    const id = uuidv4();
    db.prepare(
      'INSERT INTO results (id, job_id, word_count, paragraph_count, keywords) VALUES (?, ?, ?, ?, ?)'
    ).run(id, jobId, wordCount, paragraphCount, JSON.stringify(keywords));
    return { id, jobId, wordCount, paragraphCount, keywords };
  }

  /**
   * Find a result by the associated job ID.
   * @param {string} jobId
   * @returns {object|undefined}
   */
  static findByJobId(jobId) {
    const db = getDb();
    const row = db.prepare('SELECT * FROM results WHERE job_id = ?').get(jobId);
    if (!row) return undefined;
    return {
      ...row,
      keywords: JSON.parse(row.keywords || '[]'),
    };
  }
}

module.exports = Result;
