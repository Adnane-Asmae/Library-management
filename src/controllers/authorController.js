const Author = require('../models/authorModel');

const getAuthors = async (req, res) => {
  try {
    const authors = await Author.getAll();
    res.json(authors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAuthorById = async (req, res) => {
  try {
    const author = await Author.getById(req.params.id);
    if (author) res.json(author);
    else res.status(404).json({ message: 'Auteur non trouvé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createAuthor = async (req, res) => {
  const { name, bio } = req.body;
  try {
    const newAuthor = await Author.create(name, bio);
    res.status(201).json(newAuthor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateAuthor = async (req, res) => {
  const { name, bio } = req.body;
  try {
    const updatedAuthor = await Author.update(req.params.id, name, bio);
    if (updatedAuthor) res.json(updatedAuthor);
    else res.status(404).json({ message: 'Auteur non trouvé' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteAuthor = async (req, res) => {
  try {
    await Author.delete(req.params.id);
    res.json({ message: 'Auteur supprimé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAuthors, getAuthorById, createAuthor, updateAuthor, deleteAuthor };
