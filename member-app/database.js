
import * as SQLite from 'expo-sqlite';

const dbPromise = SQLite.openDatabaseAsync('wisam_university.db');

export async function initDatabase() {
  const db = await dbPromise;

  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT,
      job_title TEXT,
      department TEXT,
      university TEXT,
      phone TEXT
    );

    CREATE TABLE IF NOT EXISTS news (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS salaries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      month TEXT,
      year INTEGER,
      amount REAL,
      details TEXT
    );

    CREATE TABLE IF NOT EXISTS documents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      file_path TEXT,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS family (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT,
      relationship TEXT,
      birth_date TEXT
    );

    CREATE TABLE IF NOT EXISTS sync_history (
      id TEXT PRIMARY KEY,
      update_type TEXT,
      received_at TEXT
    );
  `);

  return true;
}

export async function getNews() {
  const db = await dbPromise;

  return db.getAllAsync(
    'SELECT * FROM news ORDER BY created_at DESC'
  );
}

export async function saveNews(item) {
  const db = await dbPromise;

  await db.runAsync(
    `INSERT OR REPLACE INTO news
     (id, title, content, created_at)
     VALUES (?, ?, ?, ?)`,
    item.id,
    item.title,
    item.content,
    item.created_at
  );
}

export async function getProfile() {
  const db = await dbPromise;

  return db.getFirstAsync(
    'SELECT * FROM profile ORDER BY id DESC LIMIT 1'
  );
}

export async function saveProfile(profile) {
  const db = await dbPromise;

  await db.runAsync(
    `INSERT INTO profile
     (full_name, job_title, department, university, phone)
     VALUES (?, ?, ?, ?, ?)`,
    profile.full_name,
    profile.job_title,
    profile.department,
    profile.university,
    profile.phone
  );
}
