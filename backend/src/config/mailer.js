const nodemailer = require('nodemailer');
const { getSmtpUser, isPlaceholderPassword } = require('./email');

let transporter = null;

const isConfigured = () => {
  const pass = process.env.SMTP_PASS;
  return Boolean(
    process.env.SMTP_HOST &&
    getSmtpUser() &&
    pass &&
    !isPlaceholderPassword(pass)
  );
};

const getTransporter = () => {
  if (!isConfigured()) {
    throw new Error(
      'SMTP is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS in your .env file.'
    );
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT, 10) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: getSmtpUser(),
        pass: process.env.SMTP_PASS,
      },
    });
  }

  return transporter;
};

module.exports = { getTransporter, isConfigured };
