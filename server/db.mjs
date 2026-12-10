import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { hashPassword } from './auth.mjs';

const sampleSeedItems = [
  {
    file: 'hero-banquet.jpg',
    title: 'Chandelier & Curtain Light Gala Hall',
    category: 'Corporate Events',
    description: 'Expansive ballroom illuminated by crystal chandeliers and warm golden pin-lights.',
    span: 'span-7',
  },
  {
    file: 'wedding-arch.jpg',
    title: 'Grand White Floral Wedding Aisle',
    category: 'Weddings & Celebrations',
    description: 'Ceremony aisle flanked by ivory florals and metallic gold seating.',
    span: 'span-5',
  },
  {
    file: 'candlelit-table.jpg',
    title: 'Gold Charger & Crystal Table Setting',
    category: 'Weddings & Celebrations',
    description: 'Gold-rimmed charger plates, crisp linen, and crystal stemware.',
    span: 'span-4',
  },
  {
    file: 'evening-reception.jpg',
    title: 'Woven Lantern Evening Showcase',
    category: 'Entertainment Events',
    description: 'Evening hospitality and live gathering beneath warm suspended pendants.',
    span: 'span-8',
  },
  {
    file: 'floral-candles.jpg',
    title: 'Taper Candle & Artisanal Promotional Display',
    category: 'Promotional Events',
    description: 'Curated promotional presentation styled with warm tapers and display boards.',
    span: 'span-4',
  },
  {
    file: 'cultural-mandap.jpg',
    title: 'Heritage Courtyard Celebration Mandap',
    category: 'Weddings & Celebrations',
    description: 'Courtyard ceremony dressed in crimson roses and antique gold accents.',
    span: 'span-4',
  },
  {
    file: 'luxury-mandap.jpg',
    title: 'Crystal & Spotlight Stage Backdrop',
    category: 'Entertainment Events',
    description: 'Indoor staging pairing chandelier drama with sculptural florals.',
    span: 'span-4',
  },
  {
    file: 'engagement-stage.jpg',
    title: 'Sculpted Silk & Gold Reception Lounge',
    category: 'Brand Activations',
    description: 'Draped silk framing and suspended glass orbs for evening guest experiences.',
    span: 'span-6',
  },
  {
    file: 'corporate-banquet.jpg',
    title: 'Executive Gold Banquet Service',
    category: 'Corporate Events',
    description: 'Formal corporate gala tables with gold chairs and bespoke printed menus.',
    span: 'span-6',
  },
  {
    file: 'hanging-lights.jpg',
    title: 'Festoon Canopy Campus Festival',
    category: 'College Events',
    description: 'Evening amphitheatre gathering illuminated by warm overhead string canopies.',
    span: 'span-5',
  },
  {
    file: 'cocktail-reception.jpg',
    title: 'Noir Botanical Brand Mixology',
    category: 'Brand Activations',
    description: 'Experiential hospitality bar pour framed against deep obsidian lighting.',
    span: 'span-4',
  },
  {
    file: 'white-floral-hall.jpg',
    title: 'Ivory Peony Institutional Hall',
    category: 'Government Events',
    description: 'Formal hall styling and structured seating for institutional ceremonies.',
    span: 'span-3',
  },
  {
    file: 'ceremony-garden.jpg',
    title: 'Limestone Gallery Celebration Arch',
    category: 'Weddings & Celebrations',
    description: 'Botanical installation framed inside classic stone architecture.',
    span: 'span-6',
  },
  {
    file: 'champagne-toast.jpg',
    title: 'Golden Bokeh Executive Toast',
    category: 'Corporate Events',
    description: 'Celebratory toast set against warm evening stage lighting.',
    span: 'span-6',
  },
];

export function initDatabase({ rootDir, dataDir, uploadsDir }) {
  fs.mkdirSync(dataDir, { recursive: true });
  fs.mkdirSync(uploadsDir, { recursive: true });

  const dbPath = path.join(dataDir, 'shettiyar.db');
  const db = new DatabaseSync(dbPath);

  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS admin_users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      salt TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL,
      thumbnail_url TEXT NOT NULL,
      image_file TEXT NOT NULL DEFAULT '',
      thumbnail_file TEXT NOT NULL DEFAULT '',
      span TEXT NOT NULL DEFAULT 'span-4',
      published INTEGER NOT NULL DEFAULT 1,
      is_sample INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS quote_requests (
      id TEXT PRIMARY KEY,
      client_name TEXT NOT NULL,
      company_name TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      event_type TEXT NOT NULL,
      event_date TEXT NOT NULL,
      event_location TEXT NOT NULL,
      guest_count INTEGER NOT NULL,
      budget_range TEXT NOT NULL,
      scope_tags TEXT NOT NULL DEFAULT '[]',
      requirements TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );
  `);

  const envUser = (process.env.ADMIN_USERNAME || '').trim();
  const envPass = process.env.ADMIN_PASSWORD || '';
  const username = envUser || 'admin';
  const existingAdmins = db.prepare('SELECT COUNT(*) AS count FROM admin_users').get();

  if (existingAdmins.count === 0) {
    const initialPassword = envPass || 'Shettiyar@Admin2026';
    const { salt, hash } = hashPassword(initialPassword);
    db.prepare(
      'INSERT INTO admin_users (id, username, password_hash, salt, created_at) VALUES (?, ?, ?, ?, ?)'
    ).run(crypto.randomUUID(), username, hash, salt, new Date().toISOString());
  } else if (envPass) {
    // Sync password when ADMIN_PASSWORD is explicitly provided in environment
    const { salt, hash } = hashPassword(envPass);
    const existing = db.prepare('SELECT id FROM admin_users WHERE username = ?').get(username);
    if (existing) {
      db.prepare('UPDATE admin_users SET password_hash = ?, salt = ? WHERE id = ?').run(
        hash,
        salt,
        existing.id
      );
    } else {
      db.prepare(
        'INSERT INTO admin_users (id, username, password_hash, salt, created_at) VALUES (?, ?, ?, ?, ?)'
      ).run(crypto.randomUUID(), username, hash, salt, new Date().toISOString());
    }
  }

  // Seed gallery items on first boot into persistent uploads & SQLite
  const existingGallery = db.prepare('SELECT COUNT(*) AS count FROM gallery_items').get();
  if (existingGallery.count === 0) {
    const insertStmt = db.prepare(`
      INSERT INTO gallery_items (
        id, title, category, description, image_url, thumbnail_url,
        image_file, thumbnail_file, span, published, is_sample, sort_order,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const publicSeedDir = path.join(rootDir, 'public', 'seed-drive');
    const serverSeedDir = path.join(rootDir, 'server', 'seed-drive');
    const driveSeedDir = fs.existsSync(path.join(publicSeedDir, 'manifest.json'))
      ? publicSeedDir
      : serverSeedDir;
    const driveSeedManifest = path.join(driveSeedDir, 'manifest.json');
    const now = new Date().toISOString();

    if (fs.existsSync(driveSeedManifest)) {
      const driveDestDir = path.join(uploadsDir, 'drive');
      fs.mkdirSync(driveDestDir, { recursive: true });
      const items = JSON.parse(fs.readFileSync(driveSeedManifest, 'utf8'));
      items.forEach((item, index) => {
        const imgSrc = path.join(driveSeedDir, item.image_file);
        const imgDest = path.join(driveDestDir, item.image_file);
        if (fs.existsSync(imgSrc) && !fs.existsSync(imgDest)) {
          fs.copyFileSync(imgSrc, imgDest);
        }
        const thumbFile = item.thumbnail_file || item.image_file;
        const thumbSrc = path.join(driveSeedDir, thumbFile);
        const thumbDest = path.join(driveDestDir, thumbFile);
        if (fs.existsSync(thumbSrc) && !fs.existsSync(thumbDest)) {
          fs.copyFileSync(thumbSrc, thumbDest);
        }
        insertStmt.run(
          item.id || crypto.randomUUID(),
          item.title,
          item.category,
          item.description || '',
          `/uploads/drive/${item.image_file}`,
          `/uploads/drive/${thumbFile}`,
          `drive/${item.image_file}`,
          `drive/${thumbFile}`,
          item.span || 'span-4',
          item.published ? 1 : 0,
          0,
          index + 1,
          now,
          now
        );
      });
    } else {
      const samplesDir = path.join(uploadsDir, 'samples');
      const sourceDir = path.join(rootDir, 'src', 'assets', 'photos');
      fs.mkdirSync(samplesDir, { recursive: true });

      sampleSeedItems.forEach((item, index) => {
        const srcPath = path.join(sourceDir, item.file);
        const destPath = path.join(samplesDir, item.file);
        if (fs.existsSync(srcPath) && !fs.existsSync(destPath)) {
          fs.copyFileSync(srcPath, destPath);
        }
        const url = `/uploads/samples/${item.file}`;
        insertStmt.run(
          crypto.randomUUID(),
          item.title,
          item.category,
          item.description,
          url,
          url,
          `samples/${item.file}`,
          `samples/${item.file}`,
          item.span,
          1,
          1,
          index + 1,
          now,
          now
        );
      });
    }
  }

  return db;
}
