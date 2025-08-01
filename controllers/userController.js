const User = require('../models/User');

exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    res.status(200).json({ 
      success: true, 
      user 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch user' 
    });
  }
};

exports.updateUser = async (req, res) => {
  try {
    if (req.params.id !== req.user.id) {
      return res.status(403).json({ 
        success: false, 
        message: 'Forbidden' 
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    ).select('-password');

    res.status(200).json({ 
      success: true, 
      message: 'Profile updated',
      user 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update profile' 
    });
  }
};