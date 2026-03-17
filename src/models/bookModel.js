const pool = require('../config/db');

const Book = {
  // Récupérer tous les livres avec les noms des auteurs et catégories
  getAll: async () => {
    const result = await pool.query(`
      SELECT b.*, a.name AS author_name, c.name AS category_name 
      FROM books b 
      LEFT JOIN authors a ON b.author_id = a.author_id 
      LEFT JOIN categories c ON b.category_id = c.category_id
      ORDER BY b.book_id ASC
    `);
    return result.rows;
  },

  getById: async (id) => {
    const result = await pool.query(`
      SELECT b.*, a.name AS author_name, c.name AS category_name 
      FROM books b 
      LEFT JOIN authors a ON b.author_id = a.author_id 
      LEFT JOIN categories c ON b.category_id = c.category_id
      WHERE b.book_id = $1
    `, [id]);
    return result.rows[0];
  },

  create: async (title, author_id, published_year, isbn, category_id) => {
    const result = await pool.query(
      'INSERT INTO books (title, author_id, published_year, isbn, category_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, author_id, published_year, isbn, category_id]
    );
    return result.rows[0];
  },

  update: async (id, title, author_id, published_year, isbn, category_id) => {
    const result = await pool.query(
      'UPDATE books SET title = $1, author_id = $2, published_year = $3, isbn = $4, category_id = $5 WHERE book_id = $6 RETURNING *',
      [title, author_id, published_year, isbn, category_id, id]
    );
    return result.rows[0];
  },

  delete: async (id) => {
    await pool.query('DELETE FROM books WHERE book_id = $1', [id]);
    return true;
  }
};

module.exports = Book;
