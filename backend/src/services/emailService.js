const { getTransporter } = require('../config/mailer');
const { isConfigured } = require('../config/mailer');
const { BUSINESS_EMAIL, getMailTo, getSmtpUser } = require('../config/email');
const { sendViaWeb3Forms, isWeb3FormsConfigured } = require('./web3formsService');

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const buildContactHtml = ({ name, email, subject, message, extra = {} }) => {
  const optionalRows = [
    ['Company', extra.company],
    ['Phone', extra.phone],
    ['Country', extra.country],
    ['Product', extra.product],
    ['Order Type', extra.orderType],
    ['Quantity', extra.quantity],
    ['Target Market', extra.market],
  ]
    .filter(([, v]) => v)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;font-weight:600;color:#5c4033;border-bottom:1px solid #eee;">${label}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;">${escapeHtml(value)}</td></tr>`
    )
    .join('');

  return `
<!DOCTYPE html>
<html>
<body style="font-family:Arial,sans-serif;background:#faf7f2;padding:24px;">
  <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.08);">
    <div style="background:#8B4513;color:#fff;padding:20px 24px;">
      <h1 style="margin:0;font-size:20px;">New Contact Form Submission</h1>
      <p style="margin:6px 0 0;opacity:.9;font-size:13px;">Bin Aouf — Website</p>
    </div>
    <div style="padding:24px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:8px 12px;font-weight:600;color:#5c4033;border-bottom:1px solid #eee;">Name</td><td style="padding:8px 12px;border-bottom:1px solid #eee;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:8px 12px;font-weight:600;color:#5c4033;border-bottom:1px solid #eee;">Email</td><td style="padding:8px 12px;border-bottom:1px solid #eee;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding:8px 12px;font-weight:600;color:#5c4033;border-bottom:1px solid #eee;">Subject</td><td style="padding:8px 12px;border-bottom:1px solid #eee;">${escapeHtml(subject)}</td></tr>
        ${optionalRows}
      </table>
      <h3 style="margin:24px 0 8px;color:#5c4033;font-size:14px;">Message</h3>
      <div style="background:#faf7f2;padding:16px;border-radius:6px;white-space:pre-wrap;font-size:14px;line-height:1.6;">${escapeHtml(message)}</div>
    </div>
  </div>
</body>
</html>`;
};

const buildContactText = ({ name, email, subject, message, extra = {} }) => {
  const lines = [
    'New contact form submission — Bin Aouf',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
  ];
  if (extra.company) lines.push(`Company: ${extra.company}`);
  if (extra.phone) lines.push(`Phone: ${extra.phone}`);
  if (extra.country) lines.push(`Country: ${extra.country}`);
  if (extra.product) lines.push(`Product: ${extra.product}`);
  if (extra.orderType) lines.push(`Order Type: ${extra.orderType}`);
  if (extra.quantity) lines.push(`Quantity: ${extra.quantity}`);
  if (extra.market) lines.push(`Target Market: ${extra.market}`);
  lines.push('', 'Message:', message);
  return lines.join('\n');
};

/**
 * Send contact form notification to the business inbox.
 */
const sendContactEmail = async ({ name, email, subject, message, extra = {} }) => {
  const to = getMailTo();
  const from = process.env.MAIL_FROM || `"Bin Aouf" <${getSmtpUser()}>`;

  const mail = {
    from,
    to,
    replyTo: email,
    subject: `[Bin Aouf] ${subject}`,
    text: buildContactText({ name, email, subject, message, extra }),
    html: buildContactHtml({ name, email, subject, message, extra }),
  };

  const info = await getTransporter().sendMail(mail);
  console.log(`📧  Contact email sent → ${to} (messageId: ${info.messageId})`);
  return info;
};

/** SMTP or Web3Forms — whichever is configured */
const sendContactNotification = async (payload) => {
  if (isConfigured()) return sendContactEmail(payload);
  if (isWeb3FormsConfigured()) return sendViaWeb3Forms(payload);
  throw new Error('No email provider configured');
};

const canSendEmail = () => isConfigured() || isWeb3FormsConfigured();

module.exports = {
  sendContactEmail,
  sendContactNotification,
  canSendEmail,
  BUSINESS_EMAIL,
};
