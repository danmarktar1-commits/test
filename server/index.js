import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import { initDatabase } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.join(__dirname, '..');

const app = express();
const db = initDatabase();

app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

const ASSET_ROOT = path.join(__dirname, 'assets');
const PUBLIC_ROOT = path.join(ROOT_DIR, 'public');

app.use('/assets', express.static(ASSET_ROOT, { maxAge: '1d' }));
app.use(express.static(PUBLIC_ROOT, { maxAge: '1h' }));

function getPrimaryUser() {
  return db.prepare('SELECT * FROM users ORDER BY id LIMIT 1').get();
}

app.get('/api/dashboard/summary', (req, res) => {
  const user = getPrimaryUser();
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const creditsRemaining = Math.max(0, user.credits_total - user.credits_used);
  const usagePercentage = user.credits_total === 0 ? 0 : Math.min(100, Math.round((user.credits_used / user.credits_total) * 100));

  res.json({
    user: {
      name: user.name,
    },
    plan: {
      name: user.plan_name,
      renewal: user.plan_renewal,
    },
    credits: {
      total: user.credits_total,
      used: user.credits_used,
      remaining: creditsRemaining,
      usagePercentage,
    },
  });
});

app.get('/api/dashboard/activity', (req, res) => {
  const user = getPrimaryUser();
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const pageSize = Math.min(25, Math.max(1, parseInt(req.query.pageSize, 10) || 6));
  const totalItems = db
    .prepare('SELECT COUNT(*) as count FROM activities WHERE user_id = ?')
    .get(user.id).count;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const offset = (page - 1) * pageSize;

  const activityRows = db
    .prepare(
      `SELECT id, description, credits_change as creditsChange, created_at as createdAt
       FROM activities WHERE user_id = ?
       ORDER BY datetime(created_at) DESC
       LIMIT ? OFFSET ?`
    )
    .all(user.id, pageSize, offset);

  res.json({
    data: activityRows,
    pagination: {
      page,
      pageSize,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
    },
  });
});

app.get('/api/dashboard/images', (req, res) => {
  const user = getPrimaryUser();
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const pageSize = Math.min(30, Math.max(1, parseInt(req.query.pageSize, 10) || 6));
  const totalItems = db
    .prepare('SELECT COUNT(*) as count FROM images WHERE user_id = ?')
    .get(user.id).count;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const offset = (page - 1) * pageSize;

  const imageRows = db
    .prepare(
      `SELECT id, title, status, source, preview_url as previewUrl, processed_filename as processedFilename,
              created_at as createdAt, width, height
       FROM images
       WHERE user_id = ?
       ORDER BY datetime(created_at) DESC
       LIMIT ? OFFSET ?`
    )
    .all(user.id, pageSize, offset)
    .map((row) => ({
      ...row,
      previewUrl: row.previewUrl,
      processedUrl: `/api/dashboard/images/${row.id}/download`,
      canDownload: row.status === 'Completed',
    }));

  res.json({
    data: imageRows,
    pagination: {
      page,
      pageSize,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
    },
  });
});

app.get('/api/dashboard/images/:id/history', (req, res) => {
  const imageId = Number(req.params.id);
  if (Number.isNaN(imageId)) {
    return res.status(400).json({ message: 'Invalid image id' });
  }

  const image = db
    .prepare('SELECT id, title, status FROM images WHERE id = ?')
    .get(imageId);

  if (!image) {
    return res.status(404).json({ message: 'Image not found' });
  }

  const history = db
    .prepare(
      `SELECT id, status, message, created_at as createdAt
       FROM image_jobs
       WHERE image_id = ?
       ORDER BY datetime(created_at) DESC`
    )
    .all(imageId);

  res.json({
    image: {
      id: image.id,
      title: image.title,
      status: image.status,
    },
    history,
  });
});

app.get('/api/dashboard/images/:id/download', (req, res) => {
  const imageId = Number(req.params.id);
  if (Number.isNaN(imageId)) {
    return res.status(400).json({ message: 'Invalid image id' });
  }

  const image = db
    .prepare('SELECT processed_filename as processedFilename, status, title FROM images WHERE id = ?')
    .get(imageId);

  if (!image) {
    return res.status(404).json({ message: 'Image not found' });
  }

  if (image.status !== 'Completed') {
    return res.status(409).json({ message: 'Image not ready for download' });
  }

  const filePath = path.join(ASSET_ROOT, 'processed', image.processedFilename);
  res.download(filePath, `${image.title.replace(/\s+/g, '-').toLowerCase()}.svg`, (err) => {
    if (err && !res.headersSent) {
      if (err.code === 'ENOENT') {
        res.status(404).json({ message: 'Asset not found' });
      } else {
        res.status(500).json({ message: 'Unable to download asset' });
      }
    }
  });
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(PUBLIC_ROOT, 'index.html'));
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Dashboard server running on http://localhost:${port}`);
});
