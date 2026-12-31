// La pista en 3D: asfalto, bordillos, muros, neones, turbos, mallas, costillas, columnas, flechas y arcos.
// Cada tramo de ~24 m sabe en qué momento se construye, así la pista puede montarse pieza a pieza a la vista.
import * as THREE from 'three';
import { HALF, sampleAt, estorba } from './track.js';
import { materia, lienzo } from './pintura.js';
import { Masa, en, caja, repite } from './masa.js';
import { hazCalle } from './calle3d.js';

const V = a => new THREE.Vector3(a[0], a[1], a[2]), LOSA = 16, col = new THREE.Color();
const azar = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export const marco3 = q => new THREE.Matrix4().makeBasis(V(q.r), V(q.up), V(q.t).negate()).setPosition(V(q.p));

// ---------- dibujos ----------
function dibujaAsfalto(base) { // 21 m de ancho por 24 m de largo; el verde guarda también cuánto brilla
  const r = azar(77); return lienzo(1024, 1024, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 80; i++) { const x = r() * w, y = r() * h, R = 40 + r() * 170, c = r() < .55 ? 'rgba(14,14,20,.15)' : 'rgba(136,134,130,.09)'; for (const oy of [-h, 0, h]) { const q = g.createRadialGradient(x, y + oy, 0, x, y + oy, R); q.addColorStop(0, c); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - R, y + oy - R, R * 2, R * 2); } }
    const im = g.getImageData(0, 0, w, h), d = im.data; for (let i = 0; i < d.length; i += 4) { const n = (r() - .5) * 24 + (r() < .025 ? 26 : 0) - (r() < .02 ? 20 : 0); d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(im, 0, 0);
    // rodadas oscuras de goma
    for (const [x, l, k] of [[.29, .10, .26], [.41, .08, .34], [.59, .08, .34], [.71, .10, .26]]) { const q = g.createLinearGradient((x - l) * w, 0, (x + l) * w, 0); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(.5, `rgba(5,5,9,${k})`); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect((x - l) * w, 0, 2 * l * w, h); }
    for (const y of [0, .5]) { g.strokeStyle = 'rgba(8,8,12,.34)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, h * y + 2); g.lineTo(w, h * y + 2); g.stroke(); }
    // la trazada, más oscura y pulida por las ruedas, y los lados algo más claros y polvorientos
    { const q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, 'rgba(190,184,174,.20)'); q.addColorStop(.17, 'rgba(120,118,116,.05)'); q.addColorStop(.36, 'rgba(6,6,12,.20)'); q.addColorStop(.5, 'rgba(6,6,12,.13)'); q.addColorStop(.64, 'rgba(6,6,12,.20)'); q.addColorStop(.83, 'rgba(120,118,116,.05)'); q.addColorStop(1, 'rgba(190,184,174,.20)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }
    for (let i = 0; i < 15; i++) { const x = (.24 + r() * .52) * w, y = r() * h, l = 60 + r() * 260, a = (r() - .5) * 26; g.strokeStyle = `rgba(4,4,8,${.06 + r() * .10})`; g.lineWidth = 7 + r() * 5; for (const oy of [-h, 0]) { g.beginPath(); g.moveTo(x, y + oy); g.quadraticCurveTo(x + a * .3, y + oy + l * .5, x + a, y + oy + l); g.stroke(); } }
    g.fillStyle = '#f2f4f7'; g.fillRect(47, 0, 15, h); g.fillRect(w - 62, 0, 15, h); g.fillStyle = 'rgba(242,244,247,.92)'; g.fillRect(w / 2 - 6, 0, 12, h * .25); g.fillRect(w / 2 - 6, h * .5, 12, h * .25);
    // las líneas también se desgastan
    g.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(60,62,68,${r() * .5})`; const x = [47, w - 62, w / 2 - 6][i % 3]; g.fillRect(x + r() * 13, r() * h, 1 + r() * 3, 1 + r() * 5); }
  }, { aniso: 16 });
}
// pistas limpias de estadio: arcilla rojiza mate y hielo claro, con las vetas a lo largo y bloques blancos gastados en los bordes
function dibujaSuelo(sup) {
  const r = azar(91 + sup), N = 1024; return lienzo(N, N, (g, w, h) => {
    g.fillStyle = sup === 1 ? '#bb6d53' : '#8cc6e8'; g.fillRect(0, 0, w, h);
    // vetas largas y suaves en el sentido de la marcha
    for (let i = 0; i < 420; i++) { const x = r() * w, y = r() * h, a = 2 + r() * r() * 26, l = 120 + r() * 520, c = r() < .5 ? sup === 1 ? '120,52,34' : '80,150,200' : sup === 1 ? '232,166,140' : '214,240,255', k = .05 + r() * .11;
      for (const oy of [-h, 0, h]) { const q = g.createLinearGradient(0, y + oy, 0, y + oy + l); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(.5, `rgba(${c},${k})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x, y + oy, a, l); } }
    // la trazada, apenas marcada
    for (const x of [.34, .66]) { const q = g.createLinearGradient((x - .11) * w, 0, (x + .11) * w, 0), c = sup === 1 ? '110,44,28' : '40,110,170'; q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(.5, `rgba(${c},.20)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect((x - .11) * w, 0, .22 * w, h); }
    const im = g.getImageData(0, 0, w, h), d = im.data, n = sup === 1 ? 14 : 6; for (let i = 0; i < d.length; i += 4) { const k = (r() - .5) * n; d[i] += k; d[i + 1] += k; d[i + 2] += k; } g.putImageData(im, 0, 0);
    // bloques blancos en los bordes, algo borrados por las ruedas
    for (const x of [14, w - 104]) for (let j = 0; j < 4; j++) { g.fillStyle = sup === 1 ? 'rgba(244,240,236,.72)' : 'rgba(250,253,255,.95)'; g.fillRect(x, j * h / 4, 90, h / 8); for (let i = 0; i < 160; i++) { g.fillStyle = sup === 1 ? `rgba(196,105,74,${r() * .55})` : `rgba(185,222,242,${r() * .55})`; g.fillRect(x + r() * 88, j * h / 4 + r() * h / 8, 2 + r() * 6, 3 + r() * 18); } }
  }, { aniso: 16 });
}
// el mismo suelo, a manchas cada vez más sueltas: tapa el corte entre el asfalto y la tierra o el hielo
function dibujaFundido(sup) {
  const r = azar(131 + sup), suelo = fijo('suelo' + sup, () => dibujaSuelo(sup)).image; return lienzo(1024, 384, (g, w, h) => {
    g.clearRect(0, 0, w, h); const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#000'); q.addColorStop(.22, 'rgba(0,0,0,.92)'); q.addColorStop(.5, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1100; i++) { const v = .1 + r() * r() * .9, R = (1.05 - v) * (8 + r() * 30); g.fillStyle = `rgba(0,0,0,${.5 + r() * .5})`; g.beginPath(); g.ellipse(r() * w, v * h, R, R * (.6 + r() * .9), r() * 3, 0, 7); g.fill(); }
    g.globalCompositeOperation = 'source-in'; g.drawImage(suelo, 0, 0, w, h);
  }, { rep: false });
}
const dibujaBorde = T => lienzo(256, 32, (g, w, h) => { for (let i = 0; i < 2; i++) { g.fillStyle = T.borde[i]; g.fillRect(i * w / 2, 0, w / 2, h); } const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(0,0,0,.22)'); q.addColorStop(.3, 'rgba(255,255,255,.10)'); q.addColorStop(1, 'rgba(0,0,0,.16)'); g.fillStyle = q; g.fillRect(0, 0, w, h); });
const dibujaMuro = T => lienzo(2048, 128, (g, w, h) => { // 32 m de valla: paneles, juntas, tornillos y flechas
  const N = 16, l = w / N, [a, b, c] = T.chapa; g.fillStyle = a; g.fillRect(0, 0, w, h);
  for (let i = 0; i < N; i++) { const x = i * l; if (i % 8 === 2 || i % 8 === 3) { g.fillStyle = b; g.fillRect(x, 0, l, h); } else if (i % 8 === 6) { g.fillStyle = c; g.fillRect(x, 0, l, h); } }
  g.fillStyle = '#fff'; for (const i of [2, 10]) for (let k = 0; k < 4; k++) { const x = i * l + 26 + k * l * .47; g.beginPath(); g.moveTo(x, h * .24); g.lineTo(x + 22, h * .24); g.lineTo(x + 44, h * .5); g.lineTo(x + 22, h * .76); g.lineTo(x, h * .76); g.lineTo(x + 22, h * .5); g.fill(); }
  g.fillStyle = c; g.fillRect(0, h * .86, w, h * .14); g.fillStyle = b; g.fillRect(0, h * .80, w, h * .05);
  for (let i = 0; i < N; i++) { const x = i * l; g.fillStyle = 'rgba(0,0,0,.42)'; g.fillRect(x, 0, 3, h); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(x + 3, 0, 2, h); g.fillStyle = 'rgba(0,0,0,.35)'; for (const y of [12, h - 30]) for (const k of [10, l - 10]) g.fillRect(x + k, y, 4, 4); }
  const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,255,255,.16)'); q.addColorStop(.5, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(20,14,10,.42)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
}, { aniso: 16 });
const dibujaTurbo = () => lienzo(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.lineJoin = 'miter'; for (const y of [64, 192]) { g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 26; g.beginPath(); g.moveTo(14, y + 40); g.lineTo(128, y - 34); g.lineTo(242, y + 40); g.stroke(); } });
const dibujaMalla = () => lienzo(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(214,224,240,.9)'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke(); });
const dibujaFlecha = () => lienzo(256, 256, (g, w, h) => { g.fillStyle = '#0d1016'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffd21a'; g.lineWidth = 44; g.lineJoin = 'miter'; for (const x of [66, 152]) { g.beginPath(); g.moveTo(x - 26, 36); g.lineTo(x + 50, 128); g.lineTo(x - 26, 220); g.stroke(); } g.lineWidth = 9; g.strokeRect(7, 7, w - 14, h - 14); }, { rep: false });
export function rotulo(texto, fondo, cuadros) {
  return lienzo(1024, 160, (g, w, h) => {
    const q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, fondo[0]); q.addColorStop(1, fondo[1]); g.fillStyle = q; g.fillRect(0, 0, w, h);
    if (cuadros) for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#fff' : '#101218'; g.fillRect(i * 20, j * 40, 20, 40); g.fillRect(w - 160 + i * 20, j * 40, 20, 40); }
    g.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(170 + i * 24, 0); g.lineTo(186 + i * 24, 0); g.lineTo(106 + i * 24 + 40, h); g.lineTo(90 + i * 24 + 40, h); g.fill(); }
    g.fillStyle = '#fff'; g.font = 'italic 900 112px "Arial Black",Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(texto, w / 2, h / 2 + 8, w - 360);
  }, { rep: false });
}
const FIJO = {}; // dibujos que valen para todos los ambientes
const fijo = (k, f) => FIJO[k] ||= f();

/** Construye la pista. `alto(x,z)` da la altura del terreno. Devuelve el grupo, lo que hay que animar y lo que hay que soltar después. */
export function hazPista(tr, T, alto) {
  if (tr.calle) return hazCalle(tr, T, alto);
  const grupo = new THREE.Group(), { pts, N } = tr, tira = [], cerrada = !tr.abierta, tex = [dibujaBorde(T), dibujaMuro(T)], asf = fijo('asf' + T.asfalto, () => dibujaAsfalto(T.asfalto));
  const P = i => pts[cerrada ? i % N : Math.min(i, N - 1)], sDe = i => i >= N ? tr.length : pts[i].s, losas = Math.ceil((cerrada ? N : N - 1) / LOSA), O = [];
  for (let j = 0; j < losas; j++) { const m = P(Math.min(N - 1, j * LOSA + LOSA / 2)); O.push([m.p[0], m.p[1], m.p[2], sDe(j * LOSA)]); }
  const hondas = Array.from({ length: losas }, (_, j) => { for (let i = j * LOSA; i <= (j + 1) * LOSA && i < N; i++) if (pts[i].cv > 1e-3) return true; return false; });
  const obraDe = i => O[Math.min(losas - 1, Math.floor(i / LOSA))];
  // tira de asfalto, muro, etc.: a y b son [lateral, altura] sobre la pista
  const cinta = (M, a, b, { vl = 12, color, si, tumbada, partes = 1, v0 = 0, v1 = 1 } = {}) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nr = -dy / l, nu = dx / l;
    for (let j = 0; j < losas; j++) {
      const i0 = j * LOSA, i1 = Math.min(i0 + LOSA, cerrada ? N : N - 1), base = M.cuenta, np = Math.abs(dx) > 5 && hondas[j] ? 12 : partes; // donde el asfalto se ahueca hacen falta más tiras
      for (let i = i0; i <= i1; i++) { const q = P(i), s = sDe(i); let c = null; if (color) c = color(s, col); for (let k = 0; k <= np; k++) { const f = k / np, x = a[0] + dx * f, y = a[1] + dy * f + q.cv * x * x / 2, w = v0 + (v1 - v0) * f, m = q.cv * x, l = 1 / Math.sqrt(1 + m * m), A = (nr - nu * m) * l, B = (nu + nr * m) * l; M.vert(q.p[0] + q.r[0] * x + q.up[0] * y, q.p[1] + q.r[1] * x + q.up[1] * y, q.p[2] + q.r[2] * x + q.up[2] * y, q.r[0] * A + q.up[0] * B, q.r[1] * A + q.up[1] * B, q.r[2] * A + q.up[2] * B, tumbada ? s / vl : w, tumbada ? w : s / vl, c ? c.r : 1, c ? c.g : 1, c ? c.b : 1, O[j]); } }
      for (let i = i0; i < i1; i++) { const q = P(i); if (q.gap || si && !si(q)) continue; for (let k = 0; k < np; k++) { const x = base + (i - i0) * (np + 1) + k; M.i.push(x, x + 1, x + np + 1, x + 1, x + np + 2, x + np + 1); } }
    }
  };
  const pon = (M, mat, o = {}) => { if (!M.i.length) return null; const m = new THREE.Mesh(M.geo(), mat); m.frustumCulled = false; m.castShadow = !!o.sombra; m.renderOrder = o.orden || 0; grupo.add(m); return m; };
  const H = tr.half || HALF, K = { doble: true, obra: true };
  // el color de cada neón se derrama en el asfalto que tiene al lado; de noche, mucho más
  const NEO = T.neon.map(x => ({ value: new THREE.Color(x) })), derrame = { uni: { uN0: NEO[0], uN1: NEO[1], uN2: NEO[2], uN3: NEO[3], uDer: { value: T.neonPiso } }, dec: 'uniform vec3 uN0,uN1,uN2,uN3;uniform float uDer;',
    luz: '{float e=abs(vU.x*2.-1.);if(e>.35){float w=.5+.5*sin(vU.y*24./90.);e*=e;e*=e;c+=(vU.x<.5?mix(uN0,uN1,w):mix(uN2,uN3,w))*(e*e*.55+e*.16)*uDer*(.35+b.g*3.);}}' };
  { const M = new Masa(); cinta(M, [-H, 0], [H, 0], { vl: 24, partes: 2, si: q => !q.sup }); pon(M, materia({ ...K, ...derrame,  map: asf, coche: true, brillo: T.faros ? [34, .30, .42] : [26, .20, .22] })); }
  for (const sup of [1, 2]) {
    if (!pts.some(q => q.sup === sup)) continue;
    const M = new Masa(); cinta(M, [-H, 0], [H, 0], { vl: 24, partes: 2, si: q => q.sup === sup }); pon(M, materia({ ...K, ...derrame, map: fijo('suelo' + sup, () => dibujaSuelo(sup)), coche: true, brillo: sup === 2 ? [90, .6, .45] : [10, .02, .02] }));
    // el paso desde el asfalto y de vuelta a él
    const F = new Masa(); for (let i = 1; i < N - 1; i++) { const q = pts[i], antes = pts[i - 1].sup !== sup && q.sup === sup && !pts[i - 1].sup, luego = q.sup === sup && !pts[i + 1].sup; if (!antes && !luego) continue; const n = 7, base = F.cuenta, o = obraDe(i), c = new THREE.Color(1, 1, 1);
      for (let k = 0; k <= n; k++) { const a = P(antes ? Math.max(0, i - k) : Math.min(N - 1, i + k)); for (let j = 0; j <= 4; j++) { const x = -H + 2 * H * j / 4, y = .012 + a.cv * x * x / 2; F.vert(a.p[0] + a.r[0] * x + a.up[0] * y, a.p[1] + a.r[1] * x + a.up[1] * y, a.p[2] + a.r[2] * x + a.up[2] * y, a.up[0], a.up[1], a.up[2], j / 4, 1 - k / n, c.r, c.g, c.b, o); } }
      for (let k = 0; k < n; k++) for (let j = 0; j < 4; j++) { const x = base + k * 5 + j; F.i.push(x, x + 1, x + 5, x + 1, x + 6, x + 5); } }
    pon(F, materia({ ...K, map: fijo('fundido' + sup, () => dibujaFundido(sup)), coche: true, brillo: [20, .15, .1], transparente: true, encima: 2 }), { orden: 1 });
  }
  { const M = new Masa(); for (const s of [-1, 1]) cinta(M, s < 0 ? [-H, .07] : [H - 1, .035], s < 0 ? [-H + 1, .035] : [H, .07], { vl: 6, tumbada: true, si: q => !q.sup }); pon(M, materia({ ...K, map: tex[0], coche: true, brillo: [50, .5, .25], encima: 1 })); }
  { const M = new Masa(); cinta(M, [-H - .35, 1.15], [-H, 0], { vl: 32, tumbada: true, v0: 1, v1: 0 }); cinta(M, [H, 0], [H + .35, 1.15], { vl: 32, tumbada: true }); pon(M, materia({ ...K, map: tex[1], coche: true, brillo: [60, .35, .12] })); }
  // canto y panza del tablero
  { const M = new Masa(), c1 = new THREE.Color(T.chapa[2]), c2 = new THREE.Color(T.chapa[1]), c3 = new THREE.Color(0x9aa0ac), g = c => (s, x) => x.copy(c);
    for (const s of [-1, 1]) { const f = (a, b, c) => s > 0 ? cinta(M, a, b, { color: g(c) }) : cinta(M, [-b[0], b[1]], [-a[0], a[1]], { color: g(c) }); f([H + .35, 1.15], [H + .75, 1.12], c3); f([H + .75, 1.12], [H + .95, -.35], c1); f([H + .95, -.35], [H + 1, -.62], c2); f([H + 1, -.62], [H + .7, -1.35], c1); }
    cinta(M, [H + .7, -1.35], [-H - .7, -1.35], { color: g(new THREE.Color(0x4a4e58)) }); pon(M, materia({ ...K, col: true, brillo: [40, .5, .3] }), { sombra: true }); }
  // neón de los muros, distinto a cada lado para no perderse
  { const M = new Masa(), A = T.neon.map(x => new THREE.Color(x)); for (const s of [-1, 1]) { const a = A[s < 0 ? 0 : 2], b = A[s < 0 ? 1 : 3], f = (x, c) => c.copy(a).lerp(b, .5 + .5 * Math.sin(x / 90)); if (s > 0) { cinta(M, [H + .30, 1.13], [H + .42, 1.36], { color: f }); cinta(M, [H + .42, 1.36], [H + .62, 1.13], { color: f }); } else { cinta(M, [-H - .42, 1.36], [-H - .30, 1.13], { color: f }); cinta(M, [-H - .62, 1.13], [-H - .42, 1.36], { color: f }); } } pon(M, materia({ ...K, col: true, solo: true, emite: 1.9 })); }
  // turbos
  const mv = { value: new THREE.Vector2(0, -2.4) };
  { const M = new Masa(); cinta(M, [-5.4, .05], [5.4, .05], { si: q => q.boost }); pon(M, materia({ ...K, color: 0x1c1712, coche: true, brillo: [30, .2, .1], encima: 2 })); const B = new Masa(); cinta(B, [-4.7, .07], [4.7, .07], { vl: 9, si: q => q.boost }); pon(B, materia({ ...K, map: fijo('turbo', dibujaTurbo), color: 0xff9a08, solo: true, emite: 1.75, transparente: true, encima: 4, mueve: mv }), { orden: 2 });
    const L = new Masa(); for (const s of [-1, 1]) cinta(L, s < 0 ? [-5.7, .07] : [5.35, .07], s < 0 ? [-5.35, .07] : [5.7, .07], { si: q => q.boost, color: (x, c) => c.set(0xffd070) }); pon(L, materia({ ...K, col: true, solo: true, emite: 1.7, encima: 3 })); }
  // --- piezas repetidas: costillas bajo el tablero, columnas, flechas y banderas
  const met = materia({ obra: true, col: true, brillo: [36, .5, .3] }), postes = [], cost = [], fle = [];
  { const g = new Masa(), c = 0x5b606c; g.mete(caja(22.6, .42, .6), en(0, -1.62, 0), c); for (const s of [-1, 1]) { g.mete(caja(.34, 1.5, .5), en(s * 11.45, -.95, 0, 0, 0, s * .16), T.chapa[1]); g.mete(caja(4.2, .26, .4), en(s * 9.2, -2.05, 0, 0, 0, s * .22), c); } for (let i = 5; i < N - 1; i += 7) { const q = pts[i]; if (q.gap || q.cv > .004) continue; const o = obraDe(i); cost.push({ m: marco3(q), o: [o[0], o[1], o[2], o[3] + 14] }); } const m = repite(g.geo(), met, cost, true); m.castShadow = true; grupo.add(m); }
  { const g = new Masa(); g.mete(new THREE.CylinderGeometry(.85, 1.15, 1, 10, 1, true), en(0, .5, 0), 0xb4b1ab); const cab = new Masa(); cab.mete(caja(13, .8, 1.7), en(0, -.4, 0), 0xa8a59f); cab.mete(caja(9, .7, 1.5), en(0, -1.1, 0), 0x99968f); const L2 = [];
    for (let i = 10; i < N - 1; i += 20) { const q = pts[i]; if (q.gap || q.loop || q.up[1] < .72) continue; const o = obraDe(i), w = [o[0], o[1], o[2], o[3] + 26]; let hay = 0; for (const s of [-4.6, 4.6]) { const x = q.p[0] + q.r[0] * s, y = q.p[1] + q.r[1] * s - q.up[1] * 2.6, z = q.p[2] + q.r[2] * s, h = alto(x, z); if (y - h < 1.2) continue; if (pts.some((k, n) => n % 3 === 0 && Math.abs(n - i) > 24 && k.p[1] < y && Math.hypot(k.p[0] - x, k.p[2] - z) < 13.5)) continue; hay = 1; postes.push({ m: en(x, h - 1.5, z, 0, 0, 0, 1, y - h + 1.5, 1), o: w }); } if (hay) L2.push({ m: marco3(q).multiply(en(0, -1.9, 0)), o: w }); }
    const m = repite(g.geo(), met, postes, true), m2 = repite(cab.geo(), met, L2, true); m.castShadow = m2.castShadow = true; grupo.add(m, m2); }
  { // flechas de curva: cuanto más cerrada, más juntas
    let ult = -99; for (const [i, q] of pts.entries()) { const k = Math.abs(q.kr); if (k < 1 / 97 || q.loop || q.s - ult < (k > 1 / 70 ? 11 : 16)) continue; ult = q.s; const lado = -Math.sign(q.kr); if (estorba(tr, q.p[0] + q.r[0] * lado * (H + 1.7), q.p[2] + q.r[2] * lado * (H + 1.7), q.p[1] - 1, q.p[1] + 5, q.s)) continue; const up = V(q.up), r = V(q.r), z = V(q.t).negate().addScaledVector(r, -lado * .75).normalize(), x = new THREE.Vector3().crossVectors(up, z).normalize(), sg = Math.sign(x.dot(r)) * -lado, p = V(q.p).addScaledVector(r, lado * (H + 1.7)).addScaledVector(up, 2.95), o = obraDe(i), w = [o[0], o[1], o[2], o[3] + 30]; fle.push({ p, x, up, z, sg, w }); }
    const g = new THREE.PlaneGeometry(3.1, 3.1), D = new Masa(); D.mete(caja(3.3, 3.3, .16), en(0, 0, -.1), 0x1a1f2a); for (const s of [-1, 1]) D.mete(caja(.18, 2.4, .18), en(s * 1.1, -2.6, -.1), 0x3a414f);
    grupo.add(repite(g, materia({ obra: true, map: fijo('flecha', dibujaFlecha), emite: T.faros ? .95 : .35, doble: true }), fle.map(f => ({ m: new THREE.Matrix4().makeBasis(f.sg > 0 ? f.x : f.x.clone().negate(), f.sg > 0 ? f.up : f.up.clone().negate(), f.z).setPosition(f.p), o: f.w })), true), repite(D.geo(), met, fle.map(f => ({ m: new THREE.Matrix4().makeBasis(f.x, f.up, f.z).setPosition(f.p), o: f.w })), true)); }
  // --- arcos: salida, meta y controles
  const luces = new Masa(), arm = new Masa(), F = [];
  const arcoEn = (s, texto, fondo, luz, cuadros) => { const q = sampleAt(tr, s), M = marco3(q), o0 = obraDe(q.i), o = [o0[0], o0[1], o0[2], o0[3] + 40];
    for (const k of [-1, 1]) { arm.mete(caja(1.5, 12.4, 1.5), M.clone().multiply(en(k * (H + 2), 4.6, 0)), 0x20262f, o); arm.mete(caja(2.2, .6, 2.2), M.clone().multiply(en(k * (H + 2), 10.6, 0)), fondo[0], o); luces.mete(caja(.3, 8.6, .3), M.clone().multiply(en(k * (H + 1.1), 5, .7)), luz, o); }
    arm.mete(caja(H * 2 + 5.6, 3.1, 1.5), M.clone().multiply(en(0, 11.9, 0)), 0x20262f, o); arm.mete(caja(H * 2 + 6.2, .35, 1.9), M.clone().multiply(en(0, 13.6, 0)), fondo[0], o); luces.mete(caja(H * 2 + 2.4, .26, .3), M.clone().multiply(en(0, 10.15, .7)), luz, o);
    const t = rotulo(texto, fondo, cuadros); tex.push(t); const g = new THREE.PlaneGeometry(H * 2 + 2, (H * 2 + 2) * 160 / 1024); const w = new Float32Array(16); for (let i = 0; i < 4; i++) w.set(o, i * 4); g.applyMatrix4(M.clone().multiply(en(0, 11.9, .8))); g.setAttribute('obra', new THREE.BufferAttribute(w, 4)); F.push(new THREE.Mesh(g, materia({ obra: true, map: t, solo: true, emite: T.faros ? 1.25 : 1.05 }))); };
  arcoEn(tr.s0 + 3, 'SALIDA', ['#c4162a', '#ff6a1a'], 0xffffff, true); tr.cps.forEach((s, i) => arcoEn(s, tr.nombres?.[i] || 'CONTROL ' + (i + 1), ['#0b4f8a', '#12a5d8'], 0x35d6ff)); if (tr.abierta) arcoEn(tr.meta, 'META', ['#141824', '#3a4258'], 0xffffff, true);
  { pon(arm, materia({ obra: true, col: true, brillo: [36, .5, .3] }), { sombra: true }); pon(luces, materia({ obra: true, col: true, solo: true, emite: 2.2 })); grupo.add(...F); F.forEach(f => f.frustumCulled = false); }
  return { grupo, suelta() { grupo.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); o.dispose?.(); } }); tex.forEach(t => t.dispose()); } };
}
