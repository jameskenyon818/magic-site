const fs = require('fs');
const path = require('path');

// List of required images
const requiredImages = [
  '/images/edit.webp',
  '/images/edit1.webp',
  '/images/edit4.webp',
  '/images/edit5.webp',
  '/images/edit6.webp',
  '/images/hero.webp',
  '/images/homepage-hero-og.jpg',
  '/images/homepage-hero.webp',
  '/images/image-about.webp',
  '/images/img-0006.webp',
  '/images/img-0007.webp',
  '/images/img-0008.webp',
  '/images/img-0009.webp',
  '/images/img-0015.webp',
  '/images/img-5398-og.jpg',
  '/images/img-5398.webp',
  '/images/img-5399-og.jpg',
  '/images/img-5399.webp',
  '/images/img-5400-og.jpg',
  '/images/img-5400.webp',
  '/images/img-5401-og.jpg',
  '/images/img-5401.webp',
  '/images/img-5402.webp',
  '/images/img-5403.webp',
  '/images/jameskenyon-magic-0092-og.jpg',
  '/images/jameskenyon-magic-0092.webp',
  '/images/logo.webp',
  '/images/performance-video-poster.webp',
  '/images/thumbtack-2.webp',
  '/images/thumbtack.webp',
  '/images/untitled-project-og.jpg',
  '/images/untitled-project.webp',
  '/images/webiste.webp',
];
// Get the public directory path
const publicDir = path.join(__dirname, '../public');

// Check if each required image exists
const missingImages = requiredImages.filter(imagePath => {
  const fullPath = path.join(publicDir, imagePath);
  return !fs.existsSync(fullPath);
});

if (missingImages.length > 0) {
  console.error('❌ Missing required images:');
  missingImages.forEach(image => console.error(`   - ${image}`));
  process.exit(1);
} else {
  console.log('✅ All required images are present');
} 