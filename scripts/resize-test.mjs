/**
 * Resize Test Script
 * Demonstrates Sharp fit modes with constraints:
 * - Never stretch (maintain aspect ratio)
 * - Never enlarge more than 15%
 * - Match target dimensions
 */

import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

const IMG_DIR = 'new-build/assets/img';
const OUTPUT_DIR = 'new-build/assets/img/resize-tests';

// Ensure output dir exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function analyzeImage(filepath) {
  const meta = await sharp(filepath).metadata();
  return {
    path: filepath,
    name: path.basename(filepath),
    width: meta.width,
    height: meta.height,
    ratio: (meta.width / meta.height).toFixed(3),
    format: meta.format,
  };
}

async function testResize(source, target, options = {}) {
  const srcInfo = await analyzeImage(source);
  const tgtInfo = await analyzeImage(target);

  console.log('\n' + '='.repeat(60));
  console.log('SOURCE (client image):', srcInfo.name);
  console.log(`  Dimensions: ${srcInfo.width}x${srcInfo.height} (ratio: ${srcInfo.ratio})`);
  console.log('\nTARGET (stock to replace):', tgtInfo.name);
  console.log(`  Dimensions: ${tgtInfo.width}x${tgtInfo.height} (ratio: ${tgtInfo.ratio})`);

  // Calculate enlargement needed
  const scaleW = tgtInfo.width / srcInfo.width;
  const scaleH = tgtInfo.height / srcInfo.height;
  const minScale = Math.min(scaleW, scaleH);
  const maxScale = Math.max(scaleW, scaleH);

  console.log('\n--- SCALING ANALYSIS ---');
  console.log(`  Scale to match width: ${(scaleW * 100).toFixed(1)}%`);
  console.log(`  Scale to match height: ${(scaleH * 100).toFixed(1)}%`);

  const maxEnlargement = 1.15; // 15% max
  const wouldEnlargeTooMuch = minScale > maxEnlargement;

  if (wouldEnlargeTooMuch) {
    console.log(`\n  ⚠️  WARNING: Would require ${(minScale * 100).toFixed(1)}% scale (exceeds 15% limit)`);
    console.log(`     Source image may be too small for this target.`);
  }

  // Test different fit modes
  const fitModes = ['cover', 'contain', 'inside', 'outside'];
  const positions = options.positions || ['center'];

  console.log('\n--- FIT MODE TESTS ---');

  for (const fit of fitModes) {
    for (const position of positions) {
      const outputName = `test_${fit}_${position}_${srcInfo.name}`;
      const outputPath = path.join(OUTPUT_DIR, outputName);

      try {
        const resizeOpts = {
          width: tgtInfo.width,
          height: tgtInfo.height,
          fit: fit,
          position: position,
          withoutEnlargement: options.preventEnlargement !== false,
        };

        // For contain, add background
        if (fit === 'contain') {
          resizeOpts.background = { r: 30, g: 30, b: 30, alpha: 1 };
        }

        const result = await sharp(source)
          .resize(resizeOpts)
          .webp({ quality: 85 })
          .toFile(outputPath.replace(/\.\w+$/, '.webp'));

        console.log(`\n  ${fit.toUpperCase()} (position: ${position}):`);
        console.log(`    Output: ${result.width}x${result.height}`);
        console.log(`    File: ${outputName.replace(/\.\w+$/, '.webp')}`);

        if (fit === 'cover') {
          console.log(`    → Crops to fill exact dimensions (may lose edges)`);
        } else if (fit === 'contain') {
          console.log(`    → Fits within, adds dark bars if needed`);
        } else if (fit === 'inside') {
          console.log(`    → Fits within, no bars, may be smaller than target`);
        } else if (fit === 'outside') {
          console.log(`    → Covers target, may exceed one dimension`);
        }

      } catch (err) {
        console.log(`  ${fit}: ERROR - ${err.message}`);
      }
    }
  }

  // Test cover with different positions (crop anchor points)
  if (options.testPositions) {
    console.log('\n--- COVER POSITION TESTS (crop anchor points) ---');
    const cropPositions = ['top', 'right top', 'right', 'right bottom', 'bottom', 'left bottom', 'left', 'left top', 'center', 'attention', 'entropy'];

    for (const pos of cropPositions) {
      const outputName = `test_cover_${pos.replace(' ', '-')}_${srcInfo.name}`;
      const outputPath = path.join(OUTPUT_DIR, outputName);

      try {
        const positionValue = pos === 'attention' ? sharp.strategy.attention
                           : pos === 'entropy' ? sharp.strategy.entropy
                           : pos;

        const result = await sharp(source)
          .resize({
            width: tgtInfo.width,
            height: tgtInfo.height,
            fit: 'cover',
            position: positionValue,
            withoutEnlargement: true,
          })
          .webp({ quality: 85 })
          .toFile(outputPath.replace(/\.\w+$/, '.webp'));

        console.log(`  cover + ${pos}: ${result.width}x${result.height} → ${outputName.replace(/\.\w+$/, '.webp')}`);
      } catch (err) {
        console.log(`  cover + ${pos}: ERROR - ${err.message}`);
      }
    }
  }
}

// Run tests
async function main() {
  const args = process.argv.slice(2);

  if (args.length < 2) {
    console.log(`
Usage: node resize-test.mjs <source-image> <target-image> [options]

Examples:
  node resize-test.mjs client-photo.jpg about-1.jpg
  node resize-test.mjs hero_01.jpg carousel-1.jpg --positions

Options:
  --positions    Test all crop positions for 'cover' fit mode
  --allow-enlarge  Allow enlargement beyond 15% (for testing)
`);

    // Show available images
    console.log('\nAvailable images in', IMG_DIR + ':');
    const files = fs.readdirSync(IMG_DIR).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
    files.slice(0, 20).forEach(f => console.log('  ' + f));
    if (files.length > 20) console.log(`  ... and ${files.length - 20} more`);
    return;
  }

  const source = args[0].includes('/') || args[0].includes('\\')
    ? args[0]
    : path.join(IMG_DIR, args[0]);
  const target = args[1].includes('/') || args[1].includes('\\')
    ? args[1]
    : path.join(IMG_DIR, args[1]);

  const options = {
    testPositions: args.includes('--positions'),
    preventEnlargement: !args.includes('--allow-enlarge'),
  };

  await testResize(source, target, options);

  console.log('\n' + '='.repeat(60));
  console.log('Test outputs saved to:', OUTPUT_DIR);
}

main().catch(console.error);
