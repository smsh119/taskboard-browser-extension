import sharp from 'sharp';
import { mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const src = 'C:\\Users\\suzat\\.gemini\\antigravity\\brain\\502b1a13-41ad-4e42-afb9-78e0137842de\\taskboard_icon_1774679141252.png';
const outDir = join(__dirname, '..', 'public', 'icons');

mkdirSync(outDir, { recursive: true });

const sizes = [16, 32, 48, 128];

for (const size of sizes) {
  await sharp(src)
    .resize(size, size)
    .png()
    .toFile(join(outDir, `icon${size}.png`));
  console.log(`✓ icon${size}.png`);
}

console.log('All icons generated!');
