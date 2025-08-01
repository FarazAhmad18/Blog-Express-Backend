const mongoose = require('mongoose');

const userProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  about: {
    type: String,
    maxlength: 1000
  },
  location: String,
  profilePicture: String, 
  skills: [String],
  
}, { timestamps: true });

module.exports = mongoose.model('UserProfile', userProfileSchema);
