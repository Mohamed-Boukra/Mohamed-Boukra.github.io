import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export interface HeadModeOptions {
  containerId: string;
  lostMode?: boolean; // true on 404 page: looks around as if lost
}

function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export async function mountPointCloudHead(opts: HeadModeOptions): Promise<void> {
  const stage = document.getElementById(opts.containerId);
  if (!stage || !hasWebGL()) return;

  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 768;

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);

  let gltf;
  try {
    gltf = await loader.loadAsync(isMobile ? '/models/avatar-mobile.glb' : '/models/avatar.glb');
  } catch {
    return;
  }

  const canvas = document.createElement('canvas');
  canvas.className = 'contact-head-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  stage.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 2.45);

  const group = new THREE.Group();
  const root = gltf.scene;
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const normScale = 1.35 / maxDim;
  root.scale.setScalar(normScale);
  root.position.set(-center.x * normScale, -center.y * normScale, -center.z * normScale);

  const wireGroup = new THREE.Group();
  const pointCoords: number[] = [];

  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x4d45e2,
    wireframe: true,
    transparent: true,
    opacity: 0.18,
  });

  root.updateMatrixWorld(true);
  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    const wMesh = new THREE.Mesh(obj.geometry, wireMat);
    wMesh.position.copy(obj.position);
    wMesh.rotation.copy(obj.rotation);
    wMesh.scale.copy(obj.scale);
    wireGroup.add(wMesh);

    const pos = obj.geometry.attributes.position;
    if (!pos) return;
    const stride = Math.max(1, Math.floor(pos.count / (isMobile ? 3500 : 7500)));
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i += stride) {
      v.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld);
      pointCoords.push(v.x, v.y, v.z);
    }
  });

  wireGroup.scale.copy(root.scale);
  wireGroup.position.copy(root.position);
  group.add(wireGroup);

  const ptsGeo = new THREE.BufferGeometry();
  ptsGeo.setAttribute('position', new THREE.Float32BufferAttribute(pointCoords, 3));
  const ptsMat = new THREE.PointsMaterial({
    color: 0x4d45e2,
    size: 0.015,
    transparent: true,
    opacity: 0.85,
  });
  const pts = new THREE.Points(ptsGeo, ptsMat);
  group.add(pts);
  scene.add(group);

  const syncColors = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const hex = isDark ? 0x9a94ff : 0x4d45e2;
    wireMat.color.setHex(hex);
    ptsMat.color.setHex(hex);
  };
  syncColors();
  window.addEventListener('portfolio:theme-change', syncColors);

  const resize = () => {
    const r = stage.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
    }
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  let targetYaw = 0;
  let targetPitch = 0;
  let nodPhase = 0;

  if (!opts.lostMode) {
    const lookAtEl = (el: HTMLElement) => {
      const er = el.getBoundingClientRect();
      const sr = stage.getBoundingClientRect();
      const dx = (er.left + er.width / 2 - (sr.left + sr.width / 2)) / Math.max(window.innerWidth * 0.4, 1);
      const dy = (er.top + er.height / 2 - (sr.top + sr.height / 2)) / Math.max(window.innerHeight * 0.4, 1);
      targetYaw = Math.max(-0.5, Math.min(0.5, dx * 0.5));
      targetPitch = Math.max(-0.22, Math.min(0.22, dy * 0.22));
    };

    window.addEventListener(
      'pointermove',
      (e) => {
        const sr = stage.getBoundingClientRect();
        const dx = (e.clientX - (sr.left + sr.width / 2)) / Math.max(window.innerWidth * 0.45, 1);
        const dy = (e.clientY - (sr.top + sr.height / 2)) / Math.max(window.innerHeight * 0.45, 1);
        targetYaw = Math.max(-0.48, Math.min(0.48, dx * 0.48));
        targetPitch = Math.max(-0.2, Math.min(0.2, dy * 0.2));
      },
      { passive: true }
    );

    const copyBtn = document.getElementById('copy-email-btn');
    copyBtn?.addEventListener('pointerenter', () => lookAtEl(copyBtn));
    copyBtn?.addEventListener('focus', () => lookAtEl(copyBtn));
    copyBtn?.addEventListener('click', () => {
      nodPhase = Math.PI; // Single nod
    });
  }

  let rafId = 0;
  let t = 0;
  let isVisible = true;

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting);
      if (isVisible && !rafId && !reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    });
    io.observe(stage);
  }

  const loop = () => {
    if (!isVisible || document.visibilityState === 'hidden') {
      rafId = 0;
      return;
    }
    t += 0.016;
    if (opts.lostMode) {
      targetYaw = Math.sin(t * 0.75) * 0.45;
      targetPitch = Math.sin(t * 1.15) * 0.14;
    }
    let nodOffset = 0;
    if (nodPhase > 0) {
      nodOffset = Math.sin(nodPhase) * 0.18;
      nodPhase = Math.max(0, nodPhase - 0.14);
    }

    group.rotation.y += (targetYaw - group.rotation.y) * 0.08;
    group.rotation.x += (targetPitch + nodOffset - group.rotation.x) * 0.1;

    renderer.render(scene, camera);
    if (!reducedMotion) rafId = requestAnimationFrame(loop);
  };

  if (reducedMotion) {
    renderer.render(scene, camera);
  } else {
    rafId = requestAnimationFrame(loop);
  }
}

export function initContactHeadLazy(): void {
  const stage = document.getElementById('contact-head-stage');
  if (!stage || !('IntersectionObserver' in window)) return;
  let loaded = false;
  const io = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting && !loaded) {
        loaded = true;
        io.disconnect();
        void mountPointCloudHead({ containerId: 'contact-head-stage' });
      }
    },
    { rootMargin: '300px' }
  );
  io.observe(stage);
}
