const pool = require('../config/db');

const Category = {
  getAll: async () => {
    const result = await pool.query('SELECT * FROM categories ORDER BY category_id ASC');
    return result.rows;
  },
  getById: async (id) => {
    const result = await pool.query('SELECT * FROM categories WHERE category_id = $1', [id]);
    return result.rows[0];
  },
  create: async (name) => {
    const result = await pool.query(
      'INSERT INTO categories (name) VALUES ($1) RETURNING *',
      [name]
    );
    return result.rows[0];
  },
  update: async (id, name) => {
    const result = await pool.query(
      'UPDATE categories SET name = $1 WHERE category_id = $2 RETURNING *',
      [name, id]
    );
    return result.rows[0];
  },
  delete: async (id) => {
    await pool.query('DELETE FROM categories WHERE category_id = $1', [id]);
    return true;
  }
};

module.exports = Category;
