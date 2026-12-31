// Los pilotos: color, número, giro y cámara de cada uno. Se guardan con su nombre, así que siguen ahí la próxima vez.
export const COLORES = [ // nombre, pintura del coche y tono claro para los textos
  ['Rojo', '#d4001c', '#ff3b50'], ['Azul', '#0a4dff', '#4a86ff'], ['Amarillo', '#ffc000', '#f7b900'], ['Verde', '#12b83a', '#22c24a'], ['Morado', '#7a1fe0', '#a06bff'], ['Naranja', '#ff5a00', '#ff7a1f'],
  ['Turquesa', '#00b8c4', '#12c4d2'], ['Rosa', '#f0308c', '#ff5cab'], ['Blanco', '#eef1f6', '#eef2fb'], ['Negro', '#14171d', '#9aa5bb'], ['Lima', '#9be000', '#b4ec2c'], ['Cobre', '#8a4316', '#d98d52'],
  ['Oro', '#e3a81a', '#ffd766'], ['Plata', '#c3cad6', '#dfe6f2'],
];
const de = p => COLORES[(p.c ?? (p.num || 1) - 1) % COLORES.length];
export const pinta = p => de(p)[1], claro = p => de(p)[2], tinta = p => /Amarillo|Blanco|Lima|Turquesa|Oro|Plata/.test(de(p)[0]) ? '#0b1020' : '#fff';
/** Las pinturas metalizadas. */
export const METAL = ['#e3a81a', '#c3cad6'];
export const DISENOS = ['Clásico', 'Doble franja', 'Bicolor', 'Damero', 'Liso'], LLANTAS = ['De serie', 'Negras', 'Doradas', 'Del color del coche'];
/** El diseño y las llantas que ha elegido en el garaje. */
export const estilo = (cfg, nombre) => ({ d: cfg.pil[nombre]?.d || 0, ll: cfg.pil[nombre]?.ll || 0, n: nombre });
/** Lo guardado de un piloto; siempre un objeto que se puede cambiar. */
export const ficha = (cfg, nombre) => cfg.pil[nombre] ||= {};
/** Los que juegan hoy, con su color y su número. Si dos quieren el mismo, el segundo se queda con otro libre. */
export function equipo(cfg) {
  const L = cfg.names.map((x, i) => ({ nombre: String(x).trim() || 'Jugador ' + (i + 1) })), C = new Set(), N = new Set(), n = COLORES.length;
  for (const p of L) { const q = cfg.pil[p.nombre]; if (q?.c >= 0 && q.c < n && !C.has(q.c)) C.add(p.c = q.c); if (q?.n > 0 && !N.has(q.n)) N.add(p.num = q.n); }
  L.forEach((p, i) => { if (p.c === undefined) { let c = i % n; for (let k = 0; k < n && C.has(c); k++) c = (c + 1) % n; C.add(p.c = c); } if (p.num === undefined) { let k = i + 1; while (N.has(k)) k++; N.add(p.num = k); } }); return L;
}
/** Cambia el color del piloto `i`; si lo lleva otro, se lo cambian. */
export function cambiaColor(cfg, i, d) { const L = equipo(cfg), n = COLORES.length, c = ((L[i].c + d) % n + n) % n, j = L.findIndex((p, k) => k !== i && p.c === c); if (j >= 0) ficha(cfg, L[j].nombre).c = L[i].c; for (const [k, p] of L.entries()) if (k !== i && k !== j) ficha(cfg, p.nombre).c = p.c; ficha(cfg, L[i].nombre).c = c; }
export function cambiaNumero(cfg, i, d) { const L = equipo(cfg), otros = new Set(L.filter((_, k) => k !== i).map(p => p.num)); let n = L[i].num; do n = (n - 1 + d + 99) % 99 + 1; while (otros.has(n)); for (const [k, p] of L.entries()) if (k !== i) ficha(cfg, p.nombre).n = p.num; ficha(cfg, L[i].nombre).n = n; }
/** Pone otro nombre al piloto `i`. Si ya se conocía, llega con lo suyo; si es nuevo, se queda el color y el número que hubiera. */
export function renombra(cfg, i, nuevo) { const p = equipo(cfg)[i], t = String(nuevo).trim().slice(0, 14); cfg.names[i] = t; if (!t || t === p.nombre || cfg.pil[t]) return; const q = cfg.pil[p.nombre], sin = SIN.test(p.nombre); cfg.pil[t] = { c: p.c, n: p.num, ...(sin && q?.d ? { d: q.d } : {}), ...(sin && q?.ll ? { ll: q.ll } : {}), ...(sin && q?.giro ? { giro: q.giro } : {}), ...(sin && q?.cam ? { cam: q.cam } : {}) }; if (sin) delete cfg.pil[p.nombre]; const L = Object.keys(cfg.pil); if (L.length > 40) for (const k of L) if (!cfg.pil[k].j && !cfg.names.includes(k)) { delete cfg.pil[k]; break; } }
const SIN = /^Jugador \d+$/;
/** Pilotos de otras veces que hoy no están jugando. */
export const conocidos = cfg => Object.keys(cfg.pil).filter(n => !SIN.test(n) && !cfg.names.some(x => x.trim() === n)).sort((a, b) => (cfg.pil[b].j || 0) - (cfg.pil[a].j || 0) || a.localeCompare(b));
export const LETRAS = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚÜ0123456789-.';
