import { pingDb } from '../config/db.js';

export async function getHealth(req, res, next) {
  try {
    await pingDb();
    res.json({ status: 'ok', db: 'up' });
  } catch (err) {
    const error = new Error('Database unavailable');
    error.status = 503;
    error.cause = err;
    next(error);
  }
}