const { v4: uuidv4 } = require('uuid');
const { getDb } = require('../config/database');

/**
 * File Model
 * Abstracts all database operations for the files table.
 */
class File {
  /**
   * Create a new file record.
   * @param {string} filePath  - Absolute path on disk
   * @param {string} originalName - Original filename from the client
   * @param {string|null} userId
   * @returns {{ id: string, filePath: string, originalName: string, userId: string|null }}
   */
  static create(filePath, originalName, userId = null) {
    const db = getDb();
    const id = uuidv4();
    db.prepare(
      'INSERT INTO files (id, user_id, file_path, original_name) VALUES (?, ?, ?, ?)'
    ).run(id, userId, filePath, originalName);
    return { id, filePath, originalName, userId };
  }

  /**
   * Find a file record by ID.
   * @param {string} id
   * @returns {object|undefined}
   */
  static findById(id) {
    const db = getDb();
    return db.prepare('SELECT * FROM files WHERE id = ?').get(id);
  }

  /**
   * List all files uploaded by a specific user.
   * @param {string} userId
   * @returns {object[]}
   */
  static findByUserId(userId) {
    const db = getDb();
    return db.prepare('SELECT * FROM files WHERE user_id = ? ORDER BY uploaded_at DESC').all(userId);
  }
}

module.exports = File;
