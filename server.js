const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./configs/db');
const app = express();
// app.use(express.json());
// Route imports
const blogRoutes = require('./routes/blog');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const commentRoutes = require('./routes/comment');
const userProfileRoutes = require('./routes/userProfile');
dotenv.config();
connectDB();
// Middleware
app.use(cors());
app.use(express.json());
// Routes
app.use('/api/blogs', blogRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/comment', commentRoutes);
app.use('/api/user-profile', userProfileRoutes);
// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));