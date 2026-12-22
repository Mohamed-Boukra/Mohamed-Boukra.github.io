import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const MAX_YAW = (70 * Math.PI) / 180; // ±70 degrees
const ASSEMBLY_DURATION = 1.8;

function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export async function initPortraitStage(): Promise<void> {
  const stage = document.getElementById('portrait-stage');
  const fallback = document.getElementById('portrait-fallback') as HTMLImageElement | null;
  const hint = document.getElementById('portrait-hint');
  if (!stage || !fallback || !hasWebGL()) return;

  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);

  let gltf;
  try {
    gltf = await loader.loadAsync('/models/avatar.glb');
  } catch {
    // Keep static front.jpg fallback if GLB is unavailable
    return;
  }

  const canvas = document.createElement('canvas');
  canvas.className = 'portrait-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  stage.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 4 / 5, 0.1, 100);
  camera.position.set(0, 0.1, 2.5);

  const ambient = new THREE.AmbientLight(0xffffff, 1.35);
  scene.add(ambient);
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.25);
  keyLight.position.set(1.5, 2.2, 2.5);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x9a94ff, 0.55);
  rimLight.position.set(-2, 1, -1.5);
  scene.add(rimLight);

  const modelGroup = new THREE.Group();
  const root = gltf.scene;

  // Center and normalize scale
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const normScale = 1.45 / maxDim;
  root.scale.setScalar(normScale);
  root.position.set(-center.x * normScale, -center.y * normScale, -center.z * normScale);
  modelGroup.add(root);
  scene.add(modelGroup);

  // Sample vertices from mesh surfaces for noise-to-structure point cloud
  const targetPositions: number[] = [];
  const startPositions: number[] = [];
  const colors: number[] = [];
  const materials: THREE.Material[] = [];

  root.updateMatrixWorld(true);
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (m) {
          m.transparent = true;
          m.opacity = reducedMotion ? 1 : 0;
          materials.push(m);
        }
      }
      const pos = obj.geometry.attributes.position;
      if (!pos) return;
      const stride = Math.max(1, Math.floor(pos.count / 4500));
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i += stride) {
        v.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld);
        targetPositions.push(v.x, v.y, v.z);
        startPositions.push(
          v.x + (Math.random() - 0.5) * 2.2,
          v.y + (Math.random() - 0.5) * 2.2,
          v.z + (Math.random() - 0.5) * 2.2
        );
        colors.push(0.3, 0.27, 0.89);
      }
    }
  });

  const pointCount = targetPositions.length / 3;
  const pointGeo = new THREE.BufferGeometry();
  const currentPos = new Float32Array(reducedMotion ? targetPositions : startPositions);
  pointGeo.setAttribute('position', new THREE.BufferAttribute(currentPos, 3));
  pointGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

  const pointMat = new THREE.PointsMaterial({
    size: 0.018,
    vertexColors: true,
    transparent: true,
    opacity: reducedMotion ? 0 : 0.9,
  });
  const pointCloud = new THREE.Points(pointGeo, pointMat);
  modelGroup.add(pointCloud);

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
    }
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Fade out static fallback once WebGL scene is ready
  fallback.style.opacity = '0';
  fallback.style.transition = 'opacity 0.35s ease';
  if (hint) hint.hidden = false;

  // Interaction: cursor follow + horizontal drag (±70°)
  let targetYaw = 0;
  let targetPitch = 0;
  let dragYaw = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragBaseYaw = 0;
  let horizontalLock: boolean | null = null;

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    horizontalLock = null;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragBaseYaw = dragYaw;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (horizontalLock === null && (Math.abs(dx) > 4 || Math.abs(dy) > 4)) {
      horizontalLock = Math.abs(dx) >= Math.abs(dy);
    }
    if (horizontalLock === false && e.pointerType === 'touch') return;
    dragYaw = Math.max(-MAX_YAW, Math.min(MAX_YAW, dragBaseYaw + dx * 0.008));
  });

  const endDrag = () => {
    isDragging = false;
    horizontalLock = null;
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  window.addEventListener(
    'pointermove',
    (e) => {
      if (isDragging) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      targetYaw = nx * 0.18;
      targetPitch = ny * 0.08;
    },
    { passive: true }
  );

  // Scroll dissolve: dissolve back into points when hero scrolls out
  let heroVisibility = 1;
  const hero = document.getElementById('hero');
  if (hero && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          heroVisibility = entry.intersectionRatio;
        }
      },
      { threshold: [0, 0.15, 0.35, 0.55, 0.75, 1] }
    );
    io.observe(hero);
  }

  let assembly = reducedMotion ? 1 : 0;
  let lastTime = performance.now();
  let rafId = 0;

  const render = (now: number) => {
    if (document.visibilityState === 'hidden') {
      rafId = 0;
      return;
    }

    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!reducedMotion) {
      const targetAssembly = heroVisibility > 0.25 ? 1 : 0;
      const step = dt / ASSEMBLY_DURATION;
      if (assembly < targetAssembly) assembly = Math.min(1, assembly + step * 1.15);
      else if (assembly > targetAssembly) assembly = Math.max(0, assembly - step * 1.8);

      const ease = 1 - Math.pow(1 - assembly, 3);
      const posAttr = pointGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < pointCount; i++) {
        const i3 = i * 3;
        posAttr.array[i3] = startPositions[i3]! + (targetPositions[i3]! - startPositions[i3]!) * ease;
        posAttr.array[i3 + 1] =
          startPositions[i3 + 1]! + (targetPositions[i3 + 1]! - startPositions[i3 + 1]!) * ease;
        posAttr.array[i3 + 2] =
          startPositions[i3 + 2]! + (targetPositions[i3 + 2]! - startPositions[i3 + 2]!) * ease;
      }
      posAttr.needsUpdate = true;

      const meshAlpha = Math.max(0, (ease - 0.55) / 0.45);
      for (const m of materials) m.opacity = meshAlpha;
      pointMat.opacity = (1 - meshAlpha) * 0.9;
      pointCloud.visible = pointMat.opacity > 0.01;
    }

    const desiredYaw = Math.max(-MAX_YAW, Math.min(MAX_YAW, dragYaw + targetYaw));
    modelGroup.rotation.y += (desiredYaw - modelGroup.rotation.y) * 0.1;
    modelGroup.rotation.x += (targetPitch - modelGroup.rotation.x) * 0.1;

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(render);
  };

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && !rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(render);
    }
  });

  rafId = requestAnimationFrame(render);
}
