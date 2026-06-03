const sequelize = require('./sequelize');
require('../models');

const connectDB = async () => {
  const required = ['DB_NAME', 'DB_USER', 'DB_PASSWORD', 'DB_HOST'];
  const missing = required.filter((k) => !process.env[k]);
  if (missing.length) {
    console.error(`❌  Missing PostgreSQL env vars: ${missing.join(', ')}`);
    process.exit(1);
  }

  try {
    await sequelize.authenticate();
    console.log(`✅  PostgreSQL connected: ${process.env.DB_HOST}:${process.env.DB_PORT || 5432}/${process.env.DB_NAME}`);

    const syncOptions = process.env.DEBUG === 'true' ? { alter: true } : {};
    await sequelize.sync(syncOptions);
    console.log('✅  Database tables synced');
  } catch (err) {
    console.error('❌  PostgreSQL connection error:', err.message);
    if (err.original?.code === '3D000') {
      console.error(`    Database "${process.env.DB_NAME}" does not exist. Run: npm run db:create`);
    }
    process.exit(1);
  }
};

module.exports = connectDB;
