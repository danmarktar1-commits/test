import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'server', 'data');
const DB_PATH = path.join(DATA_DIR, 'app.db');

function ensureStructure() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function seedDatabase(db) {
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
  if (userCount > 0) {
    return;
  }

  const seedUser = db.prepare(`
    INSERT INTO users (name, plan_name, plan_renewal, credits_total, credits_used)
    VALUES (@name, @plan_name, @plan_renewal, @credits_total, @credits_used)
  `);

  seedUser.run({
    name: 'Avery Stone',
    plan_name: 'Pro Creative',
    plan_renewal: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString(),
    credits_total: 1200,
    credits_used: 380,
  });

  const userId = db.prepare('SELECT id FROM users WHERE name = ?').get('Avery Stone').id;

  const seedActivities = db.prepare(`
    INSERT INTO activities (user_id, description, credits_change, created_at)
    VALUES (@user_id, @description, @credits_change, @created_at)
  `);

  const now = Date.now();
  const activityData = [
    {
      description: 'Generated “Aurora Dream” in 4K resolution',
      credits_change: -120,
      created_at: new Date(now - 1000 * 60 * 20).toISOString(),
    },
    {
      description: 'Uploaded reference image “Urban Skyline.jpeg”',
      credits_change: 0,
      created_at: new Date(now - 1000 * 60 * 60 * 3).toISOString(),
    },
    {
      description: 'Batch processed 6 gallery assets',
      credits_change: -240,
      created_at: new Date(now - 1000 * 60 * 60 * 6).toISOString(),
    },
    {
      description: 'Plan renewed — Pro Creative',
      credits_change: +1200,
      created_at: new Date(now - 1000 * 60 * 60 * 24 * 6).toISOString(),
    },
    {
      description: 'Generated “Sunlit Dunes” for campaign hero',
      credits_change: -60,
      created_at: new Date(now - 1000 * 60 * 60 * 24 * 8).toISOString(),
    },
    {
      description: 'Shared “Forest Light” with collaborators',
      credits_change: -30,
      created_at: new Date(now - 1000 * 60 * 60 * 24 * 12).toISOString(),
    },
  ];

  const activityInsertTxn = db.transaction((items) => {
    for (const item of items) {
      seedActivities.run({
        user_id: userId,
        description: item.description,
        credits_change: item.credits_change,
        created_at: item.created_at,
      });
    }
  });

  activityInsertTxn(activityData);

  const seedImage = db.prepare(`
    INSERT INTO images (user_id, title, status, source, preview_url, processed_filename, created_at, width, height)
    VALUES (@user_id, @title, @status, @source, @preview_url, @processed_filename, @created_at, @width, @height)
  `);

  const imageRecords = [
    {
      title: 'Aurora Dream',
      status: 'Completed',
      source: 'generated',
      preview_url: '/assets/processed/aurora-dream.svg',
      processed_filename: 'aurora-dream.svg',
      created_at: new Date(now - 1000 * 60 * 5).toISOString(),
      width: 3840,
      height: 2160,
    },
    {
      title: 'Forest Light',
      status: 'Completed',
      source: 'generated',
      preview_url: '/assets/processed/forest-light.svg',
      processed_filename: 'forest-light.svg',
      created_at: new Date(now - 1000 * 60 * 45).toISOString(),
      width: 2560,
      height: 1440,
    },
    {
      title: 'Neon Skyline',
      status: 'Processing',
      source: 'uploaded',
      preview_url: '/assets/processed/city-neon.svg',
      processed_filename: 'city-neon.svg',
      created_at: new Date(now - 1000 * 60 * 130).toISOString(),
      width: 1920,
      height: 1080,
    },
    {
      title: 'Mountain Haze',
      status: 'Completed',
      source: 'generated',
      preview_url: '/assets/processed/mountain-haze.svg',
      processed_filename: 'mountain-haze.svg',
      created_at: new Date(now - 1000 * 60 * 480).toISOString(),
      width: 2048,
      height: 1152,
    },
    {
      title: 'Deep Ocean',
      status: 'Completed',
      source: 'uploaded',
      preview_url: '/assets/processed/deep-ocean.svg',
      processed_filename: 'deep-ocean.svg',
      created_at: new Date(now - 1000 * 60 * 940).toISOString(),
      width: 1024,
      height: 1024,
    },
    {
      title: 'Sunlit Dunes',
      status: 'Failed',
      source: 'generated',
      preview_url: '/assets/processed/sunlit-dunes.svg',
      processed_filename: 'sunlit-dunes.svg',
      created_at: new Date(now - 1000 * 60 * 1340).toISOString(),
      width: 1600,
      height: 900,
    },
  ];

  const imageInsertTxn = db.transaction((items) => {
    for (const item of items) {
      seedImage.run({ ...item, user_id: userId });
    }
  });

  imageInsertTxn(imageRecords);

  const imageRows = db.prepare('SELECT id, title, status FROM images WHERE user_id = ?').all(userId);

  const seedJob = db.prepare(`
    INSERT INTO image_jobs (image_id, status, message, created_at)
    VALUES (@image_id, @status, @message, @created_at)
  `);

  const jobInsertTxn = db.transaction((jobs) => {
    for (const job of jobs) {
      seedJob.run(job);
    }
  });

  const jobData = [];

  for (const image of imageRows) {
    if (image.title === 'Neon Skyline') {
      jobData.push(
        {
          image_id: image.id,
          status: 'Queued',
          message: 'Job added to processing queue',
          created_at: new Date(now - 1000 * 60 * 145).toISOString(),
        },
        {
          image_id: image.id,
          status: 'Processing',
          message: 'Model upscale running (step 28/80)',
          created_at: new Date(now - 1000 * 60 * 120).toISOString(),
        }
      );
    } else if (image.status === 'Completed') {
      jobData.push(
        {
          image_id: image.id,
          status: 'Queued',
          message: 'Job added to processing queue',
          created_at: new Date(now - 1000 * 60 * 65).toISOString(),
        },
        {
          image_id: image.id,
          status: 'Processing',
          message: 'Diffusion render 3/4 complete',
          created_at: new Date(now - 1000 * 60 * 55).toISOString(),
        },
        {
          image_id: image.id,
          status: 'Completed',
          message: 'Asset ready and optimized for download',
          created_at: new Date(now - 1000 * 60 * 50).toISOString(),
        }
      );
    } else if (image.status === 'Failed') {
      jobData.push(
        {
          image_id: image.id,
          status: 'Queued',
          message: 'Rendering queued',
          created_at: new Date(now - 1000 * 60 * 150).toISOString(),
        },
        {
          image_id: image.id,
          status: 'Processing',
          message: 'Applying texture palette',
          created_at: new Date(now - 1000 * 60 * 140).toISOString(),
        },
        {
          image_id: image.id,
          status: 'Failed',
          message: 'Texture model timed out while blending layers',
          created_at: new Date(now - 1000 * 60 * 130).toISOString(),
        }
      );
    }
  }

  jobInsertTxn(jobData);
}

export function initDatabase() {
  ensureStructure();
  const db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      plan_name TEXT NOT NULL,
      plan_renewal TEXT,
      credits_total INTEGER NOT NULL,
      credits_used INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS activities (
      id INTEGER PRIMARY KEY,
      user_id INTEGER NOT NULL,
      description TEXT NOT NULL,
      credits_change INTEGER NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY(user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS images (
      id INTEGER PRIMARY KEY,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      status TEXT NOT NULL,
      source TEXT NOT NULL,
      preview_url TEXT NOT NULL,
      processed_filename TEXT NOT NULL,
      created_at TEXT NOT NULL,
      width INTEGER,
      height INTEGER,
      FOREIGN KEY(user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS image_jobs (
      id INTEGER PRIMARY KEY,
      image_id INTEGER NOT NULL,
      status TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY(image_id) REFERENCES images(id)
    );
  `);

  seedDatabase(db);
  return db;
}
