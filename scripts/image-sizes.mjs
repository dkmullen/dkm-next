// Writes src/lib/image-sizes.json: the pixel size of every photo in public/.
// rehype-figures.ts reads this file instead of the images themselves, because
// Next.js does not allow synchronous file reads while rendering pages.
// Runs automatically before `npm run dev` and `npm run build`.

import fs from 'node:fs';
import path from 'node:path';
import { imageSize } from 'image-size';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const imagesDir = path.join(publicDir, 'assets', 'images');
const outFile = path.join(root, 'src', 'lib', 'image-sizes.json');

const PHOTO = /\.(jpe?g|png|gif|webp)$/i;

function listPhotos(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listPhotos(full);
    return PHOTO.test(entry.name) ? [full] : [];
  });
}

const sizes = {};
for (const file of listPhotos(imagesDir).sort()) {
  const { width, height, orientation } = imageSize(fs.readFileSync(file));
  if (!width || !height) throw new Error(`Could not read dimensions of ${file}`);
  // EXIF orientations 5-8 mean the camera stored the photo sideways.
  const rotated = orientation !== undefined && orientation >= 5 && orientation <= 8;
  const key = '/' + path.relative(publicDir, file).split(path.sep).join('/');
  sizes[key] = rotated ? { width: height, height: width } : { width, height };
}

fs.writeFileSync(outFile, JSON.stringify(sizes, null, 2) + '\n');
console.log(`image-sizes: ${Object.keys(sizes).length} photos -> src/lib/image-sizes.json`);
