const express = require('express');
const router = express.Router();
const userProfileController = require('../controllers/userProfileController');
const {verifyToken} = require('../middleware/auth'); 

// Create or update profile
router.post('/', verifyToken, userProfileController.createOrUpdateProfile);

// Get your profile
router.get('/me', verifyToken, userProfileController.getMyProfile);

// Get profile by user ID
router.get('/:userId', userProfileController.getProfileByUserId);
module.exports = router;
