const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const commentController = require('../controllers/commentController');
router.get('/blogs/:id/comments', commentController.getComments);
router.post('/blogs/:id/comments', verifyToken, commentController.addComment);
router.delete('/:id', verifyToken, commentController.deleteComment);

module.exports = router;