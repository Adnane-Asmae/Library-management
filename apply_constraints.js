const pool = require('./src/config/db');

async function applyConstraints() {
  try {
    console.log('--- APPLICATION DES CONTRAINTES D\'UNICITÉ ---');

    // 1. Membres : Email unique
    await pool.query('ALTER TABLE members ADD CONSTRAINT unique_member_email UNIQUE (email)');
    console.log('✅ Contrainte UNIQUE ajoutée sur members(email)');

    // 2. Catégories : Nom unique
    await pool.query('ALTER TABLE categories ADD CONSTRAINT unique_category_name UNIQUE (name)');
    console.log('✅ Contrainte UNIQUE ajoutée sur categories(name)');

    // 3. Auteurs : Prénom + Nom unique
    await pool.query('ALTER TABLE authors ADD CONSTRAINT unique_author_fullname UNIQUE (first_name, last_name)');
    console.log('✅ Contrainte UNIQUE ajoutée sur authors(first_name, last_name)');

    // 4. Livres : Titre + Auteur unique
    await pool.query('ALTER TABLE books ADD CONSTRAINT unique_book_title_author UNIQUE (title, author_id)');
    console.log('✅ Contrainte UNIQUE ajoutée sur books(title, author_id)');

    console.log('--- TOUTES LES CONTRAINTES ONT ÉTÉ APPLIQUÉES ---');
    process.exit(0);
  } catch (err) {
    if (err.code === '42710') {
      console.log('Certaines contraintes existent déjà. ⚠️');
      process.exit(0);
    } else if (err.code === '23505') {
        console.error('ERREUR : Des doublons existent déjà dans votre base. Supprimez-les d\'abord dans pgAdmin avant d\'appliquer les contraintes. ❌');
        process.exit(1);
    } else {
      console.error('Erreur inattendue:', err.message);
      process.exit(1);
    }
  }
}

applyConstraints();
