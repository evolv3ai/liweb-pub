import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, '..');

// Test image - Everest Rehab healthcare lobby
const inputPath = path.join(projectRoot, 'new-larrysinteriors-com/Assets/Project Gallery/Everest Rehab/20221205_131704.jpg');
const outputDir = path.join(projectRoot, 'new-build/assets/img');

async function testSharp() {
  console.log('Testing Sharp image processing...\n');

  // Get metadata of source image
  const metadata = await sharp(inputPath).metadata();
  console.log('Source image metadata:');
  console.log(`  Dimensions: ${metadata.width}x${metadata.height}`);
  console.log(`  Format: ${metadata.format}`);
  console.log(`  Size: ${Math.round(metadata.size / 1024)}KB\n`);

  // Test 1: Create a 300x300 square crop (for "Who We Serve" cards)
  const test1Output = path.join(outputDir, 'test-300x300.jpg');
  const result1 = await sharp(inputPath)
    .resize(300, 300, {
      fit: 'cover',
      position: 'center'
    })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(test1Output);

  console.log('Test 1: 300x300 square crop');
  console.log(`  Output: ${test1Output}`);
  console.log(`  Size: ${Math.round(result1.size / 1024)}KB\n`);

  // Test 2: Create a 600x350 landscape crop (for portfolio tabs)
  const test2Output = path.join(outputDir, 'test-600x350.jpg');
  const result2 = await sharp(inputPath)
    .resize(600, 350, {
      fit: 'cover',
      position: 'center'
    })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(test2Output);

  console.log('Test 2: 600x350 landscape crop');
  console.log(`  Output: ${test2Output}`);
  console.log(`  Size: ${Math.round(result2.size / 1024)}KB\n`);

  // Test 3: Create a 500x600 portrait crop (for client detail pages)
  const test3Output = path.join(outputDir, 'test-500x600.jpg');
  const result3 = await sharp(inputPath)
    .resize(500, 600, {
      fit: 'cover',
      position: 'center'
    })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(test3Output);

  console.log('Test 3: 500x600 portrait crop');
  console.log(`  Output: ${test3Output}`);
  console.log(`  Size: ${Math.round(result3.size / 1024)}KB\n`);

  // Test 4: Create a 1920x800 hero banner
  const test4Output = path.join(outputDir, 'test-1920x800.jpg');
  const result4 = await sharp(inputPath)
    .resize(1920, 800, {
      fit: 'cover',
      position: 'center'
    })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(test4Output);

  console.log('Test 4: 1920x800 hero banner');
  console.log(`  Output: ${test4Output}`);
  console.log(`  Size: ${Math.round(result4.size / 1024)}KB\n`);

  console.log('All tests completed successfully!');
}

testSharp().catch(console.error);
