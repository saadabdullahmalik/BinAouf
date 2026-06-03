/**
 * Test contact form: SMTP verify + POST /api/contact + DB check
 * Usage: node scripts/testContact.js
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const http = require('http');
const { BUSINESS_EMAIL, getMailTo } = require('../src/config/email');
const { isConfigured, getTransporter } = require('../src/config/mailer');
const { isWeb3FormsConfigured } = require('../src/services/web3formsService');
const { canSendEmail } = require('../src/services/emailService');
const sequelize = require('../src/config/sequelize');
require('../src/models');

const API = `http://localhost:${process.env.PORT || 5000}`;

const postContact = () =>
  new Promise((resolve, reject) => {
    const body = JSON.stringify({
      name: 'Test User',
      email: 'test.client@example.com',
      subject: 'API Test — Contact Form',
      message: 'Automated test from scripts/testContact.js',
      country: 'Pakistan',
      product: 'Edible Himalayan Salt',
      orderType: 'Sample Order',
      company: 'Test Co',
      phone: '+92 300 000 0000',
    });

    const req = http.request(
      `${API}/api/contact`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) },
      },
      (res) => {
        let data = '';
        res.on('data', (c) => { data += c; });
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(data) });
          } catch {
            resolve({ status: res.statusCode, body: data });
          }
        });
      }
    );
    req.on('error', reject);
    req.write(body);
    req.end();
  });

const run = async () => {
  console.log('\n── Bin Aouf contact form test ──\n');
  console.log(`Recipient (MAIL_TO): ${getMailTo()}`);
  console.log(`Expected inbox:      ${BUSINESS_EMAIL}\n`);

  if (getMailTo() !== BUSINESS_EMAIL) {
    console.warn('⚠️  MAIL_TO differs from business email — check .env');
  }

  if (!canSendEmail()) {
    console.error('❌  No email provider configured in backend/.env');
    console.error('    EASIEST: WEB3FORMS_ACCESS_KEY from https://web3forms.com (no Gmail password)');
    console.error('    OR: SMTP_PASS Gmail App Password\n');
    process.exit(1);
  }

  if (isConfigured()) {
    console.log('1) Verifying SMTP connection…');
    try {
      await getTransporter().verify();
      console.log('   ✅ SMTP connection OK\n');
    } catch (err) {
      console.error('   ❌ SMTP verify failed:', err.message);
      process.exit(1);
    }
  } else if (isWeb3FormsConfigured()) {
    console.log('1) Using Web3Forms (no Gmail SMTP password needed)\n');
  }

  console.log('2) POST /api/contact …');
  let apiResult;
  try {
    apiResult = await postContact();
  } catch (err) {
    if (err.code === 'ECONNREFUSED') {
      console.error(`   ❌ Backend not running at ${API}. Start: npm run dev`);
      process.exit(1);
    }
    throw err;
  }

  console.log(`   Status: ${apiResult.status}`);
  console.log('   Body:', JSON.stringify(apiResult.body, null, 2));

  if (apiResult.status !== 201) {
    console.error('\n❌  API test failed');
    process.exit(1);
  }

  console.log('\n3) Checking PostgreSQL contacts table…');
  await sequelize.authenticate();
  const { Contact } = require('../src/models');
  const latest = await Contact.findOne({ order: [['id', 'DESC']] });
  if (latest?.emailSent) {
    console.log(`   ✅ Latest contact id=${latest.id}, emailSent=true`);
  } else {
    console.warn('   ⚠️  No emailSent contact row found');
  }

  await sequelize.close();
  console.log(`\n✅  Test passed — check inbox: ${BUSINESS_EMAIL}\n`);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
