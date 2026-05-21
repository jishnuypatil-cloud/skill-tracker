const express = require('express');
const router = express.Router();
const Result = require('../models/Result');

// Submit test and analyze
router.post('/submit', async (req, res) => {
  try {
    const { userId, role, answers, questions } = req.body;

    // Calculate scores per skill
    const skillScores = {};
    const skillTotals = {};

    questions.forEach((q) => {
      if (!skillScores[q.skill]) {
        skillScores[q.skill] = 0;
        skillTotals[q.skill] = 0;
      }
      skillTotals[q.skill]++;
      if (answers[q._id] === q.answer) {
        skillScores[q.skill]++;
      }
    });

    // Convert to percentages
    const skillPercentages = {};
    Object.keys(skillScores).forEach((skill) => {
      skillPercentages[skill] = Math.round((skillScores[skill] / skillTotals[skill]) * 100);
    });

    // Generate recommendations
    const recommendations = [];
    Object.keys(skillPercentages).forEach((skill) => {
      if (skillPercentages[skill] < 50) {
        recommendations.push(`Improve your ${skill} skills - current score is ${skillPercentages[skill]}%`);
      }
    });

    // Total score
    const totalScore = Math.round(
      Object.values(skillPercentages).reduce((a, b) => a + b, 0) / Object.keys(skillPercentages).length
    );

    // Save result
    const result = await Result.create({
      user: userId,
      role,
      scores: skillPercentages,
      totalScore,
      recommendations
    });

    res.status(201).json({ result, skillPercentages, totalScore, recommendations });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get results by user
router.get('/:userId', async (req, res) => {
  try {
    const results = await Result.find({ user: req.params.userId });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;