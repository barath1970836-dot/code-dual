'use strict';
const { Pool } = require('pg');
const { config } = require('./env');
const db = new Pool({ connectionString: config.databaseUrl });
async function pingDb() { await db.query('SELECT 1 AS ok'); }
module.exports = { db, pingDb };
