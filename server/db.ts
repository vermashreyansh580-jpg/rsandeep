import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import {
  INITIAL_FAQS,
  INITIAL_PACKAGES,
  INITIAL_PHOTOS,
  INITIAL_REVIEWS,
  INITIAL_SERVICES,
  INITIAL_SETTINGS,
  INITIAL_VIDEOS,
  type SeedSettings,
} from './seed';

const DATA_DIR = path.resolve(process.cwd(), 'data');
export const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
export const UPLOADS_TMP_DIR = path.join(DATA_DIR, 'uploads_tmp');
const DB_PATH = path.join(DATA_DIR, 'studio.db');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_TMP_DIR, { recursive: true });

export const db = new DatabaseSync(DB_PATH);

export function initDatabase(): void {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS admin_config (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      password_salt TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      claimed_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS photo_categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      slug TEXT NOT NULL UNIQUE,
      description TEXT NOT NULL DEFAULT '',
      cover_url TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS photos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      url TEXT NOT NULL,
      thumb_url TEXT NOT NULL DEFAULT '',
      alt TEXT NOT NULL,
      is_hero INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT NOT NULL,
      short_description TEXT NOT NULL,
      full_description TEXT NOT NULL,
      cover_url TEXT NOT NULL,
      starting_price TEXT NOT NULL,
      category_link TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS videos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      youtube_id TEXT NOT NULL,
      venue TEXT NOT NULL,
      category TEXT NOT NULL,
      thumbnail_url TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS packages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      features TEXT NOT NULL,
      is_featured INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_name TEXT NOT NULL,
      event_info TEXT NOT NULL,
      quote TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      event_type TEXT NOT NULL,
      event_date TEXT NOT NULL DEFAULT '',
      venue TEXT NOT NULL DEFAULT '',
      package_name TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Safe migration for pre-existing studio.db files lacking thumb_url
  const photoCols = db.prepare('PRAGMA table_info(photos)').all() as Array<{ name: string }>;
  if (!photoCols.some((c) => c.name === 'thumb_url')) {
    db.exec("ALTER TABLE photos ADD COLUMN thumb_url TEXT NOT NULL DEFAULT ''");
  }

  seedIfEmpty();
  ensureDefaultCategories();
}

function ensureDefaultCategories(): void {
  const defaults = [
    {
      name: 'Bridal',
      slug: 'bridal',
      description: 'Fine-art bridal portraits, velvet lehengas, kundan jewellery, mehndi & veil reveals.',
      sortOrder: 1,
    },
    {
      name: 'Wedding & Reception',
      slug: 'wedding-reception',
      description: 'Sacred mandap pheras, romantic stage dances, jaimala celebrations & reception portraits.',
      sortOrder: 2,
    },
    {
      name: 'Haldi Ceremony',
      slug: 'haldi-ceremony',
      description: 'Joyful turmeric rituals, candid water splashes, floral backdrops & lively family moments.',
      sortOrder: 3,
    },
    {
      name: 'Maternity',
      slug: 'maternity',
      description: 'Designer trailing gown motherhood sessions in Gorakhpur & Maharajganj.',
      sortOrder: 4,
    },
    {
      name: 'Studio & Awards',
      slug: 'studio-awards',
      description: 'Founder R Sandeep, Nikon Z Cinema rigs, state honors & happy wedding families.',
      sortOrder: 5,
    },
  ];
  const countRow = db.prepare('SELECT COUNT(*) as c FROM photo_categories').get() as { c: number };
  if (countRow.c === 0) {
    const insertCat = db.prepare(
      'INSERT OR IGNORE INTO photo_categories (name, slug, description, cover_url, sort_order) VALUES (?, ?, ?, ?, ?)'
    );
    for (const d of defaults) {
      const firstPhoto = db
        .prepare('SELECT url FROM photos WHERE lower(category) = lower(?) ORDER BY sort_order ASC, id ASC LIMIT 1')
        .get(d.name) as { url: string } | undefined;
      insertCat.run(d.name, d.slug, d.description, firstPhoto?.url || '', d.sortOrder);
    }
    // Also register any extra distinct category already present in photos table
    const existingCats = db.prepare('SELECT DISTINCT category FROM photos').all() as Array<{ category: string }>;
    let nextOrder = 4;
    for (const row of existingCats) {
      const catName = (row.category || '').trim();
      if (!catName) continue;
      const slug = catName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || `album-${nextOrder}`;
      const firstPhoto = db
        .prepare('SELECT url FROM photos WHERE lower(category) = lower(?) ORDER BY sort_order ASC, id ASC LIMIT 1')
        .get(catName) as { url: string } | undefined;
      insertCat.run(catName, slug, '', firstPhoto?.url || '', nextOrder++);
    }
  }
}

function seedIfEmpty(): void {
  const settingsCount = db.prepare('SELECT COUNT(*) as c FROM settings').get() as { c: number };
  if (settingsCount.c === 0) {
    const insertSetting = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?)');
    for (const [k, v] of Object.entries(INITIAL_SETTINGS)) {
      insertSetting.run(k, String(v));
    }
  }

  const photosCount = db.prepare('SELECT COUNT(*) as c FROM photos').get() as { c: number };
  if (photosCount.c === 0) {
    const stmt = db.prepare(
      'INSERT INTO photos (title, category, url, thumb_url, alt, is_hero, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    for (const p of INITIAL_PHOTOS) {
      stmt.run(p.title, p.category, p.url, '', p.alt, p.isHero, p.sortOrder);
    }
  }

  const servicesCount = db.prepare('SELECT COUNT(*) as c FROM services').get() as { c: number };
  if (servicesCount.c === 0) {
    const stmt = db.prepare(
      'INSERT INTO services (title, slug, short_description, full_description, cover_url, starting_price, category_link, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    );
    for (const s of INITIAL_SERVICES) {
      stmt.run(
        s.title,
        s.slug,
        s.shortDescription,
        s.fullDescription,
        s.coverUrl,
        s.startingPrice,
        s.categoryLink,
        s.sortOrder
      );
    }
  }

  const videosCount = db.prepare('SELECT COUNT(*) as c FROM videos').get() as { c: number };
  if (videosCount.c === 0) {
    const stmt = db.prepare(
      'INSERT INTO videos (title, youtube_id, venue, category, thumbnail_url, sort_order) VALUES (?, ?, ?, ?, ?, ?)'
    );
    for (const v of INITIAL_VIDEOS) {
      stmt.run(v.title, v.youtubeId, v.venue, v.category, v.thumbnailUrl, v.sortOrder);
    }
  }

  const packagesCount = db.prepare('SELECT COUNT(*) as c FROM packages').get() as { c: number };
  if (packagesCount.c === 0) {
    const stmt = db.prepare(
      'INSERT INTO packages (name, price, subtitle, features, is_featured, sort_order) VALUES (?, ?, ?, ?, ?, ?)'
    );
    for (const p of INITIAL_PACKAGES) {
      stmt.run(p.name, p.price, p.subtitle, p.features, p.isFeatured, p.sortOrder);
    }
  }

  const reviewsCount = db.prepare('SELECT COUNT(*) as c FROM reviews').get() as { c: number };
  if (reviewsCount.c === 0) {
    const stmt = db.prepare(
      'INSERT INTO reviews (client_name, event_info, quote, rating, sort_order) VALUES (?, ?, ?, ?, ?)'
    );
    for (const r of INITIAL_REVIEWS) {
      stmt.run(r.clientName, r.eventInfo, r.quote, r.rating, r.sortOrder);
    }
  }

  const faqsCount = db.prepare('SELECT COUNT(*) as c FROM faqs').get() as { c: number };
  if (faqsCount.c === 0) {
    const stmt = db.prepare('INSERT INTO faqs (question, answer, sort_order) VALUES (?, ?, ?)');
    for (const f of INITIAL_FAQS) {
      stmt.run(f.question, f.answer, f.sortOrder);
    }
  }
}

export function getAllSettings(): SeedSettings {
  const rows = db.prepare('SELECT key, value FROM settings').all() as Array<{ key: string; value: string }>;
  const map: Record<string, string> = { ...INITIAL_SETTINGS };
  for (const row of rows) {
    map[row.key] = row.value;
  }
  return map as unknown as SeedSettings;
}

export interface CategoryWithCount {
  id: number;
  name: string;
  slug: string;
  description: string;
  coverUrl: string;
  sortOrder: number;
  photoCount: number;
}

export function getCategoriesWithCounts(): CategoryWithCount[] {
  const rows = db
    .prepare(
      `SELECT
        c.id,
        c.name,
        c.slug,
        c.description,
        c.cover_url as coverUrl,
        c.sort_order as sortOrder,
        COUNT(p.id) as photoCount
      FROM photo_categories c
      LEFT JOIN photos p ON lower(p.category) = lower(c.name)
      GROUP BY c.id
      ORDER BY c.sort_order ASC, c.id ASC`
    )
    .all() as unknown as CategoryWithCount[];

  return rows.map((row) => {
    let cover = row.coverUrl;
    if (!cover) {
      const first = db
        .prepare(
          "SELECT CASE WHEN thumb_url != '' THEN thumb_url ELSE url END as preview FROM photos WHERE lower(category) = lower(?) ORDER BY sort_order ASC, id DESC LIMIT 1"
        )
        .get(row.name) as { preview: string } | undefined;
      cover = first?.preview || '';
    }
    return {
      ...row,
      photoCount: Number(row.photoCount || 0),
      coverUrl: cover,
    };
  });
}

export function getPhotosChunk(params: { category?: string; offset?: number; limit?: number }) {
  const cat = (params.category || '').trim();
  const offset = Math.max(0, Math.floor(Number(params.offset) || 0));
  const limit = Math.min(48, Math.max(1, Math.floor(Number(params.limit) || 12)));

  const hasFilter = Boolean(cat && cat.toLowerCase() !== 'all');
  const totalRow = (
    hasFilter
      ? db.prepare('SELECT COUNT(*) as c FROM photos WHERE lower(category) = lower(?)').get(cat)
      : db.prepare('SELECT COUNT(*) as c FROM photos').get()
  ) as { c: number };
  const total = Number(totalRow?.c || 0);

  const photos = hasFilter
    ? db
        .prepare(
          'SELECT id, title, category, url, thumb_url as thumbUrl, alt, is_hero as isHero, sort_order as sortOrder, created_at as createdAt FROM photos WHERE lower(category) = lower(?) ORDER BY sort_order ASC, id DESC LIMIT ? OFFSET ?'
        )
        .all(cat, limit, offset)
    : db
        .prepare(
          'SELECT id, title, category, url, thumb_url as thumbUrl, alt, is_hero as isHero, sort_order as sortOrder, created_at as createdAt FROM photos ORDER BY sort_order ASC, id DESC LIMIT ? OFFSET ?'
        )
        .all(limit, offset);

  return {
    photos,
    total,
    offset,
    limit,
    hasMore: offset + photos.length < total,
  };
}

export function getPublicContent() {
  return {
    settings: getAllSettings(),
    categories: getCategoriesWithCounts(),
    photos: db
      .prepare(
        'SELECT id, title, category, url, thumb_url as thumbUrl, alt, is_hero as isHero, sort_order as sortOrder, created_at as createdAt FROM photos WHERE is_hero = 1 ORDER BY sort_order ASC, id DESC'
      )
      .all(),
    totalPhotoCount: Number((db.prepare('SELECT COUNT(*) as c FROM photos').get() as { c: number })?.c || 0),
    services: db
      .prepare(
        'SELECT id, title, slug, short_description as shortDescription, full_description as fullDescription, cover_url as coverUrl, starting_price as startingPrice, category_link as categoryLink, sort_order as sortOrder FROM services ORDER BY sort_order ASC, id ASC'
      )
      .all(),
    videos: db
      .prepare(
        'SELECT id, title, youtube_id as youtubeId, venue, category, thumbnail_url as thumbnailUrl, sort_order as sortOrder FROM videos ORDER BY sort_order ASC, id DESC'
      )
      .all(),
    packages: db
      .prepare(
        'SELECT id, name, price, subtitle, features, is_featured as isFeatured, sort_order as sortOrder FROM packages ORDER BY sort_order ASC, id ASC'
      )
      .all(),
    reviews: db
      .prepare(
        'SELECT id, client_name as clientName, event_info as eventInfo, quote, rating, sort_order as sortOrder FROM reviews ORDER BY sort_order ASC, id DESC'
      )
      .all(),
    faqs: db
      .prepare(
        'SELECT id, question, answer, sort_order as sortOrder FROM faqs ORDER BY sort_order ASC, id ASC'
      )
      .all(),
  };
}
