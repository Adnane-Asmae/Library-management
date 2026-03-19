const express = require("express");
const dotenv = require("dotenv");
const pool = require("./config/db");
const path = require('path');

// Import des routes
const bookRoutes = require('./routes/bookRoutes');
const authorRoutes = require('./routes/authorRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const memberRoutes = require('./routes/memberRoutes');
const loanRoutes = require('./routes/loanRoutes');
const authRoutes = require('./routes/authRoutes');
const { login } = require('./controllers/authController');
const statsService = require('./services/StatsService');

// Charger les variables d'environnement
dotenv.config();

const app = express();

// 1. MIDDLEWARES DE BASE (AVANT TOUTE ROUTE)
app.use(express.json()); // Pour lire le JSON
app.use(express.urlencoded({ extended: true })); // Pour lire les formulaires

// 2. LOGGER DE DÉBOGAGE
app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.url}`);
  if (req.method === 'POST' || req.method === 'PUT') {
    console.log(`Body:`, req.body);
  }
  next();
});

// 3. ROUTES API
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/login.html'));
});

app.post('/login', login);

app.get('/api/stats', async (req, res) => {
  try {
    const stats = await statsService.getDashboardStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.use('/books', bookRoutes);
app.use('/authors', authorRoutes);
app.use('/categories', categoryRoutes);
app.use('/members', memberRoutes);
app.use('/loans', loanRoutes);
app.use('/auth', authRoutes);

// 4. FICHIERS STATIQUES (EN DERNIER)
app.use(express.static(path.join(__dirname, '../public')));

// Tester la connexion à la base de données
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Erreur de connexion à PostgreSQL:', err);
  } else {
    console.log('PostgreSQL connecté:', res.rows[0]);
  }
});

// Démarrage du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
