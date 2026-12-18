import './env.js';
import { db } from '../prisma/db.ts';
export { db };
export async function pingDb() {
  const plan = db.raw.sql`SELECT 1 AS ok`
    .returnsRow({ ok: 'pg/int4@1' })
    .build();
  await db.query(plan);
}