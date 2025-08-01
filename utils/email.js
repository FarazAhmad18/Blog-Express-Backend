const nodemailer = require('nodemailer');

// Verification template
exports.verificationTemplate = (verifyURL) => `
  <div style="font-family: sans-serif; padding: 10px;">
    <h2 style="color: #4CAF50;">Welcome to Our Blog Platform!</h2>
    <p>Thank you for registering. Please click the button below to verify your email:</p>
    <p>
      <a href="${verifyURL}" style="
        display: inline-block;
        padding: 10px 20px;
        color: white;
        background: #4CAF50;
        text-decoration: none;
        border-radius: 5px;
      ">Verify Now</a>
    </p>
    <p>If you didn't request this, please ignore this email.</p>
    <p>Best regards,<br/>Blog Team</p>
  </div>
`;

// Email sender
exports.sendEmail = async (to, subject, html) => {
  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: 465,
    secure: true,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS
    }
  });

  try {
    await transporter.sendMail({
      from: `"Blog Platform" <${process.env.MAIL_USER}>`,
      to,
      subject,
      html
    });
    console.log("Email sent to:", to);
  } catch (error) {
    console.error("Email sending failed:", error);
    throw error;
  }
};