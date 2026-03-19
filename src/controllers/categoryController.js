const CategoryService = require('../services/CategoryService');

const getCategories = async (req, res) => {
  try {
    const categories = await CategoryService.getAllCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCategoryById = async (req, res) => {
  try {
    const category = await CategoryService.getCategoryById(req.params.id);
    if (category) res.json(category);
    else res.status(404).json({ message: 'Catégorie non trouvée' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createCategory = async (req, res) => {
  const { name, description } = req.body;
  try {
    const newCategory = await CategoryService.addCategory(name, description);
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateCategory = async (req, res) => {
  const { name, description } = req.body;
  try {
    const updatedCategory = await CategoryService.updateCategory(req.params.id, name, description);
    if (updatedCategory) res.json(updatedCategory);
    else res.status(404).json({ message: 'Catégorie non trouvée' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const message = await CategoryService.deleteCategory(req.params.id);
    res.json({ message });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCategories, getCategoryById, createCategory, updateCategory, deleteCategory };
