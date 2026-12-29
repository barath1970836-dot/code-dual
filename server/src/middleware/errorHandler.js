'use strict';
function notFound(req, res, next) { const error = new Error(`Not found: ${req.method} ${req.originalUrl}`); error.status = 404; next(error); }
function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err);
  const message = status >= 500 && process.env.NODE_ENV === 'production' && status !== 503 ? 'Internal server error' : err.message || 'Internal server error';
  res.status(status).json({ error: message });
}
module.exports = { notFound, errorHandler };
