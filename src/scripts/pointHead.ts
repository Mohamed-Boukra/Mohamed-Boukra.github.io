import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export interface HeadModeOptions {
  containerId: string;
  lostMode?: boolean;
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

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 2.65);

  const group = new THREE.Group();
  const root = gltf.scene;
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const normScale = 1.25 / (Math.max(size.x, size.y, size.z) || 1);
  root.scale.setScalar(normScale);
  root.position.set(-center.x * normScale, -center.y * normScale, -center.z * normScale);

  const pointCoords: number[] = [];
  root.updateMatrixWorld(true);
  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    const pos = obj.geometry.attributes.position;
    if (!pos) return;
    const stride = Math.max(1, Math.floor(pos.count / (isMobile ? 3500 : 7500)));
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i += stride) {
      v.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld);
      pointCoords.push(v.x, v.y, v.z);
    }
  });

  const ptsGeo = new THREE.BufferGeometry();
  ptsGeo.setAttribute('position', new THREE.Float32BufferAttribute(pointCoords, 3));
  const ptsMat = new THREE.PointsMaterial({ color: 0x4d45e2, size: 0.015, transparent: true, opacity: 0.85 });
  group.add(new THREE.Points(ptsGeo, ptsMat));
  scene.add(group);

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

  let t = 0;
  const loop = () => {
    t += 0.016;
    if (opts.lostMode) {
      group.rotation.y = Math.sin(t * 0.75) * 0.45;
      group.rotation.x = Math.sin(t * 1.15) * 0.14;
    }
    renderer.render(scene, camera);
    if (!reducedMotion) requestAnimationFrame(loop);
  };
  if (reducedMotion) renderer.render(scene, camera);
  else requestAnimationFrame(loop);
}
