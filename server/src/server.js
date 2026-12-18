import http from 'node:http';
import app from './app.js';
import { config } from './config/env.js';
import { db } from './config/db.js';

const server = http.createServer(app);

server.listen(config.port, () => {
  console.log(`Server listening on http://localhost:${config.port}`);
});

async function shutdown() {
  server.close();
  await db.close();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);