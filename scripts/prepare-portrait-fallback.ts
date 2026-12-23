import fs from 'node:fs';
import sharp from 'sharp';

async function main() {
  const srcPath = fs.existsSync('redesign-assets/assets/me/front.jpg')
    ? 'redesign-assets/assets/me/front.jpg'
    : 'public/images/portrait-front.jpg';

  const { data, info } = await sharp(srcPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;

  // Crop at neck base (~67% of image height) and fade bottom 10% smoothly
  const cropH = Math.round(h * 0.67);
  const fadeStart = Math.round(cropH * 0.86);

  // Flood fill from edges: studio backdrop is neutral gray/blue (low warmth r-b, low saturation, bright)
  const visited = new Uint8Array(w * cropH);
  const queue = new Int32Array(w * cropH);
  let head = 0;
  let tail = 0;

  const isBgLike = (x: number, y: number): boolean => {
    const idx = (y * w + x) * 4;
    const r = data[idx]!;
    const g = data[idx + 1]!;
    const b = data[idx + 2]!;
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const sat = maxC - minC;
    const warmth = r - b;
    return sat < 34 && warmth < 10 && maxC > 135;
  };

  for (let x = 0; x < w; x++) {
    queue[tail++] = x;
    visited[x] = 1;
  }
  for (let y = 0; y < cropH; y++) {
    const l = y * w;
    const r = y * w + (w - 1);
    if (!visited[l]) {
      visited[l] = 1;
      queue[tail++] = l;
    }
    if (!visited[r]) {
      visited[r] = 1;
      queue[tail++] = r;
    }
  }

  while (head < tail) {
    const cur = queue[head++]!;
    const cx = cur % w;
    const cy = (cur - cx) / w;
    if (!isBgLike(cx, cy)) continue;

    data[cur * 4 + 3] = 0;

    if (cx > 0 && !visited[cur - 1]) {
      visited[cur - 1] = 1;
      queue[tail++] = cur - 1;
    }
    if (cx + 1 < w && !visited[cur + 1]) {
      visited[cur + 1] = 1;
      queue[tail++] = cur + 1;
    }
    if (cy > 0 && !visited[cur - w]) {
      visited[cur - w] = 1;
      queue[tail++] = cur - w;
    }
    if (cy + 1 < cropH && !visited[cur + w]) {
      visited[cur + w] = 1;
      queue[tail++] = cur + w;
    }
  }

  // Soften bottom neck edge
  for (let y = fadeStart; y < cropH; y++) {
    const t = 1 - (y - fadeStart) / Math.max(1, cropH - fadeStart);
    const alphaScale = Math.max(0, Math.min(1, t * t));
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4 + 3;
      data[idx] = Math.round(data[idx]! * alphaScale);
    }
  }

  await sharp(data.subarray(0, w * cropH * 4), {
    raw: { width: w, height: cropH, channels: 4 },
  })
    .resize({ width: 640 })
    .webp({ quality: 90 })
    .toFile('public/images/portrait-front.webp');

  console.log('Generated public/images/portrait-front.webp');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
