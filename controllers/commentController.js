const Comment = require('../models/Comment');

const commentController = {
  addComment: async (req, res) => {
    try {
      const comment = await Comment.create({
        text: req.body.text,
        user: req.user.id,
        blog: req.params.id
      });

      const populatedComment = await Comment.findById(comment._id)
        .populate('user', 'name avatar');
      
      res.status(201).json({ 
        success: true, 
        message: 'Comment added',
        comment: populatedComment 
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to add comment' 
      });
    }
  },

  getComments: async (req, res) => {
    try {
      const comments = await Comment.find({ blog: req.params.id })
        .populate('user', 'name avatar')
        .sort('-createdAt');
      
      res.status(200).json({ 
        success: true, 
        comments 
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch comments' 
      });
    }
  },

  deleteComment: async (req, res) => {
    try {
      const comment = await Comment.findOneAndDelete({
        _id: req.params.id,
        user: req.user.id
      });

      if (!comment) {
        return res.status(404).json({ 
          success: false, 
          message: 'Comment not found or unauthorized' 
        });
      }

      res.status(200).json({ 
        success: true, 
        message: 'Comment deleted' 
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to delete comment' 
      });
    }
  }
};

module.exports = commentController;