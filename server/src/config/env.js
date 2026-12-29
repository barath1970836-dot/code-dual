'use strict';
require('dotenv').config();
const required = ['PORT', 'CLIENT_ORIGIN', 'DATABASE_URL'];
const missing = required.filter((name) => !process.env[name]);
if (missing.length > 0) {
  console.error(`Missing required environment variable(s): ${missing.join(', ')}`);
  console.error('Copy .env.example to .env and fill in the values.');
  process.exit(1);
}
const port = Number(process.env.PORT);
if (!Number.isInteger(port) || port <= 0 || port > 65535) {
  console.error(`Invalid PORT: "${process.env.PORT}" must be between 1 and 65535`);
  process.exit(1);
}
const config = { port, clientOrigin: process.env.CLIENT_ORIGIN, databaseUrl: process.env.DATABASE_URL, nodeEnv: process.env.NODE_ENV || 'development' };
module.exports = { config };
