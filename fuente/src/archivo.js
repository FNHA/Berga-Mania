// Lo que se queda guardado en este navegador: los mapas propios, el récord histórico de cada circuito, con quién lo hizo y su sombra, y quién ha ganado cada copa.
import { TIPOS, nuevaPieza, LIMITE } from './piezas.js';
import { TEMAS } from './mapas.js';
const lee = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, pon = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }, quita = k => { try { localStorage.removeItem(k); } catch { /* da igual */ } };
const AZAR = 24; // cuántos mapas al azar ya corridos se recuerdan; los que se guardan a propósito no caducan
/** ¿Lleva looping o tirabuzón? Sus récords de cuando el coche iba guiado no valen. */
export const conRosca = l => l.some(x => x[0] === 'O' || x[0] === 'T');
// con esta huella se guardaron los primeros récords; no se toca, para que sigan en su circuito aunque el coche cambie
const HUELLA = { ver: 9, a: 1.4, via: .94, hc: .46, Ix: 2.083, Iy: 2.083, Iz: .833, k: 105, k3: 5200, cb: 6.5, cr: 9.5, tope: .15, bajaD: .097, bajaF: .084, cargaMax: 62, giroGolpe: .55, roceGolpe: .3, aire1: .4, aire2: .2, aireV: .03 };
/** Nombre único de un trazado: el récord vale solo para ese circuito. */
export const firma = l => 'ca.record.' + (() => { let h = 7; for (const c of JSON.stringify(conRosca(l) ? [l, HUELLA, 'sin guía'] : [l, HUELLA])) h = (h * 31 + c.charCodeAt(0)) | 0; return (h >>> 0).toString(36); })();

// ---------- sombras: 14 bytes por muestra en vez de 50 ----------
export function empaca(g) { if (!g || !g.length) return ''; const a = new Int16Array(g.length * 7); g.forEach((q, i) => { for (let k = 0; k < 7; k++) a[i * 7 + k] = Math.max(-32767, Math.min(32767, Math.round(q[k] * (k < 3 ? 30 : 32767)))); }); const b = new Uint8Array(a.buffer); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); }
export function desempaca(t) { if (!t) return null; if (Array.isArray(t)) return t; try { const b = Uint8Array.from(atob(t), c => c.charCodeAt(0)), a = new Int16Array(b.buffer, 0, b.length >> 1), g = []; for (let i = 0; i + 6 < a.length; i += 7) g.push([a[i] / 30, a[i + 1] / 30, a[i + 2] / 30, a[i + 3] / 32767, a[i + 4] / 32767, a[i + 5] / 32767, a[i + 6] / 32767]); return g; } catch { return null; } }

// ---------- récords ----------
/** El récord de un trazado: { t, name, cp, cuando, ghost } o null. */
export function leeRecord(f, conSombra = true) { const r = lee(f, null); if (!r || !(r.t > 0)) return null; return { t: r.t, name: String(r.name || ''), cp: r.cp, cuando: r.cuando || 0, ghost: conSombra ? desempaca(r.g ?? r.ghost) : null }; }
export function ponRecord(f, r) {
  const o = { t: r.t, name: r.name, cp: r.cp, cuando: Date.now(), g: empaca(r.ghost) }; for (let k = 0; k < 6; k++) { if (pon(f, o)) return true; if (!olvidaViejo(f)) break; } return pon(f, { ...o, g: '' }); // sin sitio: antes se olvidan los mapas al azar más viejos
}
export const borraRecord = f => { quita(f); olvidaMarcas(f); };
// las marcas: el mejor tiempo de cada piloto en cada circuito, los seis mejores
const MARCAS = 'ca.marcas', olvidaMarcas = f => { const m = lee(MARCAS, null); if (m && m[f]) { delete m[f]; pon(MARCAS, m); } };
export const marcas = f => { const L = lee(MARCAS, {})?.[f]; return Array.isArray(L) ? L.filter(x => Array.isArray(x) && x[1] > 0) : []; };
export function apuntaMarca(f, nombre, t) { const m = lee(MARCAS, {}) || {}, L = marcas(f), i = L.findIndex(x => x[0] === nombre); if (i >= 0) { if (L[i][1] <= t) return; L.splice(i, 1); } L.push([nombre, t, Date.now()]); L.sort((a, b) => a[1] - b[1]); m[f] = L.slice(0, 6); pon(MARCAS, m); }

// ---------- copas ----------
/** Lo que se sabe de una copa: { n: último campeón, c: su color, cuando, veces: { nombre: copas ganadas }, t: mejor suma de las cinco vueltas, tn: de quién }. */
export const copa = id => lee('ca.copas', {})?.[id] || null;
export function ganaCopa(id, nombre, color, sumas) { const T = lee('ca.copas', {}) || {}, q = T[id] ||= { veces: {} }; if (nombre) { q.n = nombre; q.c = color; q.cuando = Date.now(); q.veces[nombre] = (q.veces[nombre] || 0) + 1; } let nuevo = false; for (const [n, t] of sumas) if (t > 0 && !(q.t <= t)) { q.t = Math.round(t * 1000) / 1000; q.tn = n; nuevo = true; } pon('ca.copas', T); return nuevo; }

// ---------- mapas ----------
export const mapas = () => { const l = lee('ca.mapas', []); return Array.isArray(l) ? l.filter(m => m && m.id && Array.isArray(m.layout) && m.casa?.t > 0) : []; };
export const mapa = id => mapas().find(m => m.id === id) || null;
const nuevoId = () => Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
/** Guarda un mapa. `como`: 'mano', 'fav' (al azar, guardado a propósito) o 'azar' (al azar, porque alguien lo ha corrido). */
export function guardaMapa(m, como) {
  const l = mapas(), i = l.findIndex(x => m.id ? x.id === m.id : firma(x.layout) === firma(m.layout)), v = i >= 0 ? l[i] : null, c = m.casa;
  const o = { id: v?.id || m.id || nuevoId(), nombre: m.nombre, tema: m.tema, semilla: m.semilla || 1, layout: m.layout, y0: m.y0, plan: m.plan, ...(m.piezas ? { piezas: m.piezas } : {}), casa: { v: 3, t: c.t, cp: c.cp, f: c.f, k: c.k, ...(c.humano ? { humano: 1 } : {}) }, como: v && v.como !== 'azar' && como === 'azar' ? v.como : como, cuando: Date.now() };
  if (v) l.splice(i, 1); l.unshift(o); const az = l.filter(x => x.como === 'azar'); for (const x of az.slice(AZAR)) { l.splice(l.indexOf(x), 1); borraRecord(firma(x.layout)); }
  for (let k = 0; k < 6; k++) { if (pon('ca.mapas', l)) return o.id; const x = l.filter(x => x.como === 'azar' && x !== o).pop(); if (!x) return null; l.splice(l.indexOf(x), 1); borraRecord(firma(x.layout)); } return null;
}
/** Un mapa al azar entra o sale de favoritos. Al salir vuelve con los últimos corridos, no se borra. */
export function marcaFav(id, si) { const l = mapas(), m = l.find(x => x.id === id); if (!m || m.como === 'mano') return; m.como = si ? 'fav' : 'azar'; pon('ca.mapas', l); }
export function borraMapa(id) { const l = mapas(), m = l.find(x => x.id === id); if (!m) return; borraRecord(firma(m.layout)); pon('ca.mapas', l.filter(x => x !== m)); }
function olvidaViejo(menos) { const l = mapas(), x = l.filter(m => m.como === 'azar' && firma(m.layout) !== menos).pop(); if (!x) return false; borraRecord(firma(x.layout)); pon('ca.mapas', l.filter(m => m !== x)); return true; }
export const borrador = o => o === undefined ? lee('ca.borrador', null) : o ? pon('ca.borrador', o) : quita('ca.borrador');

// ---------- mapas por enlace ----------
const b64 = t => btoa(String.fromCharCode(...new TextEncoder().encode(t))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), de64 = t => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
export const aEnlace = m => b64(JSON.stringify({ v: 1, n: m.nombre, t: m.tema, s: m.semilla || 1, p: m.piezas, ...(m.casa?.humano ? { h: m.casa.t } : {}) }));
const num = (x, a, b) => typeof x === 'number' && isFinite(x) && x >= a && x <= b, MAX = { S: [3, 260], R: [20, 80], G: [8, 70], L: [40, 200], C: [36, 160], O: [20, 34], T: [90, 320] }, OPS = { turbo: [0, 1], dy: [-46, 46], baches: [0, 9], alto: [0, 2], peralte: [0, 45], sup: [0, 2] };
/** Un tramo llegado de fuera solo pasa si es de los que hace el juego. */
function tramo(l) { if (!Array.isArray(l) || !MAX[l[0]] || !num(l[1], ...MAX[l[0]])) return null; const k = l[0], op = o => { const r = {}; if (o && typeof o === 'object') for (const x in OPS) if (num(o[x], ...OPS[x]) && o[x]) r[x] = o[x]; return r; }; if (k === 'S') return ['S', l[1], op(l[2])]; if (k === 'C') return num(l[2], -760, 760) ? ['C', l[1], l[2], op(l[3])] : null; if (k === 'T') return num(l[2], -2, 2) && l[2] && num(l[3], 6, 12) ? ['T', l[1], l[2], l[3]] : null; if (k === 'O') return Math.abs(l[2]) === 27 ? ['O', l[1], l[2]] : null; return num(l[2], -12, 4) ? [k, l[1], l[2]] : null; }
export function limpiaPiezas(p) { if (!Array.isArray(p) || !p.length || p.length > LIMITE.piezas) return null; const o = []; for (const s of p) { if (!s || !Object.hasOwn(TIPOS, s.k) && !/^(rapida|media)$/.test(s.k)) return null; if (s.z) { const z = Array.isArray(s.z) && s.z.length < 9 ? s.z.map(tramo) : [null]; if (z.includes(null)) return null; o.push({ k: s.k, z, lado: s.lado === -1 ? -1 : 1 }); } else if (TIPOS[s.k]) o.push(nuevaPieza(s.k, s)); else return null; } return o; }
export function deEnlace(t) { try { const o = JSON.parse(de64(t)), p = limpiaPiezas(o.p); if (!p) return null; return { nombre: String(o.n || 'Mapa').slice(0, 24), tema: TEMAS.includes(o.t) ? o.t : 'valle', semilla: num(o.s, 1, 2 ** 31) ? Math.floor(o.s) : 1, piezas: p, humano: num(o.h, 5, 300) ? { t: o.h, cp: null } : null }; } catch { return null; } }
