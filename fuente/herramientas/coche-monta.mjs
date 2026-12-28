// Monta el coche de Berga-Mania: carrocería base + kit de carreras propio (alerón, faldones, difusor, escapes, pilotos, dorsales), sombra ambiental y empaquetado.
// node herramientas/coche-monta.mjs base.json src/coche-datos.js [vista.json]
import * as THREE from 'three'; import fs from 'fs';
import { toCreasedNormals, mergeVertices, mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MeshBVH } from 'three-mesh-bvh';
const base = JSON.parse(fs.readFileSync(process.argv[2])), V3 = THREE.Vector3;
const geo = g => { const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(g.p, 3)); b.setAttribute('normal', new THREE.Float32BufferAttribute(g.n, 3)); b.setIndex(g.i); return b; };
const grupos = {}; for (const k in base) grupos[k] = [geo(base[k])];
const mete = (k, g, m) => { if (m) g.applyMatrix4(m); (grupos[k] = grupos[k] || []).push(g); return g; };
const limpia = (g, ang = .6) => { for (const a of Object.keys(g.attributes)) if (a !== 'position') g.deleteAttribute(a); const c = toCreasedNormals(g.index ? g : mergeVertices(g, 1e-5), ang); return mergeVertices(c, 1e-5); };
const espejo = g => { const c = g.clone(), p = c.attributes.position, n = c.attributes.normal; for (let i = 0; i < p.count; i++) { p.setX(i, -p.getX(i)); n.setX(i, -n.getX(i)); } const ix = c.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } if (c.attributes.uv) { const u = c.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, 1 - u.getX(i)); } return c; };
const T = (x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(1, 1, 1));
// placa: contorno 2D extruido con canto redondeado
const placa = (pts, grueso, bisel = .006) => { const s = new THREE.Shape(); pts(s); const g = new THREE.ExtrudeGeometry(s, { depth: grueso - 2 * bisel, bevelEnabled: true, bevelThickness: bisel, bevelSize: bisel, bevelSegments: 2, curveSegments: 14 }); g.translate(0, 0, bisel); return limpia(g); };
const PLANO = new THREE.Matrix4().makeBasis(new V3(1, 0, 0), new V3(0, 0, 1), new V3(0, -1, 0)); // XY del dibujo -> XZ del coche
const LADO = new THREE.Matrix4().makeBasis(new V3(0, 0, 1), new V3(0, 1, 0), new V3(-1, 0, 0)); // XY -> ZY (vista lateral)

// ---- rayos contra la carrocería, para pegar piezas a la chapa
const chapa = mergeGeometries(['pintura', 'negro', 'cristal', 'mate'].map(k => { const g = grupos[k][0].clone(); return g; })), bvh = new MeshBVH(chapa, { indirect: true });
const rayo = (o, d) => { const h = bvh.raycastFirst(new THREE.Ray(o, d), THREE.DoubleSide); if (!h) return null; const ix = chapa.index.array, f = h.faceIndex * 3, n = chapa.attributes.normal, p = chapa.attributes.position, A = [0, 1, 2].map(j => new V3().fromBufferAttribute(p, ix[f + j])), B = THREE.Triangle.getBarycoord(h.point, ...A, new V3()); const nn = new V3(); [0, 1, 2].forEach(j => nn.addScaledVector(new V3().fromBufferAttribute(n, ix[f + j]), B.getComponent(j))); nn.normalize(); if (nn.dot(d) > 0) nn.negate(); return { p: h.point, n: nn }; };
// pegatina: dibujo 2D (u derecha, v arriba, en metros) proyectado desde un punto en una dirección
const pega = (pts, { o, d, u, v, sep = .004, fino = .035, uv }) => {
  const s = new THREE.Shape(); pts(s); let g = new THREE.ShapeGeometry(s, 10), tri = []; const P = g.attributes.position, I = g.index.array; for (let i = 0; i < I.length; i += 3) tri.push([0, 1, 2].map(j => [P.getX(I[i + j]), P.getY(I[i + j])]));
  const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  for (let vuelta = 0; vuelta < 9; vuelta++) { const q = []; let c = false; for (const t of tri) { const l = [D(t[0], t[1]), D(t[1], t[2]), D(t[2], t[0])], m = l.indexOf(Math.max(...l)); if (l[m] > fino) { c = true; const a = t[m], b = t[(m + 1) % 3], e = t[(m + 2) % 3], h = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; q.push([a, h, e], [h, b, e]); } else q.push(t); } tri = q; if (!c) break; }
  const pos = [], nor = [], uvs = [], dir = new V3(...d), U = new V3(...u), W = new V3(...v), O = new V3(...o); let falla = 0;
  for (const t of tri) { const h = t.map(([a, b]) => rayo(O.clone().addScaledVector(U, a).addScaledVector(W, b), dir)); if (h.some(x => !x)) { falla++; continue; } const zz = h.map(x => x.p.dot(dir)); if (Math.max(...zz) - Math.min(...zz) > .09) { falla++; continue; } h.forEach((x, j) => { const q = x.p.clone().addScaledVector(x.n, sep); pos.push(q.x, q.y, q.z); nor.push(x.n.x, x.n.y, x.n.z); if (uv) uvs.push((t[j][0] - uv[0]) / uv[2], (t[j][1] - uv[1]) / uv[3]); }); }
  const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); b.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); if (uv) b.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  if (falla) console.log('  pegatina con', falla, 'triángulos sin chapa'); const m = mergeVertices(b, 1e-4);
  // sentido de las caras hacia fuera
  const mp = m.attributes.position, mn = m.attributes.normal, ix = m.index.array, a1 = new V3(), a2 = new V3(), a3 = new V3(), n1 = new V3(); for (let i = 0; i < ix.length; i += 3) { a1.fromBufferAttribute(mp, ix[i]); a2.fromBufferAttribute(mp, ix[i + 1]); a3.fromBufferAttribute(mp, ix[i + 2]); n1.fromBufferAttribute(mn, ix[i]); if (a2.sub(a1).cross(a3.sub(a1)).dot(n1) < 0) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } } return m;
};
const poli = (...p) => s => { s.moveTo(...p[0]); p.slice(1).forEach(q => s.lineTo(...q)); s.closePath(); };
const ATRAS = { o: [0, 0, -3.2], d: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, ARRIBA = { o: [0, 3, 0], d: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1] }, IZQ = { o: [3, 0, 0], d: [-1, 0, 0], u: [0, 0, 1], v: [0, 1, 0] };

// ---- alerón trasero
const ala = (span, cuerda, y, z, ang, grosor, comba, curva) => {
  const N = 26, M = 26, pos = [], idx = []; const perfil = []; for (let i = 0; i < M; i++) { const a = i / M * Math.PI * 2, x = (1 - Math.cos(a)) / 2, e = grosor * (1.48 * Math.sqrt(x) - .63 * x - 1.76 * x * x + 1.42 * x ** 3 - .51 * x ** 4) * 1.7; perfil.push([x - .5, Math.sign(Math.sin(a)) * e * cuerda * .5 - comba * cuerda * 4 * x * (1 - x)]); }
  for (let k = 0; k <= N; k++) { const t = k / N * 2 - 1, c = cuerda, ca = Math.cos(ang), sa = Math.sin(ang), yy = y + curva * (1 - t * t); for (const [a, b] of perfil) { const zz = -a * c; pos.push(t * span, yy + b * ca - zz * sa, z + zz * ca + b * sa); } }
  for (let k = 0; k < N; k++) for (let i = 0; i < M; i++) { const a = k * M + i, b = k * M + (i + 1) % M; idx.push(a, b, a + M, b, b + M, a + M); }
  for (const [k, s] of [[0, 1], [N, -1]]) { const c = pos.length / 3; pos.push((k / N * 2 - 1) * span, y, z); for (let i = 0; i < M; i++) { const a = k * M + i, b = k * M + (i + 1) % M; s > 0 ? idx.push(c, b, a) : idx.push(c, a, b); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); const r = limpia(g, .9); return r;
};
const ZA = -1.86, YA = 1.36;
mete('carbono', ala(.985, .36, YA, ZA, -.10, .115, .05, -.035));
mete('acento', ala(.985, .13, YA + .085, ZA - .215, -.52, .10, .04, -.03));
const deriva = placa(poli([-.27, -.20], [.17, -.20], [.25, -.05], [.25, .06], [.17, .13], [-.22, .16], [-.29, .10]), .022, .006);
mete('acento', deriva.clone(), T(.985 + .011, YA, ZA - .03).multiply(LADO)); mete('acento', deriva.clone(), T(-.985 + .011, YA, ZA - .03).multiply(LADO));
// soportes en cuello de cisne: nacen en la tapa trasera y cogen el alerón por arriba
const cuello = placa(s => { s.moveTo(.42, -.42); s.lineTo(.25, -.42); s.bezierCurveTo(.23, -.20, .22, -.02, .12, .06); s.bezierCurveTo(.07, .10, -.02, .10, -.06, .055); s.lineTo(-.09, .02); s.lineTo(-.02, .015); s.bezierCurveTo(.04, .045, .08, .03, .115, -.03); s.bezierCurveTo(.16, -.12, .10, -.26, .06, -.42); s.closePath(); }, .026, .007);
for (const x of [.46, -.46]) mete('carbono', cuello.clone(), T(x + .013, YA, ZA + .02).multiply(LADO));
// ---- splitter delantero, faldones y aletas
const morro = [[0, 2.52], [.35, 2.50], [.62, 2.43], [.84, 2.28], [.99, 2.08], [1.11, 1.96]];
mete('carbono', placa(s => { s.moveTo(-1.11, 1.75); s.lineTo(-1.11, 1.96); s.splineThru([...morro].reverse().slice(1).map(p => new THREE.Vector2(-p[0], p[1])).concat(morro.slice(1).map(p => new THREE.Vector2(...p)))); s.lineTo(1.11, 1.75); s.closePath(); }, .026, .008), T(0, .118, 0).multiply(PLANO));
for (const s of [1, -1]) {
  const f = placa(poli([1.86, .11], [2.06, .11], [2.0, .19], [1.87, .21]), .016, .005); mete('carbono', f, T(s * 1.108 + .009, 0, 0).multiply(LADO));
  const can = (z, y, a) => placa(poli([0, 0], [.17, -.02], [.15, -.24], [.02, -.34]), .014, .004).applyMatrix4(T(.93, y, z, 0, 0, 0).multiply(new THREE.Matrix4().makeRotationX(a)).multiply(PLANO));
  for (const g of [can(2.24, .33, .16), can(2.20, .46, .20)]) mete('carbono', s > 0 ? g : espejo(g));
  const fal = placa(s2 => { s2.moveTo(1.02, 1.02); s2.lineTo(1.12, .92); s2.lineTo(1.175, -.62); s2.lineTo(1.175, -.80); s2.lineTo(1.0, -.86); s2.closePath(); }, .024, .007).applyMatrix4(T(0, .125, 0).multiply(PLANO)); mete('carbono', s > 0 ? fal : espejo(fal));
  const al = placa(poli([-.84, .11], [-.58, .11], [-.70, .27], [-.84, .30]), .016, .005); mete('acento', al, T(s * 1.165 + .008, 0, 0).multiply(LADO));
}
// ---- difusor, escapes y luz de freno central
for (const x of [0, .24, -.24, .5, -.5, .76, -.76]) mete('carbono', placa(poli([-1.50, .10], [-1.99, .13], [-2.07, .20], [-2.05, .33], [-1.86, .34]), .018, .005), T(x + .009, 0, 0).multiply(LADO));
mete('carbono', placa(poli([-.86, 0], [.86, 0], [.80, .56], [-.80, .56]), .02, .006), T(0, .13, -1.48, .22, 0, 0).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)));
const tubo = (r0, r1, l) => limpia(new THREE.LatheGeometry([[r0 * .82, 0], [r1 * .86, l * .9], [r1 * .9, l], [r1 * 1.02, l], [r1, l * .75], [r0, 0]].map(p => new THREE.Vector2(...p)), 28).rotateX(-Math.PI / 2), .8);
for (const s of [1, -1]) { mete('metal', tubo(.062, .078, .22), T(s * .115, .405, -1.86)); mete('fuego', new THREE.CircleGeometry(.062, 20).rotateY(Math.PI), T(s * .115, .405, -1.90)); }
mete('luz', limpia(new THREE.BoxGeometry(.34, .022, .012)), T(0, YA - .045, ZA - .175));
// ---- toma de techo
{ const t = placa(s => { s.moveTo(-.62, -.02); s.lineTo(.10, -.02); s.lineTo(.12, .085); s.bezierCurveTo(-.05, .125, -.35, .07, -.62, 0); s.closePath(); }, .30, .02).applyMatrix4(T(.15, 1.12, -.10).multiply(LADO)); mete('carbono', t); mete('mate', limpia(new THREE.BoxGeometry(.23, .055, .01)), T(0, 1.165, .035)); }
// ---- zaga: panel negro, pilotos y rótulo
const conMitad = (pts, op, k) => { const g = pega(pts, op); mete(k, g); mete(k, espejo(g)); return g; };
mete('panel', pega(poli([-.97, .84], [-.86, .885], [.86, .885], [.97, .84], [1.0, .66], [.80, .54], [-.80, .54], [-1.0, .66]), { ...ATRAS, sep: .004 }));
conMitad(s => { s.moveTo(.34, .845); s.lineTo(.90, .862); s.lineTo(.975, .815); s.lineTo(.985, .665); s.lineTo(.945, .635); s.lineTo(.93, .79); s.lineTo(.87, .822); s.lineTo(.34, .808); s.closePath(); }, { ...ATRAS, sep: .009, fino: .02 }, 'luz');
conMitad(poli([.62, .775], [.885, .783], [.905, .765], [.905, .735], [.60, .728]), { ...ATRAS, sep: .009, fino: .02 }, 'luz2');
mete('luz', pega(poli([-.34, .832], [.34, .832], [.34, .820], [-.34, .820]), { ...ATRAS, sep: .009, fino: .03 }));
{ const g = pega(poli([-.44, .635], [.44, .635], [.44, .765], [-.44, .765]), { ...ATRAS, sep: .010, uv: [-.44, .635, .88, .13] }), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, 1 - u.getX(i)); mete('rotulo', g); }
// ---- dorsales: puertas, capó y tapa trasera (la luna)
const cuadro = (x, y, l) => poli([x - l, y - l], [x + l, y - l], [x + l, y + l], [x - l, y + l]);
{ const g = pega(cuadro(-.02, .67, .20), { ...IZQ, sep: .005, uv: [-.22, .47, .4, .4] }); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, 1 - u.getX(i)); mete('dorsal', g); const e = espejo(g); const w = e.attributes.uv; for (let i = 0; i < w.count; i++) w.setX(i, w.getX(i)); mete('dorsal', e); }
{ const g = pega(cuadro(0, 2.02, .24), { ...ARRIBA, sep: .005, uv: [-.24, 1.78, .48, .48] }); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i), 1 - u.getY(i)); mete('dorsal', g); }
{ const g = pega(cuadro(0, -1.06, .30), { ...ARRIBA, sep: .006, uv: [-.30, -1.36, .6, .6] }); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, 1 - u.getX(i), u.getY(i)); mete('dorsal', g); }

// ---- sombra ambiental por vértice
const solido = []; for (const k in grupos) if (!/llanta|disco|pinza|rotulo|dorsal|luz|panel|fuego/.test(k)) for (const g of grupos[k]) { const c = g.clone(); for (const a of Object.keys(c.attributes)) if (a !== 'position') c.deleteAttribute(a); solido.push(c); }
for (const [x, z, w] of [[.975, 1.486, .3], [-.975, 1.486, .3], [.955, -1.314, .36], [-.955, -1.314, .36]]) { const c = mergeVertices(new THREE.CylinderGeometry(.375, .375, w, 24).rotateZ(Math.PI / 2).translate(x, .375, z)); for (const a of Object.keys(c.attributes)) if (a !== 'position') c.deleteAttribute(a); solido.push(c); }
const ocl = mergeGeometries(solido.map(g => { const i = Array.from(g.index.array); g.setIndex(i); return g; })), obvh = new MeshBVH(ocl), NR = 48, dirs = []; for (let i = 0; i < NR; i++) { const u = (i + .5) / NR, a = i * 2.39996, r = Math.sqrt(u); dirs.push(new V3(r * Math.cos(a), r * Math.sin(a), Math.sqrt(1 - u))); }
const ao = g => { const p = g.attributes.position, n = g.attributes.normal, o = new Uint8Array(p.count), N = new V3(), q = new THREE.Quaternion(), Z = new V3(0, 0, 1), d = new V3(), ray = new THREE.Ray(); for (let i = 0; i < p.count; i++) { N.fromBufferAttribute(n, i).normalize(); q.setFromUnitVectors(Z, N); let s = 0; const P0 = new V3().fromBufferAttribute(p, i).addScaledVector(N, .012); for (const dd of dirs) { d.copy(dd).applyQuaternion(q); ray.origin.copy(P0); ray.direction.copy(d); const h = obvh.raycastFirst(ray, THREE.DoubleSide, 0, 1.4); let oc = h ? Math.min(1, Math.max(.0, 1 - h.distance / 1.4) + .25) : 0; if (!h && d.y < -.02) { const t = -P0.y / d.y; oc = .62 * Math.exp(-Math.max(0, t) * .8); } s += oc; } o[i] = Math.round(255 * Math.pow(1 - s / NR, .9)); } return o; };

// ---- empaquetar: posiciones 16 bits, normales y sombra 8 bits
const trozos = [], cab = {}; let off = 0; const mete2 = a => { while (off % 4) { trozos.push(Buffer.from([0])); off++; } const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength), o = off; trozos.push(b); off += b.length; return o; };
const vista = {}; let tt = 0;
for (const k in grupos) {
  const conUv = grupos[k][0].attributes.uv, L = grupos[k].map(g => { const c = g.clone(); if (!c.index) c.setIndex([...Array(c.attributes.position.count).keys()]); for (const a of Object.keys(c.attributes)) if (!['position', 'normal', ...(conUv ? ['uv'] : [])].includes(a)) c.deleteAttribute(a); c.setIndex(Array.from(c.index.array)); return c; }), g = mergeGeometries(L), p = g.attributes.position, n = g.attributes.normal, m = p.count, esc = 2.7;
  const P = new Int16Array(m * 3), Nn = new Int8Array(m * 4), sombra = /llanta|disco|pinza/.test(k) ? null : ao(g); for (let i = 0; i < m; i++) { P[i * 3] = Math.round(p.getX(i) / esc * 32767); P[i * 3 + 1] = Math.round(p.getY(i) / esc * 32767); P[i * 3 + 2] = Math.round(p.getZ(i) / esc * 32767); Nn[i * 4] = Math.round(n.getX(i) * 127); Nn[i * 4 + 1] = Math.round(n.getY(i) * 127); Nn[i * 4 + 2] = Math.round(n.getZ(i) * 127); Nn[i * 4 + 3] = sombra ? Math.round(sombra[i] / 255 * 127) : 127; }
  const ix = g.index.array, I = m < 65536 ? new Uint16Array(ix) : new Uint32Array(ix); cab[k] = { v: m, i: ix.length, p: mete2(P), n: mete2(Nn), x: mete2(I), b: m < 65536 ? 2 : 4 }; if (conUv) cab[k].u = mete2(new Float32Array(g.attributes.uv.array)); tt += ix.length / 3; vista[k] = { p: Array.from(p.array), n: Array.from(n.array), i: Array.from(ix) };
  if (sombra) { let s = 0; sombra.forEach(x => s += x); console.log(k.padEnd(9), 'tri', ix.length / 3, 'luz media', (s / m / 255).toFixed(2)); } else console.log(k.padEnd(9), 'tri', ix.length / 3);
}
const bin = Buffer.concat(trozos); fs.writeFileSync(process.argv[3], 'window.COCHE=' + JSON.stringify({ c: cab, e: 2.7, d: bin.toString('base64') }) + ';'); console.log('triángulos', tt, 'binario', (bin.length / 1024 | 0) + ' KB', 'archivo', (fs.statSync(process.argv[3]).size / 1024 | 0) + ' KB'); if (process.argv[4]) fs.writeFileSync(process.argv[4], JSON.stringify(vista));
