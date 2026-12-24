import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export interface SkillUniverseNode {
  id: string;
  name: string;
  group: 'languages' | 'aiAndBackend' | 'mobileAndWeb' | 'tools';
  keywords: string[];
  proofs: { id: string; title: string; kind: string; year: number }[];
}

type FieldId = 'mathematics' | 'informatics' | 'mobileAndWeb' | 'teaching' | 'aiAndBackend';

interface FieldSpec {
  id: FieldId;
  labelEn: string;
  labelFr: string;
  earliestYear: number;
  orbitRadius: number;
  orbitSpeed: number;
  angleOffset: number;
  radius: number;
  accentHex: number;
}

interface PlanetBody {
  spec: FieldSpec;
  mesh: THREE.Mesh;
  ring: THREE.LineLoop;
  pos: THREE.Vector3;
  angle: number;
  moons: MoonBody[];
  satellites: SatelliteBody[];
}

interface MoonBody {
  id: string;
  label: string;
  planet: PlanetBody;
  year: number;
  mass: number;
  radius: number;
  orbitRadius: number;
  orbitAngle: number;
  orbitTilt: number;
  orbitSpeed: number;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  mesh: THREE.Mesh;
  keywords: string[];
  proofs: { id: string; title: string; kind: string; year: number }[];
}

interface SatelliteBody {
  id: string;
  entryId: string;
  label: string;
  kind: string;
  year: number;
  planet: PlanetBody;
  orbitRadius: number;
  orbitAngle: number;
  orbitTilt: number;
  pos: THREE.Vector3;
  mesh: THREE.Mesh;
}

const FIELDS: FieldSpec[] = [
  {
    id: 'mathematics',
    labelEn: 'Mathematics',
    labelFr: 'Mathématiques',
    earliestYear: 2023,
    orbitRadius: 4.1,
    orbitSpeed: 0.24,
    angleOffset: 0.4,
    radius: 0.66,
    accentHex: 0x4d45e2,
  },
  {
    id: 'informatics',
    labelEn: 'Informatics',
    labelFr: 'Informatique',
    earliestYear: 2023,
    orbitRadius: 6.5,
    orbitSpeed: 0.18,
    angleOffset: 1.7,
    radius: 0.72,
    accentHex: 0x0ea5e9,
  },
  {
    id: 'mobileAndWeb',
    labelEn: 'Mobile & Web',
    labelFr: 'Mobile & Web',
    earliestYear: 2024,
    orbitRadius: 9.1,
    orbitSpeed: 0.135,
    angleOffset: 3.0,
    radius: 0.76,
    accentHex: 0xff5a4e,
  },
  {
    id: 'teaching',
    labelEn: 'Teaching & Organising',
    labelFr: 'Enseignement & Organisation',
    earliestYear: 2024,
    orbitRadius: 11.7,
    orbitSpeed: 0.1,
    angleOffset: 4.3,
    radius: 0.68,
    accentHex: 0x10b981,
  },
  {
    id: 'aiAndBackend',
    labelEn: 'AI & Backend',
    labelFr: 'IA & Backend',
    earliestYear: 2025,
    orbitRadius: 14.3,
    orbitSpeed: 0.075,
    angleOffset: 5.5,
    radius: 0.84,
    accentHex: 0x9a94ff,
  },
];

function mapSkillToField(sk: SkillUniverseNode): FieldId {
  if (sk.id === 'csp-ga') return 'mathematics';
  if (sk.id === 'cpp' || sk.id === 'riscv' || sk.id === 'git-linux') return 'informatics';
  if (sk.id === 'latex') return 'teaching';
  if (sk.group === 'mobileAndWeb' || sk.id === 'dart' || sk.id === 'kotlin' || sk.id === 'javascript' || sk.id === 'html-css') {
    return 'mobileAndWeb';
  }
  return 'aiAndBackend';
}

function mapProofToField(p: { id: string; title: string; kind: string }): FieldId {
  const hay = `${p.id} ${p.title}`.toLowerCase();
  if (p.kind === 'competition') {
    if (hay.includes('naoi') || hay.includes('informatics')) return 'informatics';
    return 'mathematics';
  }
  if (p.kind === 'experience') return 'teaching';
  if (hay.includes('notibac') || hay.includes('afrah') || hay.includes('jibli')) return 'mobileAndWeb';
  return 'aiAndBackend';
}

function makeSunTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 512, 256);
  grad.addColorStop(0, '#ffb347');
  grad.addColorStop(0.5, '#ff7e39');
  grad.addColorStop(1, '#4d45e2');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  for (let i = 0; i < 24; i++) {
    ctx.beginPath();
    ctx.arc((i * 53) % 512, (i * 37) % 256, 10 + (i % 4) * 6, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#0e0f17';
  ctx.font = '700 84px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MB', 150, 128);
  ctx.fillText('MB', 406, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePlanetTexture(id: FieldId): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  if (id === 'mathematics') {
    ctx.fillStyle = '#1f2359';
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = 'rgba(255, 214, 107, 0.72)';
    ctx.lineWidth = 2.2;
    for (let x = 48; x < 512; x += 96) {
      ctx.beginPath();
      ctx.arc(x, 128, 44, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - 36, 160);
      ctx.lineTo(x, 76);
      ctx.lineTo(x + 36, 160);
      ctx.closePath();
      ctx.stroke();
    }
  } else if (id === 'informatics') {
    ctx.fillStyle = '#0d2538';
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = '#38bdf8';
    ctx.fillStyle = '#7dd3fc';
    ctx.lineWidth = 2.5;
    for (let y = 32; y < 240; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(140 + (y % 72), y);
      ctx.lineTo(190 + (y % 72), y + 18);
      ctx.lineTo(512, y + 18);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(140 + (y % 72), y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (id === 'mobileAndWeb') {
    ctx.fillStyle = '#2d1c2e';
    ctx.fillRect(0, 0, 512, 256);
    for (let x = 24; x < 490; x += 72) {
      for (let y = 24; y < 220; y += 68) {
        ctx.fillStyle = (x + y) % 140 === 0 ? '#ff5a4e' : '#9a94ff';
        ctx.fillRect(x, y, 52, 46);
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(x + 6, y + 8, 40, 8);
      }
    }
  } else if (id === 'teaching') {
    ctx.fillStyle = '#18342d';
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = 'rgba(235, 245, 238, 0.78)';
    ctx.lineWidth = 2.4;
    for (let y = 44; y < 220; y += 44) {
      ctx.beginPath();
      ctx.moveTo(28, y);
      ctx.lineTo(220, y - 6);
      ctx.moveTo(260, y + 4);
      ctx.lineTo(476, y - 2);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#191438';
    ctx.fillRect(0, 0, 512, 256);
    const pts: Array<[number, number]> = [];
    for (let i = 0; i < 18; i++) {
      pts.push([(i * 79 + 36) % 480 + 16, (i * 53 + 28) % 200 + 28]);
    }
    ctx.strokeStyle = 'rgba(154, 148, 255, 0.65)';
    ctx.lineWidth = 1.8;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (Math.hypot(pts[i]![0] - pts[j]![0], pts[i]![1] - pts[j]![1]) < 140) {
          ctx.beginPath();
          ctx.moveTo(pts[i]![0], pts[i]![1]);
          ctx.lineTo(pts[j]![0], pts[j]![1]);
          ctx.stroke();
        }
      }
    }
    ctx.fillStyle = '#6ee7b7';
    for (const [px, py] of pts) {
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export function initSkillUniverse(lang: 'en' | 'fr'): void {
  const container = document.getElementById('universe-canvas-wrap');
  const labelsLayer = document.getElementById('universe-labels');
  const detailEl = document.getElementById('skills-detail');
  const statusEl = document.getElementById('universe-status');
  const searchInput = document.getElementById('skills-search') as HTMLInputElement | null;
  const yearSlider = document.getElementById('universe-year') as HTMLInputElement | null;
  const yearReadout = document.getElementById('universe-year-val');
  const playBtn = document.getElementById('universe-play');
  const gravityBtn = document.getElementById('universe-gravity');
  const resetBtn = document.getElementById('universe-reset');
  const listToggle = document.getElementById('universe-list-toggle');
  const spaceWrap = document.getElementById('universe-space-wrap');
  const listWrap = document.getElementById('universe-list-wrap');
  const dataEl = document.getElementById('skills-embedding-data');

  if (!container || !labelsLayer || !detailEl || !dataEl?.textContent) return;

  const skillsData = JSON.parse(dataEl.textContent) as SkillUniverseNode[];
  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let isList = !hasWebGL();

  const syncListMode = () => {
    if (spaceWrap) spaceWrap.hidden = isList;
    if (listWrap) listWrap.hidden = !isList;
    if (listToggle) {
      listToggle.setAttribute('aria-pressed', String(isList));
      listToggle.textContent = isList
        ? listToggle.getAttribute('data-label-3d') ?? '3D Universe'
        : listToggle.getAttribute('data-label-list') ?? 'List view';
    }
  };
  syncListMode();

  listToggle?.addEventListener('click', () => {
    isList = !isList;
    syncListMode();
  });

  if (!hasWebGL()) {
    if (statusEl) {
      statusEl.innerHTML = `<p>${lang === 'fr' ? 'WebGL indisponible — affichage en vue liste.' : 'WebGL unavailable — switched to list view.'}</p>`;
    }
    return;
  }

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    isList = true;
    syncListMode();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 220);
  const defaultCamPos = new THREE.Vector3(0, 12.5, 22.5);
  camera.position.copy(defaultCamPos);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 3.2;
  controls.maxDistance = 40;

  // Lighting: Sun point light casting soft shadows + studio fill
  const hemi = new THREE.HemisphereLight(0xeef2ff, 0x1a1c2e, 0.75);
  scene.add(hemi);

  const sunLight = new THREE.PointLight(0xfff1d6, 3.2, 70, 0.5);
  sunLight.position.set(0, 0, 0);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.bias = -0.002;
  scene.add(sunLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.05);
  keyLight.position.set(10, 18, 12);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  scene.add(keyLight);

  // Sun (MB mark)
  const sunGeo = new THREE.SphereGeometry(1.45, 36, 28);
  const sunMat = new THREE.MeshStandardMaterial({
    map: makeSunTexture(),
    emissive: new THREE.Color(0xff9d42),
    emissiveIntensity: 0.48,
    roughness: 0.35,
  });
  const sunMesh = new THREE.Mesh(sunGeo, sunMat);
  scene.add(sunMesh);

  // Subtle floor plane for soft shadows in Gravity mode
  const floorY = -4.2;
  const floorMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.ShadowMaterial({ opacity: 0.28 })
  );
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.y = floorY;
  floorMesh.receiveShadow = true;
  floorMesh.visible = false;
  scene.add(floorMesh);

  const floorGrid = new THREE.GridHelper(19, 12, 0x4d45e2, 0x3b3f5c);
  floorGrid.position.y = floorY + 0.01;
  (floorGrid.material as THREE.Material).transparent = true;
  (floorGrid.material as THREE.Material).opacity = 0.22;
  floorGrid.visible = false;
  scene.add(floorGrid);

  // Planets
  const planets: PlanetBody[] = [];
  const planetById = new Map<FieldId, PlanetBody>();

  for (const spec of FIELDS) {
    const ringPts: THREE.Vector3[] = [];
    for (let i = 0; i < 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      ringPts.push(new THREE.Vector3(Math.cos(a) * spec.orbitRadius, 0, Math.sin(a) * spec.orbitRadius));
    }
    const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPts);
    const ringMat = new THREE.LineBasicMaterial({ color: spec.accentHex, transparent: true, opacity: 0.28 });
    const ring = new THREE.LineLoop(ringGeo, ringMat);
    scene.add(ring);

    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(spec.radius, 32, 24),
      new THREE.MeshStandardMaterial({
        map: makePlanetTexture(spec.id),
        roughness: 0.5,
        metalness: 0.14,
      })
    );
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);

    const body: PlanetBody = {
      spec,
      mesh,
      ring,
      pos: new THREE.Vector3(Math.cos(spec.angleOffset) * spec.orbitRadius, 0, Math.sin(spec.angleOffset) * spec.orbitRadius),
      angle: spec.angleOffset,
      moons: [],
      satellites: [],
    };
    mesh.position.copy(body.pos);
    planets.push(body);
    planetById.set(spec.id, body);
  }

  // Moons (skills) & Satellites (projects/entries)
  const moons: MoonBody[] = [];
  const satellites: SatelliteBody[] = [];
  const seenSatelliteIds = new Set<string>();

  for (const sk of skillsData) {
    const fieldId = mapSkillToField(sk);
    const planet = planetById.get(fieldId)!;
    const minYear = sk.proofs.length ? Math.min(...sk.proofs.map((p) => p.year)) : planet.spec.earliestYear;
    const radius = 0.16 + Math.min(0.24, sk.proofs.length * 0.045);
    const mass = Math.max(1, sk.proofs.length * 1.4);
    const idx = planet.moons.length;

    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 20, 16),
      new THREE.MeshStandardMaterial({
        color: planet.spec.accentHex,
        roughness: 0.36,
        metalness: 0.2,
      })
    );
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);

    const moon: MoonBody = {
      id: sk.id,
      label: sk.name,
      planet,
      year: minYear,
      mass,
      radius,
      orbitRadius: planet.spec.radius + 0.65 + (idx % 3) * 0.38,
      orbitAngle: idx * 1.25,
      orbitTilt: ((idx % 4) - 1.5) * 0.18,
      orbitSpeed: 0.75 + (idx % 3) * 0.22,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      mesh,
      keywords: sk.keywords,
      proofs: sk.proofs,
    };
    planet.moons.push(moon);
    moons.push(moon);

    for (const p of sk.proofs) {
      const satKey = `${fieldId}:${p.id}`;
      if (seenSatelliteIds.has(satKey)) continue;
      seenSatelliteIds.add(satKey);

      const satPlanet = planetById.get(mapProofToField(p)) ?? planet;
      const satIdx = satPlanet.satellites.length;
      const satMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.14, 0),
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          emissive: new THREE.Color(satPlanet.spec.accentHex),
          emissiveIntensity: 0.5,
          roughness: 0.25,
        })
      );
      satMesh.castShadow = true;
      scene.add(satMesh);

      const sat: SatelliteBody = {
        id: satKey,
        entryId: p.id,
        label: p.title,
        kind: p.kind,
        year: p.year,
        planet: satPlanet,
        orbitRadius: satPlanet.spec.radius + 1.55 + (satIdx % 2) * 0.42,
        orbitAngle: satIdx * 1.65 + 0.5,
        orbitTilt: ((satIdx % 3) - 1) * 0.25,
        pos: new THREE.Vector3(),
        mesh: satMesh,
      };
      satPlanet.satellites.push(sat);
      satellites.push(sat);
    }
  }

  // Light beams linking focused planet/moon to satellites
  const maxBeams = 24;
  const beamGeo = new THREE.BufferGeometry();
  beamGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(maxBeams * 6), 3));
  const beamMat = new THREE.LineBasicMaterial({ color: 0x9a94ff, transparent: true, opacity: 0.72 });
  const beamLines = new THREE.LineSegments(beamGeo, beamMat);
  scene.add(beamLines);

  let currentYear = 2026;
  let focusedPlanet: PlanetBody | null = null;
  let selectedMoon: MoonBody | null = null;
  let flyTarget: THREE.Vector3 | null = null;
  let flyCamPos: THREE.Vector3 | null = null;
  let gravityMode = false;
  let playing = false;

  const renderPlanetDetail = (planet: PlanetBody) => {
    const title = lang === 'fr' ? planet.spec.labelFr : planet.spec.labelEn;
    const moonsHtml = planet.moons
      .filter((m) => m.year <= currentYear)
      .map(
        (m) =>
          `<li><button type="button" class="btn-ghost" data-pick-moon="${m.id}" style="padding:0.2rem 0.4rem">${m.label}</button> <span class="muted">(${m.proofs.length})</span></li>`
      )
      .join('');
    const satsHtml = planet.satellites
      .filter((s) => s.year <= currentYear)
      .map(
        (s) =>
          `<li><a href="/${lang}/${s.kind === 'project' ? `#project-${s.entryId}` : '#journey'}">${s.label}</a> <span class="muted">(${s.year})</span></li>`
      )
      .join('');
    detailEl.innerHTML = `
      <strong>${title}</strong>
      <div class="muted" style="font-size:0.8125rem;margin:0.2rem 0 0.65rem">${lang === 'fr' ? 'Depuis' : 'Since'} ${planet.spec.earliestYear}</div>
      <div style="font-size:0.8125rem;font-weight:600;margin-bottom:0.3rem">${lang === 'fr' ? 'Compétences (lunes)' : 'Skills (moons)'}</div>
      <ul class="skills-detail-list">${moonsHtml}</ul>
      ${satsHtml ? `<div style="font-size:0.8125rem;font-weight:600;margin:0.75rem 0 0.3rem">${lang === 'fr' ? 'Projets & rôles (satellites)' : 'Projects & roles (satellites)'}</div><ul class="skills-detail-list">${satsHtml}</ul>` : ''}
    `;
    detailEl.querySelectorAll<HTMLButtonElement>('[data-pick-moon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = moons.find((x) => x.id === btn.dataset.pickMoon);
        if (m) focusMoon(m);
      });
    });
  };

  const focusPlanet = (planet: PlanetBody) => {
    focusedPlanet = planet;
    selectedMoon = null;
    flyTarget = planet.pos.clone();
    const out = planet.pos.clone().normalize();
    flyCamPos = planet.pos.clone().addScaledVector(out, 4.2).add(new THREE.Vector3(0, 2.3, 0));
    renderPlanetDetail(planet);
  };

  const focusMoon = (moon: MoonBody) => {
    focusedPlanet = moon.planet;
    selectedMoon = moon;
    flyTarget = moon.pos.clone();
    const out = moon.pos.clone().sub(moon.planet.pos).normalize();
    flyCamPos = moon.pos.clone().addScaledVector(out, 2.6).add(new THREE.Vector3(0, 1.3, 0));
    const proofsHtml = moon.proofs.length
      ? `<ul class="skills-detail-list">${moon.proofs
          .map(
            (p) =>
              `<li><a href="/${lang}/${p.kind === 'project' ? `#project-${p.id}` : '#journey'}">${p.title}</a> <span class="muted">(${p.year})</span></li>`
          )
          .join('')}</ul>`
      : `<p class="muted">${moon.keywords.slice(0, 5).join(' · ')}</p>`;
    detailEl.innerHTML = `
      <strong>${moon.label}</strong>
      <div class="muted" style="font-size:0.8125rem;margin:0.2rem 0 0.65rem">${lang === 'fr' ? moon.planet.spec.labelFr : moon.planet.spec.labelEn} · ${moon.year}</div>
      ${proofsHtml}
    `;
  };

  // Gravity mode toggle + drag/throw
  const setGravity = (on: boolean) => {
    gravityMode = on;
    floorMesh.visible = on;
    floorGrid.visible = on;
    sunMesh.visible = !on;
    for (const p of planets) {
      p.mesh.visible = !on && p.spec.earliestYear <= currentYear;
      p.ring.visible = !on && p.spec.earliestYear <= currentYear;
      for (const s of p.satellites) s.mesh.visible = !on && s.year <= currentYear;
    }
    if (on) {
      focusedPlanet = null;
      selectedMoon = null;
      flyTarget = new THREE.Vector3(0, -1.6, 0);
      flyCamPos = new THREE.Vector3(0, 4.5, 16);
      for (const m of moons) {
        m.vel.set((Math.random() - 0.5) * 0.08, (Math.random() - 0.2) * 0.05, (Math.random() - 0.5) * 0.08);
      }
    } else {
      flyTarget = new THREE.Vector3(0, 0, 0);
      flyCamPos = defaultCamPos.clone();
    }
    if (gravityBtn) {
      gravityBtn.setAttribute('aria-pressed', String(on));
      gravityBtn.textContent = on
        ? lang === 'fr'
          ? 'Gravité : On'
          : 'Gravity: On'
        : lang === 'fr'
          ? 'Gravité : Off'
          : 'Gravity: Off';
    }
  };
  gravityBtn?.addEventListener('click', () => setGravity(!gravityMode));

  // Pointer interactions (click planet/moon, drag & throw spheres in gravity mode)
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const dragPlane = new THREE.Plane();
  const dragHit = new THREE.Vector3();
  let downX = 0;
  let downY = 0;
  let draggedMoon: MoonBody | null = null;
  let prevDragPos = new THREE.Vector3();

  const updatePointer = (e: PointerEvent) => {
    const r = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  };

  renderer.domElement.addEventListener('pointerdown', (e) => {
    downX = e.clientX;
    downY = e.clientY;
    if (!gravityMode) return;
    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(moons.filter((m) => m.mesh.visible).map((m) => m.mesh));
    if (hits[0]) {
      draggedMoon = moons.find((m) => m.mesh === hits[0]!.object) ?? null;
      if (draggedMoon) {
        controls.enabled = false;
        const camDir = new THREE.Vector3();
        camera.getWorldDirection(camDir);
        dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), draggedMoon.pos);
        prevDragPos.copy(draggedMoon.pos);
      }
    }
  });

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (!draggedMoon) return;
    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
      draggedMoon.vel.subVectors(dragHit, draggedMoon.pos).multiplyScalar(0.5);
      draggedMoon.pos.copy(dragHit);
      draggedMoon.pos.y = Math.max(floorY + draggedMoon.radius, draggedMoon.pos.y);
    }
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    if (draggedMoon) {
      draggedMoon = null;
      controls.enabled = true;
    }
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    const planetHits = gravityMode ? [] : raycaster.intersectObjects(planets.map((p) => p.mesh));
    if (planetHits[0]) {
      const p = planets.find((x) => x.mesh === planetHits[0]!.object);
      if (p) {
        focusPlanet(p);
        return;
      }
    }
    const moonHits = raycaster.intersectObjects(moons.filter((m) => m.mesh.visible).map((m) => m.mesh));
    if (moonHits[0]) {
      const m = moons.find((x) => x.mesh === moonHits[0]!.object);
      if (m) focusMoon(m);
    }
  });

  // Search
  searchInput?.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) return;
    const moon = moons.find(
      (m) =>
        m.year <= currentYear &&
        (m.label.toLowerCase().includes(q) || m.keywords.some((k) => k.toLowerCase().includes(q)))
    );
    if (moon) {
      focusMoon(moon);
      return;
    }
    const planet = planets.find(
      (p) =>
        p.spec.earliestYear <= currentYear &&
        (p.spec.labelEn.toLowerCase().includes(q) || p.spec.labelFr.toLowerCase().includes(q))
    );
    if (planet) focusPlanet(planet);
  });

  // Time slider & Play
  const setYear = (yr: number) => {
    currentYear = yr;
    if (yearSlider) yearSlider.value = String(yr);
    if (yearReadout) yearReadout.textContent = String(yr);
    for (const p of planets) {
      const pVis = !gravityMode && p.spec.earliestYear <= currentYear;
      p.mesh.visible = pVis;
      p.ring.visible = pVis;
      for (const s of p.satellites) s.mesh.visible = !gravityMode && s.year <= currentYear;
    }
    for (const m of moons) m.mesh.visible = m.year <= currentYear;
  };
  yearSlider?.addEventListener('input', () => setYear(Number(yearSlider.value)));

  let playTimer = 0;
  playBtn?.addEventListener('click', () => {
    playing = !playing;
    playBtn.textContent = playing ? 'Pause' : 'Play';
    if (playing) {
      if (currentYear >= 2026) setYear(2023);
      playTimer = window.setInterval(() => {
        if (currentYear < 2026) setYear(currentYear + 1);
        else {
          playing = false;
          playBtn.textContent = 'Play';
          window.clearInterval(playTimer);
        }
      }, 1100);
    } else {
      window.clearInterval(playTimer);
    }
  });

  resetBtn?.addEventListener('click', () => {
    if (gravityMode) setGravity(false);
    focusedPlanet = null;
    selectedMoon = null;
    flyTarget = new THREE.Vector3(0, 0, 0);
    flyCamPos = defaultCamPos.clone();
  });

  const resize = () => {
    const r = container.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
    }
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const updatePositions = (dt: number) => {
    sunMesh.rotation.y += dt * 0.22;

    if (!gravityMode) {
      for (const p of planets) {
        p.angle += p.spec.orbitSpeed * dt;
        p.pos.set(Math.cos(p.angle) * p.spec.orbitRadius, 0, Math.sin(p.angle) * p.spec.orbitRadius);
        p.mesh.position.copy(p.pos);
        p.mesh.rotation.y += dt * 0.25;

        for (const m of p.moons) {
          m.orbitAngle += m.orbitSpeed * dt;
          const targetPos = new THREE.Vector3(
            p.pos.x + Math.cos(m.orbitAngle) * m.orbitRadius,
            p.pos.y + Math.sin(m.orbitAngle) * m.orbitTilt * m.orbitRadius,
            p.pos.z + Math.sin(m.orbitAngle) * m.orbitRadius
          );
          m.pos.lerp(targetPos, 0.2);
          m.mesh.position.copy(m.pos);
        }

        for (const s of p.satellites) {
          s.orbitAngle += 0.45 * dt;
          s.pos.set(
            p.pos.x + Math.cos(s.orbitAngle) * s.orbitRadius,
            p.pos.y + Math.sin(s.orbitAngle * 1.3) * 0.45,
            p.pos.z + Math.sin(s.orbitAngle) * s.orbitRadius
          );
          s.mesh.position.copy(s.pos);
          s.mesh.rotation.y += dt * 0.9;
        }
      }
    } else {
      // Gravity + 3D sphere-sphere collisions on floor
      const active = moons.filter((m) => m.mesh.visible);
      const bound = 8.2;
      for (const m of active) {
        if (m === draggedMoon) {
          m.mesh.position.copy(m.pos);
          continue;
        }
        m.vel.y -= 0.022;
        m.pos.add(m.vel);

        // Floor bounce
        if (m.pos.y < floorY + m.radius) {
          m.pos.y = floorY + m.radius;
          m.vel.y = Math.abs(m.vel.y) > 0.04 ? -m.vel.y * 0.42 : 0;
          m.vel.x *= 0.92;
          m.vel.z *= 0.92;
        }
        // Box walls
        if (Math.abs(m.pos.x) > bound) {
          m.pos.x = Math.sign(m.pos.x) * bound;
          m.vel.x *= -0.5;
        }
        if (Math.abs(m.pos.z) > bound) {
          m.pos.z = Math.sign(m.pos.z) * bound;
          m.vel.z *= -0.5;
        }
      }

      // Sphere collisions (heavier skills push lighter ones more)
      const diff = new THREE.Vector3();
      for (let i = 0; i < active.length; i++) {
        for (let j = i + 1; j < active.length; j++) {
          const a = active[i]!;
          const b = active[j]!;
          diff.subVectors(b.pos, a.pos);
          const dist = diff.length();
          const minDist = a.radius + b.radius + 0.02;
          if (dist > 0.0001 && dist < minDist) {
            const n = diff.divideScalar(dist);
            const overlap = minDist - dist;
            const totalMass = a.mass + b.mass;
            if (a !== draggedMoon) a.pos.addScaledVector(n, -overlap * (b.mass / totalMass));
            if (b !== draggedMoon) b.pos.addScaledVector(n, overlap * (a.mass / totalMass));

            const relVel = b.vel.clone().sub(a.vel).dot(n);
            if (relVel < 0) {
              const impulse = -(1.38 * relVel) / (1 / a.mass + 1 / b.mass);
              if (a !== draggedMoon) a.vel.addScaledVector(n, -impulse / a.mass);
              if (b !== draggedMoon) b.vel.addScaledVector(n, impulse / b.mass);
            }
          }
        }
      }

      for (const m of active) {
        m.vel.multiplyScalar(0.992);
        m.mesh.position.copy(m.pos);
      }
    }

    // Light beams for focused planet / moon
    const posAttr = beamGeo.getAttribute('position') as THREE.BufferAttribute;
    let beamIdx = 0;
    if (!gravityMode && focusedPlanet) {
      const origin = selectedMoon ? selectedMoon.pos : focusedPlanet.pos;
      for (const s of focusedPlanet.satellites) {
        if (!s.mesh.visible || beamIdx >= maxBeams) continue;
        const i6 = beamIdx * 6;
        posAttr.array[i6] = origin.x;
        posAttr.array[i6 + 1] = origin.y;
        posAttr.array[i6 + 2] = origin.z;
        posAttr.array[i6 + 3] = s.pos.x;
        posAttr.array[i6 + 4] = s.pos.y;
        posAttr.array[i6 + 5] = s.pos.z;
        beamIdx++;
      }
    }
    for (let i = beamIdx; i < maxBeams; i++) {
      const i6 = i * 6;
      posAttr.array[i6] = posAttr.array[i6 + 1] = posAttr.array[i6 + 2] = 9999;
      posAttr.array[i6 + 3] = posAttr.array[i6 + 4] = posAttr.array[i6 + 5] = 9999;
    }
    posAttr.needsUpdate = true;
  };

  let lastTs = performance.now();
  let firstFrame = true;

  const renderLabels = () => {
    const r = container.getBoundingClientRect();
    const candidates: Array<{ label: string; pos: THREE.Vector3; selected: boolean }> = [];
    if (gravityMode) {
      for (const m of moons) {
        if (m.mesh.visible) candidates.push({ label: m.label, pos: m.pos, selected: m === selectedMoon });
      }
    } else if (focusedPlanet) {
      candidates.push({
        label: lang === 'fr' ? focusedPlanet.spec.labelFr : focusedPlanet.spec.labelEn,
        pos: focusedPlanet.pos,
        selected: !selectedMoon,
      });
      for (const m of focusedPlanet.moons) {
        if (m.mesh.visible) candidates.push({ label: m.label, pos: m.pos, selected: m === selectedMoon });
      }
      for (const s of focusedPlanet.satellites) {
        if (s.mesh.visible) candidates.push({ label: s.label, pos: s.pos, selected: false });
      }
    } else {
      for (const p of planets) {
        if (p.mesh.visible) {
          candidates.push({
            label: lang === 'fr' ? p.spec.labelFr : p.spec.labelEn,
            pos: p.pos,
            selected: false,
          });
        }
      }
    }

    const placed: Array<{ x: number; y: number }> = [];
    const html: string[] = [];
    for (const c of candidates) {
      const p = c.pos.clone().project(camera);
      if (p.z > 1) continue;
      const sx = (p.x * 0.5 + 0.5) * r.width;
      const sy = (-p.y * 0.5 + 0.5) * r.height;
      if (placed.some((q) => Math.abs(q.x - sx) < 88 && Math.abs(q.y - sy) < 22)) continue;
      placed.push({ x: sx, y: sy });
      const cls = c.selected ? 'universe-label is-selected' : 'universe-label';
      html.push(`<span class="${cls}" style="left:${sx.toFixed(0)}px;top:${sy.toFixed(0)}px">${c.label}</span>`);
    }
    labelsLayer.innerHTML = html.join('');
  };

  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;

    if (!isList && document.visibilityState !== 'hidden') {
      updatePositions(reducedMotion ? 0 : dt);

      if (flyTarget) {
        controls.target.lerp(flyTarget, 0.08);
        if (controls.target.distanceTo(flyTarget) < 0.06) flyTarget = null;
      }
      if (flyCamPos) {
        camera.position.lerp(flyCamPos, 0.07);
        if (camera.position.distanceTo(flyCamPos) < 0.08) flyCamPos = null;
      }

      controls.update();
      renderer.render(scene, camera);
      renderLabels();

      if (firstFrame) {
        firstFrame = false;
        if (statusEl) statusEl.hidden = true;
      }
    }

    if (!reducedMotion) requestAnimationFrame(loop);
  };

  if (reducedMotion) {
    updatePositions(0);
    renderer.render(scene, camera);
    renderLabels();
    if (statusEl) statusEl.hidden = true;
  } else {
    requestAnimationFrame(loop);
  }
}
