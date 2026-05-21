const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

// Get questions by role
router.get('/:role', async (req, res) => {
  try {
    const questions = await Question.find({ role: req.params.role });
    if (!questions.length) return res.status(404).json({ message: 'No questions found for this role' });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;