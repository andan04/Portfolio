import fs from 'node:fs';
import path from 'node:path';

const photosDir = path.resolve('photos');
const outputPath = path.resolve('photos.json');
const allowedExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);

if (!fs.existsSync(photosDir)) {
  fs.mkdirSync(photosDir, { recursive: true });
}

const files = fs
  .readdirSync(photosDir, { withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => entry.name)
  .filter((name) => allowedExtensions.has(path.extname(name).toLowerCase()))
  .sort((a, b) => a.localeCompare(b, 'ko', { numeric: true }));

const items = files.map((filename) => {
  const title = path
    .parse(filename)
    .name.replace(/[-_]+/g, ' ')
    .trim();

  return {
    title: title || filename,
    src: `photos/${encodeURIComponent(filename)}`,
  };
});

fs.writeFileSync(outputPath, JSON.stringify(items, null, 2) + '\n', 'utf8');
console.log(`Generated ${outputPath} with ${items.length} photo(s).`);