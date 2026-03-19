const pool = require('../config/db');

class StatsService {
    async getDashboardStats() {
        try {
            console.log('--- Fetching Dashboard Stats ---');
            // 1. Comptages globaux
            const booksCount = await pool.query('SELECT COUNT(*) FROM books');
            const membersCount = await pool.query('SELECT COUNT(*) FROM members');
            const activeLoansCount = await pool.query("SELECT COUNT(*) FROM loans WHERE is_returned = FALSE");
            const overdueCount = await pool.query("SELECT COUNT(*) FROM loans WHERE is_returned = FALSE AND return_date < CURRENT_TIMESTAMP");

            console.log(`Counts: Books=${booksCount.rows[0].count}, Members=${membersCount.rows[0].count}, ActiveLoans=${activeLoansCount.rows[0].count}`);

            // 2. Livres par catégorie (pour le Bar Chart)
            const categoryStats = await pool.query(`
                SELECT category as label, COUNT(*) as count 
                FROM books 
                WHERE category IS NOT NULL 
                GROUP BY category 
                ORDER BY count DESC
                LIMIT 6
            `);

            // 3. Tendances d'emprunt (pour le Line Chart - 6 derniers mois)
            const loanTrends = await pool.query(`
                SELECT 
                    to_char(loan_date, 'Mon') as month,
                    COUNT(*) as count,
                    EXTRACT(MONTH FROM loan_date) as month_num
                FROM loans
                WHERE loan_date IS NOT NULL
                GROUP BY month, month_num
                ORDER BY month_num
            `);

            return {
                totalBooks: parseInt(booksCount.rows[0].count),
                totalMembers: parseInt(membersCount.rows[0].count),
                activeLoans: parseInt(activeLoansCount.rows[0].count),
                overdueLoans: parseInt(overdueCount.rows[0].count),
                categories: categoryStats.rows,
                trends: loanTrends.rows
            };
        } catch (error) {
            console.error('Erreur StatsService:', error);
            throw error;
        }
    }
}

module.exports = new StatsService();
