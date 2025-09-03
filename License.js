const mongoose = require('mongoose');

const LicenseSchema = new mongoose.Schema({
  holder: String,
  licenseNumber: String,
  issuedAt: Date,
  expiresAt: Date,
  status: { type: String, enum: ['active', 'expired', 'renewed'], default: 'active' },
  history: [{ action: String, date: Date, notes: String }],
});

module.exports = mongoose.model('License', LicenseSchema);