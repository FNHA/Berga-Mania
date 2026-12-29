// Lo que se dibuja en los menús y en el marcador: barras, muestras de color, trofeos, plano con los coches, botones del mando y fotos de los circuitos.
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/** Barritas llenas y vacías, para volúmenes y depósitos. */
export const barras = (n, de) => `<span class="bars">${Array.from({ length: de }, (_, i) => `<i${i < n ? ' class="si"' : ''}></i>`).join('')}</span>`;
/** Muestras para elegir de un vistazo. L: [estilo, clase]; `cual`: la elegida. */
export const muestras = (L, cual) => `<span class="mues">${L.map(([e, c], i) => `<i class="${c || ''}${i === cual ? ' si' : ''}" style="${e}" data-v="${i}"></i>`).join('')}</span>`;
/** Los coches que van a correr, en fila, con su color y su número. */
export const parrilla = (E, pinta, tinta) => `<span class="parri${E.length > 8 ? ' muchos' : ''}">${E.map(p => `<i style="background:${pinta(p)};color:${tinta(p)}">${p.num}</i>`).join('')}</span>`;
/** Copa del color de cada campeonato. */
export const trofeo = c => `<svg class="trof" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 12H5c0 13 5 19 13 21M50 12h9c0 13-5 19-13 21" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/><path d="M14 6h36c0 20-5 33-18 33S14 26 14 6z" fill="${c}"/><path d="M20 10h7c0 12 1 19 4 25-7-3-11-12-11-25z" fill="#fff" opacity=".38"/><path d="M28 38h8l2 10H26z" fill="${c}"/><path d="M18 48h28v9H18z" fill="${c}"/><path d="M18 53h28v4H18z" opacity=".3"/></svg>`;

// ---------- botones del mando ----------
const PS = { ok: ['✕', '#7fb2ff'], no: ['○', '#ff7d8a'], cu: ['□', '#ff9ddb'], tr: ['△', '#6fe3b4'], op: ['OPTIONS'], lr: ['L1 R1'], dd: ['◀ ▶'] }, XB = { ok: ['A', '#8be36a'], no: ['B', '#ff7d7d'], cu: ['X', '#7fb2ff'], tr: ['Y', '#ffd35a'], op: ['MENÚ'], lr: ['LB RB'], dd: ['◀ ▶'] };
/** Tira de abajo: qué hace cada botón en esta pantalla. L: [botón, qué hace]. */
export const guia = (L, xbox) => L.map(([b, t]) => { const [g, c] = (xbox ? XB : PS)[b]; return `<span><i class="${c ? 'red' : ''}"${c ? ` style="color:${c}"` : ''}>${g}</i>${esc(t)}</span>`; }).join('');

// ---------- plano del circuito con los coches ----------
const PW = 160, PH = 104, PM = 9;
/** Dibuja el circuito visto desde arriba y devuelve cómo pasar de la pista al dibujo. */
export function plano(tr) {
  const P = []; for (let i = 0; i < tr.N; i += 6) P.push([tr.pts[i].p[0], tr.pts[i].p[2]]); P.push([tr.pts.at(-1).p[0], tr.pts.at(-1).p[2]]); const X = P.map(p => p[0]), Z = P.map(p => p[1]); let a = Math.min(...X), b = Math.max(...X), c = Math.min(...Z), d = Math.max(...Z); const gira = d - c > b - a; if (gira) [a, b, c, d] = [c, d, -b, -a]; // tumbado cabe mejor
  const e = Math.min((PW - 2 * PM) / (b - a || 1), (PH - 2 * PM) / (d - c || 1)), ox = (PW - (b - a) * e) / 2, oy = (PH - (d - c) * e) / 2, lleva = (x, z) => gira ? [(z - a) * e + ox, (-x - c) * e + oy] : [(x - a) * e + ox, (z - c) * e + oy], D = 'M' + P.map(p => lleva(...p).map(v => v.toFixed(1)).join(' ')).join('L');
  const [mx, my] = lleva(...P.at(-1));
  return { lleva, svg: `<svg viewBox="0 0 ${PW} ${PH}" aria-hidden="true"><path class="fo" d="${D}"/><path class="pi" d="${D}"/><circle class="me" cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="3.6"/></svg>`, w: PW, h: PH };
}
// ---------- velocímetro ----------
const R = 84, ARCO = 240, LARGO = R * ARCO * Math.PI / 180, TOPE = 450, pt = (g, r) => { const a = (g + 150) * Math.PI / 180; return `${(100 + Math.cos(a) * r).toFixed(1)} ${(100 + Math.sin(a) * r).toFixed(1)}`; }, arco = (r, g0 = 0, g1 = ARCO) => `M${pt(g0, r)}A${r} ${r} 0 ${g1 - g0 > 180 ? 1 : 0} 1 ${pt(g1, r)}`;
export const esfera = `<svg viewBox="0 0 200 172" aria-hidden="true"><defs><linearGradient id="gv" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#19d3ff"/><stop offset=".5" stop-color="#8cff2e"/><stop offset=".78" stop-color="#ffc21a"/><stop offset="1" stop-color="#ff3b4e"/></linearGradient></defs><path d="${arco(R)}" fill="none" stroke="rgba(255,255,255,.17)" stroke-width="13"/><path id="arco" d="${arco(R)}" fill="none" stroke="url(#gv)" stroke-width="13" stroke-dasharray="${LARGO.toFixed(1)}" stroke-dashoffset="${LARGO.toFixed(1)}"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${pt(i * ARCO / 9, 73)}L${pt(i * ARCO / 9, i % 2 ? 68 : 63)}" stroke="rgba(255,255,255,.55)" stroke-width="2.4"/>`).join('')}</svg>`;
/** Cuánto arco se queda sin pintar a esa velocidad (en km/h), en pasos pequeños para no redibujar de más. */
export const aguja = v => (LARGO * (1 - Math.round(Math.min(1, v / TOPE) * 110) / 110)).toFixed(1);

// ---------- fotos de los circuitos: llegan en un archivo aparte, sin retrasar el arranque ----------
export function fotos(listo) {
  if (!window.FOTOS_URL) return; const s = document.createElement('script'); s.src = window.FOTOS_URL; s.async = true; s.onload = () => { const F = window.FOTOS; if (!F) return; const e = document.createElement('style'); e.textContent = Object.entries(F).map(([k, u]) => `.ft-${k}{background-image:url(${u})}`).join(''); document.head.append(e); window.FOTOS = null; listo?.(); }; document.head.append(s);
}
/** Clases del fondo de un circuito: su foto si la hay y, debajo, los colores de su paisaje. */
export const foto = (clave, tema) => `fot pt-${tema} ft-${clave?.[0] === 'f' ? clave : tema}`;

// ---------- dibujo del mando con lo que hace cada botón ----------
export function mando(xbox) {
  const T = xbox ? { ac: 'RT', fr: 'LT', re: 'B', co: 'X · Y', ca: 'RB', pa: 'Menú' } : { ac: 'R2', fr: 'L2', re: '○', co: '△ · □', ca: 'R1', pa: 'OPTIONS' }, bo = xbox ? [['Y', '#ffd35a', 0, -1], ['B', '#ff7d7d', 1, 0], ['A', '#8be36a', 0, 1], ['X', '#7fb2ff', -1, 0]] : [['△', '#6fe3b4', 0, -1], ['○', '#ff7d8a', 1, 0], ['✕', '#7fb2ff', 0, 1], ['□', '#ff9ddb', -1, 0]];
  const linea = (x0, y0, x1, y1, t, b, izq) => `<path d="M${x0} ${y0}L${x1} ${y1}H${izq ? 122 : 438}" fill="none" stroke="#ffc21a" stroke-width="2" opacity=".8"/><circle cx="${x0}" cy="${y0}" r="3.6" fill="#ffc21a"/><text x="${izq ? 116 : 444}" y="${y1 - 2}" text-anchor="${izq ? 'end' : 'start'}"><tspan class="q">${t}</tspan><tspan class="b" x="${izq ? 116 : 444}" dy="17">${b}</tspan></text>`;
  return `<svg class="mandod" viewBox="0 0 560 262" aria-hidden="true"><path d="M182 58h46l7-20h-40q-13 0-13 20zM378 58h-46l-7-20h40q13 0 13 20z" fill="#59658f"/><path d="M196 56h168c34 0 48 22 58 66 9 40 18 88 6 106-13 19-40 12-54-14l-20-34H206l-20 34c-14 26-41 33-54 14-12-18-3-66 6-106 10-44 24-66 58-66z" fill="#27315c" stroke="#7684b8" stroke-width="3"/><rect x="236" y="68" width="88" height="48" rx="7" fill="#1a2145" stroke="#4d5a8c" stroke-width="2"/>
  <path d="M187 88h14v14h14v14h-14v14h-14v-14h-14v-14h14z" fill="#0f1531" stroke="#7684b8" stroke-width="2"/><rect x="332" y="74" width="7" height="17" rx="3.5" fill="#8b97c6"/><rect x="221" y="74" width="7" height="17" rx="3.5" fill="#59658f"/><circle cx="238" cy="152" r="24" fill="#0f1531" stroke="#ffc21a" stroke-width="3"/><circle cx="238" cy="152" r="14" fill="#3b477c"/><circle cx="322" cy="152" r="24" fill="#0f1531" stroke="#59658f" stroke-width="2"/><circle cx="322" cy="152" r="14" fill="#3b477c"/>
  ${bo.map(([g, c, x, y]) => `<circle cx="${368 + x * 23}" cy="${109 + y * 23}" r="12.5" fill="#0f1531" stroke="${c}" stroke-width="2"/><text x="${368 + x * 23}" y="${114 + y * 23}" text-anchor="middle" style="fill:${c};font-size:14px">${g}</text>`).join('')}
  ${linea(208, 44, 172, 26, 'Frenar', T.fr, 1)}${linea(194, 124, 150, 96, 'Girar', 'Cruceta', 1)}${linea(226, 160, 160, 214, 'Girar', 'Palanca izquierda', 1)}${linea(352, 44, 388, 26, 'Acelerar', T.ac)}${linea(384, 57, 402, 78, 'Cámara', T.ca)}${linea(400, 114, 420, 130, 'Reiniciar vuelta', T.re)}${linea(374, 94, 424, 184, 'Último control', T.co)}${linea(336, 90, 400, 234, 'Pausa', T.pa)}</svg>`;
}
