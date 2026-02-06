# Image Optimization Guide

## Current Issues
- 64 image files in /public (all JPG/PNG)
- Some images are not optimized (e.g., viasat_sportbaltic.png - 58KB)
- Can reduce total size by 60-80%

## Recommended Tools

### 1. Online Tools (Easy)
- **TinyPNG**: https://tinypng.com/
  - Drag & drop all PNG files
  - Reduces 50-80% without quality loss

- **Squoosh**: https://squoosh.app/
  - Google's tool
  - Compare before/after
  - Convert to WebP

### 2. CLI Tools (Automated)

#### Install Sharp (Node.js)
```bash
npm install -g sharp-cli
```

#### Optimize all images
```bash
# Convert JPG to optimized WebP
cd public
for file in *.jpg; do
  sharp -i "$file" -o "${file%.jpg}.webp" --webp
done

# Optimize PNG
for file in *.png; do
  sharp -i "$file" -o "${file%.png}.webp" --webp
done
```

#### Or use ImageMagick
```bash
# Install ImageMagick
# Windows: choco install imagemagick
# Mac: brew install imagemagick

# Optimize all JPG
mogrify -strip -interlace Plane -quality 85 *.jpg

# Optimize all PNG
mogrify -strip *.png
```

### 3. Batch Optimization Script

Create `scripts/optimize-images.js`:
```javascript
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = './public';
const outputDir = './public/optimized';

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

fs.readdirSync(inputDir).forEach(file => {
  const ext = path.extname(file);
  if (['.jpg', '.jpeg', '.png'].includes(ext.toLowerCase())) {
    sharp(path.join(inputDir, file))
      .webp({ quality: 85 })
      .toFile(path.join(outputDir, file.replace(ext, '.webp')))
      .then(() => console.log(`Optimized: ${file}`))
      .catch(err => console.error(err));
  }
});
```

Run:
```bash
npm install sharp
node scripts/optimize-images.js
```

## Expected Results
- **Before**: ~784KB total
- **After**: ~200-300KB total
- **Savings**: 60-70% reduction
- **Impact**: Faster page load, better SEO score

## Next.js Image Component
Already configured to use WebP/AVIF formats automatically.
Just make sure original images are reasonable size (<200KB each).

## Priority Images to Optimize
1. viasat_sportbaltic.png (58KB → ~15KB)
2. datavideo.jpg (33KB → ~10KB)
3. Adobe.png (30KB → ~8KB)
4. BlackMagic.jpg (23KB → ~7KB)

## After Optimization
1. Update manifest.ts with actual icon paths
2. Test with Lighthouse
3. Check PageSpeed Insights
