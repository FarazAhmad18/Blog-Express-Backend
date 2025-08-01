const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const blogController = require('../controllers/blogController');
// Public routes
router.get('/', blogController.getAllBlogs);
router.get('/:id', blogController.getBlogById);
// Protected routes
router.post('/', verifyToken, blogController.createBlog);
router.put('/:id', verifyToken, blogController.updateBlog);
router.delete('/:id', verifyToken, blogController.deleteBlog);
router.get('/user/:userId', verifyToken, blogController.getUserBlogs);

module.exports = router;