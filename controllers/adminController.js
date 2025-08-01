const Blog = require('../models/Blog');
const User = require('../models/User');

exports.adminGetAllBlogs = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    
    const blogs = await Blog.find(filter)
     .populate('author', 'name email') 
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
};

exports.adminToggleBlogStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    if (!['draft', 'published'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    //Update status
    const blog = await Blog.findByIdAndUpdate(id, { status }, { new: true })
  .populate('author', 'name email');
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    //Send success response
    res.status(200).json({ message: 'Blog status updated successfully', blog });
  } catch (err) {
    console.error('Error updating blog status:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.adminDeleteBlog = async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    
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
};

exports.adminGetAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort('-createdAt');
    
    res.status(200).json({ 
      success: true, 
      users 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch users' 
    });
  }
};

exports.adminToggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    user.status = user.status === 'active' ? 'suspended' : 'active';
    await user.save();

    res.status(200).json({ 
      success: true, 
      message: 'User status updated',
      user 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to update user status' 
    });
  }
};

exports.adminDeleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    await Blog.deleteMany({ author: req.params.id });
    
    res.status(200).json({ 
      success: true, 
      message: 'User and associated blogs deleted' 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to delete user' 
    });
  }
};