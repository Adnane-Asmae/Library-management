const pool = require('../config/db');

class BookService {
    // ✅ CREATE - Ajouter un livre
    async addBook(title, author_id, category, publication_year, description) {
        const res = await pool.query(
            `INSERT INTO books (title, author_id, category, publication_year, description) 
             VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [title, author_id, category, publication_year, description]
        );
        return res.rows[0];
    }

    // ✅ READ - Lister tous les livres avec relations
    async getAllBooks() {
        const res = await pool.query(`
            SELECT b.*,
                   a.first_name, a.last_name
            FROM books b
            LEFT JOIN authors a ON b.author_id = a.author_id
            ORDER BY b.book_id ASC
        `);
        return res.rows;
    }

    // ✅ READ - Un seul livre par ID
    async getBookById(id) {
        const res = await pool.query(`
            SELECT b.*, a.first_name, a.last_name
            FROM books b
            LEFT JOIN authors a ON b.author_id = a.author_id
            WHERE b.book_id = $1
        `, [id]);
        return res.rows[0];
    }

    // ✅ UPDATE - Modifier un livre
    async updateBook(id, title, author_id, category, publication_year, description) {
        const res = await pool.query(
            `UPDATE books 
             SET title = $1, author_id = $2, category = $3, publication_year = $4, description = $5 
             WHERE book_id = $6 RETURNING *`,
            [title, author_id, category, publication_year, description, id]
        );
        return res.rows[0];
    }

    // ✅ DELETE - Supprimer un livre
    async deleteBook(id) {
        await pool.query('DELETE FROM books WHERE book_id = $1', [id]);
        return 'Livre supprimé';
    }
}

module.exports = new BookService();
