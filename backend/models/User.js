const { v4: uuidv4 } = require('uuid');
const { getDb } = require('../config/database');

/**
 * User Model
 * Abstracts all database operations for the users table.
 */
class User {
  /**
   * Create a new user record.
   * @param {string} name
   * @param {string} email
   * @returns {{ id: string, name: string, email: string }}
   */
  static create(name, email) {
    const db = getDb();
    const id = uuidv4();
    db.prepare(
      'INSERT INTO users (id, name, email) VALUES (?, ?, ?)'
    ).run(id, name.trim(), email.trim().toLowerCase());
    return { id, name: name.trim(), email: email.trim().toLowerCase() };
  }

  /**
   * Find a user by ID.
   * @param {string} id
   * @returns {object|undefined}
   */
  static findById(id) {
    const db = getDb();
    return db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  }

  /**
   * Find a user by email.
   * @param {string} email
   * @returns {object|undefined}
   */
  static findByEmail(email) {
    const db = getDb();
    return db.prepare('SELECT * FROM users WHERE email = ?').get(email.toLowerCase());
  }

  /**
   * List all users.
   * @returns {object[]}
   */
  static findAll() {
    const db = getDb();
    return db.prepare('SELECT * FROM users ORDER BY created_at DESC').all();
  }
}

module.exports = User;
