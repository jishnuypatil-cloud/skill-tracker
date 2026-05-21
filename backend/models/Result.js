const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  role: {
    type: String,
    required: true
  },
  scores: {
    type: Map,
    of: Number
  },
  totalScore: {
    type: Number
  },
  recommendations: [String]
}, { timestamps: true });

module.exports = mongoose.model('Result', resultSchema);