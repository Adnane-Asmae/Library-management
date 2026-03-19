const BookService = require('../services/BookService');

// @desc    Récupérer tous les livres
// @route   GET /books
const getBooks = async (req, res) => {
  try {
    const books = await BookService.getAllBooks();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Récupérer un livre par son ID
// @route   GET /books/:id
const getBookById = async (req, res) => {
  try {
    const book = await BookService.getBookById(req.params.id);
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: 'Livre non trouvé' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Créer un livre
// @route   POST /books
const createBook = async (req, res) => {
  console.log('--- Tentative de création de livre ---');
  console.log('Body reçu:', req.body);
  
  const { title, author_id, category, publication_year, description } = req.body;

  // Validation simple des champs obligatoires
  if (!title || !author_id) {
    console.log('❌ ÉCHEC : title ou author_id manquant');
    return res.status(400).json({ 
      message: 'Données manquantes : le titre et l\'ID de l\'auteur sont obligatoires.',
      received: req.body // On renvoie ce qu'on a reçu pour aider à déboguer
    });
  }

  try {
    const newBook = await BookService.addBook(title, author_id, category, publication_year, description);
    console.log('✅ Livre créé avec succès:', title);
    res.status(201).json(newBook);
  } catch (error) {
    console.error('❌ Erreur DB:', error.message);
    // Si l'erreur vient d'une clé étrangère (auteur inexistant)
    if (error.code === '23503') {
      return res.status(400).json({ message: 'L\'auteur spécifié n\'existe pas.' });
    }
    res.status(400).json({ message: error.message });
  }
};

// @desc    Mettre à jour un livre
// @route   PUT /books/:id
const updateBook = async (req, res) => {
  const { title, author_id, category, publication_year, description } = req.body;
  try {
    const updatedBook = await BookService.updateBook(req.params.id, title, author_id, category, publication_year, description);
    if (updatedBook) {
      res.json(updatedBook);
    } else {
      res.status(404).json({ message: 'Livre non trouvé' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Supprimer un livre
// @route   DELETE /books/:id
const deleteBook = async (req, res) => {
  try {
    const message = await BookService.deleteBook(req.params.id);
    res.json({ message });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};
