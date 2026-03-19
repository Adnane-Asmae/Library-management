const pool = require('../config/db');

class MemberService {
    // ✅ CREATE - Ajouter un membre
    async addMember(first_name, last_name, email, phone) {
        const res = await pool.query(
            'INSERT INTO members (first_name, last_name, email, phone) VALUES ($1, $2, $3, $4) RETURNING *',
            [first_name, last_name, email, phone]
        );
        return res.rows[0];
    }

    // ✅ READ - Lister tous les membres
    async getAllMembers() {
        const res = await pool.query('SELECT * FROM members ORDER BY member_id ASC');
        return res.rows;
    }

    // ✅ READ - Un membre par ID
    async getMemberById(id) {
        const res = await pool.query('SELECT * FROM members WHERE member_id = $1', [id]);
        return res.rows[0];
    }

    // ✅ UPDATE - Modifier un membre
    async updateMember(id, first_name, last_name, email, phone) {
        const res = await pool.query(
            'UPDATE members SET first_name = $1, last_name = $2, email = $3, phone = $4 WHERE member_id = $5 RETURNING *',
            [first_name, last_name, email, phone, id]
        );
        return res.rows[0];
    }

    // ✅ DELETE - Désactiver ou supprimer un membre
    async deleteMember(id) {
        await pool.query('DELETE FROM members WHERE member_id = $1', [id]);
        return 'Membre supprimé';
    }
}

module.exports = new MemberService();
