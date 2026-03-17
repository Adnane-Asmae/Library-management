const pool = require('../config/db');

const Author = {
  getAll: async () => {
    const result = await pool.query('SELECT * FROM authors ORDER BY author_id ASC');
    return result.rows;
  },
  getById: async (id) => {
    const result = await pool.query('SELECT * FROM authors WHERE author_id = $1', [id]);
    return result.rows[0];
  },
  create: async (name, bio) => {
    const result = await pool.query(
      'INSERT INTO authors (name, bio) VALUES ($1, $2) RETURNING *',
      [name, bio]
    );
    return result.rows[0];
  },
  update: async (id, name, bio) => {
    const result = await pool.query(
      'UPDATE authors SET name = $1, bio = $2 WHERE author_id = $3 RETURNING *',
      [name, bio, id]
    );
    return result.rows[0];
  },
  delete: async (id) => {
    await pool.query('DELETE FROM authors WHERE author_id = $1', [id]);
    return true;
  }
};

module.exports = Author;
