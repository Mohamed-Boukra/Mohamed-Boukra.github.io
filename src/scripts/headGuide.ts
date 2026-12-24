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

const SPEECH_LINES: Record<'en' | 'fr', Record<string, string>> = {
  en: {
    about: 'Numbers from verified records.',
    journey: 'Two branches: maths and informatics.',
    competitions: 'Filter by role or open the gallery.',
    projects: 'Scroll through each exploded system.',
    education: 'ENSIA AI engineering, class of 2029.',
    skills: 'Explore the metro map of skills.',
    contact: 'Drag or click a hanging badge.',
  },
  fr: {
    about: 'Chiffres issus de pièces vérifiées.',
    journey: 'Deux branches : maths et informatique.',
    competitions: 'Filtrez par rôle ou ouvrez la galerie.',
    projects: 'Faites défiler chaque système éclaté.',
    education: 'ENSIA ingénierie IA, promo 2029.',
    skills: 'Explorez le plan de métro des compétences.',
    contact: 'Tirez ou cliquez un badge suspendu.',
  },
};

export function initHeadGuide(lang: 'en' | 'fr'): void {
  const wrap = document.getElementById('head-guide');
  const trigger = document.getElementById('head-guide-btn');
  const canvasWrap = document.getElementById('head-guide-canvas-wrap');
  const ring = document.getElementById('head-guide-ring') as SVGCircleElement | null;
  const menu = document.getElementById('head-guide-menu');
  const speech = document.getElementById('head-guide-speech');
  const speechText = document.getElementById('head-guide-speech-text');
  const speechClose = document.getElementById('head-guide-speech-close');
  if (!wrap || !trigger || !canvasWrap || !menu) return;

  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const circumference = 2 * Math.PI * 28;
  if (ring) {
    ring.style.strokeDasharray = String(circumference);
    ring.style.strokeDashoffset = String(circumference);
  }

  let modelLoaded = false;
  let targetYaw = 0;
  let targetPitch = 0;
  let speechDismissed = false;
  try {
    speechDismissed = localStorage.getItem('headSpeechDismissed') === '1';
  } catch {
    // ignore
  }
  const spokenSections = new Set<string>();

  const loadMatteHead = async () => {
    if (modelLoaded || !hasWebGL()) return;
    modelLoaded = true;
    try {
      const loader = new GLTFLoader();
      loader.setMeshoptDecoder(MeshoptDecoder);
      const gltf = await loader.loadAsync('/models/avatar-mobile.glb');

      const canvas = document.createElement('canvas');
      canvas.className = 'head-guide-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      canvasWrap.appendChild(canvas);

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
      camera.position.set(0, 0.08, 2.45); // framed on face with margin for hair

      const key = new THREE.DirectionalLight(0xffffff, 1.55);
      key.position.set(1.6, 2.2, 2.8);
      scene.add(key);

      const rim = new THREE.DirectionalLight(0xd8d6ff, 1.1);
      rim.position.set(-2.0, 0.8, -1.6);
      scene.add(rim);

      const amb = new THREE.AmbientLight(0xffffff, 0.45);
      scene.add(amb);

      const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';
      const matteMat = new THREE.MeshStandardMaterial({
        color: isDark() ? 0x9a94ff : 0x4d45e2,
        roughness: 0.78,
        metalness: 0.04,
        flatShading: false,
      });

      const root = gltf.scene;
      root.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          if (obj.geometry) {
            obj.geometry.computeVertexNormals();
          }
          obj.material = matteMat;
        }
      });

      const themeObs = new MutationObserver(() => {
        matteMat.color.setHex(isDark() ? 0x9a94ff : 0x4d45e2);
      });
      themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      const box = new THREE.Box3().setFromObject(root);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const normScale = 1.28 / (Math.max(size.x, size.y, size.z) || 1);
      root.scale.setScalar(normScale);
      root.position.set(-center.x * normScale, -center.y * normScale, -center.z * normScale);

      const group = new THREE.Group();
      group.add(root);
      scene.add(group);

      const resize = () => {
        const r = canvasWrap.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          renderer.setSize(r.width, r.height, false);
          camera.aspect = r.width / r.height;
          camera.updateProjectionMatrix();
        }
      };
      resize();
      window.addEventListener('resize', resize, { passive: true });

      const loop = () => {
        if (document.visibilityState !== 'hidden' && !wrap.hidden) {
          group.rotation.y += (targetYaw - group.rotation.y) * 0.1;
          group.rotation.x += (targetPitch - group.rotation.x) * 0.1;
          renderer.render(scene, camera);
        }
        if (!reducedMotion) requestAnimationFrame(loop);
      };
      if (reducedMotion) renderer.render(scene, camera);
      else requestAnimationFrame(loop);
    } catch {
      // keep clean icon fallback
    }
  };

  // Show after leaving hero + update reading progress ring
  const hero = document.getElementById('hero');
  const updateVisibility = () => {
    const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
    const shouldShow = heroBottom < 120;
    wrap.hidden = !shouldShow;
    if (shouldShow && !modelLoaded) void loadMatteHead();

    if (ring) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, window.scrollY / max));
      ring.style.strokeDashoffset = String(circumference * (1 - pct));
    }
  };
  updateVisibility();
  window.addEventListener('scroll', updateVisibility, { passive: true });

  // Look toward hovered items
  window.addEventListener(
    'pointermove',
    (e) => {
      if (wrap.hidden) return;
      const r = wrap.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / Math.max(window.innerWidth * 0.5, 1);
      const dy = (e.clientY - (r.top + r.height / 2)) / Math.max(window.innerHeight * 0.5, 1);
      targetYaw = Math.max(-0.45, Math.min(0.45, dx * 0.55));
      targetPitch = Math.max(-0.22, Math.min(0.22, dy * 0.25));
    },
    { passive: true }
  );

  // Menu toggle
  trigger.addEventListener('click', () => {
    const open = menu.hidden;
    menu.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  });

  menu.querySelectorAll('a, button').forEach((item) => {
    item.addEventListener('click', () => {
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
    });
  });

  document.getElementById('head-guide-terminal')?.addEventListener('click', () => {
    document.getElementById('terminal-toggle')?.click();
  });

  document.getElementById('head-guide-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });

  // Speech line per section (at most once per section, dismissible for good)
  speechClose?.addEventListener('click', () => {
    speechDismissed = true;
    if (speech) speech.hidden = true;
    try {
      localStorage.setItem('headSpeechDismissed', '1');
    } catch {
      // ignore
    }
  });

  if ('IntersectionObserver' in window) {
    const sections = document.querySelectorAll<HTMLElement>('main section[id]');
    const io = new IntersectionObserver(
      (entries) => {
        if (speechDismissed || !speech || !speechText) return;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          if (id === 'hero' || spokenSections.has(id)) continue;
          const line = SPEECH_LINES[lang][id];
          if (!line) continue;
          spokenSections.add(id);
          speechText.textContent = line;
          speech.hidden = false;
          window.setTimeout(() => {
            if (speechText.textContent === line) speech.hidden = true;
          }, 4200);
          break;
        }
      },
      { threshold: 0.45 }
    );
    sections.forEach((s) => io.observe(s));
  }
}
