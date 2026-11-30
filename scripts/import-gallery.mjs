// Imports gallery photos from Google Drive into src/assets/images/gallery/.
//
//   npm run gallery:import            # import photos that aren't on disk yet
//   npm run gallery:import -- --force # re-encode every photo
//
// Reads src/data/gallery-photos.json. Every entry with a `drive` file id is
// fetched through Drive's server-side renderer (link-shared files, max
// 2400px) and saved as a compressed "master" WebP:
//   - auto-rotated, longest edge capped at MAX_EDGE (the largest size the
//     site ever serves), never upscaled
//   - all metadata stripped (EXIF, camera details, GPS location)
// The build (vite-imagetools, `?responsive`) then generates the 480–1600w
// variants the browser actually downloads.

import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const MAX_EDGE = 1600;
const QUALITY = 82;
const CONCURRENCY = 6;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const photosFile = path.join(root, "src/data/gallery-photos.json");
const outDir = path.join(root, "src/assets/images/gallery");
const cacheDir = path.join(root, "node_modules/.cache/gallery-import");
const force = process.argv.includes("--force");

const photos = JSON.parse(await fs.readFile(photosFile, "utf8"));
await fs.mkdir(cacheDir, { recursive: true });

async function fetchSource(driveId) {
  const cached = path.join(cacheDir, `${driveId}.jpg`);
  if (existsSync(cached)) return fs.readFile(cached);

  const url = `https://drive.google.com/thumbnail?id=${encodeURIComponent(driveId)}&sz=w2400-h2400`;
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { redirect: "follow" });
    const type = res.headers.get("content-type") || "";
    if (res.ok && type.startsWith("image/")) {
      const buffer = Buffer.from(await res.arrayBuffer());
      await fs.writeFile(cached, buffer);
      return buffer;
    }
    if (attempt === 4) throw new Error(`Drive returned ${res.status} (${type}); is the file shared by link?`);
    await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
  }
}

async function importPhoto(photo) {
  const target = path.join(outDir, photo.file);
  if (!force && existsSync(target)) return { skipped: true };

  const source = await fetchSource(photo.drive);
  await fs.mkdir(path.dirname(target), { recursive: true });
  const info = await sharp(source)
    .rotate()
    .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6 })
    .toFile(target);
  return { bytes: info.size, width: info.width, height: info.height };
}

const queue = photos.filter((photo) => photo.drive);
let imported = 0, skipped = 0, bytes = 0, failed = 0;

await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) {
      const photo = queue.shift();
      try {
        const result = await importPhoto(photo);
        if (result.skipped) skipped++;
        else {
          imported++;
          bytes += result.bytes;
        }
      } catch (error) {
        failed++;
        console.error(`  ✗ ${photo.file}: ${error.message}`);
      }
    }
  })
);

console.log(
  `Gallery import: ${imported} imported (${(bytes / 1048576).toFixed(1)} MB, avg ${imported ? Math.round(bytes / imported / 1024) : 0} KB), ` +
    `${skipped} already present, ${failed} failed.`
);
if (failed) process.exitCode = 1;
