import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const COLS = 9;
const ROWS = 5;
const FRAME_SIZE = 320;
const SRC_GLB = path.resolve(process.cwd(), 'assets/source/avatar.glb');
const OUT_WEBP = path.resolve(process.cwd(), 'public/images/head-sprite.webp');

async function main() {
  if (!fs.existsSync(SRC_GLB)) {
    throw new Error(`Source model not found: ${SRC_GLB}`);
  }
  fs.mkdirSync(path.dirname(OUT_WEBP), { recursive: true });

  const threeDir = path.resolve(process.cwd(), 'node_modules/three');

  const html = `<!doctype html>
<html>
<head><meta charset="utf-8" /></head>
<body>
<script type="importmap">
{
  "imports": {
    "three": "/three/build/three.module.js",
    "three/addons/": "/three/examples/jsm/"
  }
}
</script>
<script type="module">
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

window.__renderSprite = async () => {
  const frameCanvas = document.createElement('canvas');
  frameCanvas.width = ${FRAME_SIZE};
  frameCanvas.height = ${FRAME_SIZE};

  const renderer = new THREE.WebGLRenderer({
    canvas: frameCanvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(${FRAME_SIZE}, ${FRAME_SIZE}, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.set(0, 0.14, 2.05);

  const key = new THREE.DirectionalLight(0xffffff, 1.05);
  key.position.set(0.8, 1.4, 2.8);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xeeeeff, 0.45);
  fill.position.set(-1.4, 0.6, 2.0);
  scene.add(fill);

  const amb = new THREE.AmbientLight(0xffffff, 1.45);
  scene.add(amb);

  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync('/avatar.glb');
  const root = gltf.scene;
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const normScale = 1.02 / (Math.max(size.x, size.y, size.z) || 1);
  root.scale.setScalar(normScale);
  root.position.set(-center.x * normScale, -center.y * normScale, -center.z * normScale);

  const group = new THREE.Group();
  group.add(root);
  scene.add(group);

  const sheet = document.createElement('canvas');
  sheet.width = ${COLS * FRAME_SIZE};
  sheet.height = ${ROWS * FRAME_SIZE};
  const ctx = sheet.getContext('2d');

  for (let r = 0; r < ${ROWS}; r++) {
    const pitch = ((r / (${ROWS} - 1)) - 0.5) * 0.48; // -0.24..+0.24 rad
    for (let c = 0; c < ${COLS}; c++) {
      const yaw = ((c / (${COLS} - 1)) - 0.5) * 0.92; // -0.46..+0.46 rad
      group.rotation.set(pitch, yaw, 0);
      renderer.render(scene, camera);
      ctx.drawImage(frameCanvas, c * ${FRAME_SIZE}, r * ${FRAME_SIZE});
    }
  }

  return sheet.toDataURL('image/webp', 0.92);
};
</script>
</body>
</html>`;

  const server = http.createServer((req, res) => {
    const url = req.url ?? '/';
    if (url === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
    } else if (url.startsWith('/three/')) {
      const filePath = path.join(threeDir, url.slice('/three/'.length));
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        res.writeHead(200, { 'Content-Type': 'application/javascript' });
        fs.createReadStream(filePath).pipe(res);
      } else {
        res.writeHead(404);
        res.end();
      }
    } else if (url === '/avatar.glb') {
      const stat = fs.statSync(SRC_GLB);
      res.writeHead(200, { 'Content-Type': 'model/gltf-binary', 'Content-Length': stat.size });
      fs.createReadStream(SRC_GLB).pipe(res);
    } else {
      res.writeHead(404);
      res.end();
    }
  });

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  const port = typeof addr === 'object' && addr ? addr.port : 4399;

  const browser = await chromium.launch({
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl'],
  });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(120000);
    await page.goto(`http://127.0.0.1:${port}/`);
    await page.waitForFunction(() => typeof (window as unknown as { __renderSprite?: unknown }).__renderSprite === 'function');
    const dataUrl = await page.evaluate(async () => {
      // @ts-expect-error injected on window
      return await window.__renderSprite();
    });
    const base64 = dataUrl.replace(/^data:image\/webp;base64,/, '');
    fs.writeFileSync(OUT_WEBP, Buffer.from(base64, 'base64'));
    const kb = (fs.statSync(OUT_WEBP).size / 1024).toFixed(1);
    console.log(`Rendered ${COLS}x${ROWS} sprite sheet to ${OUT_WEBP} (${kb} KB)`);
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
