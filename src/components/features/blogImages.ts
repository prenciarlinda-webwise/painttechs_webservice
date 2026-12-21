import fs from 'fs';
import path from 'path';

// Server-only helpers for blog imagery. The post images vary a lot (wide
// photos, portrait photos, square before/after collages on a white canvas and
// one 200px thumbnail), so the pages read the real pixel size instead of
// forcing every image into one crop.

export interface ImageSize {
  width: number;
  height: number;
}

const sizeCache = new Map<string, ImageSize | null>();

/** Reads the pixel size of a WebP file in /public. Returns null when unknown. */
export function getPublicImageSize(src: string): ImageSize | null {
  if (sizeCache.has(src)) return sizeCache.get(src) ?? null;
  let size: ImageSize | null = null;
  try {
    const file = path.join(process.cwd(), 'public', src.replace(/^\//, ''));
    const fd = fs.openSync(file, 'r');
    const header = Buffer.alloc(32);
    fs.readSync(fd, header, 0, 32, 0);
    fs.closeSync(fd);
    if (header.toString('ascii', 0, 4) === 'RIFF' && header.toString('ascii', 8, 12) === 'WEBP') {
      const format = header.toString('ascii', 12, 16);
      if (format === 'VP8 ') {
        size = { width: header.readUInt16LE(26) & 0x3fff, height: header.readUInt16LE(28) & 0x3fff };
      } else if (format === 'VP8L') {
        const bits = header.readUInt32LE(21);
        size = { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
      } else if (format === 'VP8X') {
        size = { width: header.readUIntLE(24, 3) + 1, height: header.readUIntLE(27, 3) + 1 };
      }
    }
  } catch {
    size = null;
  }
  sizeCache.set(src, size);
  return size;
}

type Rect = { x: number; y: number; width: number; height: number };

// Before/after collages used as featured images. For a tile we show a 3:2
// window of the finished ("after") photo instead of the whole white canvas.
const COLLAGE_TILE_CROPS: Record<string, Rect> = {
  '/images/cabinet-painting-before-after-nocatee-before-after.webp': { x: 520, y: 330, width: 489, height: 326 },
  '/images/cabinet-painting-before-after-ponte-vedra-beach-fl-before-after.webp': { x: 520, y: 190, width: 489, height: 326 },
  '/images/interior-painting-before-after-nocatee-fl-1.webp': { x: 200, y: 60, width: 624, height: 416 },
  '/images/interior-painting-before-after-st-augustine-fl-3.webp': { x: 526, y: 365, width: 477, height: 318 },
};

export type TileImage =
  | { kind: 'cover'; src: string; size: ImageSize }
  | { kind: 'crop'; src: string; size: ImageSize; crop: Rect };

/** Decides how (and whether) a post image can be shown as a 3:2 tile. */
export function getTileImage(src?: string): TileImage | null {
  if (!src) return null;
  const size = getPublicImageSize(src);
  if (!size) return null;
  const crop = COLLAGE_TILE_CROPS[src];
  if (crop) return { kind: 'crop', src, size, crop };
  // Too small to show as a photo tile without visible upscaling.
  if (size.width < 600) return null;
  return { kind: 'cover', src, size };
}
