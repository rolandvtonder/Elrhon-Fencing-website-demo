/**
 * Turns the raw photos in ../media into web-ready WebP files in public/media.
 *
 *   npm run images
 *
 * Each photo listed in src/data/photos.json gets two sizes (see BOXES) and an SEO-friendly file name.
 * The real output sizes are written to src/data/photos.generated.json so the
 * site can set width/height on every <img> (no layout shift).
 *
 * To add a photo: drop it in ../media, add a line to photos.json, re-run.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.resolve(root, '..', 'media');
const OUT = path.join(root, 'public', 'media');
// Each size is a bounding box (width × height): portrait photos are capped by
// height so a tall phone shot does not become a 2 MB file.
const BOXES = [
  [640, 860],
  [1200, 1500],
];

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'src/data/photos.json'), 'utf8'));
const files = fs.readdirSync(SRC);
fs.mkdirSync(OUT, {recursive: true});

const result = {};
for (const p of manifest) {
  const file = files.find((f) => f.startsWith(p.id));
  if (!file) {
    console.warn(`! no source file for ${p.id} (${p.slug})`);
    continue;
  }
  let img = sharp(path.join(SRC, file)).rotate();
  if (p.crop) img = img.extract(p.crop);
  const buf = await img.toBuffer();
  const meta = await sharp(buf).metadata();
  const sizes = [];
  for (const [bw, bh] of BOXES) {
    const scale = Math.min(1, bw / meta.width, bh / meta.height);
    const width = Math.round(meta.width * scale);
    if (sizes.some((s) => s.w === width)) continue;
    const out = path.join(OUT, `${p.slug}-${width}.webp`);
    const info = await sharp(buf).resize({width}).webp({quality: 64, effort: 5}).toFile(out);
    sizes.push({w: info.width, h: info.height});
  }
  result[p.slug] = {sizes};
  console.log(`✓ ${p.slug}`);
}

// Social share image (1200 × 630) used for Facebook / WhatsApp link previews.
const og = files.find((f) => f.startsWith('863246199'));
if (og) {
  await sharp(path.join(SRC, og)).rotate().resize(1200, 630, {fit: 'cover', position: 'centre'}).jpeg({quality: 82}).toFile(path.join(root, 'public', 'og-image.jpg'));
  console.log('✓ og-image.jpg');
}

fs.writeFileSync(path.join(root, 'src/data/photos.generated.json'), JSON.stringify(result, null, 1));
console.log(`\n${Object.keys(result).length} photos written to public/media`);
