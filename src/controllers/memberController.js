const Member = require('../models/memberModel');

const getMembers = async (req, res) => {
  try {
    const members = await Member.getAll();
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMemberById = async (req, res) => {
  try {
    const member = await Member.getById(req.params.id);
    if (member) res.json(member);
    else res.status(404).json({ message: 'Membre non trouvé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createMember = async (req, res) => {
  const { first_name, last_name, email, phone } = req.body;
  try {
    const newMember = await Member.create(first_name, last_name, email, phone);
    res.status(201).json(newMember);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateMember = async (req, res) => {
  const { first_name, last_name, email, phone } = req.body;
  try {
    const updatedMember = await Member.update(req.params.id, first_name, last_name, email, phone);
    if (updatedMember) res.json(updatedMember);
    else res.status(404).json({ message: 'Membre non trouvé' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteMember = async (req, res) => {
  try {
    await Member.delete(req.params.id);
    res.json({ message: 'Membre supprimé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMembers, getMemberById, createMember, updateMember, deleteMember };
