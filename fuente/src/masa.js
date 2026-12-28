// Junta muchas piezas en una sola malla (menos órdenes de dibujo) y crea formas sencillas con color por vértice.
import * as THREE from 'three';
const col = new THREE.Color(), v = new THREE.Vector3(), nn = new THREE.Vector3(), N3 = new THREE.Matrix3();
export class Masa {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.o = []; this.i = []; }
  get cuenta() { return this.p.length / 3; }
  vert(x, y, z, nx, ny, nz, u, w, r, g, b, o) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.u.push(u, w); this.c.push(r, g, b); if (o) this.o.push(o[0], o[1], o[2], o[3]); return this.p.length / 3 - 1; }
  /** Añade una geometría de three con su matriz, un color (o el suyo) y su momento de construcción. */
  mete(g, M, color, o) {
    const P = g.attributes.position, N = g.attributes.normal, T = g.attributes.uv, K = g.attributes.color, b = this.cuenta; if (color !== undefined && color !== null) col.set(color); N3.getNormalMatrix(M);
    for (let k = 0; k < P.count; k++) { v.fromBufferAttribute(P, k).applyMatrix4(M); nn.fromBufferAttribute(N, k).applyMatrix3(N3).normalize(); const own = K && (color === undefined || color === null); this.vert(v.x, v.y, v.z, nn.x, nn.y, nn.z, T ? T.getX(k) : 0, T ? T.getY(k) : 0, own ? K.getX(k) : col.r, own ? K.getY(k) : col.g, own ? K.getZ(k) : col.b, o); }
    if (g.index) for (let k = 0; k < g.index.count; k++) this.i.push(b + g.index.getX(k)); else for (let k = 0; k < P.count; k++) this.i.push(b + k); return this;
  }
  geo() {
    const g = new THREE.BufferGeometry(), F = (a, n) => new THREE.BufferAttribute(new Float32Array(a), n); g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); g.setAttribute('uv', F(this.u, 2)); g.setAttribute('color', F(this.c, 3)); if (this.o.length) g.setAttribute('obra', F(this.o, 4));
    g.setIndex(new THREE.BufferAttribute(this.cuenta > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i), 1)); return g;
  }
}
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3();
export const en = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S.set(sx, sy, sz));
export const caja = (a, b, c) => new THREE.BoxGeometry(a, b, c), cono = (r, h, n = 8) => new THREE.ConeGeometry(r, h, n, 1, true), tubo = (r0, r1, h, n = 8, ab = true) => new THREE.CylinderGeometry(r0, r1, h, n, 1, ab), bola = (r, d = 1) => new THREE.IcosahedronGeometry(r, d);
/** Deforma los vértices de una geometría: f(x,y,z) devuelve [x,y,z]. */
export function dobla(g, f) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, ...f(p.getX(i), p.getY(i), p.getZ(i))); g.computeVertexNormals(); return g; }
export function pinta(g, f) { const p = g.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { col.set(f(p.getX(i), p.getY(i), p.getZ(i))); c.set([col.r, col.g, col.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; }
/** Repeticiones de una geometría en una sola orden de dibujo. L: lista de {m: matriz, c: color, o: momento de obra}. */
export function repite(g, mat, L, obra) {
  const I = new THREE.InstancedMesh(g, mat, Math.max(1, L.length)); I.count = L.length; L.forEach((x, i) => { I.setMatrixAt(i, x.m); if (x.c !== undefined) I.setColorAt(i, col.set(x.c)); }); I.instanceMatrix.needsUpdate = true;
  if (obra) { const a = new Float32Array(Math.max(1, L.length) * 4); L.forEach((x, i) => a.set(x.o, i * 4)); g.setAttribute('obra', new THREE.InstancedBufferAttribute(a, 4)); } I.frustumCulled = false; return I;
}
