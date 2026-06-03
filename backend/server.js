require('dotenv').config();
const http = require('http');
const app  = require('./src/app');
const connectDB = require('./src/config/db');
const { isConfigured } = require('./src/config/mailer');
const { isWeb3FormsConfigured } = require('./src/services/web3formsService');
const { canSendEmail } = require('./src/services/emailService');
const { BUSINESS_EMAIL, getMailTo } = require('./src/config/email');

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();

  const server = http.createServer(app);
  server.listen(PORT, () => {
    console.log(`\n🚀  Bin Aouf API running in [${process.env.NODE_ENV}] mode`);
    console.log(`📡  Listening on http://localhost:${PORT}`);
    console.log(`📋  API base: http://localhost:${PORT}/api`);
    console.log(`📧  Contact form emails → ${getMailTo()}`);
    if (canSendEmail()) {
      const via = isConfigured() ? 'SMTP' : 'Web3Forms (no Gmail password)';
      console.log(`✅  Email ready via ${via}`);
    } else {
      console.warn('⚠️  Email not configured — add WEB3FORMS_ACCESS_KEY to .env (easiest)');
      console.warn('    Get free key: https://web3forms.com → ' + BUSINESS_EMAIL);
    }
    console.log('');
  });

  const sequelize = require('./src/config/sequelize');

  const graceful = (sig) => {
    console.log(`\n⚠️  ${sig} received — shutting down gracefully`);
    server.close(async () => {
      await sequelize.close();
      console.log('✅  HTTP server closed');
      process.exit(0);
    });
  };
  process.on('SIGTERM', () => graceful('SIGTERM'));
  process.on('SIGINT',  () => graceful('SIGINT'));
  process.on('unhandledRejection', (err) => {
    console.error('❌  Unhandled Rejection:', err.message);
    server.close(() => process.exit(1));
  });
};

start();
