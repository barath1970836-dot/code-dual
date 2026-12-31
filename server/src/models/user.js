'use strict';
const { db } = require('../config/db');

async function create({ email, username, passwordHash }) {
  const result = await db.query(
    'INSERT INTO "User" (email, username, "passwordHash") VALUES ($1, $2, $3) RETURNING id, email, username',
    [email, username, passwordHash],
  );
  return result.rows[0];
}

async function findByEmail(email) {
  const result = await db.query(
    'SELECT id, email, username, "passwordHash" FROM "User" WHERE email = $1 LIMIT 1',
    [email],
  );
  return result.rows[0] || null;
}

module.exports = { create, findByEmail };
