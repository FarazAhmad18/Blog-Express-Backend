// controllers/userProfileController.js
const UserProfile = require('../models/userProfile');

module.exports = {
  // Create or update user profile
  createOrUpdateProfile: async (req, res) => {
    try {
      const profileData = {
        user: req.user.id,
        ...req.body,
      };

      const profile = await UserProfile.findOneAndUpdate(
        { user: req.user.id },
        profileData,
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );

      res.status(200).json({ success: true, message: 'Profile saved', profile });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  },

  // Get current user's profile
  getMyProfile: async (req, res) => {
    try {
      const profile = await UserProfile.findOne({ user: req.user.id }).populate('user', 'name email');
      if (!profile) return res.status(404).json({ success: false, message: 'Profile not found' });

      res.status(200).json({ success: true, profile });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Server error' });
    }
  },

  // Get profile by user ID (for search or admin)
  getProfileByUserId: async (req, res) => {
    try {
      const profile = await UserProfile.findOne({ user: req.params.userId }).populate('user', 'name email');
      if (!profile) return res.status(404).json({ success: false, message: 'Profile not found' });

      res.status(200).json({ success: true, profile });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Server error' });
    }
  },
  
};
