// Circuito: piezas encadenadas -> muestras cada ~1,5 m con posición, tangente, arriba y derecha.
// Curvas con entrada y salida progresivas. Puede ser cerrado (se cierra solo ajustando dos rectas libres) o ir de salida a meta.
export const STEP = 1.5, HALF = 10.5;
const RAD = Math.PI / 180, PERALTE = .00056; // lo que puede subir el borde por metro cuadrado de entrada sin despegar las ruedas a 430 km/h
const sm5 = t => t * t * t * (t * (6 * t - 15) + 10);
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

// V calle de verdad [largo, {eje, alto, ancho…}]: línea por puntos, con su altura y su ancho en cada sitio (ver `calle`)
// S recta [largo,{dy,turbo,x,y,salida,meta,baches,alto}] · C curva [radio, grados (+ derecha), {peralte, dy, turbo}] · R rampa · G hueco · L aterrizaje · O looping · T tirabuzón [largo, vueltas (+ derecha), radio del tubo]
export const LAYOUT = [
  ['S', 64], ['S', 36, { turbo: 1 }], ['S', 40],
  ['C', 100, 45, { peralte: 6 }], ['C', 100, -45, { peralte: 6 }],
  ['S', 50, { x: 1 }],
  ['C', 92, 90, { peralte: 20, dy: 5 }],
  ['S', 120, { dy: 5.4, y: 1 }],
  ['C', 62, 120, { peralte: 5 }],
  ['S', 46, { dy: -1.6 }], ['S', 36, { turbo: 1 }], ['S', 36],
  ['R', 40, 1.1], ['G', 26, -1.4], ['L', 110, -4.6], ['S', 50],
  ['C', 70, -50, { peralte: 5 }],
  ['S', 40], ['S', 30, { turbo: 1 }],
  ['O', 27, 27],
  ['S', 100, { dy: -1.2 }],
  ['C', 64, 110, { peralte: 4 }],
  ['S', 60, { cierra: 1 }],
  ['C', 60, -35, { peralte: 4 }], ['C', 60, 35, { peralte: 4 }],
  ['S', 30],
  ['C', 100, 90, { peralte: 19 }],
  ['S', 40],
];

// Figura de rosca: la marcha gira alrededor de un eje tumbado que forma con ella el ángulo `al`; `R` es el radio de la curva y `giro` lo que da la vuelta.
// `hondo` ahueca el asfalto: con 1 un coche que va recto ni se acerca ni se aleja del centro; con algo más, la propia forma lo recoge. Coordenadas: [delante, arriba, al lado]
function rosca(R, al, giro, f, hondo = 0) {
  const ca = Math.cos(al), sa = Math.sin(al), pico = 1 / (R * sa), L = giro / (pico * (1 - f)), n = Math.round(L / STEP), h = L / n, m = 6, w = t => clamp(Math.min(t, 1 - t) / f, 0, 1), pts = []; let th = 0, x = 0, y = 0, z = 0;
  for (let i = 0; i < n; i++) {
    const c = Math.cos(th), s = Math.sin(th); pts.push({ p: [x, y, z], u: [-sa * s, c, ca * s], c: hondo * pico * w(i / n) * ca * ca / sa });
    for (let j = 0; j < m; j++) { const d = pico * w((i + (j + .5) / m) / n) * h / m, a = th + d / 2; th += d; x += (ca * ca + sa * sa * Math.cos(a)) * h / m; y += sa * Math.sin(a) * h / m; z += ca * sa * (1 - Math.cos(a)) * h / m; }
  }
  return { pts, fin: [x, y, z], L };
}
const HECHAS = {};
/** Looping de radio R que sale `lat` metros al lado. */
function bucle(R, lat) { return HECHAS['O' + R + '_' + lat] ||= (() => { let a = .9, b = Math.PI / 2; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (rosca(R, m, 2 * Math.PI, .2).fin[2] > lat) a = m; else b = m; } return rosca(R, (a + b) / 2, 2 * Math.PI, .2); })(); }
/** Tirabuzón de `L` metros, con `n` vueltas por dentro de un tubo de radio `r`. */
function tubo(L, n, r) { return HECHAS['T' + L + '_' + n + '_' + r] ||= (() => { const f = n > 1 ? .2 : .3, pico = n * 2 * Math.PI / (L * (1 - f)), sa = clamp(r * pico, .3, .8); return rosca(1 / (pico * sa), Math.asin(sa), n * 2 * Math.PI, f, 1.4); })(); }

/** Calle real: `eje` son los puntos de control (x, z) en centímetros de una curva B cúbica con un nudo cada `paso` metros; `alto` y `ancho`,
 *  la altura y el medio ancho en centímetros en cada nudo. Los tres van como diferencias con el anterior. `firme`: [metro, tipo de suelo]. */
function calle(o) {
  const n = o.eje.length / 2, X = new Float64Array(n), Z = new Float64Array(n), A = o.alto.slice(), W = o.ancho.slice(); let x = 0, z = 0; for (let i = 0; i < n; i++) { X[i] = (x += o.eje[i * 2]) / 100; Z[i] = (z += o.eje[i * 2 + 1]) / 100; } for (let i = 1; i < A.length; i++) A[i] += A[i - 1]; for (let i = 1; i < W.length; i++) W[i] += W[i - 1];
  const b = (V, u) => { const i = Math.min(n - 4, Math.floor(u)), t = u - i, t2 = t * t, t3 = t2 * t; return ((1 - t) ** 3 * V[i] + (3 * t3 - 6 * t2 + 4) * V[i + 1] + (3 * t2 - 3 * t3 + 3 * t + 1) * V[i + 2] + t3 * V[i + 3]) / 6; }, m = n - 3, P = [], S = [0]; // la curva, muy fina, para medirla
  for (let k = 0; k <= m * 24; k++) { const u = Math.min(m - 1e-9, k / 24); P.push([b(X, u), b(Z, u), u]); if (k) S.push(S[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1])); }
  const L = S.at(-1), N = Math.round(L / STEP), R = [], lee = (V, u) => { const K = V.length - 1, q = clamp(u / m * K, 0, K - 1e-9), i = Math.floor(q), t = q - i, g = j => V[clamp(j, 0, K)], a = g(i - 1), c = g(i), d = g(i + 1), e = g(i + 2); return .5 * (2 * c + (d - a) * t + (2 * a - 5 * c + 4 * d - e) * t * t + (3 * c - a - 3 * d + e) * t * t * t) / 100; };
  for (let i = 0, k = 0; i < N; i++) { const s = L * i / N; while (S[k + 1] < s) k++; const f = (s - S[k]) / (S[k + 1] - S[k] || 1), u = P[k][2] + (P[k + 1][2] - P[k][2]) * f; R.push({ p: [b(X, u), lee(A, u), b(Z, u)], w: lee(W, u) }); }
  return R;
}

export function recorre(layout, y0, p0 = [0, y0, 0], yaw0 = 0) {
  const pts = [], bordes = [];
  let p = p0, yaw = yaw0, pz = 0;
  const fwd = y => [Math.sin(y), 0, Math.cos(y)], der = y => [-Math.cos(y), 0, Math.sin(y)];
  const push = (pos, o) => pts.push({ p: pos, bank: 0, up: null, gap: 0, boost: 0, loop: 0, rampa: 0, malla: 0, vuela: 0, sup: 0, roll: 0, cv: 0, w: 0, pz, ...o });
  layout.forEach(([k, a, b, c], idx) => {
    bordes.push(pts.length); pz = idx;
    if (k === 'V') { const R = calle(b); for (const q of R) push(q.p, { w: q.w }); p = R.at(-1).p; return; }
    if (k === 'S' || k === 'R' || k === 'G' || k === 'L') {
      const o = (k === 'S' ? b : {}) || {}, dy = k === 'S' ? (o.dy || 0) : b, L = Math.max(3, a), R0 = layout[idx - 1], joroba = k === 'G' ? (2 * R0[2] / R0[1] - dy / L) * L / Math.PI : 0, n = Math.max(2, Math.round(L / STEP)), p0 = p, f = fwd(yaw);
      for (let i = 0; i < n; i++) {
        const t = i / n; let h = k === 'R' ? dy * t * t : k === 'L' ? dy * (2 * t - t * t) : k === 'G' ? dy * t + Math.sin(Math.PI * t) * joroba : dy * sm5(t);
        if (o.baches) h += o.alto * .2 * (1 - Math.cos(2 * Math.PI * o.baches * t)) * sm5(clamp(Math.min(t, 1 - t) * o.baches, 0, 1));
        push(add(add(p0, f, L * t), [0, 1, 0], h), { gap: k === 'G' ? 1 : 0, boost: o.turbo || 0, sup: o.sup || 0, rampa: k === 'R' || k === 'L' ? 1 : 0, malla: k === 'G' || k === 'L' && L * t < 84 || k === 'R' && t > .7 ? 1 : 0 });
      }
      p = add(add(p0, f, L), [0, 1, 0], dy);
    } else if (k === 'C') {
      const o = c || {}, f = .24, ang = b * RAD, sg = Math.sign(ang), L = Math.abs(ang) * a / (1 - f), n = Math.round(L / STEP), h = L / n, m = 6, y0p = p[1];
      // el peralte entra y sale poco a poco: más de lo que cabe en el largo de la curva lanzaría el coche al aire yendo a fondo
      const fi0 = (o.peralte || 0) * RAD, Lt = clamp(Math.sqrt(8 * Math.sin(fi0) / PERALTE), .3 * L, .5 * L), fi = Math.min(fi0, Math.asin(Math.min(1, PERALTE * Lt * Lt / 8)));
      const kur = t => clamp(Math.min(t, 1 - t) / f, 0, 1) / a;
      let q = p, y = yaw;
      for (let i = 0; i < n; i++) {
        const t = i / n;
        push([q[0], y0p + (o.dy || 0) * sm5(t), q[2]], { boost: o.turbo || 0, sup: o.sup || 0, bank: sg * fi * (.5 - .5 * Math.cos(Math.PI * clamp(Math.min(t, 1 - t) * L / Lt, 0, 1))) });
        for (let j = 0; j < m; j++) { const tt = (i + (j + .5) / m) / n, dk = sg * kur(tt) * h / m; y -= dk / 2; q = add(q, fwd(y), h / m); y -= dk / 2; }
      }
      yaw = y; p = [q[0], y0p + (o.dy || 0), q[2]];
    } else if (k === 'O' || k === 'T') { // el looping y el tirabuzón son la misma figura: la marcha gira alrededor de un eje tumbado. Así la pista solo se curva hacia arriba, nunca de lado, y se pasan con el volante recto
      const g = k === 'O' ? bucle(a, Math.abs(b)) : tubo(a, Math.abs(b), c), sg = Math.sign(b), fw = fwd(yaw), sd = der(yaw), p0 = p, mundo = v => [fw[0] * v[0] + sd[0] * v[2] * sg, v[1], fw[2] * v[0] + sd[2] * v[2] * sg];
      for (const q of g.pts) push(add(p0, mundo(q.p)), { up: mundo(q.u), loop: 1, ...(k === 'T' ? { roll: 1, cv: q.c } : {}) });
      p = add(add(p0, fw, g.fin[0]), sd, g.fin[2] * sg);
    }
  });
  return { pts, p, yaw, bordes };
}

/** ¿Pasa otro tramo de la pista por donde iría un objeto? Ocupa de y0 a y1 en (x, z); s es el tramo al que pertenece. */
export function estorba(tr, x, z, y0, y1, s, radio = tr.calle ? 0 : (tr.half || HALF) + 2, margen = 46) {
  const { pts, N, length } = tr, r2 = radio * radio; for (let i = 0; i < N; i += 2) { const q = pts[i], dx = q.p[0] - x, dz = q.p[2] - z; if (dx * dx + dz * dz > (r2 || (q.w + .6) ** 2)) continue; let d = Math.abs(q.s - s); if (!tr.abierta) d = Math.min(d, length - d); if (d > margen && y1 > q.p[1] - 2.6 && y0 < q.p[1] + 7) return true; } return false;
}

export function buildTrack(layout = LAYOUT, y0 = 14) {
  layout = layout.map(l => l.map(x => typeof x === 'object' ? { ...x } : x));
  const abierta = layout.some(l => l[2] && l[2].meta);
  if (!abierta) {
    const ix = layout.findIndex(l => l[2] && l[2].x), iy = layout.findIndex(l => l[2] && l[2].y), iz = layout.findIndex(l => l[2] && l[2].cierra);
    const giro = layout.reduce((s, l) => s + (l[0] === 'C' ? l[2] : 0), 0);
    if (Math.abs(giro) !== 360) throw new Error('el circuito gira ' + giro + '°');
    if (ix >= 0 && iy >= 0) {
      const dir = i => layout.slice(0, i).reduce((s, l) => s - (l[0] === 'C' ? l[2] * RAD : 0), 0);
      for (let it = 0; it < 3; it++) {
        const e = recorre(layout, y0).p, a = dir(ix), b = dir(iy), det = Math.sin(a) * Math.cos(b) - Math.sin(b) * Math.cos(a);
        layout[ix][1] += (-e[0] * Math.cos(b) + e[2] * Math.sin(b)) / det; layout[iy][1] += (-Math.sin(a) * e[2] + Math.cos(a) * e[0]) / det;
      }
      if (iz >= 0) layout[iz][2].dy = (layout[iz][2].dy || 0) + y0 - recorre(layout, y0).p[1];
    }
  }
  const { pts, p: fin, bordes } = recorre(layout, y0), N = pts.length, W = abierta ? i => pts[i < 0 ? 0 : i >= N ? N - 1 : i] : i => pts[(i + N) % N];
  let s = 0;
  pts.forEach((q, i) => {
    q.t = norm(sub(W(i + 1).p, W(i - 1).p));
    let up = q.up || [0, 1, 0]; up = norm(add(up, q.t, -dot(up, q.t)));
    if (q.bank) { const r = cross(q.t, up); up = norm(add([up[0] * Math.cos(q.bank), up[1] * Math.cos(q.bank), up[2] * Math.cos(q.bank)], r, Math.sin(q.bank))); }
    q.up = up; q.r = norm(cross(q.t, up)); q.s = s; q.len = Math.hypot(...sub(W(i + 1).p, q.p)) || STEP; s += q.len;
  });
  pts.forEach((q, i) => {
    const a = W(i - 1), b = W(i + 1), ds = a.len + q.len, d = sub(b.t, a.t);
    q.kr = dot(d, q.r) / ds; q.ku = dot(d, q.up) / ds; q.tw = dot(sub(b.r, a.r), q.up) / ds; q.dcv = (b.cv - a.cv) / ds;
  });
  // dónde se despega yendo a fondo (110 m/s), desde la cresta hasta caer: ahí el volante no manda, así que la trazada va recta
  for (let i = 1; i < N; i++) { const q = pts[i]; if (q.loop || q.vuela || q.gap || q.ku > -.0026 || Math.abs(q.kr) > .002) continue; const u = 110 / Math.hypot(1, q.t[1]); let y = q.p[1], vy = u * q.t[1]; for (let j = i; j < i + 160 && (abierta || j < N); j++) { const a = W(j), dt = a.len / u; if (a.loop) break; y += vy * dt; vy -= 25 * dt; a.vuela = 1; if (j > i + 6 && y <= W(j + 1).p[1]) { for (let k = 1; k < 6; k++) W(j + k).vuela = 1; break; } } }
  const im = layout.findIndex(l => l[2] && l[2].meta), tr = { pts, length: s, N, layout, bordes, abierta, y0, half: layout[0][0] === 'V' ? 6 : layout[0][2]?.ancho || HALF, calle: !!layout[0][2]?.calle, frena: !!(layout[0][2]?.frena || layout[0][2]?.calle), // las calles son más estrechas que la pista de siempre
    error: abierta ? 0 : Math.hypot(...sub(fin, [0, y0, 0])) };
  tr.conSup = pts.some(q => q.sup); for (const q of pts) q.w ||= tr.half; pts.forEach((q, i) => { q.dw = (W(i + 1).w - W(i - 1).w) / (W(i - 1).len + q.len); }); // medio ancho en cada punto y lo que se abre o se cierra
  tr.s0 = abierta ? 26 : 6; tr.meta = !abierta ? s : layout[im][0] === 'V' ? layout[im][2].meta : pts[bordes[im]].s;
  // controles: repartidos y nunca en un salto ni en el looping
  const fijos = layout[0][2]?.cps; if (fijos) { tr.cps = fijos.map(c => c[0]); tr.nombres = fijos.map(c => c[1]); return tr; } // controles puestos a mano, con nombre
  const n = Math.max(2, Math.min(4, Math.round((tr.meta - tr.s0) / 850))); tr.cps = [];
  for (let k = 1; k <= n; k++) { let x = tr.s0 + (tr.meta - tr.s0) * k / (n + 1), j = pts.findIndex(q => q.s >= x); for (let d = 0; d < 200; d++) { const q = [pts[j + d], pts[j - d]].find(q => q && !q.gap && !q.loop && !q.rampa && !q.malla && q.s > 80 && q.s < tr.meta - 80 && !estorba(tr, q.p[0], q.p[2], q.p[1] - 1, q.p[1] + 14, q.s, 2 * HALF + 4, 60)); if (q) { tr.cps.push(q.s); break; } } }
  tr.cps = tr.cps.filter((x, i, a) => !i || x - a[i - 1] > 120);
  return tr;
}

const nuevo = () => ({ i: 0, k: 0, s: 0, p: [0, 0, 0], t: [0, 0, 1], up: [0, 1, 0], n: [0, 1, 0], r: [-1, 0, 0], d: 0, h: 0, kr: 0, ku: 0, tw: 0, gap: 0, boost: 0, loop: 0, rampa: 0, malla: 0, roll: 0, cv: 0, dcv: 0, w: HALF, dw: 0 });
// punto de la pista entre dos muestras; `o` permite reutilizar siempre el mismo objeto
function marco(tr, i, k, o) {
  const { pts, N } = tr, a = pts[i], b = pts[i + 1 < N ? i + 1 : tr.abierta ? N - 1 : 0], L = a.len, k2 = k * k, k3 = k2 * k, h0 = 2 * k3 - 3 * k2 + 1, h1 = (k3 - 2 * k2 + k) * L, h2 = 3 * k2 - 2 * k3, h3 = (k3 - k2) * L, j = 1 - k;
  const P = o.p, t = o.t, u = o.up, r = o.r;
  P[0] = a.p[0] * h0 + a.t[0] * h1 + b.p[0] * h2 + b.t[0] * h3; P[1] = a.p[1] * h0 + a.t[1] * h1 + b.p[1] * h2 + b.t[1] * h3; P[2] = a.p[2] * h0 + a.t[2] * h1 + b.p[2] * h2 + b.t[2] * h3;
  let x = a.t[0] * j + b.t[0] * k, y = a.t[1] * j + b.t[1] * k, z = a.t[2] * j + b.t[2] * k, l = 1 / (Math.sqrt(x * x + y * y + z * z) || 1); t[0] = x * l; t[1] = y * l; t[2] = z * l;
  x = a.up[0] * j + b.up[0] * k; y = a.up[1] * j + b.up[1] * k; z = a.up[2] * j + b.up[2] * k; const e = x * t[0] + y * t[1] + z * t[2]; x -= t[0] * e; y -= t[1] * e; z -= t[2] * e; l = 1 / (Math.sqrt(x * x + y * y + z * z) || 1); u[0] = x * l; u[1] = y * l; u[2] = z * l;
  r[0] = t[1] * u[2] - t[2] * u[1]; r[1] = t[2] * u[0] - t[0] * u[2]; r[2] = t[0] * u[1] - t[1] * u[0];
  const n = o.n; n[0] = u[0]; n[1] = u[1]; n[2] = u[2];
  o.i = i; o.k = k; o.s = a.s + L * k; o.d = o.h = 0; o.kr = a.kr * j + b.kr * k; o.ku = a.ku * j + b.ku * k; o.tw = a.tw * j + b.tw * k; o.gap = a.gap; o.boost = a.boost; o.loop = a.loop; o.rampa = a.rampa; o.malla = a.malla; o.roll = a.roll; o.cv = a.cv * j + b.cv * k; o.dcv = a.dcv * j + b.dcv * k; o.w = a.w === b.w ? a.w ?? tr.half ?? HALF : a.w * j + b.w * k; o.dw = a.dw === b.dw ? a.dw || 0 : a.dw * j + b.dw * k;
  return o;
}
export function sampleAt(tr, s, o = nuevo()) {
  const { pts, N, length } = tr; s = tr.abierta ? clamp(s, 0, length - .01) : ((s % length) + length) % length;
  let i = Math.min(N - 1, Math.floor(s / length * N));
  while (i > 0 && pts[i].s > s) i--; while (i < N - 1 && pts[i + 1].s <= s) i++;
  return marco(tr, i, Math.min(1, (s - pts[i].s) / pts[i].len), o);
}
// coordenadas de un punto respecto al circuito, buscando cerca del tramo i0: d = lateral (+ derecha), h = altura, n = normal del suelo
export function locate(tr, P, i0, o = nuevo()) {
  const { pts, N, abierta } = tr; let i = i0 | 0, a, b, x, y, z, g0 = 0, g1 = 0;
  for (let it = 0; it < 80; it++) {
    a = pts[i]; b = pts[i + 1 < N ? i + 1 : abierta ? N - 1 : 0];
    x = P[0] - b.p[0]; y = P[1] - b.p[1]; z = P[2] - b.p[2]; g1 = x * b.t[0] + y * b.t[1] + z * b.t[2];
    if (g1 > 0) { if (abierta && i >= N - 2) { g0 = 1; g1 = 0; break; } i = i + 1 < N ? i + 1 : 0; continue; }
    x = P[0] - a.p[0]; y = P[1] - a.p[1]; z = P[2] - a.p[2]; g0 = x * a.t[0] + y * a.t[1] + z * a.t[2];
    if (g0 < 0) { if (abierta && i <= 0) { g0 = 0; g1 = -1; break; } i = i > 0 ? i - 1 : N - 1; if (it > 40) break; continue; }
    break;
  }
  const k = g0 / ((g0 - g1) || 1); marco(tr, i, k >= 0 ? Math.min(k, 1) : 0, o); // muy lejos de la pista puede no haber tramo exacto: vale el último mirado
  const dx = P[0] - o.p[0], dy = P[1] - o.p[1], dz = P[2] - o.p[2], r = o.r, u = o.up, t = o.t;
  o.d = dx * r[0] + dy * r[1] + dz * r[2]; o.h = dx * u[0] + dy * u[1] + dz * u[2];
  if (o.cv || o.dcv) { // asfalto ahuecado: altura y normal del punto donde está el coche, no las del centro
    const d = o.d, m = o.cv * d, y0 = m * d / 2, e = -(d * o.tw + o.dcv * d * d / 2 + m * o.tw * y0) / Math.max(.4, 1 - o.kr * d - o.ku * y0), l = 1 / Math.sqrt(1 + m * m + e * e);
    o.h = (o.h - y0) / Math.sqrt(1 + m * m); for (let i = 0; i < 3; i++) o.n[i] = (u[i] - r[i] * m + t[i] * e) * l; return o;
  }
  const e = -o.d * o.tw / Math.max(.4, 1 - o.kr * o.d);
  if (Math.abs(e) > 1e-5) { x = u[0] + t[0] * e; y = u[1] + t[1] * e; z = u[2] + t[2] * e; const l = 1 / Math.sqrt(x * x + y * y + z * z); o.n[0] = x * l; o.n[1] = y * l; o.n[2] = z * l; }
  return o;
}
export const hueco = nuevo;
