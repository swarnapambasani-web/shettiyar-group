import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createSessionManager, verifyPassword } from './auth.mjs';
import { initDatabase } from './db.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const STORAGE_ROOT = process.env.STORAGE_ROOT ? path.resolve(process.env.STORAGE_ROOT) : __dirname;
const DATA_DIR = path.join(STORAGE_ROOT, 'data');
const UPLOADS_DIR = path.join(STORAGE_ROOT, 'uploads');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const PORT = Number(process.env.PORT || 4000);
const HOST = process.env.HOST || '0.0.0.0';
const MAX_JSON_BYTES = 1024 * 1024; // 1 MB
const MAX_UPLOAD_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_UPLOAD_FILES_PER_REQ = 20;

const ALLOWED_MIME_EXT = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/avif': '.avif',
};

const VALID_CATEGORIES = new Set([
  'Corporate Events',
  'Weddings & Celebrations',
  'Cultural & Festive Events',
  'College Events',
  'Brand Activations',
  'Promotional Events',
  'Government Events',
  'Entertainment Events',
  'Content Marketing',
  'Influencer Marketing',
]);

const STATIC_MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: blob:",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; '),
};

const db = initDatabase({ rootDir: ROOT_DIR, dataDir: DATA_DIR, uploadsDir: UPLOADS_DIR });
const sessions = createSessionManager(DATA_DIR);

// Sliding-window in-memory rate limiters
const rateBuckets = new Map();

function checkRateLimit(bucketKey, maxAttempts, windowMs) {
  const now = Date.now();
  const entries = (rateBuckets.get(bucketKey) || []).filter((ts) => now - ts < windowMs);
  if (entries.length >= maxAttempts) {
    const oldest = entries[0];
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    rateBuckets.set(bucketKey, entries);
    return { allowed: false, retryAfterSec };
  }
  entries.push(now);
  rateBuckets.set(bucketKey, entries);
  return { allowed: true, retryAfterSec: 0 };
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function verifyImageMagicBytes(buf, mimeType) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return false;
  if (mimeType === 'image/jpeg' || mimeType === 'image/jpg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mimeType === 'image/png') {
    return (
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a
    );
  }
  if (mimeType === 'image/webp') {
    return buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP';
  }
  if (mimeType === 'image/avif') {
    return buf.subarray(4, 8).toString('ascii') === 'ftyp';
  }
  return false;
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let bytes = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      bytes += chunk.length;
      if (bytes > MAX_JSON_BYTES) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function mapGalleryRow(row) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    caption: row.description,
    description: row.description,
    src: row.image_url,
    imageUrl: row.image_url,
    thumbnailUrl: row.thumbnail_url || row.image_url,
    span: row.span || 'span-4',
    published: Boolean(row.published),
    isSample: Boolean(row.is_sample),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function safeResolveFile(baseDir, requestedSubPath) {
  const normalized = path.normalize(requestedSubPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const fullPath = path.resolve(baseDir, normalized);
  if (!fullPath.startsWith(baseDir)) return null;
  return fullPath;
}

function serveStaticFile(res, filePath, cacheControl) {
  if (!filePath || !fs.existsSync(filePath)) return false;
  const stat = fs.statSync(filePath);
  if (!stat.isFile()) return false;
  const ext = path.extname(filePath).toLowerCase();
  const contentType = STATIC_MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, {
    ...SECURITY_HEADERS,
    'Content-Type': contentType,
    'Content-Length': stat.size,
    'Cache-Control': cacheControl,
  });
  fs.createReadStream(filePath).pipe(res);
  return true;
}

function requireAdmin(req, res) {
  const session = sessions.authenticateRequest(req);
  if (!session) {
    sendJson(res, 401, { error: 'Authentication required' });
    return null;
  }
  return session;
}

function removeUploadedFileIfUnused(relPath) {
  if (!relPath || relPath.startsWith('samples/')) return;
  const target = safeResolveFile(UPLOADS_DIR, relPath);
  if (target && fs.existsSync(target)) {
    fs.unlinkSync(target);
  }
}

async function handleGalleryUpload(req, res) {
  const contentType = req.headers['content-type'] || '';
  if (!contentType.includes('multipart/form-data')) {
    sendJson(res, 400, { error: 'Expected multipart/form-data upload' });
    return;
  }

  let formData;
  try {
    const webReq = new Request('http://localhost/upload', {
      method: 'POST',
      headers: req.headers,
      body: req,
      duplex: 'half',
    });
    formData = await webReq.formData();
  } catch {
    sendJson(res, 400, { error: 'Malformed multipart upload payload' });
    return;
  }

  const title = String(formData.get('title') || '').trim().slice(0, 160);
  const category = String(formData.get('category') || '').trim();
  const description = String(formData.get('description') || '').trim().slice(0, 1000);
  const published = String(formData.get('published') ?? 'true') !== 'false' ? 1 : 0;

  if (!title || title.length < 2) {
    sendJson(res, 400, { error: 'Event title is required (at least 2 characters).' });
    return;
  }
  if (!VALID_CATEGORIES.has(category)) {
    sendJson(res, 400, { error: 'Please select a valid event category.' });
    return;
  }

  const files = formData
    .getAll('images')
    .filter((f) => f && typeof f === 'object' && 'arrayBuffer' in f);
  const thumbs = formData
    .getAll('thumbnails')
    .filter((f) => f && typeof f === 'object' && 'arrayBuffer' in f);

  if (files.length === 0) {
    sendJson(res, 400, { error: 'Please select at least one image photograph to upload.' });
    return;
  }
  if (files.length > MAX_UPLOAD_FILES_PER_REQ) {
    sendJson(res, 400, {
      error: `Please upload up to ${MAX_UPLOAD_FILES_PER_REQ} photographs per batch.`,
    });
    return;
  }

  const createdItems = [];
  const now = new Date().toISOString();
  const insertStmt = db.prepare(`
    INSERT INTO gallery_items (
      id, title, category, description, image_url, thumbnail_url,
      image_file, thumbnail_file, span, published, is_sample, sort_order,
      created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?)
  `);

  const spans = ['span-6', 'span-4', 'span-5', 'span-7'];

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const ext = ALLOWED_MIME_EXT[file.type];
    if (!ext) {
      sendJson(res, 400, {
        error: `Unsupported image type "${file.type}". Use JPEG, PNG, WebP, or AVIF.`,
      });
      return;
    }
    if (file.size > MAX_UPLOAD_FILE_BYTES) {
      sendJson(res, 400, { error: `Image "${file.name}" exceeds the 10 MB limit.` });
      return;
    }

    const imageBuf = Buffer.from(await file.arrayBuffer());
    if (!verifyImageMagicBytes(imageBuf, file.type)) {
      sendJson(res, 400, {
        error: `Image "${file.name}" failed file signature verification.`,
      });
      return;
    }

    const id = crypto.randomUUID();
    const imageFileName = `${id}${ext}`;
    fs.writeFileSync(path.join(UPLOADS_DIR, imageFileName), imageBuf);

    let thumbFileName = imageFileName;
    const thumbCandidate = thumbs[i];
    if (
      thumbCandidate &&
      ALLOWED_MIME_EXT[thumbCandidate.type] &&
      thumbCandidate.size <= MAX_UPLOAD_FILE_BYTES
    ) {
      const thumbBuf = Buffer.from(await thumbCandidate.arrayBuffer());
      if (verifyImageMagicBytes(thumbBuf, thumbCandidate.type)) {
        const thumbExt = ALLOWED_MIME_EXT[thumbCandidate.type];
        thumbFileName = `${id}-thumb${thumbExt}`;
        fs.writeFileSync(path.join(UPLOADS_DIR, thumbFileName), thumbBuf);
      }
    }

    const itemTitle = files.length > 1 ? `${title} (${i + 1})` : title;
    const imageUrl = `/uploads/${imageFileName}`;
    const thumbnailUrl = `/uploads/${thumbFileName}`;
    const span = spans[i % spans.length];

    insertStmt.run(
      id,
      itemTitle,
      category,
      description,
      imageUrl,
      thumbnailUrl,
      imageFileName,
      thumbFileName,
      span,
      published,
      now,
      now
    );

    const row = db.prepare('SELECT * FROM gallery_items WHERE id = ?').get(id);
    createdItems.push(mapGalleryRow(row));
  }

  sendJson(res, 201, { items: createdItems });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  const method = req.method || 'GET';
  const clientIp = getClientIp(req);

  try {
    if (pathname === '/api/health' && method === 'GET') {
      sendJson(res, 200, { ok: true, service: 'shettiyar-backend' });
      return;
    }

    if (pathname === '/api/gallery' && method === 'GET') {
      const category = url.searchParams.get('category');
      const rows =
        category && category !== 'All'
          ? db
              .prepare(
                'SELECT * FROM gallery_items WHERE published = 1 AND category = ? ORDER BY is_sample ASC, created_at DESC, sort_order ASC'
              )
              .all(category)
          : db
              .prepare(
                'SELECT * FROM gallery_items WHERE published = 1 ORDER BY is_sample ASC, created_at DESC, sort_order ASC'
              )
              .all();
      sendJson(res, 200, { items: rows.map(mapGalleryRow) });
      return;
    }

    if (pathname === '/api/quotes' && method === 'POST') {
      const limit = checkRateLimit(`quote:${clientIp}`, 10, 15 * 60 * 1000);
      if (!limit.allowed) {
        sendJson(
          res,
          429,
          { error: 'Too many quotation requests. Please try again shortly.' },
          { 'Retry-After': String(limit.retryAfterSec) }
        );
        return;
      }

      const body = await readJsonBody(req);
      const clientName = String(body.clientName || '').trim().slice(0, 120);
      const companyName = String(body.companyName || '').trim().slice(0, 160);
      const phone = String(body.phone || '').trim().slice(0, 32);
      const email = String(body.email || '').trim().slice(0, 160);
      const eventType = String(body.eventType || '').trim().slice(0, 80);
      const eventDate = String(body.eventDate || '').trim().slice(0, 20);
      const eventLocation = String(body.eventLocation || '').trim().slice(0, 160);
      const guestCount = Number(body.guestCount);
      const budgetRange = String(body.budgetRange || '').trim().slice(0, 80);
      const scopeTags = Array.isArray(body.scopeTags)
        ? body.scopeTags.slice(0, 12).map((s) => String(s).slice(0, 80))
        : [];
      const requirements = String(body.requirements || '').trim().slice(0, 4000);

      if (
        clientName.length < 2 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ||
        phone.replace(/\D/g, '').length < 10 ||
        !eventType ||
        !eventDate ||
        !eventLocation ||
        !Number.isFinite(guestCount) ||
        guestCount < 1 ||
        !budgetRange
      ) {
        sendJson(res, 400, { error: 'Please complete all required quotation fields accurately.' });
        return;
      }

      const id = crypto.randomUUID();
      const now = new Date().toISOString();
      db.prepare(`
        INSERT INTO quote_requests (
          id, client_name, company_name, phone, email, event_type, event_date,
          event_location, guest_count, budget_range, scope_tags, requirements, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id,
        clientName,
        companyName,
        phone,
        email,
        eventType,
        eventDate,
        eventLocation,
        Math.round(guestCount),
        budgetRange,
        JSON.stringify(scopeTags),
        requirements,
        now
      );

      sendJson(res, 201, {
        ok: true,
        id,
        message: 'Quotation request saved in SHETTIYAR GROUP backend.',
      });
      return;
    }

    if (pathname === '/api/admin/login' && method === 'POST') {
      const limit = checkRateLimit(`login:${clientIp}`, 8, 15 * 60 * 1000);
      if (!limit.allowed) {
        sendJson(
          res,
          429,
          { error: 'Too many login attempts. Please wait 15 minutes and try again.' },
          { 'Retry-After': String(limit.retryAfterSec) }
        );
        return;
      }

      const body = await readJsonBody(req);
      const username = String(body.username || '').trim();
      const password = String(body.password || '');

      const user = db.prepare('SELECT * FROM admin_users WHERE username = ?').get(username);
      if (!user || !verifyPassword(password, user.password_hash, user.salt)) {
        sendJson(res, 401, { error: 'Invalid username or password.' });
        return;
      }

      rateBuckets.delete(`login:${clientIp}`);
      const isHttps = Boolean(
        req.socket?.encrypted || req.headers['x-forwarded-proto'] === 'https'
      );
      const cookie = sessions.issueSessionCookie(user, isHttps);
      sendJson(
        res,
        200,
        { authenticated: true, user: { username: user.username } },
        { 'Set-Cookie': cookie }
      );
      return;
    }

    if (pathname === '/api/admin/logout' && method === 'POST') {
      sendJson(res, 200, { ok: true }, { 'Set-Cookie': sessions.clearSessionCookie() });
      return;
    }

    if (pathname === '/api/admin/me' && method === 'GET') {
      const session = sessions.authenticateRequest(req);
      if (!session) {
        sendJson(res, 401, { authenticated: false });
        return;
      }
      sendJson(res, 200, { authenticated: true, user: { username: session.username } });
      return;
    }

    if (pathname === '/api/admin/gallery' && method === 'GET') {
      if (!requireAdmin(req, res)) return;
      const rows = db
        .prepare('SELECT * FROM gallery_items ORDER BY is_sample ASC, created_at DESC, sort_order ASC')
        .all();
      sendJson(res, 200, { items: rows.map(mapGalleryRow) });
      return;
    }

    if (pathname === '/api/admin/gallery' && method === 'POST') {
      if (!requireAdmin(req, res)) return;
      await handleGalleryUpload(req, res);
      return;
    }

    if (pathname.startsWith('/api/admin/gallery/') && method === 'PATCH') {
      if (!requireAdmin(req, res)) return;
      const id = decodeURIComponent(pathname.replace('/api/admin/gallery/', ''));
      const existing = db.prepare('SELECT * FROM gallery_items WHERE id = ?').get(id);
      if (!existing) {
        sendJson(res, 404, { error: 'Gallery item not found.' });
        return;
      }

      const body = await readJsonBody(req);
      const nextTitle =
        body.title !== undefined ? String(body.title).trim().slice(0, 160) : existing.title;
      const nextCategory = body.category !== undefined ? String(body.category).trim() : existing.category;
      const nextDescription =
        body.description !== undefined
          ? String(body.description).trim().slice(0, 1000)
          : existing.description;
      const nextPublished =
        body.published !== undefined ? (body.published ? 1 : 0) : existing.published;

      if (!nextTitle || nextTitle.length < 2) {
        sendJson(res, 400, { error: 'Event title must be at least 2 characters.' });
        return;
      }
      if (!VALID_CATEGORIES.has(nextCategory)) {
        sendJson(res, 400, { error: 'Invalid event category.' });
        return;
      }

      const now = new Date().toISOString();
      db.prepare(`
        UPDATE gallery_items
        SET title = ?, category = ?, description = ?, published = ?, updated_at = ?
        WHERE id = ?
      `).run(nextTitle, nextCategory, nextDescription, nextPublished, now, id);

      const updated = db.prepare('SELECT * FROM gallery_items WHERE id = ?').get(id);
      sendJson(res, 200, { item: mapGalleryRow(updated) });
      return;
    }

    if (pathname.startsWith('/api/admin/gallery/') && method === 'DELETE') {
      if (!requireAdmin(req, res)) return;
      const id = decodeURIComponent(pathname.replace('/api/admin/gallery/', ''));
      const existing = db.prepare('SELECT * FROM gallery_items WHERE id = ?').get(id);
      if (!existing) {
        sendJson(res, 404, { error: 'Gallery item not found.' });
        return;
      }

      db.prepare('DELETE FROM gallery_items WHERE id = ?').run(id);
      removeUploadedFileIfUnused(existing.image_file);
      if (existing.thumbnail_file !== existing.image_file) {
        removeUploadedFileIfUnused(existing.thumbnail_file);
      }

      sendJson(res, 200, { ok: true, deletedId: id });
      return;
    }

    if (pathname === '/api/admin/quotes' && method === 'GET') {
      if (!requireAdmin(req, res)) return;
      const rows = db.prepare('SELECT * FROM quote_requests ORDER BY created_at DESC').all();
      sendJson(res, 200, {
        items: rows.map((r) => ({
          ...r,
          scopeTags: JSON.parse(r.scope_tags || '[]'),
        })),
      });
      return;
    }

    if (pathname.startsWith('/api/')) {
      sendJson(res, 404, { error: 'API endpoint not found' });
      return;
    }

    if (pathname.startsWith('/uploads/')) {
      const rel = pathname.replace('/uploads/', '');
      const filePath = safeResolveFile(UPLOADS_DIR, rel);
      if (serveStaticFile(res, filePath, 'public, max-age=31536000, immutable')) {
        return;
      }
      res.writeHead(404, SECURITY_HEADERS);
      res.end('Not found');
      return;
    }

    if (fs.existsSync(DIST_DIR)) {
      const requested = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
      const assetPath = safeResolveFile(DIST_DIR, requested);
      const cache = pathname.startsWith('/assets/')
        ? 'public, max-age=31536000, immutable'
        : 'no-cache';
      if (serveStaticFile(res, assetPath, cache)) {
        return;
      }
      const spaIndex = path.join(DIST_DIR, 'index.html');
      if (serveStaticFile(res, spaIndex, 'no-cache')) {
        return;
      }
    }

    res.writeHead(404, SECURITY_HEADERS);
    res.end('Not found');
  } catch (err) {
    console.error('[server error]', err);
    if (!res.headersSent) {
      sendJson(res, 500, { error: 'Internal server error' });
    }
  }
});

server.listen(PORT, HOST, () => {
  console.log(`SHETTIYAR GROUP backend listening on http://127.0.0.1:${PORT}`);
  if (!process.env.ADMIN_PASSWORD) {
    console.warn('[security] Set ADMIN_PASSWORD and SESSION_SECRET environment variables before exposing publicly.');
  }
  if (HOST === '0.0.0.0') {
    const nets = os.networkInterfaces();
    for (const iface of Object.values(nets)) {
      for (const addr of iface || []) {
        if (addr.family === 'IPv4' && !addr.internal) {
          console.log(`Mobile / LAN access: http://${addr.address}:${PORT}`);
        }
      }
    }
  }
});

function gracefulShutdown() {
  server.close(() => {
    try {
      db.close();
    } catch {
      // ignore close errors
    }
    process.exit(0);
  });
}

process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);
