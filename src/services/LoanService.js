const pool = require('../config/db');

class LoanService {
    // ✅ CREATE - Emprunter un livre (logique métier)
    async borrowBook(book_id, member_id, return_date) {
        // 1. Vérifier si le livre est disponible dans la table books
        const bookCheck = await pool.query(
            'SELECT available FROM books WHERE book_id = $1',
            [book_id]
        );

        if (bookCheck.rows.length === 0) {
            return { error: 'Livre non trouvé ❌' };
        }

        if (!bookCheck.rows[0].available) {
            return { error: 'Livre déjà emprunté ❌' };
        }

        // 2. Créer l'emprunt dans la table loans
        const loanRes = await pool.query(
            `INSERT INTO loans (book_id, member_id, loan_date, return_date, is_returned) 
             VALUES ($1, $2, CURRENT_TIMESTAMP, $3, FALSE) RETURNING *`,
            [book_id, member_id, return_date]
        );

        // 3. Mettre à jour la disponibilité du livre
        await pool.query(
            'UPDATE books SET available = FALSE WHERE book_id = $1',
            [book_id]
        );

        return { message: 'Livre emprunté ✅', loan: loanRes.rows[0] };
    }

    // ✅ UPDATE - Retourner un livre
    async returnBook(loan_id) {
        // 1. Récupérer les infos de l'emprunt pour avoir le book_id
        const loanCheck = await pool.query(
            'SELECT book_id, is_returned FROM loans WHERE loan_id = $1',
            [loan_id]
        );

        if (loanCheck.rows.length === 0) {
            return { error: 'Emprunt non trouvé ❌' };
        }

        if (loanCheck.rows[0].is_returned) {
            return { error: 'Livre déjà retourné ❌' };
        }

        const book_id = loanCheck.rows[0].book_id;

        // 2. Mettre à jour le statut de l'emprunt
        await pool.query(
            `UPDATE loans 
             SET is_returned = TRUE, return_date = CURRENT_TIMESTAMP 
             WHERE loan_id = $1`,
            [loan_id]
        );

        // 3. Rendre le livre à nouveau disponible
        await pool.query(
            'UPDATE books SET available = TRUE WHERE book_id = $1',
            [book_id]
        );

        return { message: 'Livre retourné ✅' };
    }

    // ✅ READ - Lister tous les emprunts
    async getAllLoans() {
        const res = await pool.query(`
            SELECT l.*, b.title AS book_title, m.first_name, m.last_name 
            FROM loans l
            JOIN books b ON l.book_id = b.book_id
            JOIN members m ON l.member_id = m.member_id
            ORDER BY l.loan_id DESC
        `);
        return res.rows;
    }

    async getLoanById(id) {
        const res = await pool.query('SELECT * FROM loans WHERE loan_id = $1', [id]);
        return res.rows[0];
    }

    async deleteLoan(id) {
        await pool.query('DELETE FROM loans WHERE loan_id = $1', [id]);
        return 'Emprunt supprimé';
    }
}

module.exports = new LoanService();
