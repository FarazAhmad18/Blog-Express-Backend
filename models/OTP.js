const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema({
  email: { type: String, required: true },
  code: { type: String, required: true },
  expiresAt: { type: Date, default: Date.now, expires: '15m' }
});

module.exports = mongoose.model('OTP', otpSchema);