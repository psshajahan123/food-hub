import { existsSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import { createApp } from 'json-server/lib/app.js';

// ---------------------------------------------------------------------------
// Optional: lets you host the mock API as a Vercel Serverless Function so the
// whole project (frontend + API) lives on a single Vercel deployment.
//
// IMPORTANT LIMITATION: Vercel's deployment bundle is read-only, so on cold
// start we copy the seed data into /tmp (the only writable path). /tmp is
// ephemeral — it resets whenever a new instance spins up (new deploy, scale
// event, or period of inactivity) and is NOT shared across instances. That
// means signups, placed orders, and admin edits will randomly disappear.
//
// This is fine for a read-mostly demo/portfolio deploy. For real persistence,
// host this API on a platform with a persistent disk (Render, Railway, Fly.io)
// instead — see the README for that (recommended) setup.
// ---------------------------------------------------------------------------

const SEED_PATH = join(process.cwd(), 'server', 'db.json');
const RUNTIME_PATH = '/tmp/db.json';

if (!existsSync(RUNTIME_PATH)) {
  copyFileSync(SEED_PATH, RUNTIME_PATH);
}

const adapter = new JSONFile(RUNTIME_PATH);
const db = new Low(adapter, {});
await db.read();

const app = createApp(db, { logger: false });

export default function handler(req, res) {
  app.handler(req, res);
}
