const { BUSINESS_EMAIL, getMailTo } = require('../config/email');

const isWeb3FormsConfigured = () =>
  Boolean(process.env.WEB3FORMS_ACCESS_KEY?.trim());

/**
 * Send form via Web3Forms — no Gmail password or 2FA required.
 * Get a free access key at https://web3forms.com (verify your inbox once).
 */
const sendViaWeb3Forms = async ({ name, email, subject, message, extra = {} }) => {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY.trim();

  const lines = [message, ''];
  if (extra.company) lines.push(`Company: ${extra.company}`);
  if (extra.phone) lines.push(`Phone: ${extra.phone}`);
  if (extra.country) lines.push(`Country: ${extra.country}`);
  if (extra.product) lines.push(`Product: ${extra.product}`);
  if (extra.orderType) lines.push(`Order Type: ${extra.orderType}`);
  if (extra.quantity) lines.push(`Quantity: ${extra.quantity}`);
  if (extra.market) lines.push(`Target Market: ${extra.market}`);

  const payload = {
    access_key: accessKey,
    subject: `[Bin Aouf] ${subject}`,
    from_name: name,
    email,
    message: lines.join('\n'),
    to: getMailTo(),
    company: extra.company || '',
    phone: extra.phone || '',
    country: extra.country || '',
    product: extra.product || '',
    order_type: extra.orderType || '',
  };

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok || !data.success) {
    throw new Error(data.message || `Web3Forms error (${res.status})`);
  }

  console.log(`📧  Contact email sent via Web3Forms → ${getMailTo() || BUSINESS_EMAIL}`);
  return data;
};

module.exports = { sendViaWeb3Forms, isWeb3FormsConfigured };
