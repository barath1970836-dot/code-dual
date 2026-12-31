'use strict';
const crypto = require('node:crypto');
const { promisify } = require('node:util');
const scrypt = promisify(crypto.scrypt);
const User = require('../models/user');

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = await scrypt(password, salt, 64);
  return `scrypt$${salt}$${derivedKey.toString('hex')}`;
}

async function passwordMatches(password, storedHash) {
  const [algorithm, salt, keyHex] = (storedHash || '').split('$');
  if (algorithm !== 'scrypt' || !salt || !keyHex || !/^[a-f\d]+$/i.test(keyHex) || keyHex.length % 2 !== 0) return false;
  const expected = Buffer.from(keyHex, 'hex');
  const actual = await scrypt(password, salt, expected.length);
  return crypto.timingSafeEqual(expected, actual);
}

function signup_get(req, res) {
  res.render('signup', { title: 'Sign up | CodeDual', error: null });
}

async function signup_post(req, res, next) {
  const email = String(req.body.email || '').trim().toLowerCase();
  const username = String(req.body.username || '').trim();
  const password = String(req.body.password || '');

  if (!email || !username || password.length < 8) {
    return res.status(400).render('signup', {
      title: 'Sign up | CodeDual',
      error: 'Enter an email and username, and choose a password with at least 8 characters.',
    });
  }

  try {
    const passwordHash = await hashPassword(password);
    await User.create({ email, username, passwordHash });
    return res.redirect(303, '/login?registered=1');
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).render('signup', {
        title: 'Sign up | CodeDual',
        error: 'That email or username is already registered.',
      });
    }
    return next(err);
  }
}

function login_get(req, res) {
  const message = req.query.registered ? 'Account created. You can log in now.' : null;
  res.render('login', { title: 'Log in | CodeDual', error: null, message });
}

async function login_post(req, res, next) {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');

  try {
    const user = await User.findByEmail(email);
    const valid = user && await passwordMatches(password, user.passwordHash);
    if (!valid) {
      return res.status(401).render('login', {
        title: 'Log in | CodeDual',
        error: 'Email or password is incorrect.',
        message: null,
      });
    }

    return res.render('login', {
      title: 'Log in | CodeDual',
      error: null,
      message: `Credentials verified for ${user.email}.`,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { signup_get, signup_post, login_get, login_post };
