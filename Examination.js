const mongoose = require('mongoose');

const ExaminationSchema = new mongoose.Schema({
  candidate: String,
  type: { type: String, enum: ['theoretical', 'oral', 'practical', 'english'] },
  scheduledAt: Date,
  examiner: String,
  result: String,
  feedback: String,
});

module.exports = mongoose.model('Examination', ExaminationSchema);