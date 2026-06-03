export const BUSINESS_EMAIL = 'binaoufchemicals.pk@gmail.com';

/** Opens Gmail compose in the browser (works even if default mail app is not Gmail). */
export function getGmailComposeUrl({ to = BUSINESS_EMAIL, subject = '', body = '' } = {}) {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const GMAIL_COMPOSE_URL = getGmailComposeUrl({
  subject: 'Bin Aouf — Product Inquiry',
});
