const AuthorService = require('../services/AuthorService');

const getAuthors = async (req, res) => {
  try {
    const authors = await AuthorService.getAllAuthors();
    res.json(authors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAuthorById = async (req, res) => {
  try {
    const author = await AuthorService.getAuthorById(req.params.id);
    if (author) res.json(author);
    else res.status(404).json({ message: 'Auteur non trouvé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createAuthor = async (req, res) => {
  console.log('--- Tentative de création d\'auteur ---');
  console.log('Body reçu:', req.body);
  
  const { first_name, last_name, birth_date, nationality, bio } = req.body;

  // Validation des champs obligatoires pour éviter l'erreur NULL constraint
  if (!first_name || !last_name) {
    console.log('❌ ÉCHEC : first_name ou last_name manquant');
    return res.status(400).json({ 
      message: 'Données manquantes : first_name et last_name sont obligatoires.',
      received: req.body 
    });
  }

  try {
    const newAuthor = await AuthorService.addAuthor(first_name, last_name, birth_date, nationality, bio);
    console.log('✅ Auteur créé avec succès:', first_name, last_name);
    res.status(201).json(newAuthor);
  } catch (error) {
    console.error('❌ Erreur DB:', error.message);
    res.status(400).json({ message: error.message });
  }
};

const updateAuthor = async (req, res) => {
  const { first_name, last_name, birth_date, nationality, bio } = req.body;
  try {
    const updatedAuthor = await AuthorService.updateAuthor(req.params.id, first_name, last_name, birth_date, nationality, bio);
    if (updatedAuthor) res.json(updatedAuthor);
    else res.status(404).json({ message: 'Auteur non trouvé' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteAuthor = async (req, res) => {
  try {
    const message = await AuthorService.deleteAuthor(req.params.id);
    res.json({ message });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAuthors, getAuthorById, createAuthor, updateAuthor, deleteAuthor };
