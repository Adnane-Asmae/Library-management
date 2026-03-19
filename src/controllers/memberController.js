const MemberService = require('../services/MemberService');

const getMembers = async (req, res) => {
  try {
    const members = await MemberService.getAllMembers();
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMemberById = async (req, res) => {
  try {
    const member = await MemberService.getMemberById(req.params.id);
    if (member) res.json(member);
    else res.status(404).json({ message: 'Membre non trouvé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createMember = async (req, res) => {
  const { first_name, last_name, email, phone } = req.body;
  try {
    const newMember = await MemberService.addMember(first_name, last_name, email, phone);
    res.status(201).json(newMember);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateMember = async (req, res) => {
  const { first_name, last_name, email, phone } = req.body;
  try {
    const updatedMember = await MemberService.updateMember(req.params.id, first_name, last_name, email, phone);
    if (updatedMember) res.json(updatedMember);
    else res.status(404).json({ message: 'Membre non trouvé' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteMember = async (req, res) => {
  try {
    const message = await MemberService.deleteMember(req.params.id);
    res.json({ message });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMembers, getMemberById, createMember, updateMember, deleteMember };
