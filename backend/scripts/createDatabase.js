/**
 * Creates the PostgreSQL database if it does not exist.
 * Connects to the default "postgres" database, then runs CREATE DATABASE.
 *
 * Usage: npm run db:create
 */
require('dotenv').config();
const { Client } = require('pg');

const dbName = process.env.DB_NAME;
if (!dbName) {
  console.error('❌  DB_NAME is not set in .env');
  process.exit(1);
}

const run = async () => {
  const client = new Client({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    database: 'postgres',
  });

  try {
    await client.connect();
    const exists = await client.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [dbName]
    );

    if (exists.rowCount > 0) {
      console.log(`ℹ️  Database "${dbName}" already exists.`);
    } else {
      await client.query(`CREATE DATABASE "${dbName}"`);
      console.log(`✅  Database "${dbName}" created.`);
    }
  } catch (err) {
    console.error('❌  Failed to create database:', err.message);
    process.exit(1);
  } finally {
    await client.end();
  }
};

run();
