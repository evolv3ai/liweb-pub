/**
 * Analyze source images to understand sizing constraints
 */

import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

const GALLERY_DIR = 'new-larrysinteriors-com/Assets/Project Gallery';

// Target dimensions from the decision table
const targets = {
  'hero-carousel': { w: 1920, h: 800 },
  'who-we-serve': { w: 300, h: 300 },
  'product-cards': { w: 600, h: 250 },
  'about-section': { w: 800, h: 500 },
  'gallery-strip': { w: 400, h: 200 },
  'about-portrait': { w: 500, h: 600 },
  'service-cards': { w: 400, h: 400 },
  'portfolio-tabs': { w: 600, h: 350 },
  'team-member': { w: 300, h: 400 },
};

async function analyzeImage(filepath) {
  try {
    const meta = await sharp(filepath).metadata();
    return {
      path: filepath,
      file: path.basename(filepath),
      dir: path.basename(path.dirname(filepath)),
      width: meta.width,
      height: meta.height,
      ratio: (meta.width / meta.height).toFixed(2),
      megapixels: ((meta.width * meta.height) / 1000000).toFixed(1),
    };
  } catch (err) {
    return { file: filepath, error: err.message };
  }
}

function checkFitForTarget(source, target) {
  const scaleToFitWidth = target.w / source.width;
  const scaleToFitHeight = target.h / source.height;

  // For cover: need the MAX scale to ensure both dimensions are covered
  const coverScale = Math.max(scaleToFitWidth, scaleToFitHeight);
  // For inside: need the MIN scale to fit within bounds
  const insideScale = Math.min(scaleToFitWidth, scaleToFitHeight);

  return {
    coverScale,
    insideScale,
    coverPct: (coverScale * 100).toFixed(0) + '%',
    insidePct: (insideScale * 100).toFixed(0) + '%',
    canCover: coverScale <= 1.15,
    canInside: insideScale <= 1.15,
  };
}

async function main() {
  // Sample images from key directories
  const sampleDirs = [
    'zKayla Hall Photos',
    'Everest Rehab',
    'Panola College',
    'Thomas Hotel',
    'Modules',
  ];

  console.log('=== SOURCE IMAGE DIMENSIONS ===\n');

  const allImages = [];

  for (const dir of sampleDirs) {
    const fullPath = path.join(GALLERY_DIR, dir);
    if (!fs.existsSync(fullPath)) continue;

    const files = fs.readdirSync(fullPath)
      .filter(f => /\.(jpg|jpeg|png)$/i.test(f))
      .slice(0, 3);

    for (const file of files) {
      const info = await analyzeImage(path.join(fullPath, file));
      if (!info.error) {
        allImages.push(info);
        console.log(`${info.dir}/${info.file}`);
        console.log(`  ${info.width}×${info.height} (ratio: ${info.ratio}, ${info.megapixels}MP)`);
      }
    }
    console.log();
  }

  console.log('\n=== COMPATIBILITY CHECK (First image vs all targets) ===\n');

  if (allImages.length === 0) {
    console.log('No images found to analyze');
    return;
  }

  const sample = allImages[0];
  console.log(`Source: ${sample.dir}/${sample.file}`);
  console.log(`  ${sample.width}×${sample.height} (ratio: ${sample.ratio})\n`);

  for (const [name, target] of Object.entries(targets)) {
    const fit = checkFitForTarget(sample, target);
    const targetRatio = (target.w / target.h).toFixed(2);

    let status = '';
    if (fit.coverScale > 1.15) {
      status = '⚠️  SOURCE TOO SMALL';
    } else if (fit.coverScale > 1.0) {
      status = `⚡ Slight enlarge (${fit.coverPct})`;
    } else {
      status = '✓ OK';
    }

    console.log(`${name.padEnd(16)} ${target.w}×${target.h} (${targetRatio})`);
    console.log(`  Cover: ${fit.coverPct.padEnd(5)} Inside: ${fit.insidePct.padEnd(5)} ${status}`);
  }

  console.log('\n\n=== DIMENSION RANGE OF ALL SOURCE IMAGES ===\n');

  const widths = allImages.map(i => i.width);
  const heights = allImages.map(i => i.height);

  console.log(`Width range:  ${Math.min(...widths)} - ${Math.max(...widths)}`);
  console.log(`Height range: ${Math.min(...heights)} - ${Math.max(...heights)}`);
}

main().catch(console.error);
