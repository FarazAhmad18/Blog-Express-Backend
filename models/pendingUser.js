const mongoose = require('mongoose');

const pendingUserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name']
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: [true, 'Please provide a password']
  },
  verificationToken: {
    type: String,
    required: true
  },
  verificationTokenExpiry: {
    type: Date,
    required: true
  },
  createdAt: { 
    type: Date, 
    expires: '24h', // Auto-delete after 24 hours
    default: Date.now 
  }
});

module.exports = mongoose.model('PendingUser', pendingUserSchema);