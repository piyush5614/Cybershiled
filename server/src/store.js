import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createDefaultWorkspace } from './seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

function ensureDbDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
}

export function verifyPassword(password, salt, storedHash) {
  const { hash } = hashPassword(password, salt);
  return crypto.timingSafeEqual(
    Buffer.from(hash, 'hex'),
    Buffer.from(storedHash, 'hex')
  );
}

function createInitialDb() {
  const demoId = 'user-demo-sme';
  const { salt, hash } = hashPassword('ShieldDemo@2026');
  return {
    users: [
      {
        id: demoId,
        name: 'Aarav Mehta',
        email: 'demo@cybershield.in',
        companyName: 'Aarav Retail & Cloud Pvt. Ltd. (Sample SME)',
        salt,
        passwordHash: hash,
        createdAt: new Date().toISOString(),
      },
    ],
    sessions: {},
    workspaces: {
      [demoId]: createDefaultWorkspace('Aarav Retail & Cloud Pvt. Ltd. (Sample SME)'),
    },
  };
}

let dbCache = null;

export function loadDb() {
  if (dbCache) return dbCache;
  ensureDbDir();
  if (!fs.existsSync(DB_PATH)) {
    dbCache = createInitialDb();
    saveDb(dbCache);
    return dbCache;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    dbCache = JSON.parse(raw);
    if (!dbCache.users || !dbCache.workspaces) {
      dbCache = createInitialDb();
      saveDb(dbCache);
    }
    return dbCache;
  } catch {
    dbCache = createInitialDb();
    saveDb(dbCache);
    return dbCache;
  }
}

export function saveDb(db = dbCache) {
  ensureDbDir();
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmpPath, DB_PATH);
}

export function createSession(userId) {
  const db = loadDb();
  const token = crypto.randomBytes(24).toString('hex');
  db.sessions[token] = {
    userId,
    createdAt: new Date().toISOString(),
  };
  saveDb(db);
  return token;
}

export function getUserByToken(token) {
  if (!token) return null;
  const db = loadDb();
  const session = db.sessions[token];
  if (!session) return null;
  return db.users.find((u) => u.id === session.userId) || null;
}

export function deleteSession(token) {
  const db = loadDb();
  if (db.sessions[token]) {
    delete db.sessions[token];
    saveDb(db);
  }
}
