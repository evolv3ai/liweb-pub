/**
 * Visual Resize Demo
 * Creates actual output images to demonstrate fit modes and crop positions
 */

import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

const OUTPUT_DIR = 'new-build/assets/img/resize-tests';

// Ensure output dir exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function runDemo() {
  // Use a real source image
  const sourceFile = 'new-larrysinteriors-com/Assets/Project Gallery/zKayla Hall Photos/925A9309.jpg';

  // Target: 300×300 "Who We Serve" card
  const target = { w: 300, h: 300, name: 'who-we-serve-300x300' };

  const srcMeta = await sharp(sourceFile).metadata();

  console.log('=== RESIZE DEMO ===\n');
  console.log(`Source: ${path.basename(sourceFile)}`);
  console.log(`  ${srcMeta.width}×${srcMeta.height} (ratio: ${(srcMeta.width/srcMeta.height).toFixed(2)})`);
  console.log(`\nTarget: ${target.w}×${target.h} (ratio: ${(target.w/target.h).toFixed(2)})`);
  console.log(`\nOutputs saved to: ${OUTPUT_DIR}/\n`);

  // Demo 1: Different fit modes
  console.log('--- FIT MODES ---\n');

  const fits = [
    { fit: 'cover', desc: 'Crops to fill exact dimensions (recommended for cards)' },
    { fit: 'contain', desc: 'Fits within, adds letterbox bars' },
    { fit: 'inside', desc: 'Fits within, may be smaller than target' },
  ];

  for (const { fit, desc } of fits) {
    const outputFile = `${OUTPUT_DIR}/demo_${fit}_${target.name}.webp`;

    const opts = {
      width: target.w,
      height: target.h,
      fit: fit,
      withoutEnlargement: false,
    };

    if (fit === 'contain') {
      opts.background = { r: 30, g: 30, b: 30, alpha: 1 };
    }

    const result = await sharp(sourceFile)
      .resize(opts)
      .webp({ quality: 85 })
      .toFile(outputFile);

    console.log(`${fit.toUpperCase()}: ${result.width}×${result.height}`);
    console.log(`  ${desc}`);
    console.log(`  → ${path.basename(outputFile)}\n`);
  }

  // Demo 2: Cover with different crop positions
  console.log('--- COVER CROP POSITIONS ---\n');
  console.log('When aspect ratios differ, "position" controls which part of the image is kept.\n');

  const positions = [
    { pos: 'top', desc: 'Keep top of image (good for rooms with ceiling detail)' },
    { pos: 'center', desc: 'Keep center (default, usually safest)' },
    { pos: 'bottom', desc: 'Keep bottom (good for flooring focus)' },
    { pos: 'left', desc: 'Keep left side' },
    { pos: 'right', desc: 'Keep right side' },
    { pos: 'attention', desc: 'Smart crop: focuses on faces/important areas' },
    { pos: 'entropy', desc: 'Smart crop: focuses on high-detail areas' },
  ];

  for (const { pos, desc } of positions) {
    const outputFile = `${OUTPUT_DIR}/demo_cover_${pos}_${target.name}.webp`;

    const posValue = pos === 'attention' ? sharp.strategy.attention
                   : pos === 'entropy' ? sharp.strategy.entropy
                   : pos;

    const result = await sharp(sourceFile)
      .resize({
        width: target.w,
        height: target.h,
        fit: 'cover',
        position: posValue,
        withoutEnlargement: false,
      })
      .webp({ quality: 85 })
      .toFile(outputFile);

    console.log(`cover + ${pos}: → ${path.basename(outputFile)}`);
    console.log(`  ${desc}\n`);
  }

  // Demo 3: Wide crop (hero carousel 1920×800 from portrait source)
  console.log('--- WIDE TARGET FROM PORTRAIT SOURCE ---\n');

  const wideTarget = { w: 1920, h: 800, name: 'hero-1920x800' };
  console.log(`Target: ${wideTarget.w}×${wideTarget.h} (very wide)`);
  console.log(`Source: Portrait ${srcMeta.width}×${srcMeta.height}\n`);

  for (const pos of ['top', 'center', 'bottom']) {
    const outputFile = `${OUTPUT_DIR}/demo_wide_${pos}_${wideTarget.name}.webp`;

    await sharp(sourceFile)
      .resize({
        width: wideTarget.w,
        height: wideTarget.h,
        fit: 'cover',
        position: pos,
        withoutEnlargement: false,
      })
      .webp({ quality: 85 })
      .toFile(outputFile);

    console.log(`cover + ${pos}: → ${path.basename(outputFile)}`);
  }

  console.log('\n--- SUMMARY ---\n');
  console.log('For your workflow, you likely want to say things like:\n');
  console.log('  "Replace team-1.jpg with 925A9309.jpg, cover from center"');
  console.log('  "Replace carousel-1.jpg with hotel-lobby.jpg, cover from bottom"');
  console.log('  "Replace about-1.jpg with entrance.jpg, cover with attention crop"\n');
  console.log('I will:');
  console.log('  1. Check if source is large enough (warn if >15% enlarge needed)');
  console.log('  2. Use "cover" fit to match exact dimensions');
  console.log('  3. Apply your specified crop position');
  console.log('  4. Output optimized WebP');
}

runDemo().catch(console.error);
