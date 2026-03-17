const Loan = require('../models/loanModel');

const getLoans = async (req, res) => {
  try {
    const loans = await Loan.getAll();
    res.json(loans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getLoanById = async (req, res) => {
  try {
    const loan = await Loan.getById(req.params.id);
    if (loan) res.json(loan);
    else res.status(404).json({ message: 'Emprunt non trouvé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createLoan = async (req, res) => {
  const { book_id, member_id, loan_date, return_date, status } = req.body;
  try {
    const newLoan = await Loan.create(book_id, member_id, loan_date, return_date, status);
    res.status(201).json(newLoan);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateLoan = async (req, res) => {
  const { book_id, member_id, loan_date, return_date, status } = req.body;
  try {
    const updatedLoan = await Loan.update(req.params.id, book_id, member_id, loan_date, return_date, status);
    if (updatedLoan) res.json(updatedLoan);
    else res.status(404).json({ message: 'Emprunt non trouvé' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteLoan = async (req, res) => {
  try {
    await Loan.delete(req.params.id);
    res.json({ message: 'Emprunt supprimé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getLoans, getLoanById, createLoan, updateLoan, deleteLoan };
