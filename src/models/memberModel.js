const pool = require('../config/db');

const Member = {
  getAll: async () => {
    const result = await pool.query('SELECT * FROM members ORDER BY member_id ASC');
    return result.rows;
  },
  getById: async (id) => {
    const result = await pool.query('SELECT * FROM members WHERE member_id = $1', [id]);
    return result.rows[0];
  },
  create: async (first_name, last_name, email, phone) => {
    const result = await pool.query(
      'INSERT INTO members (first_name, last_name, email, phone) VALUES ($1, $2, $3, $4) RETURNING *',
      [first_name, last_name, email, phone]
    );
    return result.rows[0];
  },
  update: async (id, first_name, last_name, email, phone) => {
    const result = await pool.query(
      'UPDATE members SET first_name = $1, last_name = $2, email = $3, phone = $4 WHERE member_id = $5 RETURNING *',
      [first_name, last_name, email, phone, id]
    );
    return result.rows[0];
  },
  delete: async (id) => {
    await pool.query('DELETE FROM members WHERE member_id = $1', [id]);
    return true;
  }
};

module.exports = Member;
