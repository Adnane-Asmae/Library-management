const pool = require('../config/db');

class AuthorService {
    // ✅ CREATE - Ajouter un auteur
    async addAuthor(first_name, last_name, birth_date, nationality, bio) {
        const res = await pool.query(
            'INSERT INTO authors (first_name, last_name, birth_date, nationality, bio) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [first_name, last_name, birth_date, nationality, bio]
        );
        return res.rows[0];
    }

    // ✅ READ - Lister tous les auteurs
    async getAllAuthors() {
        const res = await pool.query('SELECT * FROM authors ORDER BY author_id ASC');
        return res.rows;
    }

    // ✅ READ - Un auteur par ID
    async getAuthorById(id) {
        const res = await pool.query('SELECT * FROM authors WHERE author_id = $1', [id]);
        return res.rows[0];
    }

    // ✅ UPDATE - Modifier un auteur
    async updateAuthor(id, first_name, last_name, birth_date, nationality, bio) {
        const res = await pool.query(
            'UPDATE authors SET first_name = $1, last_name = $2, birth_date = $3, nationality = $4, bio = $5 WHERE author_id = $6 RETURNING *',
            [first_name, last_name, birth_date, nationality, bio, id]
        );
        return res.rows[0];
    }

    // ✅ DELETE - Supprimer un auteur
    async deleteAuthor(id) {
        await pool.query('DELETE FROM authors WHERE author_id = $1', [id]);
        return 'Auteur supprimé';
    }
}

module.exports = new AuthorService();
