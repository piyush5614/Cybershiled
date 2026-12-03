import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { getUserByToken, loadDb } from './store.js';
import authRoutes from './routes/auth.js';
import workspaceRoutes from './routes/workspace.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLIENT_DIST = path.join(__dirname, '..', '..', 'client', 'dist');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Attach authenticated user from Bearer token if present
app.use((req, _res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : null;
  req.token = token;
  req.user = token ? getUserByToken(token) : null;
  next();
});

app.get('/api/health', (_req, res) => {
  loadDb();
  res.json({ ok: true, service: 'CyberShield SME API' });
});

app.use('/api/auth', authRoutes);
app.use('/api/workspace', workspaceRoutes);

if (fs.existsSync(CLIENT_DIST)) {
  app.use(express.static(CLIENT_DIST));
  app.get(/^(?!\/api).*/, (_req, res) => {
    res.sendFile(path.join(CLIENT_DIST, 'index.html'));
  });
}

app.use((err, _req, res, _next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Unexpected server error. Please try again.' });
});

app.listen(PORT, () => {
  loadDb();
  console.log(`CyberShield SME API running on http://localhost:${PORT}`);
});
