const Blog = require('../models/Blog');
const mongoose = require('mongoose');

const blogController = {
  getAllBlogs: async (req, res) => {
    try {
      const blogs = await Blog.find({ status: 'published' })
        .populate('author', 'name avatar')
        .sort('-createdAt');
      
      res.status(200).json({ 
        success: true, 
        blogs 
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch blogs' 
      });
    }
  },

  getBlogById: async (req, res) => {
    try {
      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ 
          success: false, 
          message: 'Invalid blog ID' 
        });
      }

      const blog = await Blog.findById(req.params.id)
        .populate('author', 'name avatar')
        .populate({
          path: 'comments',
          populate: { path: 'user', select: 'name avatar' }
        });

      if (!blog) {
        return res.status(404).json({ 
          success: false, 
          message: 'Blog not found' 
        });
      }

      res.status(200).json({ 
        success: true, 
        blog 
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch blog' 
      });
    }
  },

 createBlog: async (req, res) => {
  try {
    const { title, content, category } = req.body;
    const wordCount = content.split(/\s+/).length;
    const readTime = Math.ceil(wordCount / 200);

    // 🔸 Count published blogs by user
    const publishedCount = await Blog.countDocuments({
      author: req.user.id,
      status: 'published',
    });

    const status = publishedCount < 3 ? 'draft' : 'published';

    const blog = await Blog.create({
      title,
      content,
      category,
      readTime,
      author: req.user.id,
      status, // ← Based on count
    });

    res.status(201).json({ 
      success: true, 
      message: 'Blog created successfully',
      blog 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to create blog' 
    });
  }
},

  updateBlog: async (req, res) => {
    try {
      const blog = await Blog.findOneAndUpdate(
        { _id: req.params.id, author: req.user.id },
        req.body,
        { new: true }
      );

      if (!blog) {
        return res.status(404).json({ 
          success: false, 
          message: 'Blog not found or unauthorized' 
        });
      }

      res.status(200).json({ 
        success: true, 
        message: 'Blog updated',
        blog 
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to update blog' 
      });
    }
  },

  deleteBlog: async (req, res) => {
    try {
      const blog = await Blog.findOneAndDelete({ 
        _id: req.params.id, 
        author: req.user.id 
      });

      if (!blog) {
        return res.status(404).json({ 
          success: false, 
          message: 'Blog not found or unauthorized' 
        });
      }

      res.status(200).json({ 
        success: true, 
        message: 'Blog deleted' 
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to delete blog' 
      });
    }
  },

  getUserBlogs: async (req, res) => {
    try {
      const blogs = await Blog.find({ author: req.params.userId })
        .sort('-createdAt');
      
      res.status(200).json({ 
        success: true, 
        blogs 
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to fetch user blogs' 
      });
    }
  }
};

module.exports = blogController;