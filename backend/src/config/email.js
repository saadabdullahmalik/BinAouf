/** Business inbox — all contact form emails are delivered here */
const BUSINESS_EMAIL = 'binaoufchemicals.pk@gmail.com';

const PLACEHOLDER_PATTERNS = [
  'your_gmail_app_password',
  'your_app_password',
  'changeme',
  'placeholder',
];

const isPlaceholderPassword = (pass) => {
  if (!pass) return true;
  const lower = pass.toLowerCase();
  return PLACEHOLDER_PATTERNS.some((p) => lower.includes(p));
};

const getMailTo = () => process.env.MAIL_TO?.trim() || BUSINESS_EMAIL;

const getSmtpUser = () => process.env.SMTP_USER?.trim() || BUSINESS_EMAIL;

module.exports = {
  BUSINESS_EMAIL,
  getMailTo,
  getSmtpUser,
  isPlaceholderPassword,
};
