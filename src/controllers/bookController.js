const Book = require('../models/bookModel');

// @desc    Récupérer tous les livres
// @route   GET /books
const getBooks = async (req, res) => {
  try {
    const books = await Book.getAll();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Récupérer un livre par son ID
// @route   GET /books/:id
const getBookById = async (req, res) => {
  try {
    const book = await Book.getById(req.params.id);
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
  const { title, author_id, published_year, isbn, category_id } = req.body;
  try {
    const newBook = await Book.create(title, author_id, published_year, isbn, category_id);
    res.status(201).json(newBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Mettre à jour un livre
// @route   PUT /books/:id
const updateBook = async (req, res) => {
  const { title, author_id, published_year, isbn, category_id } = req.body;
  try {
    const updatedBook = await Book.update(req.params.id, title, author_id, published_year, isbn, category_id);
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
    await Book.delete(req.params.id);
    res.json({ message: 'Livre supprimé' });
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
