const AuthService = require('../services/AuthService');

const login = async (req, res) => {
    console.log('--- Nouvelle tentative de connexion ---');
    console.log('Headers:', req.headers['content-type']);
    console.log('Body reçu:', req.body);
    
    // On extrait les identifiants
    const username = req.body.username;
    const password = req.body.password;
    
    if (!username || !password) {
        console.log('❌ ÉCHEC : username ou password manquant');
        return res.status(400).json({ 
            message: 'Identifiants manquants',
            debug: {
                receivedBody: req.body,
                contentType: req.headers['content-type']
            }
        });
    }

    try {
        const result = await AuthService.login(username, password);
        if (result.error) {
            console.log('❌ ÉCHEC AuthService:', result.error);
            return res.status(401).json({ message: result.error });
        }
        console.log('✅ SUCCÈS pour:', username);
        res.json(result);
    } catch (error) {
        console.error('🔥 ERREUR CRITIQUE:', error.message);
        res.status(500).json({ message: error.message });
    }
};

const register = async (req, res) => {
    const { username, password, role } = req.body;
    try {
        const user = await AuthService.register(username, password, role);
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { login, register };
