import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export interface SkillUniverseNode {
  id: string;
  name: string;
  group: 'languages' | 'aiAndBackend' | 'mobileAndWeb' | 'tools';
  keywords: string[];
  proofs: { id: string; title: string; kind: string; year: number }[];
}

interface SimBody {
  id: string;
  label: string;
  kind: 'entry' | 'skill' | 'dust';
  group: string;
  year: number;
  mass: number;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  mesh: THREE.Mesh;
  links: string[];
  entryKind?: string;
  entryId?: string;
  keywords: string[];
  proofs: { id: string; title: string; kind: string; year: number }[];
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
  const searchInput = document.getElementById('skills-search') as HTMLInputElement | null;
  const yearSlider = document.getElementById('universe-year') as HTMLInputElement | null;
  const yearReadout = document.getElementById('universe-year-val');
  const playBtn = document.getElementById('universe-play');
  const resetBtn = document.getElementById('universe-reset');
  const listToggle = document.getElementById('universe-list-toggle');
  const spaceWrap = document.getElementById('universe-space-wrap');
  const listWrap = document.getElementById('universe-list-wrap');
  const dataEl = document.getElementById('skills-embedding-data');

  if (!container || !labelsLayer || !detailEl || !dataEl?.textContent) return;

  const skillsData = JSON.parse(dataEl.textContent) as SkillUniverseNode[];

  // Plain list toggle (also default if WebGL unavailable or reduced motion)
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

  if (!hasWebGL()) return;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 150);
  const defaultCamPos = new THREE.Vector3(0, 3.5, 16);
  camera.position.copy(defaultCamPos);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 4;
  controls.maxDistance = 32;

  const amb = new THREE.AmbientLight(0xffffff, 0.85);
  scene.add(amb);
  const key = new THREE.DirectionalLight(0xffffff, 1.35);
  key.position.set(8, 12, 10);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9a94ff, 0.9);
  rim.position.set(-10, -4, -8);
  scene.add(rim);

  // Build entry bodies & skill bodies from data
  const bodies: SimBody[] = [];
  const entryMap = new Map<string, SimBody>();

  for (const sk of skillsData) {
    for (const p of sk.proofs) {
      if (!entryMap.has(p.id)) {
        const angle = entryMap.size * 1.35;
        const rad = 5.2 + (entryMap.size % 3) * 1.4;
        const pos = new THREE.Vector3(
          Math.cos(angle) * rad,
          ((entryMap.size % 5) - 2) * 1.1,
          Math.sin(angle) * rad
        );
        const geo = new THREE.DodecahedronGeometry(0.42, 0);
        const mat = new THREE.MeshStandardMaterial({
          color: 0xff5a4e,
          roughness: 0.45,
          metalness: 0.15,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.copy(pos);
        scene.add(mesh);
        const body: SimBody = {
          id: `entry:${p.id}`,
          label: p.title,
          kind: 'entry',
          group: p.kind,
          year: p.year,
          mass: 2.2,
          pos,
          vel: new THREE.Vector3(),
          mesh,
          links: [],
          entryKind: p.kind,
          entryId: p.id,
          keywords: [p.title],
          proofs: [],
        };
        entryMap.set(p.id, body);
        bodies.push(body);
      }
    }
  }

  const pickSkillGeo = (group: SkillUniverseNode['group'], size: number) => {
    if (group === 'languages') return new THREE.IcosahedronGeometry(size, 0);
    if (group === 'aiAndBackend') return new THREE.OctahedronGeometry(size * 1.08, 0);
    if (group === 'mobileAndWeb') return new THREE.BoxGeometry(size * 1.5, size * 1.5, size * 1.5);
    return new THREE.ConeGeometry(size * 1.1, size * 1.9, 5);
  };

  skillsData.forEach((sk, idx) => {
    const isDust = sk.proofs.length === 0;
    const mass = Math.max(0.6, sk.proofs.length);
    const size = isDust ? 0.13 : 0.22 + Math.min(0.28, sk.proofs.length * 0.05);
    const minYear = sk.proofs.length ? Math.min(...sk.proofs.map((p) => p.year)) : 2023;

    const angle = idx * 0.85;
    const pos = new THREE.Vector3(
      Math.cos(angle) * (isDust ? 7.5 : 3),
      Math.sin(idx * 1.7) * 2.5,
      Math.sin(angle) * (isDust ? 7.5 : 3)
    );

    const geo = isDust ? new THREE.SphereGeometry(size, 8, 8) : pickSkillGeo(sk.group, size);
    const mat = new THREE.MeshStandardMaterial({
      color: isDust ? 0x8890b5 : 0x4d45e2,
      roughness: 0.42,
      metalness: 0.18,
      transparent: isDust,
      opacity: isDust ? 0.65 : 1,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos);
    scene.add(mesh);

    const links = sk.proofs.map((p) => `entry:${p.id}`);
    const body: SimBody = {
      id: `skill:${sk.id}`,
      label: sk.name,
      kind: isDust ? 'dust' : 'skill',
      group: sk.group,
      year: minYear,
      mass,
      pos,
      vel: new THREE.Vector3(),
      mesh,
      links,
      keywords: sk.keywords,
      proofs: sk.proofs,
    };
    for (const lid of links) {
      entryMap.get(lid.replace('entry:', ''))?.links.push(body.id);
    }
    bodies.push(body);
  });

  // Edge lines between skills and proving entries
  const edgePositions: number[] = [];
  const edgePairs: Array<[SimBody, SimBody]> = [];
  const bodyById = new Map(bodies.map((b) => [b.id, b]));
  for (const b of bodies) {
    if (b.kind !== 'skill') continue;
    for (const lid of b.links) {
      const target = bodyById.get(lid);
      if (target) {
        edgePairs.push([b, target]);
        edgePositions.push(b.pos.x, b.pos.y, b.pos.z, target.pos.x, target.pos.y, target.pos.z);
      }
    }
  }
  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3));
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x4d45e2, transparent: true, opacity: 0.25 });
  const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
  scene.add(edgeLines);

  let currentYear = 2026;
  let selectedBody: SimBody | null = null;
  let flyTarget: THREE.Vector3 | null = null;
  let playing = false;

  const selectBody = (b: SimBody | null) => {
    selectedBody = b;
    if (!b) return;
    flyTarget = b.pos.clone();
    const proofsHtml = b.proofs.length
      ? `<ul class="skills-detail-list">${b.proofs
          .map(
            (p) =>
              `<li><a href="/${lang}/${p.kind === 'project' ? `#project-${p.id}` : '#journey'}">${p.title}</a> <span class="muted">(${p.year})</span></li>`
          )
          .join('')}</ul>`
      : b.kind === 'entry' && b.entryId
        ? `<p><a href="/${lang}/${b.entryKind === 'project' ? `#project-${b.entryId}` : '#journey'}">${lang === 'fr' ? 'Voir dans le portfolio' : 'View in portfolio'} →</a></p>`
        : `<p class="muted">${b.keywords.slice(0, 5).join(' · ')}</p>`;
    detailEl.innerHTML = `<strong>${b.label}</strong><div class="muted" style="font-size:0.8125rem;margin-top:0.2rem">${b.group} · ${b.year}</div>${proofsHtml}`;
  };

  // Raycast click to select body
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downX = 0;
  let downY = 0;
  renderer.domElement.addEventListener('pointerdown', (e) => {
    downX = e.clientX;
    downY = e.clientY;
  });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(bodies.map((b) => b.mesh));
    const hit = hits[0]?.object;
    if (hit) {
      const found = bodies.find((b) => b.mesh === hit) ?? null;
      if (found) selectBody(found);
    }
  });

  // Search flies to best match
  searchInput?.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) return;
    const match = bodies.find(
      (b) =>
        b.year <= currentYear &&
        (b.label.toLowerCase().includes(q) || b.keywords.some((k) => k.toLowerCase().includes(q)))
    );
    if (match) selectBody(match);
  });

  // Time slider + Play
  const setYear = (yr: number) => {
    currentYear = yr;
    if (yearSlider) yearSlider.value = String(yr);
    if (yearReadout) yearReadout.textContent = String(yr);
    for (const b of bodies) {
      b.mesh.visible = b.year <= currentYear;
    }
  };
  yearSlider?.addEventListener('input', () => {
    setYear(Number(yearSlider.value));
  });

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
    selectedBody = null;
    flyTarget = null;
    controls.target.set(0, 0, 0);
    camera.position.copy(defaultCamPos);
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

  // Force simulation + render loop
  const tmpV = new THREE.Vector3();
  const loop = () => {
    if (!isList && document.visibilityState !== 'hidden') {
      // Gravity toward linked bodies + gentle repulsion
      for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i]!;
        if (!a.mesh.visible) continue;

        if (a.kind === 'dust') {
          a.mesh.rotation.y += 0.006;
          continue;
        }

        // Pull gently toward origin
        a.vel.addScaledVector(a.pos, -0.0012);

        // Attraction along links (heavier skills pull harder)
        for (const lid of a.links) {
          const b = bodyById.get(lid);
          if (!b || !b.mesh.visible) continue;
          tmpV.subVectors(b.pos, a.pos);
          const dist = tmpV.length();
          if (dist > 1.4) {
            a.vel.addScaledVector(tmpV.normalize(), 0.006 * Math.min(2.5, b.mass));
          }
        }

        // Repulsion between nearby bodies
        for (let j = i + 1; j < bodies.length; j++) {
          const b = bodies[j]!;
          if (!b.mesh.visible) continue;
          tmpV.subVectors(a.pos, b.pos);
          const dSq = tmpV.lengthSq();
          if (dSq > 0.01 && dSq < 6.2) {
            const f = 0.028 / dSq;
            tmpV.normalize().multiplyScalar(f);
            a.vel.add(tmpV);
            b.vel.sub(tmpV);
          }
        }
      }

      for (const b of bodies) {
        if (!b.mesh.visible) continue;
        b.vel.multiplyScalar(0.86);
        b.pos.add(b.vel);
        b.mesh.position.copy(b.pos);
        b.mesh.rotation.y += 0.004;
      }

      // Update edge positions
      const posAttr = edgeGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < edgePairs.length; i++) {
        const [a, b] = edgePairs[i]!;
        const visible = a.mesh.visible && b.mesh.visible;
        const i6 = i * 6;
        if (visible) {
          posAttr.array[i6] = a.pos.x;
          posAttr.array[i6 + 1] = a.pos.y;
          posAttr.array[i6 + 2] = a.pos.z;
          posAttr.array[i6 + 3] = b.pos.x;
          posAttr.array[i6 + 4] = b.pos.y;
          posAttr.array[i6 + 5] = b.pos.z;
        } else {
          posAttr.array[i6] = posAttr.array[i6 + 1] = posAttr.array[i6 + 2] = 9999;
          posAttr.array[i6 + 3] = posAttr.array[i6 + 4] = posAttr.array[i6 + 5] = 9999;
        }
      }
      posAttr.needsUpdate = true;

      if (flyTarget) {
        controls.target.lerp(flyTarget, 0.08);
        if (controls.target.distanceTo(flyTarget) < 0.05) flyTarget = null;
      }

      controls.update();
      renderer.render(scene, camera);

      // Project only selected + nearest 5 labels without overlap
      const r = container.getBoundingClientRect();
      const visibleBodies = bodies
        .filter((b) => b.mesh.visible && b.kind !== 'dust')
        .map((b) => ({
          b,
          dist: camera.position.distanceTo(b.pos),
        }))
        .sort((a, b) => (a.b === selectedBody ? -1 : b.b === selectedBody ? 1 : a.dist - b.dist))
        .slice(0, 6);

      const placed: Array<{ x: number; y: number }> = [];
      const html: string[] = [];
      for (const { b } of visibleBodies) {
        const p = b.pos.clone().project(camera);
        if (p.z > 1) continue;
        const sx = (p.x * 0.5 + 0.5) * r.width;
        const sy = (-p.y * 0.5 + 0.5) * r.height;
        if (placed.some((q) => Math.abs(q.x - sx) < 95 && Math.abs(q.y - sy) < 24)) continue;
        placed.push({ x: sx, y: sy });
        const cls = b === selectedBody ? 'universe-label is-selected' : 'universe-label';
        html.push(`<span class="${cls}" style="left:${sx.toFixed(0)}px;top:${sy.toFixed(0)}px">${b.label}</span>`);
      }
      labelsLayer.innerHTML = html.join('');
    }

    if (!reducedMotion) requestAnimationFrame(loop);
  };

  if (reducedMotion) {
    renderer.render(scene, camera);
  } else {
    requestAnimationFrame(loop);
  }
}
