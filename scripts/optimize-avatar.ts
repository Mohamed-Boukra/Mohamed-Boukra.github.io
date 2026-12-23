import fs from 'node:fs';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { simplify, meshopt, prune, quantize, textureCompress } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';

const NECK_CUT_Y = 0.378; // Cuts cleanly at the base of the neck, removing shirt & shoulders

async function buildModel(
  sourceDocBuffer: Uint8Array,
  io: NodeIO,
  outPath: string,
  targetTris: number,
  textureSize: number,
  webpQuality: number
) {
  const doc = await io.readBinary(sourceDocBuffer);
  const buffer = doc.getRoot().listBuffers()[0]!;

  doc.getRoot().setExtras({});
  for (const s of doc.getRoot().listScenes()) s.setExtras({});
  for (const n of doc.getRoot().listNodes()) n.setExtras({});
  for (const m of doc.getRoot().listMeshes()) m.setExtras({});
  for (const mat of doc.getRoot().listMaterials()) mat.setExtras({});

  let currentTris = 0;

  for (const mesh of doc.getRoot().listMeshes()) {
    for (const prim of mesh.listPrimitives()) {
      prim.setAttribute('_BARYCENTRIC', null);
      prim.setAttribute('TANGENT', null);

      const posAcc = prim.getAttribute('POSITION');
      const normAcc = prim.getAttribute('NORMAL');
      const uvAcc = prim.getAttribute('TEXCOORD_0');
      if (!posAcc || !normAcc || !uvAcc) continue;

      const oldIndices = prim.getIndices();
      const vertCount = oldIndices ? oldIndices.getCount() : posAcc.getCount();

      const map = new Map<string, number>();
      const newPos: number[] = [];
      const newNorm: number[] = [];
      const newUv: number[] = [];
      const newIdx: number[] = [];

      const p0 = [0, 0, 0];
      const p1 = [0, 0, 0];
      const p2 = [0, 0, 0];
      const n = [0, 0, 0];
      const u = [0, 0];

      const addVert = (vi: number): number => {
        posAcc.getElement(vi, p0);
        normAcc.getElement(vi, n);
        uvAcc.getElement(vi, u);
        const key = `${Math.round(p0[0]! * 10000)},${Math.round(p0[1]! * 10000)},${Math.round(p0[2]! * 10000)},${Math.round(n[0]! * 64)},${Math.round(n[1]! * 64)},${Math.round(n[2]! * 64)},${Math.round(u[0]! * 4096)},${Math.round(u[1]! * 4096)}`;
        let idx = map.get(key);
        if (idx === undefined) {
          idx = newPos.length / 3;
          map.set(key, idx);
          newPos.push(p0[0]!, p0[1]!, p0[2]!);
          newNorm.push(n[0]!, n[1]!, n[2]!);
          newUv.push(u[0]!, u[1]!);
        }
        return idx;
      };

      for (let i = 0; i < vertCount; i += 3) {
        const i0 = oldIndices ? oldIndices.getScalar(i) : i;
        const i1 = oldIndices ? oldIndices.getScalar(i + 1) : i + 1;
        const i2 = oldIndices ? oldIndices.getScalar(i + 2) : i + 2;

        posAcc.getElement(i0, p0);
        posAcc.getElement(i1, p1);
        posAcc.getElement(i2, p2);

        // Keep only head + neck above NECK_CUT_Y
        if (p0[1]! < NECK_CUT_Y || p1[1]! < NECK_CUT_Y || p2[1]! < NECK_CUT_Y) {
          continue;
        }

        newIdx.push(addVert(i0), addVert(i1), addVert(i2));
      }

      currentTris += newIdx.length / 3;

      prim.setAttribute(
        'POSITION',
        doc.createAccessor().setType('VEC3').setArray(new Float32Array(newPos)).setBuffer(buffer)
      );
      prim.setAttribute(
        'NORMAL',
        doc.createAccessor().setType('VEC3').setArray(new Float32Array(newNorm)).setBuffer(buffer)
      );
      prim.setAttribute(
        'TEXCOORD_0',
        doc.createAccessor().setType('VEC2').setArray(new Float32Array(newUv)).setBuffer(buffer)
      );
      prim.setIndices(
        doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(newIdx)).setBuffer(buffer)
      );

      console.log(`Cropped & welded ${outPath}: ${newPos.length / 3} verts, ${newIdx.length / 3} tris`);
    }
  }

  const ratio = Math.min(1, targetTris / Math.max(1, currentTris));

  await doc.transform(
    prune(),
    simplify({
      simplifier: MeshoptSimplifier,
      ratio,
      error: 0.001,
      lockBorder: false,
    }),
    textureCompress({
      encoder: sharp,
      targetFormat: 'webp',
      resize: [textureSize, textureSize],
      quality: webpQuality,
    }),
    prune(),
    quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }),
    meshopt({ encoder: MeshoptEncoder, level: 'high' })
  );

  await io.write(outPath, doc);
  const stat = fs.statSync(outPath);
  console.log(`Wrote ${outPath}: ${(stat.size / (1024 * 1024)).toFixed(2)} MB (${stat.size} bytes)`);
}

async function main() {
  await MeshoptDecoder.ready;
  await MeshoptEncoder.ready;
  await MeshoptSimplifier.ready;

  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({
      'meshopt.decoder': MeshoptDecoder,
      'meshopt.encoder': MeshoptEncoder,
    });

  const srcBytes = fs.readFileSync('assets/source/avatar.glb');

  // Desktop model: ~400k tris, 4096 WebP quality 92 (< 15 MB)
  await buildModel(srcBytes, io, 'public/models/avatar.glb', 400000, 4096, 92);

  // Mobile model: ~120k tris, 2048 WebP quality 88 (< 5 MB)
  await buildModel(srcBytes, io, 'public/models/avatar-mobile.glb', 120000, 2048, 88);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
