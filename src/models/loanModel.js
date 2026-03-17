const pool = require('../config/db');

const Loan = {
  getAll: async () => {
    const result = await pool.query(`
      SELECT l.*, b.title as book_title, m.first_name, m.last_name 
      FROM loans l
      JOIN books b ON l.book_id = b.book_id
      JOIN members m ON l.member_id = m.member_id
      ORDER BY l.loan_id ASC
    `);
    return result.rows;
  },
  getById: async (id) => {
    const result = await pool.query('SELECT * FROM loans WHERE loan_id = $1', [id]);
    return result.rows[0];
  },
  create: async (book_id, member_id, loan_date, return_date, status) => {
    const result = await pool.query(
      'INSERT INTO loans (book_id, member_id, loan_date, return_date, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [book_id, member_id, loan_date, return_date, status]
    );
    return result.rows[0];
  },
  update: async (id, book_id, member_id, loan_date, return_date, status) => {
    const result = await pool.query(
      'UPDATE loans SET book_id = $1, member_id = $2, loan_date = $3, return_date = $4, status = $5 WHERE loan_id = $6 RETURNING *',
      [book_id, member_id, loan_date, return_date, status, id]
    );
    return result.rows[0];
  },
  delete: async (id) => {
    await pool.query('DELETE FROM loans WHERE loan_id = $1', [id]);
    return true;
  }
};

module.exports = Loan;
