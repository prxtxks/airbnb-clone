const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

exports.sendWelcomeEmail = async (email, name) => {
  try {
    await transporter.sendMail({
      from: process.env.FROM_EMAIL || 'noreply@airbnbclone.com',
      to: email,
      subject: 'Welcome to Airbnb Clone',
      html: `
        <h1>Welcome ${name}!</h1>
        <p>Thank you for joining Airbnb Clone. We're excited to have you on board.</p>
        <p>Start exploring amazing properties and book your next stay!</p>
      `,
    });
  } catch (error) {
    console.error('Error sending welcome email:', error);
  }
};

exports.sendBookingConfirmation = async (email, booking) => {
  try {
    await transporter.sendMail({
      from: process.env.FROM_EMAIL || 'noreply@airbnbclone.com',
      to: email,
      subject: 'Booking Confirmation',
      html: `
        <h1>Booking Confirmed!</h1>
        <p>Your booking has been confirmed.</p>
        <h2>Booking Details:</h2>
        <p>Property: ${booking.property.title}</p>
        <p>Check-in: ${new Date(booking.checkIn).toLocaleDateString()}</p>
        <p>Check-out: ${new Date(booking.checkOut).toLocaleDateString()}</p>
        <p>Total: $${booking.totalAmount}</p>
      `,
    });
  } catch (error) {
    console.error('Error sending booking confirmation:', error);
  }
};

exports.sendPasswordResetEmail = async (email, resetToken) => {
  try {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
    await transporter.sendMail({
      from: process.env.FROM_EMAIL || 'noreply@airbnbclone.com',
      to: email,
      subject: 'Password Reset Request',
      html: `
        <h1>Password Reset</h1>
        <p>Click the link below to reset your password:</p>
        <a href="${resetUrl}">${resetUrl}</a>
        <p>This link will expire in 1 hour.</p>
      `,
    });
  } catch (error) {
    console.error('Error sending password reset email:', error);
  }
};

module.exports = exports;

