import sharp from 'sharp';

async function main() {
  const srcPath = 'redesign-assets/assets/me/front-nobg.png';
  const { data, info } = await sharp(srcPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;

  // Keep exact same face-and-neck crop & soft bottom neck fade (no background removal)
  const cropH = Math.round(h * 0.67);
  const fadeStart = Math.round(cropH * 0.86);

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
    .webp({ quality: 92 })
    .toFile('public/images/portrait-front.webp');

  console.log('Generated public/images/portrait-front.webp from front-nobg.png');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
