const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { verifyAdmin } = require('../middleware/admin');
const adminController = require('../controllers/adminController');
router.use(verifyToken);
router.use(verifyAdmin);

// Blog Management
router.get('/blogs', adminController.adminGetAllBlogs);
router.delete('/blogs/:id', adminController.adminDeleteBlog);
router.patch('/blogs/:id/status', adminController.adminToggleBlogStatus);
// User Management
router.get('/users', adminController.adminGetAllUsers);
router.delete('/users/:id', adminController.adminDeleteUser);

module.exports = router;