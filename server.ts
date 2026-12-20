import { execFile } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import {
  db,
  getAllSettings,
  getCategoriesWithCounts,
  getPhotosChunk,
  getPublicContent,
  initDatabase,
  UPLOADS_DIR,
  UPLOADS_TMP_DIR,
} from './server/db';
import {
  detectImageSignature,
  extractYouTubeId,
  hashPassword,
  isSafeMediaUrl,
  isValidUploadId,
  resolveSafeUploadPath,
  safeCompareStrings,
  sanitizeText,
  signSessionToken,
  slugifyCategoryName,
  verifyPasswordHash,
  verifySessionToken,
} from './server/security';

const execFileAsync = promisify(execFile);
import {
  buildLlmsFullText,
  buildLlmsSummaryText,
  renderAboutPageHtml,
  renderStudioGuideHtml,
  type SeoBundle,
} from './server/seoPages';
import type { SeedSettings } from './server/seed';

dotenv.config();
initDatabase();

const PORT = Number(process.env.PORT) || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '10mb' }));

// Serve uploaded images safely with path confinement
app.get('/uploads/:filename', (req: Request, res: Response) => {
  const safePath = resolveSafeUploadPath(UPLOADS_DIR, String(req.params.filename || ''));
  if (!safePath || !fs.existsSync(safePath)) {
    res.status(404).end();
    return;
  }
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.sendFile(safePath);
});

function getSeoBundle(): SeoBundle {
  const settings = getAllSettings() as unknown as SeedSettings;
  const services = db
    .prepare(
      'SELECT title, starting_price as startingPrice, short_description as shortDescription, full_description as fullDescription FROM services ORDER BY sort_order ASC'
    )
    .all() as unknown as SeoBundle['services'];
  const packages = db
    .prepare('SELECT name, price, subtitle, features FROM packages ORDER BY sort_order ASC')
    .all() as unknown as SeoBundle['packages'];
  const reviews = db
    .prepare('SELECT client_name as clientName, event_info as eventInfo, quote, rating FROM reviews ORDER BY sort_order ASC')
    .all() as unknown as SeoBundle['reviews'];
  const faqs = db
    .prepare('SELECT question, answer FROM faqs ORDER BY sort_order ASC')
    .all() as unknown as SeoBundle['faqs'];
  const videos = db
    .prepare('SELECT title, youtube_id as youtubeId, venue, category FROM videos ORDER BY sort_order ASC')
    .all() as unknown as SeoBundle['videos'];
  const photoCountRow = db.prepare('SELECT COUNT(*) as c FROM photos').get() as { c: number };
  return {
    settings,
    services,
    packages,
    reviews,
    faqs,
    videos,
    photoCount: Number(photoCountRow?.c || 0),
  };
}

// SEO, AEO & GEO crawler endpoints (identical transparent content for humans and crawlers — zero cloaking)
app.get('/robots.txt', (_req: Request, res: Response) => {
  const s = getAllSettings();
  const base = (process.env.APP_URL || s.domainUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  res.type('text/plain').send(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/admin/',
      '',
      'User-agent: GPTBot',
      'Allow: /',
      'User-agent: OAI-SearchBot',
      'Allow: /',
      'User-agent: ChatGPT-User',
      'Allow: /',
      'User-agent: ClaudeBot',
      'Allow: /',
      'User-agent: Google-Extended',
      'Allow: /',
      'User-agent: PerplexityBot',
      'Allow: /',
      'User-agent: Applebot-Extended',
      'Allow: /',
      '',
      `Sitemap: ${base}/sitemap.xml`,
      `Sitemap: ${base}/image-sitemap.xml`,
    ].join('\n')
  );
});

app.get('/llms.txt', (_req: Request, res: Response) => {
  res.type('text/plain; charset=utf-8').send(buildLlmsSummaryText(getSeoBundle()));
});

app.get('/llms-full.txt', (_req: Request, res: Response) => {
  res.type('text/plain; charset=utf-8').send(buildLlmsFullText(getSeoBundle()));
});

// Dedicated white-hat SSR pages readable identically by humans, Googlebot & AI assistants
app.get('/about', (_req: Request, res: Response) => {
  res.type('text/html; charset=utf-8').send(renderAboutPageHtml(getSeoBundle()));
});

app.get('/studio-guide', (_req: Request, res: Response) => {
  res.type('text/html; charset=utf-8').send(renderStudioGuideHtml(getSeoBundle()));
});

app.get('/sitemap.xml', (_req: Request, res: Response) => {
  const s = getAllSettings();
  const base = (s.domainUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  const now = new Date().toISOString().split('T')[0];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${base}/</loc><lastmod>${now}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>${base}/about</loc><lastmod>${now}</lastmod><changefreq>monthly</changefreq><priority>0.95</priority></url>
  <url><loc>${base}/studio-guide</loc><lastmod>${now}</lastmod><changefreq>monthly</changefreq><priority>0.9</priority></url>
  <url><loc>${base}/llms.txt</loc><lastmod>${now}</lastmod><changefreq>monthly</changefreq><priority>0.75</priority></url>
  <url><loc>${base}/llms-full.txt</loc><lastmod>${now}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>${base}/#services</loc><lastmod>${now}</lastmod><changefreq>monthly</changefreq><priority>0.9</priority></url>
  <url><loc>${base}/#portfolio</loc><lastmod>${now}</lastmod><changefreq>weekly</changefreq><priority>0.95</priority></url>
  <url><loc>${base}/#videos</loc><lastmod>${now}</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>${base}/#packages</loc><lastmod>${now}</lastmod><changefreq>monthly</changefreq><priority>0.9</priority></url>
  <url><loc>${base}/#faq</loc><lastmod>${now}</lastmod><changefreq>monthly</changefreq><priority>0.85</priority></url>
  <url><loc>${base}/#contact</loc><lastmod>${now}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>
</urlset>`;
  res.type('application/xml').send(xml);
});

app.get('/image-sitemap.xml', (_req: Request, res: Response) => {
  const s = getAllSettings();
  const base = (s.domainUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  const photos = db.prepare('SELECT title, url, alt FROM photos ORDER BY sort_order ASC LIMIT 60').all() as Array<{
    title: string;
    url: string;
    alt: string;
  }>;
  const esc = (v: string) =>
    v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const items = photos
    .filter((p) => p.url.startsWith('/') || p.url.startsWith('https://'))
    .map((p) => {
      const fullUrl = p.url.startsWith('/') ? `${base}${p.url}` : p.url;
      return `    <image:image>
      <image:loc>${esc(fullUrl)}</image:loc>
      <image:title>${esc(p.title)} — R Sandeep Photography Gorakhpur</image:title>
      <image:caption>${esc(p.alt)}</image:caption>
      <image:geo_location>Gorakhpur, Uttar Pradesh, India</image:geo_location>
    </image:image>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${base}/</loc>
${items}
  </url>
</urlset>`;
  res.type('application/xml').send(xml);
});

// Public site content API
app.get('/api/content', (_req: Request, res: Response) => {
  try {
    res.json(getPublicContent());
  } catch (err) {
    console.error('Content load error:', err);
    res.status(500).json({ error: 'Unable to load studio content.' });
  }
});

// Public photo categories (albums) with counts and cover preview
app.get('/api/categories', (_req: Request, res: Response) => {
  try {
    res.json({ categories: getCategoriesWithCounts() });
  } catch (err) {
    console.error('Categories load error:', err);
    res.status(500).json({ error: 'Unable to load albums.' });
  }
});

// Public chunked photo listing (supports thousands of photos smoothly)
app.get('/api/photos', (req: Request, res: Response) => {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category : '';
    const offset = Number(req.query.offset ?? 0);
    const limit = Number(req.query.limit ?? 12);
    res.json(getPhotosChunk({ category, offset, limit }));
  } catch (err) {
    console.error('Photos chunk load error:', err);
    res.status(500).json({ error: 'Unable to load photos.' });
  }
});

// Public booking enquiry submission (persisted in SQLite)
app.post('/api/enquiries', (req: Request, res: Response) => {
  const name = sanitizeText(req.body?.name, 120);
  const phone = sanitizeText(req.body?.phone, 32);
  const email = sanitizeText(req.body?.email, 160);
  const eventType = sanitizeText(req.body?.eventType, 120) || 'Wedding Photography';
  const eventDate = sanitizeText(req.body?.eventDate, 60);
  const venue = sanitizeText(req.body?.venue, 180);
  const packageName = sanitizeText(req.body?.packageName, 120);
  const message = sanitizeText(req.body?.message, 1500);

  if (!name || !phone || phone.replace(/\D/g, '').length < 8) {
    res.status(400).json({ error: 'Please enter your name and a valid mobile number.' });
    return;
  }

  try {
    const stmt = db.prepare(
      'INSERT INTO enquiries (name, phone, email, event_type, event_date, venue, package_name, message) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    );
    const info = stmt.run(name, phone, email, eventType, eventDate, venue, packageName, message);
    res.status(201).json({
      id: Number(info.lastInsertRowid),
      message: 'Enquiry saved successfully.',
    });
  } catch (err) {
    console.error('Enquiry insert error:', err);
    res.status(500).json({ error: 'Failed to save enquiry.' });
  }
});

// Admin Auth Status (never exposes password or hash!)
function getAdminConfigRow(): { password_salt: string; password_hash: string; claimed_at: string } | undefined {
  return db.prepare('SELECT password_salt, password_hash, claimed_at FROM admin_config WHERE id = 1').get() as
    | { password_salt: string; password_hash: string; claimed_at: string }
    | undefined;
}

app.get('/api/admin/status', (_req: Request, res: Response) => {
  const envConfigured = Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0);
  const row = getAdminConfigRow();
  res.json({
    needsSetup: !envConfigured && !row,
    configuredViaEnv: envConfigured,
  });
});

// One-time first-run admin password claim (locks permanently once claimed or if ADMIN_PASSWORD env is set)
app.post('/api/admin/setup', (req: Request, res: Response) => {
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  if (envPass) {
    res.status(409).json({ error: 'Admin password is already configured via environment secret.' });
    return;
  }
  const existing = getAdminConfigRow();
  if (existing) {
    res.status(409).json({ error: 'Admin password has already been claimed. Please sign in.' });
    return;
  }
  const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
  if (password.length < 6 || password.length > 128) {
    res.status(400).json({ error: 'Password must be between 6 and 128 characters.' });
    return;
  }
  const { salt, hash } = hashPassword(password);
  try {
    db.prepare('INSERT INTO admin_config (id, password_salt, password_hash, claimed_at) VALUES (1, ?, ?, ?)').run(
      salt,
      hash,
      new Date().toISOString()
    );
    const token = signSessionToken(SESSION_SECRET);
    res.status(201).json({ token });
  } catch {
    res.status(409).json({ error: 'Admin password has already been claimed.' });
  }
});

// Password-only Admin Login (Zero Google / OAuth)
const failedLogins = new Map<string, { count: number; lockedUntil: number }>();

app.post('/api/admin/login', (req: Request, res: Response) => {
  const ip = req.ip || 'local';
  const now = Date.now();
  const tracker = failedLogins.get(ip);
  if (tracker && tracker.lockedUntil > now) {
    res.status(429).json({ error: 'Too many incorrect attempts. Please wait a minute and try again.' });
    return;
  }

  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!password) {
    res.status(400).json({ error: 'Please enter the admin password.' });
    return;
  }

  const envPass = process.env.ADMIN_PASSWORD?.trim();
  let ok = false;
  if (envPass) {
    // Configured environment passcode always takes precedence
    ok = safeCompareStrings(password, envPass);
  } else {
    const row = getAdminConfigRow();
    if (!row) {
      res.status(409).json({ error: 'Admin password is not set yet. Complete first-run setup first.' });
      return;
    }
    ok = verifyPasswordHash(password, { salt: row.password_salt, hash: row.password_hash });
  }

  if (!ok) {
    const nextCount = (tracker?.count || 0) + 1;
    failedLogins.set(ip, {
      count: nextCount,
      lockedUntil: nextCount >= 5 ? now + 60_000 : 0,
    });
    res.status(401).json({ error: 'Incorrect password.' });
    return;
  }

  failedLogins.delete(ip);
  const token = signSessionToken(SESSION_SECRET);
  res.json({ token });
});

// Firebase ID Token verification via Google public x509 certs (zero IAM / zero extra dependency)
const ADMIN_AUTH_EMAIL = 'vermashreyansh580@gmail.com';
const FIREBASE_PROJECT_ID = (() => {
  try {
    const raw = fs.readFileSync(path.resolve(process.cwd(), 'firebase-applet-config.json'), 'utf8');
    const parsed = JSON.parse(raw) as { projectId?: string };
    return typeof parsed.projectId === 'string' && parsed.projectId.trim() ? parsed.projectId.trim() : '';
  } catch {
    return '';
  }
})();

let googleCertsCache: { certs: Record<string, string>; expiresAt: number } | null = null;

async function getGoogleSecureTokenCerts(): Promise<Record<string, string>> {
  if (googleCertsCache && googleCertsCache.expiresAt > Date.now()) {
    return googleCertsCache.certs;
  }
  const resp = await fetch(
    'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com'
  );
  if (!resp.ok) throw new Error('Could not fetch Google public certs.');
  const certs = (await resp.json()) as Record<string, string>;
  const cc = resp.headers.get('cache-control') || '';
  const maxAgeMatch = cc.match(/max-age=(\d+)/i);
  const ttlMs = maxAgeMatch ? Math.max(60, Number(maxAgeMatch[1])) * 1000 : 3600_000;
  googleCertsCache = { certs, expiresAt: Date.now() + ttlMs };
  return certs;
}

function decodeJwtPart(part: string): Record<string, unknown> | null {
  try {
    const json = Buffer.from(part, 'base64url').toString('utf8');
    const parsed = JSON.parse(json) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

async function verifyFirebaseAdminIdToken(idToken: string): Promise<boolean> {
  if (!FIREBASE_PROJECT_ID || !idToken) return false;
  const parts = idToken.split('.');
  if (parts.length !== 3) return false;
  const [headerB64, payloadB64, sigB64] = parts;
  const header = decodeJwtPart(headerB64);
  const payload = decodeJwtPart(payloadB64);
  if (!header || !payload) return false;
  if (header.alg !== 'RS256' || typeof header.kid !== 'string') return false;

  const nowSec = Math.floor(Date.now() / 1000);
  const issExpected = `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`;
  const exp = Number(payload.exp);
  const iat = Number(payload.iat);
  if (payload.iss !== issExpected || payload.aud !== FIREBASE_PROJECT_ID) return false;
  if (!Number.isFinite(exp) || exp <= nowSec) return false;
  if (!Number.isFinite(iat) || iat > nowSec + 60) return false;
  if (typeof payload.sub !== 'string' || !payload.sub.trim()) return false;
  if (payload.email !== ADMIN_AUTH_EMAIL || payload.email_verified !== true) return false;

  try {
    const certs = await getGoogleSecureTokenCerts();
    const certPem = certs[header.kid];
    if (!certPem) return false;
    const verifier = crypto.createVerify('RSA-SHA256');
    verifier.update(`${headerB64}.${payloadB64}`);
    verifier.end();
    const signature = Buffer.from(sigB64, 'base64url');
    return verifier.verify(certPem, signature);
  } catch {
    return false;
  }
}

// Bearer token middleware for all protected /api/admin/* mutations and reads
async function requireAdmin(req: Request, res: Response, next: NextFunction): Promise<void> {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    res.status(401).json({ error: 'Admin session expired or unauthorized.' });
    return;
  }
  if (verifySessionToken(token, SESSION_SECRET)) {
    next();
    return;
  }
  const firebaseOk = await verifyFirebaseAdminIdToken(token);
  if (!firebaseOk) {
    res.status(401).json({ error: 'Admin session expired or unauthorized.' });
    return;
  }
  next();
}

// Change password (when not overridden by ADMIN_PASSWORD env)
app.post('/api/admin/change-password', requireAdmin, (req: Request, res: Response) => {
  if (process.env.ADMIN_PASSWORD?.trim()) {
    res.status(400).json({ error: 'Password is managed by the ADMIN_PASSWORD environment secret.' });
    return;
  }
  const currentPassword = typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
  const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword.trim() : '';
  if (newPassword.length < 6 || newPassword.length > 128) {
    res.status(400).json({ error: 'New password must be between 6 and 128 characters.' });
    return;
  }
  const row = getAdminConfigRow();
  if (!row || !verifyPasswordHash(currentPassword, { salt: row.password_salt, hash: row.password_hash })) {
    res.status(401).json({ error: 'Current password is incorrect.' });
    return;
  }
  const { salt, hash } = hashPassword(newPassword);
  db.prepare('UPDATE admin_config SET password_salt = ?, password_hash = ?, claimed_at = ? WHERE id = 1').run(
    salt,
    hash,
    new Date().toISOString()
  );
  res.json({ ok: true });
});

// Update site settings
const ALLOWED_SETTING_KEYS = new Set([
  'brandName',
  'tagline',
  'heroHeading',
  'heroSubheading',
  'aboutHeading',
  'aboutBody',
  'aboutExtended',
  'founderName',
  'founderRole',
  'founderQuote',
  'founderBio',
  'primaryPhone',
  'secondaryPhone',
  'maharajganjPhone',
  'whatsappNumber',
  'email',
  'instagramUrl',
  'instagramHandle',
  'youtubeUrl',
  'facebookUrl',
  'gorakhpurAddress',
  'gorakhpurMapsUrl',
  'maharajganjAddress',
  'maharajganjMapsUrl',
  'experienceYears',
  'filmsDelivered',
  'instagramFollowers',
  'serviceAreas',
]);

app.put('/api/admin/settings', requireAdmin, (req: Request, res: Response) => {
  const input = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
  const stmt = db.prepare(
    'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value'
  );
  let updated = 0;
  for (const [k, v] of Object.entries(input)) {
    if (!ALLOWED_SETTING_KEYS.has(k)) continue;
    const str = sanitizeText(v, 2000);
    if (k.endsWith('Url') && str && !isSafeMediaUrl(str)) continue;
    stmt.run(k, str);
    updated++;
  }
  res.json({ updated, settings: getAllSettings() });
});

const CHUNK_SIZE_BYTES = 4 * 1024 * 1024; // 4 MB binary chunks
const MAX_UPLOAD_BYTES = 300 * 1024 * 1024; // 300 MB per DSLR photo
const MAX_UPLOAD_CHUNKS = Math.ceil(MAX_UPLOAD_BYTES / CHUNK_SIZE_BYTES) + 2;

interface UploadSession {
  uploadId: string;
  filename: string;
  totalSize: number;
  totalChunks: number;
  receivedChunks: Set<number>;
  createdAt: number;
}

const activeUploads = new Map<string, UploadSession>();

function cleanupUploadSession(uploadId: string): void {
  const session = activeUploads.get(uploadId);
  activeUploads.delete(uploadId);
  const count = session ? session.totalChunks : 0;
  for (let i = 0; i < count; i++) {
    const partPath = path.join(UPLOADS_TMP_DIR, `${uploadId}.part.${i}`);
    if (fs.existsSync(partPath)) {
      try {
        fs.unlinkSync(partPath);
      } catch {
        // ignore cleanup error
      }
    }
  }
  const rawPath = path.join(UPLOADS_TMP_DIR, `${uploadId}.raw`);
  if (fs.existsSync(rawPath)) {
    try {
      fs.unlinkSync(rawPath);
    } catch {
      // ignore cleanup error
    }
  }
}

function pruneExpiredUploads(): void {
  const cutoff = Date.now() - 30 * 60 * 1000;
  for (const [id, session] of activeUploads.entries()) {
    if (session.createdAt < cutoff) {
      cleanupUploadSession(id);
    }
  }
}

function deleteUploadedFileIfLocal(url: string | undefined | null): void {
  if (!url || !url.startsWith('/uploads/')) return;
  const file = resolveSafeUploadPath(UPLOADS_DIR, path.basename(url));
  if (file && fs.existsSync(file)) {
    try {
      fs.unlinkSync(file);
    } catch {
      // ignore
    }
  }
}

// Step 1: Initialize chunked binary upload (for large 60MB-200MB DSLR images)
app.post('/api/admin/uploads/init', requireAdmin, (req: Request, res: Response) => {
  pruneExpiredUploads();
  const filename = sanitizeText(req.body?.filename, 200);
  const totalSize = Number(req.body?.totalSize);
  const totalChunks = Math.floor(Number(req.body?.totalChunks));

  if (
    !filename ||
    !Number.isFinite(totalSize) ||
    totalSize <= 0 ||
    totalSize > MAX_UPLOAD_BYTES ||
    !Number.isInteger(totalChunks) ||
    totalChunks <= 0 ||
    totalChunks > MAX_UPLOAD_CHUNKS
  ) {
    res.status(400).json({ error: 'Invalid upload metadata or file exceeds 300 MB limit.' });
    return;
  }

  const uploadId = crypto.randomBytes(16).toString('hex');
  activeUploads.set(uploadId, {
    uploadId,
    filename,
    totalSize,
    totalChunks,
    receivedChunks: new Set(),
    createdAt: Date.now(),
  });

  res.status(201).json({
    uploadId,
    chunkSize: CHUNK_SIZE_BYTES,
  });
});

// Step 2: Upload a single binary chunk (raw application/octet-stream, max 8 MB per request)
app.put(
  '/api/admin/uploads/:uploadId/chunk',
  requireAdmin,
  express.raw({ type: 'application/octet-stream', limit: '8mb' }),
  (req: Request, res: Response) => {
    const uploadId = String(req.params.uploadId || '');
    const chunkIndex = Math.floor(Number(req.query.index));
    if (!isValidUploadId(uploadId)) {
      res.status(400).json({ error: 'Invalid upload ID.' });
      return;
    }
    const session = activeUploads.get(uploadId);
    if (!session) {
      res.status(404).json({ error: 'Upload session not found or expired.' });
      return;
    }
    if (!Number.isInteger(chunkIndex) || chunkIndex < 0 || chunkIndex >= session.totalChunks) {
      res.status(400).json({ error: 'Invalid chunk index.' });
      return;
    }
    const body = req.body;
    if (!Buffer.isBuffer(body) || body.length === 0) {
      res.status(400).json({ error: 'Chunk body is empty.' });
      return;
    }

    const partPath = path.join(UPLOADS_TMP_DIR, `${uploadId}.part.${chunkIndex}`);
    fs.writeFileSync(partPath, body);
    session.receivedChunks.add(chunkIndex);

    res.json({
      ok: true,
      index: chunkIndex,
      received: session.receivedChunks.size,
      totalChunks: session.totalChunks,
    });
  }
);

// Step 3: Assemble chunks, verify magic bytes, and generate full uncropped + fast thumbnail WebP/JPG
app.post('/api/admin/uploads/:uploadId/complete', requireAdmin, async (req: Request, res: Response) => {
  const uploadId = String(req.params.uploadId || '');
  if (!isValidUploadId(uploadId)) {
    res.status(400).json({ error: 'Invalid upload ID.' });
    return;
  }
  const session = activeUploads.get(uploadId);
  if (!session) {
    res.status(404).json({ error: 'Upload session not found or expired.' });
    return;
  }
  if (session.receivedChunks.size !== session.totalChunks) {
    res.status(400).json({
      error: `Missing chunks (${session.receivedChunks.size}/${session.totalChunks} received).`,
    });
    return;
  }

  const rawPath = path.join(UPLOADS_TMP_DIR, `${uploadId}.raw`);
  let originalBytes = 0;

  try {
    const outStream = fs.createWriteStream(rawPath);
    await new Promise<void>((resolve, reject) => {
      outStream.on('error', reject);
      (async () => {
        try {
          for (let i = 0; i < session.totalChunks; i++) {
            const partPath = path.join(UPLOADS_TMP_DIR, `${uploadId}.part.${i}`);
            const chunkBuf = await fs.promises.readFile(partPath);
            originalBytes += chunkBuf.length;
            if (!outStream.write(chunkBuf)) {
              await new Promise<void>((r) => outStream.once('drain', () => r()));
            }
            await fs.promises.unlink(partPath).catch(() => {});
          }
          outStream.end(() => resolve());
        } catch (err) {
          outStream.destroy();
          reject(err);
        }
      })();
    });

    // Validate genuine image magic bytes
    const fd = fs.openSync(rawPath, 'r');
    const header = Buffer.alloc(16);
    fs.readSync(fd, header, 0, 16, 0);
    fs.closeSync(fd);

    const detectedExt = detectImageSignature(header);
    if (!detectedExt) {
      cleanupUploadSession(uploadId);
      res.status(400).json({ error: 'Uploaded file is not a valid JPEG, PNG, or WebP image.' });
      return;
    }

    const stamp = `${Date.now()}_${crypto.randomBytes(5).toString('hex')}`;
    const fullName = `full_${stamp}.webp`;
    const thumbName = `thumb_${stamp}.webp`;
    const fullPath = resolveSafeUploadPath(UPLOADS_DIR, fullName);
    const thumbPath = resolveSafeUploadPath(UPLOADS_DIR, thumbName);

    if (!fullPath || !thumbPath) {
      cleanupUploadSession(uploadId);
      res.status(500).json({ error: 'Invalid upload destination.' });
      return;
    }

    // Optimize via ImageMagick preserving full uncropped aspect ratio & EXIF orientation.
    // Prefix with the magic-byte-validated coder so ImageMagick never treats `.raw` as camera RAW.
    const imCoder = detectedExt === '.png' ? 'png' : detectedExt === '.webp' ? 'webp' : 'jpeg';
    let finalFullUrl = '';
    let finalThumbUrl = '';
    let optimizedBytes = originalBytes;
    try {
      await execFileAsync('convert', [
        `${imCoder}:${rawPath}[0]`,
        '-auto-orient',
        '-resize',
        '2400x2400>',
        '-strip',
        '-quality',
        '86',
        fullPath,
      ]);
      await execFileAsync('convert', [
        fullPath,
        '-resize',
        '960x960>',
        '-strip',
        '-quality',
        '80',
        thumbPath,
      ]);
      finalFullUrl = `/uploads/${fullName}`;
      finalThumbUrl = `/uploads/${thumbName}`;
      optimizedBytes = fs.statSync(fullPath).size;
    } catch {
      // Fallback: copy raw validated file directly if ImageMagick fails
      const fallbackName = `studio_${stamp}${detectedExt}`;
      const fallbackPath = resolveSafeUploadPath(UPLOADS_DIR, fallbackName);
      if (!fallbackPath) {
        cleanupUploadSession(uploadId);
        res.status(500).json({ error: 'Failed to store uploaded file.' });
        return;
      }
      fs.copyFileSync(rawPath, fallbackPath);
      finalFullUrl = `/uploads/${fallbackName}`;
      finalThumbUrl = finalFullUrl;
      optimizedBytes = fs.statSync(fallbackPath).size;
    }

    cleanupUploadSession(uploadId);
    res.status(201).json({
      url: finalFullUrl,
      thumbUrl: finalThumbUrl,
      originalBytes,
      optimizedBytes,
    });
  } catch (err) {
    console.error('Chunk assemble error:', err);
    cleanupUploadSession(uploadId);
    res.status(500).json({ error: 'Failed to assemble uploaded image.' });
  }
});

app.delete('/api/admin/uploads/:uploadId', requireAdmin, (req: Request, res: Response) => {
  const uploadId = String(req.params.uploadId || '');
  if (!isValidUploadId(uploadId)) {
    res.status(400).json({ error: 'Invalid upload ID.' });
    return;
  }
  cleanupUploadSession(uploadId);
  res.json({ ok: true });
});

// Safe single image upload (base64 data URL fallback for small files)
app.post('/api/admin/upload', requireAdmin, (req: Request, res: Response) => {
  const dataUrl = typeof req.body?.dataUrl === 'string' ? req.body.dataUrl : '';
  const match = dataUrl.match(/^data:image\/(jpeg|jpg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    res.status(400).json({ error: 'Only JPEG, PNG, or WebP images are allowed.' });
    return;
  }
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length === 0 || buffer.length > 6 * 1024 * 1024) {
    res.status(400).json({ error: 'Image size must be under 6 MB. Use chunked upload for larger files.' });
    return;
  }
  const ext = detectImageSignature(buffer);
  if (!ext) {
    res.status(400).json({ error: 'Invalid image file.' });
    return;
  }
  const filename = `studio_${Date.now()}_${crypto.randomBytes(6).toString('hex')}${ext}`;
  const target = resolveSafeUploadPath(UPLOADS_DIR, filename);
  if (!target) {
    res.status(400).json({ error: 'Invalid upload path.' });
    return;
  }
  fs.writeFileSync(target, buffer);
  res.status(201).json({ url: `/uploads/${filename}`, thumbUrl: `/uploads/${filename}` });
});

// Categories (Albums) CRUD
app.post('/api/admin/categories', requireAdmin, (req: Request, res: Response) => {
  const name = sanitizeText(req.body?.name, 80);
  const description = sanitizeText(req.body?.description, 260);
  const coverUrl = sanitizeText(req.body?.coverUrl, 500);
  if (!name) {
    res.status(400).json({ error: 'Please enter a category / album name.' });
    return;
  }
  if (coverUrl && !isSafeMediaUrl(coverUrl)) {
    res.status(400).json({ error: 'Invalid cover image URL.' });
    return;
  }
  const existing = db.prepare('SELECT id FROM photo_categories WHERE lower(name) = lower(?)').get(name) as
    | { id: number }
    | undefined;
  if (existing) {
    res.status(409).json({ error: 'An album with this name already exists.' });
    return;
  }
  let slug = slugifyCategoryName(name);
  const slugHit = db.prepare('SELECT id FROM photo_categories WHERE slug = ?').get(slug) as { id: number } | undefined;
  if (slugHit) slug = `${slug}-${Date.now().toString(36)}`;
  const maxRow = db.prepare('SELECT COALESCE(MAX(sort_order), 0) as m FROM photo_categories').get() as { m: number };
  const info = db
    .prepare('INSERT INTO photo_categories (name, slug, description, cover_url, sort_order) VALUES (?, ?, ?, ?, ?)')
    .run(name, slug, description, coverUrl, Number(maxRow.m) + 1);
  res.status(201).json({ id: Number(info.lastInsertRowid), name, slug });
});

app.put('/api/admin/categories/:id', requireAdmin, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid album ID.' });
    return;
  }
  const current = db.prepare('SELECT id, name FROM photo_categories WHERE id = ?').get(id) as
    | { id: number; name: string }
    | undefined;
  if (!current) {
    res.status(404).json({ error: 'Album not found.' });
    return;
  }
  const name = sanitizeText(req.body?.name, 80) || current.name;
  const description = sanitizeText(req.body?.description, 260);
  const coverUrl = sanitizeText(req.body?.coverUrl, 500);
  if (coverUrl && !isSafeMediaUrl(coverUrl)) {
    res.status(400).json({ error: 'Invalid cover image URL.' });
    return;
  }
  const clash = db
    .prepare('SELECT id FROM photo_categories WHERE lower(name) = lower(?) AND id != ?')
    .get(name, id) as { id: number } | undefined;
  if (clash) {
    res.status(409).json({ error: 'Another album already uses this name.' });
    return;
  }
  db.exec('BEGIN');
  try {
    db.prepare('UPDATE photo_categories SET name = ?, description = ?, cover_url = ? WHERE id = ?').run(
      name,
      description,
      coverUrl,
      id
    );
    if (name !== current.name) {
      db.prepare('UPDATE photos SET category = ? WHERE lower(category) = lower(?)').run(name, current.name);
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
  res.json({ ok: true });
});

app.delete('/api/admin/categories/:id', requireAdmin, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid album ID.' });
    return;
  }
  const current = db.prepare('SELECT id, name FROM photo_categories WHERE id = ?').get(id) as
    | { id: number; name: string }
    | undefined;
  if (!current) {
    res.status(404).json({ error: 'Album not found.' });
    return;
  }
  const mode = typeof req.query.mode === 'string' ? req.query.mode : 'delete';
  const moveTo = sanitizeText(req.query.moveTo, 80);

  if (mode === 'move' && moveTo && moveTo.toLowerCase() !== current.name.toLowerCase()) {
    db.exec('BEGIN');
    try {
      db.prepare('UPDATE photos SET category = ? WHERE lower(category) = lower(?)').run(moveTo, current.name);
      db.prepare('DELETE FROM photo_categories WHERE id = ?').run(id);
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
  } else {
    const photosInCat = db
      .prepare('SELECT url, thumb_url as thumbUrl FROM photos WHERE lower(category) = lower(?)')
      .all(current.name) as Array<{ url: string; thumbUrl: string }>;
    db.exec('BEGIN');
    try {
      db.prepare('DELETE FROM photos WHERE lower(category) = lower(?)').run(current.name);
      db.prepare('DELETE FROM photo_categories WHERE id = ?').run(id);
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
    for (const row of photosInCat) {
      deleteUploadedFileIfLocal(row.url);
      if (row.thumbUrl && row.thumbUrl !== row.url) deleteUploadedFileIfLocal(row.thumbUrl);
    }
  }
  res.json({ ok: true });
});

// Photos CRUD (single + bulk create/move/delete)
app.post('/api/admin/photos', requireAdmin, (req: Request, res: Response) => {
  const title = sanitizeText(req.body?.title, 160);
  const category = sanitizeText(req.body?.category, 80) || 'Bridal';
  const url = sanitizeText(req.body?.url, 500);
  const thumbUrl = sanitizeText(req.body?.thumbUrl, 500);
  const alt = sanitizeText(req.body?.alt, 300) || `${title} — R Sandeep Photography Gorakhpur`;
  const isHero = req.body?.isHero ? 1 : 0;
  const sortOrder = Number.isFinite(Number(req.body?.sortOrder)) ? Number(req.body.sortOrder) : 0;

  if (!title || !isSafeMediaUrl(url) || (thumbUrl && !isSafeMediaUrl(thumbUrl))) {
    res.status(400).json({ error: 'Provide a valid title and image URL.' });
    return;
  }
  const info = db
    .prepare('INSERT INTO photos (title, category, url, thumb_url, alt, is_hero, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .run(title, category, url, thumbUrl, alt, isHero, sortOrder);
  // Ensure category exists in photo_categories
  const existsCat = db.prepare('SELECT id FROM photo_categories WHERE lower(name) = lower(?)').get(category);
  if (!existsCat) {
    db.prepare('INSERT OR IGNORE INTO photo_categories (name, slug, description, cover_url, sort_order) VALUES (?, ?, ?, ?, ?)').run(
      category,
      `${slugifyCategoryName(category)}-${Date.now().toString(36)}`,
      '',
      thumbUrl || url,
      99
    );
  }
  res.status(201).json({ id: Number(info.lastInsertRowid) });
});

app.post('/api/admin/photos/bulk-create', requireAdmin, (req: Request, res: Response) => {
  const items = Array.isArray(req.body?.items) ? (req.body.items as Array<Record<string, unknown>>) : [];
  const defaultCategory = sanitizeText(req.body?.category, 80) || 'Bridal';
  if (items.length === 0 || items.length > 200) {
    res.status(400).json({ error: 'Provide between 1 and 200 photos to add.' });
    return;
  }
  const insertedIds: number[] = [];
  const insertStmt = db.prepare(
    'INSERT INTO photos (title, category, url, thumb_url, alt, is_hero, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );
  db.exec('BEGIN');
  try {
    for (const raw of items) {
      const title = sanitizeText(raw?.title, 160) || 'Studio Photograph';
      const category = sanitizeText(raw?.category, 80) || defaultCategory;
      const url = sanitizeText(raw?.url, 500);
      const thumbUrl = sanitizeText(raw?.thumbUrl, 500);
      const alt = sanitizeText(raw?.alt, 300) || `${title} — R Sandeep Photography Gorakhpur`;
      const isHero = raw?.isHero ? 1 : 0;
      if (!isSafeMediaUrl(url) || (thumbUrl && !isSafeMediaUrl(thumbUrl))) continue;
      const info = insertStmt.run(title, category, url, thumbUrl, alt, isHero, 0);
      insertedIds.push(Number(info.lastInsertRowid));
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
  res.status(201).json({ created: insertedIds.length, ids: insertedIds });
});

app.post('/api/admin/photos/bulk-move', requireAdmin, (req: Request, res: Response) => {
  const ids = Array.isArray(req.body?.ids)
    ? (req.body.ids as unknown[]).map((v) => Number(v)).filter((n) => Number.isInteger(n) && n > 0)
    : [];
  const category = sanitizeText(req.body?.category, 80);
  if (ids.length === 0 || !category) {
    res.status(400).json({ error: 'Select photos and a target album.' });
    return;
  }
  const stmt = db.prepare('UPDATE photos SET category = ? WHERE id = ?');
  db.exec('BEGIN');
  try {
    for (const id of ids) stmt.run(category, id);
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
  res.json({ ok: true, moved: ids.length });
});

app.post('/api/admin/photos/bulk-delete', requireAdmin, (req: Request, res: Response) => {
  const ids = Array.isArray(req.body?.ids)
    ? (req.body.ids as unknown[]).map((v) => Number(v)).filter((n) => Number.isInteger(n) && n > 0)
    : [];
  if (ids.length === 0) {
    res.status(400).json({ error: 'Select at least one photo to delete.' });
    return;
  }
  const selectStmt = db.prepare('SELECT url, thumb_url as thumbUrl FROM photos WHERE id = ?');
  const deleteStmt = db.prepare('DELETE FROM photos WHERE id = ?');
  const filesToDelete: string[] = [];

  db.exec('BEGIN');
  try {
    for (const id of ids) {
      const row = selectStmt.get(id) as { url: string; thumbUrl: string } | undefined;
      if (row?.url) filesToDelete.push(row.url);
      if (row?.thumbUrl && row.thumbUrl !== row.url) filesToDelete.push(row.thumbUrl);
      deleteStmt.run(id);
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
  for (const url of filesToDelete) {
    deleteUploadedFileIfLocal(url);
  }
  res.json({ ok: true, deleted: ids.length });
});

app.put('/api/admin/photos/:id', requireAdmin, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid photo ID.' });
    return;
  }
  const existing = db
    .prepare('SELECT id, url, thumb_url as thumbUrl, sort_order as sortOrder FROM photos WHERE id = ?')
    .get(id) as { id: number; url: string; thumbUrl: string; sortOrder: number } | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Photo not found.' });
    return;
  }
  const title = sanitizeText(req.body?.title, 160);
  const category = sanitizeText(req.body?.category, 80) || 'Bridal';
  const url = sanitizeText(req.body?.url, 500) || existing.url;
  const thumbUrl = req.body?.thumbUrl !== undefined ? sanitizeText(req.body.thumbUrl, 500) : existing.thumbUrl;
  const alt = sanitizeText(req.body?.alt, 300) || `${title} — R Sandeep Photography Gorakhpur`;
  const isHero = req.body?.isHero ? 1 : 0;
  const sortOrder = Number.isFinite(Number(req.body?.sortOrder)) ? Number(req.body.sortOrder) : existing.sortOrder;
  if (!title || !isSafeMediaUrl(url) || (thumbUrl && !isSafeMediaUrl(thumbUrl))) {
    res.status(400).json({ error: 'Provide a valid title and image URL.' });
    return;
  }
  db.prepare('UPDATE photos SET title = ?, category = ?, url = ?, thumb_url = ?, alt = ?, is_hero = ?, sort_order = ? WHERE id = ?').run(
    title,
    category,
    url,
    thumbUrl,
    alt,
    isHero,
    sortOrder,
    id
  );
  res.json({ ok: true });
});

app.delete('/api/admin/photos/:id', requireAdmin, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid photo ID.' });
    return;
  }
  const row = db.prepare('SELECT url, thumb_url as thumbUrl FROM photos WHERE id = ?').get(id) as
    | { url: string; thumbUrl: string }
    | undefined;
  db.prepare('DELETE FROM photos WHERE id = ?').run(id);
  deleteUploadedFileIfLocal(row?.url);
  if (row?.thumbUrl && row.thumbUrl !== row.url) {
    deleteUploadedFileIfLocal(row.thumbUrl);
  }
  res.json({ ok: true });
});

// Videos CRUD
app.post('/api/admin/videos', requireAdmin, (req: Request, res: Response) => {
  const title = sanitizeText(req.body?.title, 180);
  const ytInput = sanitizeText(req.body?.youtubeId, 300);
  const youtubeId = extractYouTubeId(ytInput);
  const venue = sanitizeText(req.body?.venue, 180) || 'Gorakhpur, Uttar Pradesh';
  const category = sanitizeText(req.body?.category, 60) || 'Wedding';
  const rawThumb = sanitizeText(req.body?.thumbnailUrl, 500);
  const thumbnailUrl = rawThumb && isSafeMediaUrl(rawThumb)
    ? rawThumb
    : youtubeId
      ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
      : '';

  if (!title || !youtubeId) {
    res.status(400).json({ error: 'Provide a film title and valid YouTube video URL or 11-character ID.' });
    return;
  }
  const info = db
    .prepare('INSERT INTO videos (title, youtube_id, venue, category, thumbnail_url, sort_order) VALUES (?, ?, ?, ?, ?, ?)')
    .run(title, youtubeId, venue, category, thumbnailUrl, 10);
  res.status(201).json({ id: Number(info.lastInsertRowid) });
});

app.delete('/api/admin/videos/:id', requireAdmin, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid video ID.' });
    return;
  }
  db.prepare('DELETE FROM videos WHERE id = ?').run(id);
  res.json({ ok: true });
});

// Packages CRUD
app.post('/api/admin/packages', requireAdmin, (req: Request, res: Response) => {
  const name = sanitizeText(req.body?.name, 120);
  const price = sanitizeText(req.body?.price, 60);
  const subtitle = sanitizeText(req.body?.subtitle, 160);
  const features = sanitizeText(req.body?.features, 1500);
  const isFeatured = req.body?.isFeatured ? 1 : 0;
  if (!name || !price) {
    res.status(400).json({ error: 'Provide package name and price.' });
    return;
  }
  const info = db
    .prepare('INSERT INTO packages (name, price, subtitle, features, is_featured, sort_order) VALUES (?, ?, ?, ?, ?, ?)')
    .run(name, price, subtitle, features, isFeatured, 20);
  res.status(201).json({ id: Number(info.lastInsertRowid) });
});

app.put('/api/admin/packages/:id', requireAdmin, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid package ID.' });
    return;
  }
  const name = sanitizeText(req.body?.name, 120);
  const price = sanitizeText(req.body?.price, 60);
  const subtitle = sanitizeText(req.body?.subtitle, 160);
  const features = sanitizeText(req.body?.features, 1500);
  const isFeatured = req.body?.isFeatured ? 1 : 0;
  if (!name || !price) {
    res.status(400).json({ error: 'Provide package name and price.' });
    return;
  }
  db.prepare('UPDATE packages SET name = ?, price = ?, subtitle = ?, features = ?, is_featured = ? WHERE id = ?').run(
    name,
    price,
    subtitle,
    features,
    isFeatured,
    id
  );
  res.json({ ok: true });
});

app.delete('/api/admin/packages/:id', requireAdmin, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid package ID.' });
    return;
  }
  db.prepare('DELETE FROM packages WHERE id = ?').run(id);
  res.json({ ok: true });
});

// Reviews CRUD
app.post('/api/admin/reviews', requireAdmin, (req: Request, res: Response) => {
  const clientName = sanitizeText(req.body?.clientName, 120);
  const eventInfo = sanitizeText(req.body?.eventInfo, 160);
  const quote = sanitizeText(req.body?.quote, 1000);
  const rating = Math.min(5, Math.max(1, Math.round(Number(req.body?.rating) || 5)));
  if (!clientName || !quote) {
    res.status(400).json({ error: 'Provide client name and review text.' });
    return;
  }
  const info = db
    .prepare('INSERT INTO reviews (client_name, event_info, quote, rating, sort_order) VALUES (?, ?, ?, ?, ?)')
    .run(clientName, eventInfo, quote, rating, 10);
  res.status(201).json({ id: Number(info.lastInsertRowid) });
});

app.delete('/api/admin/reviews/:id', requireAdmin, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid review ID.' });
    return;
  }
  db.prepare('DELETE FROM reviews WHERE id = ?').run(id);
  res.json({ ok: true });
});

// FAQs CRUD (SEO & AEO control)
app.post('/api/admin/faqs', requireAdmin, (req: Request, res: Response) => {
  const question = sanitizeText(req.body?.question, 300);
  const answer = sanitizeText(req.body?.answer, 1500);
  if (!question || !answer) {
    res.status(400).json({ error: 'Provide both question and answer.' });
    return;
  }
  const info = db.prepare('INSERT INTO faqs (question, answer, sort_order) VALUES (?, ?, ?)').run(question, answer, 20);
  res.status(201).json({ id: Number(info.lastInsertRowid) });
});

app.delete('/api/admin/faqs/:id', requireAdmin, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid FAQ ID.' });
    return;
  }
  db.prepare('DELETE FROM faqs WHERE id = ?').run(id);
  res.json({ ok: true });
});

// Admin Enquiries Read / Update Status / Delete
app.get('/api/admin/enquiries', requireAdmin, (_req: Request, res: Response) => {
  const rows = db
    .prepare(
      'SELECT id, name, phone, email, event_type as eventType, event_date as eventDate, venue, package_name as packageName, message, status, created_at as createdAt FROM enquiries ORDER BY id DESC LIMIT 200'
    )
    .all();
  res.json({ enquiries: rows });
});

app.patch('/api/admin/enquiries/:id', requireAdmin, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const status = sanitizeText(req.body?.status, 30);
  if (!Number.isInteger(id) || id <= 0 || !['new', 'contacted', 'booked', 'archived'].includes(status)) {
    res.status(400).json({ error: 'Invalid enquiry update.' });
    return;
  }
  db.prepare('UPDATE enquiries SET status = ? WHERE id = ?').run(status, id);
  res.json({ ok: true });
});

app.delete('/api/admin/enquiries/:id', requireAdmin, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid enquiry ID.' });
    return;
  }
  db.prepare('DELETE FROM enquiries WHERE id = ?').run(id);
  res.json({ ok: true });
});

// Mount Vite in dev, serve dist/ in production
async function start(): Promise<void> {
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`R Sandeep Photography server running on http://0.0.0.0:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
