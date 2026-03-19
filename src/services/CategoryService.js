const pool = require('../config/db');

class CategoryService {
    // ✅ CREATE - Ajouter une catégorie
    async addCategory(name, description) {
        const res = await pool.query(
            'INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *',
            [name, description]
        );
        return res.rows[0];
    }

    // ✅ READ - Lister toutes les catégories
    async getAllCategories() {
        const res = await pool.query('SELECT * FROM categories ORDER BY category_id ASC');
        return res.rows;
    }

    // ✅ READ - Une catégorie par ID
    async getCategoryById(id) {
        const res = await pool.query('SELECT * FROM categories WHERE category_id = $1', [id]);
        return res.rows[0];
    }

    // ✅ UPDATE - Modifier une catégorie
    async updateCategory(id, name, description) {
        const res = await pool.query(
            'UPDATE categories SET name = $1, description = $2 WHERE category_id = $3 RETURNING *',
            [name, description, id]
        );
        return res.rows[0];
    }

    // ✅ DELETE - Supprimer une catégorie
    async deleteCategory(id) {
        await pool.query('DELETE FROM categories WHERE category_id = $1', [id]);
        return 'Catégorie supprimée';
    }
}

module.exports = new CategoryService();
