// Convierte el coche conceptual (CC BY 4.0, Eric Chadwick / DGG; base CC0 de Unity Fan) en piezas ligeras agrupadas por material.
// node herramientas/coche-base.mjs CarConcept.glb salida.json
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptSimplifier as S } from 'meshoptimizer'; import fs from 'fs'; import * as THREE from 'three';
await S.ready;
const doc = await new NodeIO().registerExtensions(ALL_EXTENSIONS).read(process.argv[2]);
const fuera = /^(Interior|License|Engine|Axles)|Wipers|Emblem/;
const clase = (n, m) => /Glass/.test(m) ? 'cristal' : /Brakelight/.test(m) ? 'piloto' : /Headlight/.test(m) ? 'faro' : /Signal/.test(m) ? 'mate' : /Paint 1/.test(m) ? 'pintura' : /Paint 2/.test(m) ? 'negro' : /Mirror/.test(m) ? 'cristal' : 'mate';
const G = {};
const mete = (k, prim, M, filtro) => {
  const P = prim.getAttribute('POSITION').getArray(), Nn = prim.getAttribute('NORMAL').getArray(), I = prim.getIndices().getArray(), g = G[k] = G[k] || { p: [], n: [], i: [] }, b = g.p.length / 3, v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(M);
  for (let i = 0; i < P.length; i += 3) { v.set(P[i], P[i + 1], P[i + 2]).applyMatrix4(M); g.p.push(v.x, v.y, v.z); v.set(Nn[i], Nn[i + 1], Nn[i + 2]).applyMatrix3(nm).normalize(); g.n.push(v.x, v.y, v.z); }
  for (const i of I) g.i.push(b + i);
};
const raiz = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1);
const baja = (n, M) => {
  const m = M.clone().multiply(new THREE.Matrix4().fromArray(n.getMatrix())), nom = n.getName();
  if (nom.startsWith('Wheel')) { if (nom === 'WheelFrontL') { for (const h of n.listChildren()) for (const p of h.getMesh()?.listPrimitives() || []) { const mt = p.getMaterial()?.getName() || ''; if (/Tire/.test(mt)) continue; mete(/Rim2/.test(mt) ? 'llanta2' : /Rim1/.test(mt) ? 'llanta' : /Disc/.test(mt) ? 'disco' : 'pinza', p, raiz.clone().multiply(new THREE.Matrix4().fromArray(h.getMatrix()))); } } return; }
  if (n.getMesh() && !fuera.test(nom)) for (const p of n.getMesh().listPrimitives()) mete(clase(nom, p.getMaterial()?.getName() || ''), p, m);
  for (const h of n.listChildren()) baja(h, m);
};
for (const n of doc.getRoot().listScenes()[0].listChildren()) baja(n, new THREE.Matrix4());
const meta = { pintura: 26000, negro: 11000, mate: 5200, cristal: 5200, piloto: 224, faro: 288, llanta: 3600, llanta2: 2600, disco: 480, pinza: 900 };
const out = {};
for (const [k, g] of Object.entries(G)) {
  // soldar vértices iguales
  const mp = new Map(), re = [], p = [], n = []; for (let i = 0; i < g.p.length / 3; i++) { const key = [0, 1, 2].map(j => Math.round(g.p[i * 3 + j] * 2e4)).join() + '|' + [0, 1, 2].map(j => Math.round(g.n[i * 3 + j] * 40)).join(); let q = mp.get(key); if (q === undefined) { q = p.length / 3; mp.set(key, q); p.push(g.p[i * 3], g.p[i * 3 + 1], g.p[i * 3 + 2]); n.push(g.n[i * 3], g.n[i * 3 + 1], g.n[i * 3 + 2]); } re.push(q); }
  let idx = new Uint32Array(g.i.map(i => re[i])); const pf = new Float32Array(p), nf = new Float32Array(n), obj = Math.min(idx.length, (meta[k] || 2000) * 3);
  const [si, err] = S.simplifyWithAttributes(idx, pf, 3, nf, 3, [.35, .35, .35], null, obj, .02, []);
  const [rm, uq] = S.compactMesh(si); const P2 = new Float32Array(uq * 3), N2 = new Float32Array(uq * 3); for (let i = 0; i < rm.length; i++) if (rm[i] !== 0xffffffff) for (let j = 0; j < 3; j++) { P2[rm[i] * 3 + j] = pf[i * 3 + j]; N2[rm[i] * 3 + j] = nf[i * 3 + j]; }
  out[k] = { p: Array.from(P2, x => +x.toFixed(5)), n: Array.from(N2, x => +x.toFixed(3)), i: Array.from(si) };
  const bb = [0, 1, 2].map(j => { let a = 9, b = -9; for (let i = j; i < P2.length; i += 3) { a = Math.min(a, P2[i]); b = Math.max(b, P2[i]); } return a.toFixed(2) + '..' + b.toFixed(2); });
  console.log(k.padEnd(9), 'tri', g.i.length / 3, '->', si.length / 3, 'vert', uq, 'error', err.toFixed(4), 'x', bb[0], 'y', bb[1], 'z', bb[2]);
}
fs.writeFileSync(process.argv[3], JSON.stringify(out));
