import fs from 'node:fs';
import { Accessor, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { simplify, normals, meshopt, prune, quantize } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';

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

  const inputPath = 'public/models/avatar.glb';
  const outputPath = 'public/models/avatar.opt.glb';
  const doc = await io.read(inputPath);
  const buffer = doc.getRoot().listBuffers()[0]!;

  doc.getRoot().setExtras({});
  for (const s of doc.getRoot().listScenes()) s.setExtras({});
  for (const n of doc.getRoot().listNodes()) n.setExtras({});
  for (const m of doc.getRoot().listMeshes()) m.setExtras({});
  for (const mat of doc.getRoot().listMaterials()) mat.setExtras({});

  for (const mesh of doc.getRoot().listMeshes()) {
    for (const prim of mesh.listPrimitives()) {
      prim.setAttribute('_BARYCENTRIC', null);
      prim.setAttribute('NORMAL', null);
      prim.setAttribute('TANGENT', null);

      const posAcc = prim.getAttribute('POSITION');
      const uvAcc = prim.getAttribute('TEXCOORD_0');
      if (!posAcc || !uvAcc) continue;

      const oldIndices = prim.getIndices();
      const vertCount = oldIndices ? oldIndices.getCount() : posAcc.getCount();
      const map = new Map<string, number>();
      const newPos: number[] = [];
      const newUv: number[] = [];
      const newIdx: number[] = [];
      const p = [0, 0, 0];
      const u = [0, 0];

      for (let i = 0; i < vertCount; i++) {
        const vi = oldIndices ? oldIndices.getScalar(i) : i;
        posAcc.getElement(vi, p);
        uvAcc.getElement(vi, u);
        const key = `${Math.round(p[0]! * 2000)},${Math.round(p[1]! * 2000)},${Math.round(p[2]! * 2000)},${Math.round(u[0]! * 1024)},${Math.round(u[1]! * 1024)}`;
        let idx = map.get(key);
        if (idx === undefined) {
          idx = newPos.length / 3;
          map.set(key, idx);
          newPos.push(p[0]!, p[1]!, p[2]!);
          newUv.push(u[0]!, u[1]!);
        }
        newIdx.push(idx);
      }

      const posOut = doc
        .createAccessor()
        .setType(Accessor.Type.VEC3)
        .setArray(new Float32Array(newPos))
        .setBuffer(buffer);
      const uvOut = doc
        .createAccessor()
        .setType(Accessor.Type.VEC2)
        .setArray(new Float32Array(newUv))
        .setBuffer(buffer);
      const idxOut = doc
        .createAccessor()
        .setType(Accessor.Type.SCALAR)
        .setArray(new Uint32Array(newIdx))
        .setBuffer(buffer);

      prim.setAttribute('POSITION', posOut);
      prim.setAttribute('TEXCOORD_0', uvOut);
      prim.setIndices(idxOut);
      console.log(`Welded ${vertCount} -> ${newPos.length / 3} unique vertices (${newIdx.length / 3} tris)`);
    }
  }

  await doc.transform(
    prune(),
    simplify({
      simplifier: MeshoptSimplifier,
      ratio: 0.03,
      error: 0.02,
      lockBorder: false,
    }),
    normals({ overwrite: true }),
    prune(),
    quantize(),
    meshopt({ encoder: MeshoptEncoder, level: 'high' })
  );

  await io.write(outputPath, doc);
  fs.renameSync(outputPath, inputPath);
  const stat = fs.statSync(inputPath);
  console.log(`Optimized ${inputPath}: ${(stat.size / (1024 * 1024)).toFixed(2)} MB (${stat.size} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
