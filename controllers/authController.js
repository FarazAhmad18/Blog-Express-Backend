const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const OTP = require('../models/OTP'); 
const crypto = require('crypto');
const {sendEmail,verificationTemplate} = require('../utils/email');
const PendingUser = require('../models/pendingUser');

const sendToken = (user, res, msg) => {
  const token = jwt.sign(
    { id: user._id, role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  
  res.status(200).json({
    success: true,
    message: msg,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
};

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    let role = "user";
    const [existingUser, existingPending] = await Promise.all([
      User.findOne({ email }),
      PendingUser.findOne({ email })
    ]);

    if (existingUser || existingPending) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email already registered or pending verification' 
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationURL = `${process.env.CLIENT_URL}/verify-email/${verificationToken}`;
    await PendingUser.create({
      name,
      email,
      password: hashedPassword,
      verificationToken,
      verificationTokenExpiry: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
    });
    const emailHtml = verificationTemplate(verificationURL);
    await sendEmail(email, 'Verify Your Email', emailHtml);

    res.status(201).json({
      success: true,
      message: 'Verification email sent. Please check your inbox.'
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message 
    });
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    const token = req.params.token;
    const pendingUser = await PendingUser.findOne({
      verificationToken: token,
      verificationTokenExpiry: { $gt: Date.now() }
    });

    if (!pendingUser) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid or expired verification link' 
      });
    }
    const user = await User.create({
      name: pendingUser.name,
      email: pendingUser.email,
      password: pendingUser.password, 
      verified: true
    });

    await PendingUser.findByIdAndDelete(pendingUser._id);

    res.status(200).json({
      success: true,
      message: 'Email verified successfully'
    });
  } catch (err) {
    console.error('Verification error:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message 
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;  
    const user = await User.findOne({ email: email.toLowerCase() })
      .select('+password'); 

    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
    if (!['user', 'admin'].includes(user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Access restricted'
      });
    }
    sendToken(user, res, 'Login successful');    
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Server error during login' 
    });
  }
};exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
console.log("Request Body:", req.body);
    //Validate email exists
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // Normalize email (trim + lowercase)
    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
        await OTP.create({
      email: normalizedEmail, 
      code: otp,
      expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
    });

    await sendEmail(
      normalizedEmail,
      "Password Reset OTP",
      `Your OTP is: ${otp}. It expires in 10 minutes.`
    );

    res.json({
      success: true,
      message: "OTP sent to email",
    });
  } catch (err) {
    console.error("Forgot password error:", err);
    res.status(500).json({
      success: false,
      message: err.message || "Error sending OTP", 
    });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    const validOtp = await OTP.findOne({
      email,
      code: otp,
      expiresAt: { $gt: Date.now() }
    });

    if (!validOtp) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid or expired OTP' 
      });
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await User.findOneAndUpdate({ email }, { password: hashedPassword });
    await OTP.deleteMany({ email }); 

    res.json({ 
      success: true, 
      message: 'Password reset successful' 
    });
  } catch (err) {
    console.error('Reset password error:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Error resetting password' 
    });
  }
};

