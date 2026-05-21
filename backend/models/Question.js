const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  role: {
    type: String,
    required: true
  },
  question: {
    type: String,
    required: true
  },
  options: [String],
  answer: {
    type: String,
    required: true
  },
  skill: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Question', questionSchema);