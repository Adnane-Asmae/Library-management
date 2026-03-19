const LoanService = require('../services/LoanService');

const getLoans = async (req, res) => {
  try {
    const loans = await LoanService.getAllLoans();
    res.json(loans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getLoanById = async (req, res) => {
  try {
    const loan = await LoanService.getLoanById(req.params.id);
    if (loan) res.json(loan);
    else res.status(404).json({ message: 'Emprunt non trouvé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createLoan = async (req, res) => {
  const { book_id, member_id, return_date } = req.body;
  try {
    const result = await LoanService.borrowBook(book_id, member_id, return_date);
    if (result.error) {
      return res.status(400).json({ message: result.error });
    }
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateLoan = async (req, res) => {
  try {
    const result = await LoanService.returnBook(req.params.id);
    if (result.error) {
      return res.status(400).json({ message: result.error });
    }
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteLoan = async (req, res) => {
  try {
    const message = await LoanService.deleteLoan(req.params.id);
    res.json({ message });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getLoans, getLoanById, createLoan, updateLoan, deleteLoan };
