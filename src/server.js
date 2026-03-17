const express = require("express");
const dotenv = require("dotenv");
const pool = require("./config/db");

// Import des routes
const bookRoutes = require('./routes/bookRoutes');
const authorRoutes = require('./routes/authorRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const memberRoutes = require('./routes/memberRoutes');
const loanRoutes = require('./routes/loanRoutes');

// Charger les variables d'environnement
dotenv.config();

const app = express();

// Middleware pour JSON
app.use(express.json());

// Routes
app.use('/books', bookRoutes);
app.use('/authors', authorRoutes);
app.use('/categories', categoryRoutes);
app.use('/members', memberRoutes);
app.use('/loans', loanRoutes);

// Tester la connexion à la base de données
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Erreur de connexion à PostgreSQL:', err);
  } else {
    console.log('PostgreSQL connecté:', res.rows[0]);
  }
});

// Route test
app.get("/", (req, res) => {
  res.send("Library API is running");
});

// Démarrage du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
