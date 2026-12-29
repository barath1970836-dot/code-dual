'use strict';
const http = require('node:http');
const app = require('./app');
const { config } = require('./config/env');
const { db } = require('./config/db');
const server = http.createServer(app);
server.listen(config.port, () => console.log(`Server listening on http://localhost:${config.port}`));
async function shutdown() {
  server.close(async () => { await db.end(); process.exit(0); });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
