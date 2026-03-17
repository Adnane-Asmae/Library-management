const { Pool } = require("pg");
require("dotenv").config();

// Configuration de la connexion à PostgreSQL via un Pool
const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
});

// Événement de connexion réussie
pool.on('connect', () => {
  console.log('Connecté à la base de données PostgreSQL');
});

// Événement d'erreur de connexion
pool.on('error', (err) => {
  console.error('Erreur inattendue sur le client PostgreSQL', err);
  process.exit(-1);
});

module.exports = pool;
