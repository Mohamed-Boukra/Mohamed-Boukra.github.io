import { Box3, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const RAMP = " .'`,:;-~=+icoxzXO0#%@";
/** A terminal cell is about twice as tall as it is wide. */
const CELL_RATIO = 2.1;
/** Numbers stored per point: position, normal, brightness. */
const STEP = 7;

/** Reads the brightness of the model's photo texture, so the face is recognisable and not just lit. */
function textureSampler(mesh: Mesh): (u: number, v: number) => number {
  const material = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
  const image = material instanceof MeshStandardMaterial ? (material.map?.image as CanvasImageSource | undefined) : undefined;
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!image || !ctx) return () => 0.7;
  ctx.drawImage(image, 0, 0, size, size);
  const { data } = ctx.getImageData(0, 0, size, size);
  const wrapTo = (n: number) => Math.min(size - 1, Math.max(0, Math.floor((n - Math.floor(n)) * size)));
  return (u, v) => {
    const i = (wrapTo(v) * size + wrapTo(u)) * 4;
    return (data[i]! * 0.299 + data[i + 1]! * 0.587 + data[i + 2]! * 0.114) / 255;
  };
}

/** Loads the head once and returns a function that draws it at any angle and size. */
export async function createAsciiHead(): Promise<(angle: number, cols: number, rows: number) => string[]> {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const { scene } = await loader.loadAsync('/models/avatar-mobile.glb');
  scene.updateMatrixWorld(true);

  const box = new Box3().setFromObject(scene);
  const center = box.getCenter(new Vector3());
  const height = box.getSize(new Vector3()).y || 1;
  const points: number[] = [];
  const v = new Vector3();
  const n = new Vector3();
  scene.traverse((obj) => {
    if (!(obj instanceof Mesh)) return;
    const pos = obj.geometry.attributes.position;
    const normal = obj.geometry.attributes.normal;
    const uv = obj.geometry.attributes.uv;
    if (!pos) return;
    const brightness = textureSampler(obj);
    const stride = Math.max(1, Math.floor(pos.count / 40000));
    for (let i = 0; i < pos.count; i += stride) {
      v.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld).sub(center).divideScalar(height);
      if (normal) n.fromBufferAttribute(normal, i).transformDirection(obj.matrixWorld);
      else n.set(0, 0, 1);
      points.push(v.x, v.y, v.z, n.x, n.y, n.z, uv ? brightness(uv.getX(i), uv.getY(i)) : 0.7);
    }
  });

  return (angle, cols, rows) => {
    const depth = new Float32Array(cols * rows).fill(-Infinity);
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    const cellOf = (i: number) => {
      const col = Math.round(cols / 2 + (points[i]! * c + points[i + 2]! * s) * rows * CELL_RATIO);
      const row = Math.round(rows / 2 - points[i + 1]! * (rows - 1));
      return col < 0 || col >= cols || row < 0 || row >= rows ? -1 : row * cols + col;
    };
    const depthOf = (i: number) => points[i + 2]! * c - points[i]! * s;

    for (let i = 0; i < points.length; i += STEP) {
      const at = cellOf(i);
      if (at >= 0) depth[at] = Math.max(depth[at]!, depthOf(i));
    }
    // Average every point near the front of its cell: single points are too noisy
    const sum = new Float32Array(cols * rows);
    const count = new Uint16Array(cols * rows);
    for (let i = 0; i < points.length; i += STEP) {
      const at = cellOf(i);
      if (at < 0 || depthOf(i) < depth[at]! - 0.06) continue;
      const facing = points[i + 5]! * c - points[i + 3]! * s;
      if (facing < 0) continue;
      sum[at]! += points[i + 6]! * (0.55 + 0.45 * facing);
      count[at]!++;
    }
    const cells = Array.from(sum, (total, at) => {
      if (!count[at]) return ' ';
      const light = Math.min(1, (total / count[at]!) * 1.35);
      return RAMP[Math.max(1, Math.round(light * (RAMP.length - 1)))]!;
    });
    return Array.from({ length: rows }, (_, r) => cells.slice(r * cols, (r + 1) * cols).join(''));
  };
}
