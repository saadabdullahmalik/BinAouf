/**
 * Send contact form via Web3Forms from the browser (works without Gmail SMTP).
 * Server-side calls are blocked by Cloudflare; the browser is allowed.
 */
export async function submitToWeb3Forms({
  accessKey,
  name,
  email,
  subject,
  message,
  company,
  phone,
  country,
  product,
  orderType,
  quantity,
  market,
}) {
  if (!accessKey) {
    throw new Error('Web3Forms access key is not configured.');
  }

  const body = new URLSearchParams();
  body.append('access_key', accessKey);
  body.append('subject', `[Bin Aouf] ${subject}`);
  body.append('from_name', name);
  body.append('name', name);
  body.append('email', email);
  body.append('message', message);
  if (company) body.append('company', company);
  if (phone) body.append('phone', phone);
  if (country) body.append('country', country);
  if (product) body.append('product', product);
  if (orderType) body.append('order_type', orderType);
  if (quantity) body.append('quantity', quantity);
  if (market) body.append('market', market);

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body,
  });

  const data = await res.json().catch(() => ({}));
  if (!data.success) {
    throw new Error(data.message || 'Could not send email. Please try again.');
  }
  return data;
}
