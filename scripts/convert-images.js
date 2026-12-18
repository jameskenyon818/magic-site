const sharp = require('sharp');
const path = require('path');
const source = process.argv[2];
if (!source) {
  console.error('Usage: node scripts/convert-images.js /path/to/original-hero-image');
  process.exit(1);
}
const publicDir = path.join(__dirname, '../public/images');
Promise.all([
  sharp(source).autoOrient().resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 }).toFile(path.join(publicDir, 'homepage-hero.webp')),
  sharp(source).autoOrient().resize(1200, 630, { fit: 'cover' })
    .jpeg({ quality: 80, progressive: true }).toFile(path.join(publicDir, 'homepage-hero-og.jpg')),
]).catch((error) => { console.error(error); process.exitCode = 1; });
