import { Router } from 'express';
import crypto from 'node:crypto';
import {
  loadDb,
  saveDb,
  hashPassword,
  verifyPassword,
  createSession,
  deleteSession,
} from '../store.js';
import { createDefaultWorkspace } from '../seed.js';

const router = Router();

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    companyName: user.companyName,
  };
}

router.post('/register', (req, res) => {
  const { name, email, companyName, password } = req.body || {};
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanName = String(name || '').trim();
  const cleanCompany = String(companyName || '').trim() || 'My Small Business';
  const cleanPassword = String(password || '');

  if (!cleanName || !cleanEmail || cleanPassword.length < 6) {
    return res.status(400).json({
      error: 'Please enter your name, a valid email, and a password of at least 6 characters.',
    });
  }

  const db = loadDb();
  if (db.users.some((u) => u.email === cleanEmail)) {
    return res.status(409).json({
      error: 'An account with this email already exists. Please sign in instead.',
    });
  }

  const userId = `user-${crypto.randomUUID().slice(0, 8)}`;
  const { salt, hash } = hashPassword(cleanPassword);
  const newUser = {
    id: userId,
    name: cleanName,
    email: cleanEmail,
    companyName: cleanCompany,
    salt,
    passwordHash: hash,
    createdAt: new Date().toISOString(),
  };

  const workspace = createDefaultWorkspace(cleanCompany);
  workspace.onboarding.companyName = cleanCompany;

  db.users.push(newUser);
  db.workspaces[userId] = workspace;
  saveDb(db);

  const token = createSession(userId);
  return res.status(201).json({
    token,
    user: sanitizeUser(newUser),
  });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPassword = String(password || '');

  const db = loadDb();
  const user = db.users.find((u) => u.email === cleanEmail);
  if (!user || !verifyPassword(cleanPassword, user.salt, user.passwordHash)) {
    return res.status(401).json({
      error: 'Incorrect email or password. You can also try the 1-click Sample SME Demo.',
    });
  }

  const token = createSession(user.id);
  return res.json({
    token,
    user: sanitizeUser(user),
  });
});

router.post('/demo', (_req, res) => {
  const db = loadDb();
  const demoUser = db.users.find((u) => u.email === 'demo@cybershield.in');
  if (!demoUser) {
    return res.status(500).json({ error: 'Sample demo account unavailable.' });
  }
  const token = createSession(demoUser.id);
  return res.json({
    token,
    user: sanitizeUser(demoUser),
  });
});

router.get('/me', (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Not signed in' });
  }
  return res.json({ user: sanitizeUser(req.user) });
});

router.post('/logout', (req, res) => {
  if (req.token) {
    deleteSession(req.token);
  }
  return res.json({ ok: true });
});

export default router;
