const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  applicantName: String,
  type: { type: String, enum: ['issuance', 'renewal', 'validation', 'extension'] },
  documents: [String], // file URLs
  status: { type: String, enum: ['pending', 'approved', 'rejected', 'completed'], default: 'pending' },
  checklist: [{ item: String, checked: Boolean }],
  submittedAt: Date,
  verifiedAt: Date,
  notes: String,
});

module.exports = mongoose.model('Application', ApplicationSchema);