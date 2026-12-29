'use strict';
function signup_get(req, res) { res.render('signup', { title: 'Sign up | CodeDual' }); }
function signup_post(req, res) { res.status(501).send('Signup is not implemented yet.'); }
function login_get(req, res) { res.render('login', { title: 'Log in | CodeDual' }); }
function login_post(req, res) { res.status(501).send('Login is not implemented yet.'); }
module.exports = { signup_get, signup_post, login_get, login_post };
