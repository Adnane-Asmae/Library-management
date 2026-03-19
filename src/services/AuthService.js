const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class AuthService {
    async login(username, password) {
        // 1. Rechercher l'utilisateur
        const res = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
        const user = res.rows[0];

        if (!user) {
            return { error: 'Utilisateur non trouvé ❌' };
        }

        // 2. Vérifier le mot de passe
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return { error: 'Mot de passe incorrect ❌' };
        }

        // 3. Générer le token JWT
        const token = jwt.sign(
            { id: user.user_id, username: user.username, role: user.role },
            process.env.JWT_SECRET || 'secret_key_123',
            { expiresIn: '1h' }
        );

        return { 
            message: 'Connexion réussie ✅',
            token,
            user: { id: user.user_id, username: user.username, role: user.role }
        };
    }

    // Fonction utilitaire pour créer un utilisateur (pour le test initial)
    async register(username, password, role = 'admin') {
        const hashedPassword = await bcrypt.hash(password, 10);
        const res = await pool.query(
            'INSERT INTO users (username, password, role) VALUES ($1, $2, $3) RETURNING user_id, username, role',
            [username, hashedPassword, role]
        );
        return res.rows[0];
    }
}

module.exports = new AuthService();
