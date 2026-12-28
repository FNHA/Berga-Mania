import * as THREE from 'three';
import { buildTrack, LAYOUT, HALF } from './track.js';
import * as F from './phys.js';
import { TEMAS, trazada, medallas, PIEZA, nombreAzar } from './mapas.js';
import { PEDIBLES, desmonta, compila, LIMITE } from './piezas.js';
import * as AR from './archivo.js';
import { Editor } from './editor.js';
import { mapaNuevo, tiempoCasa } from './taller.js';
import CIRCUITOS from './circuitos.json';
import * as T from './turnos.js';
import { Mundo } from './mundo.js';
import { TEMAS as AMB } from './temas.js';
import { U } from './pintura.js';
import { Camara, cajaDe } from './camara.js';
import { Ritmo } from './ritmo.js';
import { makeCar, fantasmaFino } from './car.js';
import { siluetaGeo, fantasma } from './coche-ligero.js';
import { makeFx } from './fx.js';
import { ent, lee, pon as finge, tacto, tactil, vibra, esPS, esXbox } from './entrada.js';
import * as A from './audio.js';

const $ = s => document.querySelector(s), clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k;
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const fmt = t => t == null ? '--.---' : t.toFixed(3), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), dif = d => (d <= 0 ? '−' : '+') + Math.abs(d).toFixed(3);
const COLORS = ['#d4001c', '#0a4dff', '#ffc000', '#12b83a', '#7a1fe0', '#ff5a00', '#00b8c4', '#f0308c'], CLARO = ['#ff3b50', '#3f7dff', '#f2b200', '#22c24a', '#9a5cff', '#ff7a1f', '#12c4d2', '#ff5cab'];
const pinta = n => COLORS[(n - 1) % 8], claro = n => CLARO[(n - 1) % 8];
const cfg = Object.assign({ names: ['Jugador 1', 'Jugador 2'], fuel: 120, maps: 3, modo: 'azar', tema: 'todos', circ: 0, quality: 'auto', music: true, sombra: 'todos', sv: 0, giro: 'maxima', pide: {}, resto: 'sorpresa', mio: '' }, load('ca.cfg', {}));
// el volante: [nombre, recorrido de la palanca con el que ya va a tope, cuánto cierra de más el coche]
const GIRO = { normal: ['Normal', .65, 1], alta: ['Alta', .5, 1.08], maxima: ['Máxima', .4, 1.15] };
if (!(cfg.sv >= 2)) cfg.sombra = 'todos'; // quien ya había jugado también estrena las sombras de todos
if (!(cfg.sv >= 3)) cfg.giro = 'maxima'; // y el giro más vivo
cfg.sv = 3; if (!GIRO[cfg.giro]) cfg.giro = 'maxima'; ent.tope = GIRO[cfg.giro][1];
if (!Array.isArray(cfg.names) || !cfg.names.length) cfg.names = ['Jugador 1', 'Jugador 2']; if (!cfg.pide || typeof cfg.pide !== 'object') cfg.pide = {}; const guardaCfg = () => save('ca.cfg', cfg);
const VER = (document.querySelector('script[src*="juego."]')?.getAttribute('src').match(/juego\.([0-9a-f]{8})\.js/) || [])[1] || '';

// ---------- gráficos ----------
const M = new Mundo($('#c'), siluetaGeo()), cam = new Camara(), ritmo = new Ritmo(), car = makeCar(), sombras = [], fx = makeFx(M.es); M.es.add(car.root); const sombra = i => { if (!sombras[i]) { const x = sombras[i] = fantasma(fantasmaFino()); x.root.visible = false; M.es.add(x.root); } return sombras[i]; };
const NIVEL = { ultra: 3, alta: 2, media: 1, baja: 0 };
const gpuNombre = (() => { try { const e = M.gl.getExtension('WEBGL_debug_renderer_info'); return String(M.gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : M.gl.RENDERER)); } catch { return ''; } })();
const nivelDe = () => /swiftshader|llvmpipe|basic render/i.test(gpuNombre) ? 0 : tactil ? (/Adreno.* [3-5]\d\d|Mali-[T4]|Mali-G[35]|PowerVR/i.test(gpuNombre) ? 1 : 2) : /RTX|GTX|Radeon RX|Radeon Pro|Apple M|Intel.*Arc/i.test(gpuNombre) ? 3 : /Intel.*(U?HD) Graphics/i.test(gpuNombre) ? 1 : 2;
function ponCalidad() { const n = cfg.quality === 'auto' ? load('ca.cal', nivelDe()) : NIVEL[cfg.quality] ?? 2; M.escala = 1; ritmo.techo = 1; M.calidad(n); ajusta(); }
function ajusta() { M.tam(); cam.aspecto(innerWidth / innerHeight); }
addEventListener('resize', () => { ajusta(); pintaCuadro(0, 1); });

// ---------- estado ----------
let state = 'carga', P = null, mapa = null, tr = null, C = null, plan = null, caja = null, countT = 0, rec = [], recT = 0, cpN = 0, cps = [], ultCp = null, paused = false, flujo = 0, obra = null, fin = null, salidas = 0, record = null, clock = 0, velo = 1, veloA = 0, golpeLuz = 0;
const A0 = { p: new THREE.Vector3(), q: new THREE.Quaternion() }, A1 = { p: new THREE.Vector3(), q: new THREE.Quaternion() }, P0 = new THREE.Vector3(), Q0 = new THREE.Quaternion(), tq = new THREE.Quaternion(), inp = { steer: 0, gas: 0, brake: 0, digital: true };
const guarda = o => { o.p.fromArray(C.p); o.q.fromArray(C.q); }, planta = () => { guarda(A1); guarda(A0); cam.snap = true; fx.limpia(); soplo = 0; };
const jug = () => P.m.j[P.m.cur], quien = () => P.jug[P.m.cur], respira = () => new Promise(r => setTimeout(r, 0));

/** Mapa fijo con su tiempo de la casa. */
async function fijo(i) { const c = CIRCUITOS[i % CIRCUITOS.length], m = { ...c, clave: 'f' + i % CIRCUITOS.length, fijo: i % CIRCUITOS.length, layout: c.layout || LAYOUT, y0: c.y0 || 14 }; m.casa = await tiempoCasa(m.layout, m.y0); return m; }
/** Los circuitos de una lista: 'fijos' (los 12) o 'mios' (los guardados en este navegador). */
const lista = modo => modo === 'mios' ? AR.mapas().map(m => ({ clave: 'm' + m.id, nombre: m.nombre, tema: m.tema, como: m.como, m })) : CIRCUITOS.map((c, i) => ({ clave: 'f' + i, nombre: c.nombre, tema: c.tema, como: 'fijo', m: { layout: c.layout || LAYOUT } }));
async function carga(clave) { if (clave?.[0] === 'm') { const m = AR.mapa(clave.slice(1)); if (m) { if (m.casa.v !== 2 && AR.conRosca(m.layout)) { const c = await tiempoCasa(m.layout, m.y0); if (c.t < 99 && !c.caidas) { m.casa = { ...c, ghost: null }; AR.guardaMapa(m, m.como); } } return { ...m, clave }; } } return fijo(+clave?.slice(1) || 0); }
/** Monta un mapa en el mundo. Hasta que está listo se sigue viendo el anterior. */
async function monta(m) {
  const t = buildTrack(m.layout, m.y0); if (!await M.pon(t, m.tema, m.semilla || 1, respira)) return false; tr = t; mapa = m; caja = cajaDe(tr); const l = trazada(tr, 3), c = m.casa || {}; plan = F.planea(tr, s => l(s) * (c.f ?? .5), c.k ?? .96); fx.tema(AMB[m.tema]); C = F.newCar(tr); planta();
  m.oro = medallas(m.casa.t); m.firma = AR.firma(m.layout); record = AR.leeRecord(m.firma); await M.calienta(cam.c); return true;
}
/** El tiempo a batir: el del líder; si aún no ha corrido nadie, el récord del circuito; si no hay, el de la casa. */
function objetivo() { if (P?.m?.lider >= 0) { const j = P.jug[P.m.lider]; return { t: P.m.j[P.m.lider].best, nombre: j.nombre, cp: P.m.j[P.m.lider].cp }; } if (record) return { t: record.t, nombre: '🏆 ' + record.name, cp: record.cp }; return mapa.casa.t < 99 ? { t: mapa.casa.t, nombre: 'la casa', cp: mapa.casa.cp } : { t: null, nombre: 'nadie', cp: null }; }
/** Las sombras que se ven al correr: la última vuelta de cada rival (o solo la del primero) y, si se pide, la del récord histórico. La tuya, nunca. */
const VES = []; function quienesVan() { VES.length = 0; const m = P?.m, q = cfg.sombra, va = (i, g) => g && i !== m.cur && VES.push([g, claro(P.jug[i].num), P.jug[i].num]); if (m && q === 'todos') m.j.forEach((j, i) => va(i, j.ghost || i === m.lider && m.ghost)); else { if (m?.lider >= 0 && /lider|dos/.test(q)) va(m.lider, m.ghost); if (record?.ghost && /record|dos/.test(q) && !(VES.length && record.t === m.j[m.lider].best)) VES.push([record.ghost, '#ffd35a', 0]); } return VES; }

// ---------- paneles ----------
let foco = 0, conFoco = false, atras = null, probando = false; const navs = () => [...document.querySelectorAll('#over .nav')];
function panel(html, clase = '', vuelve = null) {
  const o = $('#over'); o.className = clase; o.innerHTML = html ? `<div class="card">${html}</div>` : ''; o.style.display = html ? 'flex' : 'none'; atras = vuelve; probando = false; tactilVisible();
  const l = navs(), b = l.findIndex(e => e.classList.contains('big')); foco = Math.max(0, b); marca();
}
const abierto = () => $('#over').style.display === 'flex', tactilVisible = () => { $('#touch').style.display = tactil && !abierto() && /run|count|result/.test(state) ? 'block' : 'none'; };
function marca() { const l = navs(); if (!l.length) return; foco = (foco + l.length) % l.length; l.forEach((e, i) => e.classList.toggle('foc', conFoco && i === foco)); if (conFoco) l[foco].scrollIntoView({ block: 'nearest' }); }
const bot = (a, t, big) => `<button class="nav${big ? ' big' : ''}" data-a="${a}"><span>${t}</span></button>`, tecla = (ps, tec) => ent.visto ? ps + ' ' : tactil ? '' : '';
const hud = on => { $('#hud').style.display = on ? 'block' : 'none'; tactilVisible(); };
const CAL = [['auto', 'Auto'], ['ultra', 'Ultra'], ['alta', 'Altos'], ['media', 'Medios'], ['baja', 'Ligeros']], GAS = [60, 90, 120, 180, 300], SITIOS = ['todos', ...TEMAS];
const gira = (L, x, d) => L[(Math.max(0, L.indexOf(x)) + d + L.length) % L.length], minutos = s => s < 60 ? s + ' s' : (s / 60).toString().replace('.', ',') + ' min';
const pedidas = () => Object.values(cfg.pide).reduce((n, x) => n + Math.max(0, x), 0), largoPedido = p => 420 + Object.entries(p).reduce((n, [k, x]) => n + Math.max(0, x) * (PEDIBLES[k] + 100), 0), segundos = () => Math.round(Math.max(1950, largoPedido(cfg.pide)) / 80);
const resumen = () => { const n = pedidas(); return n ? n + (n === 1 ? ' elegida' : ' elegidas') : Object.values(cfg.pide).some(x => x < 0) || cfg.resto === 'curvas' ? 'A medida' : 'Sorpresa'; };
const SOMBRA = [['todos', 'Todos los coches'], ['lider', 'Quien va primero'], ['record', 'Récord histórico'], ['dos', 'Las dos'], ['no', 'Ninguna']], MODOS = { azar: 'Al azar 🎲', fijos: 'Los 12', mios: 'Los míos ⭐' }, suma = (n, d, l) => ((n + d) % l + l) % l;
// cada fila: rótulo, valor, qué hace al cambiarla y, si cambia lo que hay alrededor, cómo se vuelve a pintar el panel
const OPC = {
  jug: ['Jugadores', () => cfg.names.length, d => { const n = clamp(cfg.names.length + d, 1, 16); while (cfg.names.length < n) cfg.names.push('Jugador ' + (cfg.names.length + 1)); cfg.names.length = n; }],
  maps: ['Mapas', () => cfg.maps, d => { cfg.maps = clamp(cfg.maps + d, 1, 12); }],
  modo: ['Tipo de mapas', () => MODOS[cfg.modo], d => { cfg.modo = gira(AR.mapas().length ? ['azar', 'fijos', 'mios'] : ['azar', 'fijos'], cfg.modo, d); previa(); }, () => pintaMenu()],
  sitio: [() => cfg.modo === 'azar' ? 'Paisaje' : 'Empezar en', () => cfg.modo === 'azar' ? cfg.tema === 'todos' ? 'Todos' : AMB[cfg.tema].nombre : elegido().nombre, d => { if (cfg.modo === 'azar') cfg.tema = gira(SITIOS, cfg.tema, d); else { const l = lista(cfg.modo), i = suma(l.findIndex(c => c.clave === elegido().clave), d, l.length); if (cfg.modo === 'mios') cfg.mio = l[i].clave; else cfg.circ = i; } previa(); }],
  fuel: ['Gasolina por mapa', () => minutos(cfg.fuel), d => { cfg.fuel = GAS[clamp(Math.max(0, GAS.indexOf(cfg.fuel)) + d, 0, GAS.length - 1)]; }],
  cal: ['Gráficos', () => CAL.find(c => c[0] === cfg.quality)?.[1] || 'Auto', d => { cfg.quality = gira(CAL.map(c => c[0]), cfg.quality, d); ponCalidad(); }],
  giro: ['Giro', () => GIRO[cfg.giro][0], d => { cfg.giro = gira(Object.keys(GIRO), cfg.giro, d); ent.tope = GIRO[cfg.giro][1]; if (C) C.e.giroK = GIRO[cfg.giro][2]; }],
  sombra: ['Sombra', () => SOMBRA.find(c => c[0] === cfg.sombra)?.[1] || SOMBRA[0][1], d => { cfg.sombra = gira(SOMBRA.map(c => c[0]), cfg.sombra, d); }],
  musica: ['Música', () => cfg.music ? 'Sí' : 'No', () => { cfg.music = !cfg.music; A.musica(cfg.music); }],
  resto: ['Lo demás', () => cfg.resto === 'curvas' ? 'Solo curvas' : 'Sorpresa', () => { cfg.resto = cfg.resto === 'curvas' ? 'sorpresa' : 'curvas'; }],
  // editor
  ez: ['Pieza', () => '', d => ed.elige(d), () => pintaEditor()], et: ['Tipo', () => '', d => ed.tipo(d), () => pintaEditor()],
  etema: ['Paisaje', () => AMB[ed.m.tema].nombre, d => { ed.m.tema = gira(TEMAS, ed.m.tema, d); ed.guardado = false; }], enom: ['Otro nombre', () => '🎲', () => { ed.m.nombre = nombreAzar(ed.m.tema); ed.guardado = false; const e = $('#enom'); if (e) e.value = ed.m.nombre; }],
};
/** El circuito por el que se empieza en «Los 12» o «Los míos». */
function elegido() { const l = lista(cfg.modo); return cfg.modo === 'mios' ? l.find(c => c.clave === cfg.mio) || l[0] : l[cfg.circ % l.length]; }
if (cfg.modo === 'mios' && !AR.mapas().length || !MODOS[cfg.modo]) cfg.modo = 'azar';
const VECES = x => x > 0 ? String(x) : x < 0 ? 'Ninguna' : 'Da igual';
function opcion(k) {
  if (k.startsWith('p:')) { const z = k.slice(2); return [PIEZA[z], () => VECES(cfg.pide[z] || 0), d => { const n = clamp((cfg.pide[z] || 0) + d, -1, 3), q = { ...cfg.pide, [z]: n }; if (d > 0 && largoPedido(q) > 5400) return pop('No cabe más', '#ffc21a', 1500, 'La vuelta pasaría de un minuto'); if (n) cfg.pide[z] = n; else delete cfg.pide[z]; const e = $('#dura'); if (e) e.textContent = dura(); }]; }
  if (k.startsWith('ea:')) return ['', () => '', d => ed.ajusta(k.slice(3), d), () => pintaEditor()]; return OPC[k];
}
const dura = () => `Vuelta de unos ${segundos()} s.`;
const rotuloDe = o => typeof o[0] === 'function' ? o[0]() : o[0], filaDe = (k, r, v) => `<div class="nav fila" data-f="${k}"><span>${r}</span><button data-d="-1" tabindex="-1">◀</button><b>${esc(v)}</b><button data-d="1" tabindex="-1">▶</button></div>`, fila = k => { const o = opcion(k); return filaDe(k, rotuloDe(o), o[1]()); }, abre = (a, t, v) => `<button class="nav fila" data-a="${a}"><span>${t}</span><b>${esc(v)}</b></button>`;
/** Vuelve a pintar un panel sin perder el sitio en el que se estaba. */
function mismo(f) { const e = navs()[foco], k = e?.dataset.f || e?.dataset.a, y = $('#over .card')?.scrollTop || 0; f(); const i = navs().findIndex(x => (x.dataset.f || x.dataset.a) === k), c = $('#over .card'); if (i >= 0) foco = i; if (c) c.scrollTop = y; marca(); }
function cambia(k, d) { const q = opcion(k); q[2](d); guardaCfg(); A.pasa(); if (q[3]) return mismo(q[3]); for (const e of document.querySelectorAll('#over [data-f]')) { const o = opcion(e.dataset.f); e.firstChild.textContent = rotuloDe(o); e.querySelector('b').textContent = o[1](); } }
let tPrevia = 0; // en el menú se ve el circuito elegido
function previa() { clearTimeout(tPrevia); if (cfg.modo === 'azar') return; tPrevia = setTimeout(async () => { const n = flujo, c = elegido().clave; if (state !== 'menu' || mapa?.clave === c) return; const m = await carga(c); if (n === flujo && state === 'menu' && await monta(m)) demo(); }, 450); }

const guardada = () => { const g = load('ca.partida', null); return g && g.v === 1 && (g.sin || !AR.conRosca(g.mapa?.layout || [])) && g.fis === F.P.ver && Date.now() - g.cuando < 12 * 36e5 && g.P?.m && !g.P.m.cerrado ? g : null; };
function menu() {
  flujo++; state = 'menu'; P = null; hud(false); obraVer(false); paused = false; fin = null; U.uObra.value = 1e9; U.uSombraK.value = 1; const g = guardada(); demo();
  pintaMenu();
}
function pintaMenu() {
  const g = guardada(); panel(`<div><h1>BERGA<b>-MANIA</b></h1><p class="sub">Un solo mando y un depósito para cada uno. Quien va ganando descansa; los demás gastan gasolina para batirle.</p><p class="sub" id="turn">📱↻ Gira el móvil para jugar en horizontal</p>
  ${bot('start', '▶ CORRER', 1)}${g ? bot('sigue', `↩ Seguir la partida (mapa ${g.P.n} de ${g.P.mapas})`) : ''}</div><div>${fila('jug')}${fila('maps')}${fila('modo')}${fila('sitio')}${cfg.modo === 'azar' ? abre('piezas', 'Piezas', resumen() + ' ›') : ''}${fila('fuel')}</div>
  <div><div class="dosb">${bot('crear', '🛠 Crear mapa')}${bot('circuitos', '🏆 Récords')}</div><div class="dosb">${bot('nombres', '✎ Nombres')}${bot('ayuda', '🎮 Reglas')}${bot('opciones', '⚙ Opciones')}</div>
  <p class="mini">${VER ? 'versión ' + VER : ''}${ent.sin ? ' · Aquí dentro el navegador no deja usar el mando; en la página web sí.' : ''}</p></div>`, 'ini');
}
function opciones() { panel(`<h2>Opciones</h2>${fila('giro')}${fila('sombra')}<p class="mini">Ves la última vuelta de cada rival, con su color y su número; la tuya no. La del récord histórico, si la eliges, sale desde el principio.</p>${fila('cal')}${fila('musica')}<div class="dosb">${bot('mute', '🔊 Sonido')}${document.fullscreenEnabled && !document.fullscreenElement ? bot('pantalla', '⛶ Pantalla completa') : ''}</div>${bot('volver', 'Listo', 1)}`, 'lado', 'volver'); }
/** Elegir qué piezas tienen que salir en los mapas al azar. */
let dePiezas = 'menu'; function piezas() { if (state !== 'obra') dePiezas = 'menu'; const o = state === 'obra'; panel(`<h2>Piezas del mapa</h2><p class="sub">Elige cuántas quieres de cada una y el juego las coloca en el orden que mejor se corre. <b id="dura">${dura()}</b></p><div class="rej">${Object.keys(PEDIBLES).map(k => fila('p:' + k)).join('')}${fila('resto')}</div><div class="dosb">${bot('piezas0', 'Quitar todo')}${bot(o ? 'otro' : 'menu', o ? '🎲 Construir' : 'Listo', 1)}</div>`, 'lado ancho', o ? 'ficha' : 'menu'); }

// ---------- circuitos y récords ----------
const fecha = t => t ? new Date(t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
function circuitos() {
  const r = c => { const x = AR.leeRecord(AR.firma(c.m.layout), false); return abre('circ:' + c.clave, esc(c.nombre), x ? `${fmt(x.t)} · ${x.name}` : 'sin récord'); }, L = lista('mios'), g = (t, l) => l.length ? `<h3>${t}</h3>${l.map(r).join('')}` : '';
  panel(`<h2>Circuitos y récords</h2><p class="sub">Entra en uno para correrlo, retocarlo o compartirlo. Se guarda todo en este navegador.</p>${g('Hechos a mano', L.filter(c => c.como === 'mano'))}${g('Al azar, guardados', L.filter(c => c.como === 'fav'))}${g('Los 12 del juego', lista('fijos'))}${g('Al azar, los últimos corridos', L.filter(c => c.como === 'azar'))}${bot('menu', 'Volver', 1)}`, 'lado ancho', 'menu'); foco = 0; const c = $('#over .card'); if (c) c.scrollTop = 0; marca();
}
let hoja = null; // el circuito que se está mirando
async function circ(clave) { const n = ++flujo; hoja = { clave, ...lista(clave[0] === 'm' ? 'mios' : 'fijos').find(c => c.clave === clave) }; pintaHoja(); const m = await carga(clave); if (n !== flujo || state !== 'menu') return; if (mapa?.clave !== clave && !await monta(m)) return; if (n !== flujo || state !== 'menu') return; hoja.lista = true; demo(); mismo(pintaHoja); }
function pintaHoja() {
  const h = hoja, ok = h.lista, x = AR.leeRecord(AR.firma(h.m.layout), false), mio = h.clave[0] === 'm', pz = ok && mapa.plan;
  panel(`<p class="sub">${AMB[h.tema].nombre}${ok ? ` · ${Math.round(tr.meta - tr.s0)} m` : ''}</p><h2>${esc(h.nombre)}</h2>${x ? `<p>🏆 <b>${fmt(x.t)}</b> de <b>${esc(x.name)}</b>${x.cuando ? `, el ${fecha(x.cuando)}` : ''}</p>` : '<p>Todavía no tiene récord.</p>'}${ok ? `<div class="med">${mapa.oro.map(([e, t]) => `<span>${e} ${fmt(t)}</span>`).join('')}</div>${pz ? `<p class="mini">${recorrido(mapa)}</p>` : ''}` : ''}
  ${bot('corre', '▶ Correr aquí', 1)}${pz ? `<div class="dosb">${bot('retoca', mio && h.como === 'mano' ? '🛠 Editar' : '🛠 Editar una copia')}${bot('comparte', '🔗 Compartir')}</div>` : ''}<div class="dosb">${x ? bot('brec', 'Borrar récord') : ''}${mio ? bot('bmapa', 'Borrar mapa') : ''}</div>${bot('circuitos', 'Volver')}`, 'lado', 'circuitos');
}
const recorrido = m => (m.plan || []).map(p => p[0]).filter(k => !/salida|meta|recta/.test(k)).map(k => PIEZA[k]).join(' → ');
let seguro = ['', 0]; function deVerdad(a) { if (seguro[0] === a && clock - seguro[1] < 4) { seguro = ['', 0]; return true; } seguro = [a, clock]; const e = $(`[data-a="${a}"] span`); if (e) e.textContent = '¿Seguro? Pulsa otra vez'; return false; }
async function comparte(m) { const u = 'https://fnha.github.io/Berga-Mania/#mapa=' + AR.aEnlace({ ...m, piezas: desmonta(m) }); try { if (tactil && navigator.share) { await navigator.share({ title: 'Berga-Mania: ' + m.nombre, url: u }); return; } await navigator.clipboard.writeText(u); pop('🔗 Enlace copiado', '#8cff2e', 2400, 'Ábrelo en la tele o en el móvil y el mapa aparece allí'); } catch (e) { if (e?.name === 'AbortError') return; const n = $('#over .card'); if (!n || $('#enl')) return; const i = document.createElement('input'); i.id = 'enl'; i.readOnly = true; i.value = u; n.append(i); i.select(); } }

// ---------- editor ----------
let ed = null; const PANEL = () => innerHeight > innerWidth ? 0 : Math.min(.55, ($('#over .card')?.getBoundingClientRect().right || 0) / innerWidth);
function crear() { const b = AR.borrador(), p = b && AR.limpiaPiezas(b.piezas); panel(`<h2>Crear un mapa</h2><p class="sub">Se hace encadenando piezas, de la salida a la meta. Lo ves crecer en el plano y lo pruebas cuando quieras.</p>${p ? bot('ebor', `↩ Seguir con «${esc(b.nombre || 'mi mapa')}»`, 1) : ''}${bot('enuevo', '✚ Empezar de cero', !p)}${bot('eazar', '🎲 Partir de uno al azar y retocarlo')}${bot('circuitos', '🏆 Editar uno guardado')}${bot('menu', 'Volver')}`, 'lado', 'menu'); }
function editor(m) { flujo++; ed ||= new Editor(() => { if (state === 'editor' && $('#edi')) pintaEstado(); }); P = null; state = 'editor'; paused = false; hud(false); quita(); obraVer(false); veloA = 0; ed.abre(m); pintaEditor(); }
function vuelveEditor() { flujo++; P = null; state = 'editor'; paused = false; hud(false); quita(); obraVer(false); veloA = 0; ed.pinta(); ed.plano.snap = true; pintaEditor(); }
function pintaEstado() { const [c, t] = ed.estado(), e = $('#edi'); e.className = 'aviso ' + c; e.textContent = t; }
function pintaEditor() {
  const f = ed.filas(), n = ed.m.piezas.length, ps = ent.visto, x = esXbox(); panel(`<p class="sub">🛠 ${esc(ed.m.nombre)} · ${Math.round(ed.tr.meta - ed.tr.s0)} m</p>${f.map(([k, r, v]) => filaDe(k, r, v)).join('')}
  <div class="dosb">${bot('emas', '➕ Añadir')}${n ? bot('emenos', '🗑 Quitar') : ''}${ed.hist.length ? bot('edes', '↶ Deshacer') : ''}</div><p id="edi"></p>
  <div class="dosb">${n && !ed.mal ? bot('eprueba', '▶ Probar', 1) : ''}${bot('eguarda', '💾 Guardar')}${bot('esal', 'Salir')}</div>${ps ? `<p class="mini">${x ? 'LB RB' : 'L1 R1'} cambia de pieza · ${x ? 'Y' : '△'} añade detrás · ${x ? 'X' : '▢'} quita</p>` : tactil ? '<p class="mini">Toca una pieza para elegirla. Arrastra para girar y pellizca para acercar.</p>' : '<p class="mini">Q y E cambian de pieza · N añade · Supr quita · Z deshace · arrastra para girar y rueda para acercar</p>'}`, 'lado ed', 'esal'); foco = 0; pintaEstado(); marca();
}
function edita(f, k) { const antes = k || navs()[foco]?.dataset.f || navs()[foco]?.dataset.a; f(); A.pasa(); pintaEditor(); const i = navs().findIndex(e => (e.dataset.f || e.dataset.a) === antes); foco = Math.max(0, i); marca(); }
function guardar() { const v = ed.vale(); panel(`<h2>Guardar el mapa</h2><input id="enom" maxlength="24" value="${esc(ed.m.nombre)}">${fila('enom')}${fila('etema')}${v ? '' : `<p class="aviso ma">${ed.mal ? 'Así todavía no se puede correr: arregla primero lo que marca en rojo.' : 'Antes hay que saber que se puede acabar. El piloto no puede, así que acábalo tú una vez en «Probar».'}</p>`}${v ? bot('eok', '💾 Guardar en «Los míos»', 1) : ''}${bot('evuelve', 'Volver al editor', !v)}`, 'lado ed', 'evuelve'); }
function guardado() { const id = ed.guarda(); if (!id) return pop('No se ha podido guardar', '#ff6b5e', 2600, 'El navegador no deja guardar más cosas'); const m = ed.mapa(); panel(`<p class="sub">✓ Guardado en «Los míos»</p><h2>${esc(m.nombre)}</h2><p>Los récords de este circuito se guardan desde ahora con el nombre de quien los haga.</p>${bot('corre:m' + id, '▶ Correr con todos', 1)}${bot('comparte', '🔗 Compartir')}${bot('evuelve', 'Seguir editando')}${bot('menu', 'Menú')}`, 'lado ed', 'evuelve'); }
async function eAzar() { const yo = ++flujo; pop('Buscando un trazado…', '#fff', 20000); const m = await buscaMapa(Math.floor(Math.random() * 2 ** 31), temaLibre()); quita(); if (yo !== flujo || !m) return; editor({ nombre: m.nombre, tema: m.tema, semilla: m.semilla, piezas: desmonta(m) }); }
/** Correr a solas el mapa que se está haciendo, sin gasolina ni récords. */
async function pruebaMapa() { if (ed.mal || !ed.m.piezas.length) return; const yo = ++flujo, m = ed.mapa(); panel(''); if (mapa?.clave === 'prueba' && mapa.vez === ed.n) return saleSolo(); quita(); state = 'obra'; obra = { fase: 'busca', t: 0 }; veloA = 1; velo = 1; $('#obrat').textContent = 'Montando el mapa'; $('#pieza').textContent = m.nombre; $('#obrab').style.visibility = 'hidden'; obraVer(true); await espera(60); if (yo !== flujo || !await monta({ ...m, clave: 'prueba', vez: ed.n }) || yo !== flujo) return; saleSolo(); }
function saleSolo() { P = T.nuevaPartida(['Probando'], { mapas: 1, gasolina: 9999 }); P.prueba = 1; T.empiezaMapa(P); T.siguiente(P); U.uObra.value = 1e9; U.uSombraK.value = 1; obraVer(false); veloA = 0; coloca(); viste(); sal(1.6); }
function finPrueba(t) { ed.acabado(t, cps); state = 'podio'; hud(false); quita(); coloca(); const c = mapa.casa.t; panel(`<p class="sub">Prueba de «${esc(mapa.nombre)}»</p><h2>${fmt(t)}</h2><p>${c < 99 ? `El piloto hace ${fmt(c)}.` : 'Con esto el mapa queda validado: ya se puede guardar.'}</p>${bot('eprueba', '↻ Otra vuelta', 1)}${bot('evuelve', '🛠 Volver al editor')}${bot('eguarda2', '💾 Guardar')}`, 'lado', 'evuelve'); }
/** Un mapa que llega en un enlace. */
async function recibe() { const h = /^#mapa=([\w-]+)$/.exec(location.hash), d = h && AR.deEnlace(h[1]); if (!h) return; try { history.replaceState(null, '', location.pathname + location.search); } catch { /* da igual */ } if (!d) return pop('Ese enlace no trae ningún mapa', '#ffc21a', 3500); editor(d); pop('🔗 Mapa recibido', '#8cff2e', 3200, d.nombre); }

function demo() { if (!tr) return; C = F.newCar(tr); planta(); car.viste(pinta(1 + Math.floor(Math.random() * 8)), 1 + Math.floor(Math.random() * 16)); }
function nombres() { panel(`<h2>Nombres</h2><div id="names">${cfg.names.map((n, i) => `<input maxlength="14" value="${esc(n)}" data-i="${i}" style="border-left-color:${claro(i + 1)}">`).join('')}</div>${bot('menu', 'Listo', 1)}`, 'lado', 'menu'); }
function ayuda() {
  const f = (a, ps, te, mo) => `<tr><td>${a}</td><td>${ps}</td><td>${te}</td><td>${mo}</td></tr>`, x = esXbox();
  panel(`<h2>Mando y reglas</h2><table class="mandos"><tr><td></td><td>${x ? 'Mando de Xbox' : 'Mando de PS4'}</td><td>Teclado</td><td>Móvil</td></tr>
  ${f('Acelerar', x ? 'RT' : 'R2', '↑', 'Solo')}${f('Frenar', x ? 'LT' : 'L2', '↓ o espacio', 'FRENO')}${f('Girar', 'Palanca izquierda o cruceta', '← →', 'Barra ◀ ▶')}${f('Reiniciar vuelta', x ? 'B' : '○', 'R', '↺')}${f('Volver al último control', x ? 'X o Y' : '△ o ▢', 'Intro', 'En la pausa')}${f('Cámara', x ? 'RB' : 'R1', 'C', 'En la pausa')}${f('Pausa', x ? 'Menú' : 'OPTIONS', 'Esc', '❚❚')}</table>
  <ul class="lista"><li>Al reiniciar sigues tú, con la gasolina que te queda. Al empezar, cada uno corre una vez; después corre siempre el último, hasta que adelanta a alguien o se queda sin gasolina.</li><li>Si te quedas sin gasolina a media vuelta, la terminas y cuenta, pero ya no corres más en ese mapa.</li><li>El que va primero descansa. El mapa acaba cuando nadie puede retarle.</li><li>Puntos por mapa: 10, 6, 4, 3, 2 y 1.</li><li>Ves la última vuelta de cada rival como sombra, con su color y su número; la tuya no. En Opciones puedes dejar solo la del primero o ver la del récord histórico.</li><li>En la pausa puedes pasar al siguiente circuito: valen los tiempos hechos.</li><li>Frena recto, antes de la curva. A más de 210 km/h, si giras y frenas, el coche derrapa mientras lo pisas.</li><li>No hay ayudas: al looping y al tirabuzón hay que llegar lanzado y recto. Si te quedas contra un muro, sal marcha atrás con el freno. En los saltos no hay red: si apuntas mal, te sales del mapa.</li><li>Sal recto en los saltos: en el aire sigue girando. Los muros te frenan medio segundo.</li></ul>
  <div class="dosb">${bot('prueba', 'Probar el mando')}${bot('volver', 'Volver', 1)}</div>
  <p class="mini">Coche: adaptado de <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">«Car Concept»</a> de Eric Chadwick (Darmstadt Graphics Group), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, sobre un modelo libre de Unity Fan; pintura y kit de carreras propios. Letra: Barlow, de Jeremy Tribby (licencia OFL).${A.creditos || ''}</p>`, 'lado ancho', 'volver');
}
function prueba() {
  panel(`<h2>Probar el mando</h2><p class="sub" id="pn"></p><div id="prueba"><div>${esXbox() ? 'RT' : 'R2'} · Acelerar<div class="ba"><i id="pg"></i></div></div><div>${esXbox() ? 'LT' : 'L2'} · Frenar<div class="ba"><i id="pf"></i></div></div><div>Girar<div class="ba ej"><i id="px" style="height:100%"></i></div></div><div id="pb">${[['equis', '✕'], ['o', '○ Reiniciar'], ['cuadrado', '▢'], ['triangulo', '△ Control'], ['r1', 'R1'], ['opciones', 'OPTIONS']].map(b => `<span class="bot" data-b="${b[0]}">${b[1]}</span>`).join('')}</div></div>
  <p class="sub">Pulsa y mira si se mueve lo que toca. Para salir, mantén ○ un segundo.</p>${bot('ayuda', 'Volver', 1)}`, 'lado', 'ayuda'); probando = true; tO = 0;
}
let tO = 0; function pintaPrueba(dt) {
  const m = ent.m, s = (id, v) => { const e = $(id); if (e) e.style.transform = v; }; const n = $('#pn'), t = m ? (esPS() ? 'Mando de PlayStation detectado' : esXbox() ? 'Mando de Xbox detectado' : 'Mando detectado: ' + ent.nombre.slice(0, 40)) : ent.sin ? 'Aquí dentro el navegador no deja usar el mando.' : 'No llega ningún mando. Conéctalo por Bluetooth y pulsa un botón.'; if (n && n.textContent !== t) n.textContent = t;
  s('#pg', `scaleX(${ent.gas.toFixed(3)})`); s('#pf', `scaleX(${ent.brake.toFixed(3)})`); const x = $('#px'); if (x) x.style.left = 50 + ent.steer * 47 + '%'; if (m) for (const e of document.querySelectorAll('[data-b]')) e.classList.toggle('on', m[e.dataset.b] > .5); tO = m && m.o > .5 ? tO + dt : 0; if (tO > 1) { tO = 0; ayuda(); }
}

// ---------- mensajes sobre la imagen ----------
function pop(t, color = '#fff', ms = 1500, chico = '') { const e = $('#pop'); e.innerHTML = esc(t) + (chico ? `<small>${esc(chico)}</small>` : ''); e.style.color = color; e.className = 'show'; clearTimeout(pop.t); pop.t = setTimeout(() => { e.className = ''; }, ms); }
function parcial(titulo, t, color, ms = 1900) { const e = $('#parcial'); e.innerHTML = `<small>${esc(titulo)}</small>${esc(t)}`; e.style.color = color; e.className = 'show'; clearTimeout(parcial.t); parcial.t = setTimeout(() => { e.className = ''; }, ms); }
const bum = (e, t) => { e.textContent = t; e.className = ''; void e.offsetWidth; e.className = 'bum'; }, quita = () => { $('#pop').className = ''; $('#parcial').className = ''; $('#count').textContent = ''; };
const obraVer = on => { $('#obra').style.display = on ? 'block' : 'none'; };
function confeti() { for (let i = 0; i < 70; i++) { const d = document.createElement('div'); d.className = 'conf'; d.style.cssText = `left:${Math.random() * 100}vw;background:${CLARO[i % 8]};--x:${(Math.random() - .5) * 30}vw;--g:${Math.random() * 1400 - 700}deg;animation-duration:${2.6 + Math.random() * 2.6}s;animation-delay:${Math.random() * .9}s`; d.addEventListener('animationend', () => d.remove()); document.body.append(d); } }

// ---------- partida ----------
let despierta = null; async function noDuermas() { try { if (!despierta || despierta.released) despierta = await navigator.wakeLock?.request('screen'); } catch { /* da igual */ } }
async function aPantalla(solo) { try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); if (tactil) await screen.orientation?.lock?.('landscape'); } catch { /* da igual */ } if (!solo && state === 'menu') menu(); }
document.addEventListener('fullscreenchange', () => { if (state === 'menu' && abierto() && $('.ini')) menu(); });
function empieza(clave) { A.unlock(); noDuermas(); if (tactil) aPantalla(1); const solo = typeof clave === 'string' && clave, modo = solo ? (solo[0] === 'm' ? 'mios' : 'fijos') : cfg.modo; P = T.nuevaPartida(cfg.names.map((n, i) => n.trim() || 'Jugador ' + (i + 1)), { mapas: solo ? 1 : cfg.maps, gasolina: cfg.fuel, modo }); P.tema = cfg.tema; if (modo !== 'azar') { P.lista = lista(modo).map(c => c.clave); P.circ = Math.max(0, P.lista.indexOf(solo || elegido().clave)); } otroMapa(); setTimeout(() => { const a = A._estado().ac; if (a && a !== 'running') pop('🔇 Pulsa una tecla del ordenador', '#ffc21a', 4500, 'El navegador la pide una vez para dejar sonar el juego'); }, 1500); }
function otroMapa() { T.empiezaMapa(P); hud(false); quita(); if (P.modo === 'azar') construye(); else presenta(); }
/** Pasar al circuito siguiente a media partida: valen los tiempos hechos; si aún no hay ninguno, el mapa se cambia por otro sin contar. */
const hayTiempos = () => P.m.j.some(j => j.best != null); function salta() { paused = false; A.engine(null); if (hayTiempos()) return finMapa(); P.n--; if (P.modo === 'azar') P.vistos?.pop(); else P.circ++; otroMapa(); }
/** Un mapa al azar con las piezas pedidas. Si algo muy raro no cabe, se prueba otra vez y al final se avisa. */
async function buscaMapa(semilla, tema) { for (let k = 0; k < 3; k++) { const m = await mapaNuevo(semilla + k, tema, { pide: { ...cfg.pide }, resto: cfg.resto }); if (m) return m; } pop('No ha cabido todo lo pedido', '#ffc21a', 3000, 'Este mapa sale sin elegir piezas'); return mapaNuevo(semilla, tema); }
const temaLibre = () => cfg.tema !== 'todos' ? cfg.tema : TEMAS[Math.floor(Math.random() * TEMAS.length)];
const temaAzar = () => { if (P.tema !== 'todos') return P.tema; let l = TEMAS.filter(t => !(P.vistos || []).includes(t)); if (!l.length) { P.vistos = P.vistos.slice(-1); l = TEMAS.filter(t => !P.vistos.includes(t)); } return l[Math.floor(Math.random() * l.length)]; };
/** Busca un mapa al azar y lo levanta pieza a pieza delante de todos. */
async function construye(tema = temaAzar(), semilla = Math.floor(Math.random() * 2 ** 31)) {
  const yo = ++flujo; state = 'obra'; panel(''); hud(false); quita(); obra = { fase: 'busca', t: 0 }; obraVer(true); $('#obrat').textContent = `Mapa ${P.n} de ${P.mapas}`; $('#pieza').textContent = 'Buscando un trazado…'; $('#obrab').style.visibility = 'hidden'; cam.snap = false;
  const m = await buscaMapa(semilla, tema); if (yo !== flujo || !m) return; veloA = 1; await espera(260); if (yo !== flujo) return; if (!await monta(m) || yo !== flujo) return; P.vistos = [...(P.vistos || []), m.tema];
  U.uObra.value = 0; U.uSombraK.value = 0; const tramos = m.plan.map(([n, a, k]) => [n, tr.pts[tr.bordes[a]].s, a + k < tr.bordes.length ? tr.pts[tr.bordes[a + k]].s : tr.length]); await espera(60); if (yo !== flujo) return;
  obra = { fase: 'sube', i: -1, t: 0, dur: 0, a: 0, b: 0, s: 0, tramos }; cam.snap = true; veloA = 0; $('#obrat').textContent = `Construyendo «${m.nombre}»`; $('#obrab').style.visibility = 'visible';
}
const espera = ms => new Promise(r => setTimeout(r, prisa ? 0 : ms)); let prisa = false;
async function presenta() {
  const yo = ++flujo; state = 'obra'; panel(''); hud(false); quita(); obra = { fase: 'busca', t: 0 }; P.lista ||= lista('fijos').map(c => c.clave); const i = P.lista[(P.circ + P.n - 1) % P.lista.length];
  if (mapa?.clave !== i) { obraVer(true); $('#obrat').textContent = `Mapa ${P.n} de ${P.mapas}`; const m = await carga(i); if (yo !== flujo) return; $('#pieza').textContent = m.nombre; $('#obrab').style.visibility = 'hidden'; if (yo !== flujo) return; veloA = 1; await espera(260); if (yo !== flujo || !await monta(m) || yo !== flujo) return; }
  U.uObra.value = 1e9; U.uSombraK.value = 1; obraVer(false); obra = { fase: 'paseo', t: 0, s: 60 }; cam.snap = true; veloA = 0; fichaMapa();
}
function avanzaObra(dt) {
  const o = obra; o.t += dt;
  if (o.fase === 'sube') {
    while (o.t >= o.dur) { o.t -= o.dur; if (++o.i >= o.tramos.length) { o.fase = 'remata'; o.t = 0; A.remate(); break; } const [n, a, b] = o.tramos[o.i]; o.a = a; o.b = b; o.dur = .32 + (b - a) / 430; bum($('#pieza'), PIEZA[n] || n); A.tic(o.i); }
    if (o.fase === 'sube') { const k = o.t / o.dur, e = 1 - (1 - k) * (1 - k); o.s = o.a + (o.b - o.a) * e; U.uObra.value = o.s + 40; $('#obrab i').style.transform = `scaleX(${(o.s / tr.length).toFixed(3)})`; }
  } else if (o.fase === 'remata') { U.uObra.value = tr.length + 40 + o.t * 160; U.uSombraK.value = clamp((o.t - .15) / .8, 0, 1); if (o.t > .95) { U.uObra.value = 1e9; U.uSombraK.value = 1; o.fase = 'lista'; o.t = 0; obraVer(false); fichaMapa(true); } }
  else if (o.fase === 'paseo') o.s = 60 + (o.t * 95) % Math.max(200, tr.length - 160);
}
function saltaObra() { if (obra?.fase === 'sube') { obra.i = obra.tramos.length - 1; obra.t = obra.dur; } }
function fichaMapa() {
  const azar = P.modo === 'azar', rec = recorrido(mapa), fav = mapa.clave?.[0] === 'm' || AR.mapas().some(m => m.como !== 'azar' && AR.firma(m.layout) === mapa.firma);
  panel(`<p class="sub">Mapa ${P.n} de ${P.mapas} · ${AMB[mapa.tema].nombre}</p><h2>${esc(mapa.nombre)}</h2><p>${Math.round(tr.meta - tr.s0)} m</p>${rec ? `<p class="mini">${rec}</p>` : ''}<div class="med">${mapa.oro.map(([e, t]) => `<span>${e} ${fmt(t)}</span>`).join('')}</div>${record ? `<p>🏆 Récord: <b>${fmt(record.t)}</b> de <b>${esc(record.name)}</b></p>` : ''}${azar ? '<h3>¿Os gusta?</h3>' : ''}${bot('turno', '▶ A CORRER', 1)}${azar ? `${bot('otro', '🎲 Otro mapa')}<div class="dosb">${bot('piezas', '🧩 Elegir piezas')}${bot('fav', fav ? '⭐ Guardado' : '☆ Guardar mapa')}</div>` : bot('salta', '⏭ Siguiente circuito')}`, 'lado');
}
function coloca() { C = F.newCar(tr); C.e.giroK = GIRO[cfg.giro][2]; rec = []; recT = 0; cpN = 0; cps = []; ultCp = null; ventaja = 0; planta(); }
const viste = () => car.viste(pinta(quien().num), quien().num);
/** Decide quién conduce. Si repite el mismo, sale sin más preguntas. */
function turno() { const a = P.m.cur, i = T.siguiente(P); fin = null; if (i < 0) return finMapa(); guardaPartida(); if (P.prueba || i === a && P.m.j[i].salidas) { coloca(); viste(); return sal(1.2); } listo(); }
function listo() {
  state = 'ready'; obraVer(false); U.uObra.value = 1e9; U.uSombraK.value = 1; coloca(); viste(); hud(false); quita(); const p = quien(), j = jug(), o = objetivo(), solo = P.jug.length === 1, pz = T.presa(P, P.m.cur); $('#quien').style.setProperty('--jug', claro(p.num));
  panel(`<p class="sub">${solo ? 'Al volante' : 'Pasa el mando a'}</p><h2 style="color:${claro(p.num)}">${esc(p.nombre)}</h2><p>⛽ ${j.salidas ? 'Te quedan' : 'Tienes'} <b>${Math.ceil(j.fuel)} s</b> de gasolina</p><p>A batir: <b>${fmt(o.t)}</b> de ${esc(o.nombre)}</p>${pz >= 0 && pz !== P.m.lider ? `<p>Para soltar el mando, adelanta a <b>${esc(P.jug[pz].nombre)}</b> (${fmt(P.m.j[pz].best)})</p>` : ''}${record && P.m.lider >= 0 ? `<p class="sub">🏆 Récord: ${fmt(record.t)} de ${esc(record.name)}</p>` : ''}${P.n === 1 && !j.salidas ? `<p class="mini">${ent.visto ? (esXbox() ? 'RT acelera · LT frena · B reinicia la vuelta' : 'R2 acelera · L2 frena · ○ reinicia la vuelta') : tactil ? 'El gas va solo · FRENO frena · ↺ reinicia la vuelta' : '↑ acelera · ↓ frena · R reinicia la vuelta'}</p>` : ''}${bot('go', (ent.visto ? (esXbox() ? 'A ' : '✕ ') : '') + 'SALIR', 1)}`, 'lado');
}
function sal(t = 2.4) { A.unlock(); T.sale(P); state = 'count'; countT = t; paused = false; panel(''); hud(true); quita(); marcadorTurno(); if (t > 2) { bum($('#count'), '3'); A.beep(440, .16); } }
let reves = 0, atasco = -9, dejo = -9; // con el depósito a cero, reiniciar acaba el turno: se pide dos veces para que no sea sin querer
/** Reiniciar: misma persona, desde la salida y al momento. La gasolina gastada no vuelve. */
function reinicia(ya) { if (state === 'result' && fin) { if (fin.sigue) turno(); return; } if (state !== 'run') return; if (jug().fuel <= 0) { if (ya || clock - dejo < 2.5) { dejo = -9; return acabaIntento('seca'); } dejo = clock; return pop('⛽ Es tu última vuelta', '#ffc21a', 2300, 'Reinicia otra vez para dejarla sin acabar'); } salidas++; coloca(); A.reinicia(); sal(1.0); }
/** Volver al último control con la velocidad con la que se pasó; el reloj no para. */
function alControl() { if (state !== 'run' || C.done) return; if (!ultCp) return reinicia(); const t = C.t, f = C.fell; F.coloca(tr, C, ultCp.s, ultCp.d, ultCp.v); C.t = t; C.fell = f; C.sTot = ultCp.s; C.seguro = { s: ultCp.s, v: ultCp.v }; planta(); A.reinicia(); }
function acabaIntento(como) {
  const p = quien(), j = jug(); A.engine(null); if (P.prueba) return finPrueba(Math.round(C.t * 1000) / 1000); fin = { t: 0, como }; let sigue; $('#parcial').className = '';
  if (como === 'vuelta') {
    const t = Math.round(C.t * 1000) / 1000, o = objetivo(), med = mapa.oro.findIndex(m => t <= m[1]), medA = j.best == null ? 9 : mapa.oro.findIndex(m => j.best <= m[1]), x = T.acaba(P, t, cps), va = T.siguiente({ jug: P.jug, m: { ...P.m } }), pz = T.presa(P, P.m.cur); if (x.lider) P.m.ghost = rec; j.ghost = rec; let chico = '', col = '#fff', gran = fmt(t); C.t = t;
    if (!record || t < record.t) { chico = record ? `🏆 ¡Récord del circuito! El anterior: ${fmt(record.t)} de ${record.name}` : '🏆 Primer récord del circuito'; if (record) col = '#ffd35a'; record = { t, name: p.nombre, ghost: rec, cp: cps, cuando: Date.now() }; apuntaRecord(); }
    if (x.lider) { col = '#8cff2e'; gran = (P.jug.length > 1 ? '👑 ' : '') + gran; const l = P.jug.length > 1 ? 'Vas primero' : 'Tu mejor vuelta'; chico = chico || (x.ref != null ? `${l}: ${dif(x.dif)}` : l); } else if (x.dif != null) { col = '#ff6b5e'; chico = `Te faltan ${x.dif === 0 ? '0.001' : x.dif.toFixed(3)} s para ganar a ${P.jug[P.m.lider].nombre}`; if (P.jug.length === 1) chico = `A ${x.dif.toFixed(3)} s de tu mejor vuelta`; else if (va === P.m.cur && pz >= 0) chico = `Sigues tú: te faltan ${Math.max(.001, j.best - P.m.j[pz].best).toFixed(3)} s para adelantar a ${P.jug[pz].nombre}`; else if (va >= 0 && P.m.j[va].best != null) chico = 'Ya no vas el último'; }
    if (med >= 0 && (medA < 0 || med < medA)) chico += ` · ${mapa.oro[med][0]} ${['Diamante', 'Oro', 'Plata', 'Bronce'][med]}`; if (j.fuel <= 0) chico += ' · ⛽ Ya no corres más'; pop(gran, col, 2600, chico); x.lider ? A.victoria() : A.llega(); golpeLuz = .35; void o; fin.x = x;
  } else { T.seca(P); pop('⛽ Sin gasolina', '#ff6b5e', 2300, j.best != null ? 'Tu mejor: ' + fmt(j.best) : 'La vuelta a medias no cuenta'); A.beep(160, .6, 'sawtooth', .25); }
  state = 'result'; sigue = T.siguiente({ jug: P.jug, m: { ...P.m } }); fin.sigue = sigue === P.m.cur; fin.dura = fin.sigue ? 2.3 : 2.7; tabla(); marcador(1);
}
/** El récord se guarda por circuito; si el mapa era al azar, se guarda también el mapa para poder volver a él. */
function apuntaRecord() { if (mapa.clave?.[0] !== 'f' && mapa.clave?.[0] !== 'm') AR.guardaMapa(mapa, 'azar'); if (!AR.ponRecord(mapa.firma, record)) pop('El récord no se ha podido guardar', '#ffc21a', 2500, 'El navegador no deja guardar más cosas'); marcadorRecord(); }
function finMapa() {
  const o = T.cierraMapa(P, mapa.oro[1][1]), g = o[0]; state = 'podio'; hud(false); quita(); guardaPartida(1); coloca(); const hay = P.m.j[g].best != null, solo = P.jug.length === 1; if (hay) { car.viste(pinta(P.jug[g].num), P.jug[g].num); A.victoria(); } const med = t => t == null ? '' : mapa.oro.find(m => t <= m[1])?.[0] || '';
  panel(`<p class="sub">Mapa ${P.n} de ${P.mapas} · ${esc(mapa.nombre)}</p><h2 style="color:${hay ? claro(P.jug[g].num) : '#fff'}">${hay ? (solo ? '' : '🏁 ') + esc(P.jug[g].nombre) : 'Nadie ha acabado'}</h2><table>${o.map((i, k) => { const q = P.jug[i], m = P.m.j[i]; return `<tr><td>${k + 1}</td><td style="color:${claro(q.num)}">${esc(q.nombre)}</td><td>${fmt(m.best)} ${med(m.best)}</td><td>${detras(m.best, P.m.j[o[0]].best)}</td>${solo ? '' : `<td>+${q.ult}</td><td><b>${q.puntos}</b></td>`}</tr>`; }).join('')}</table>${record ? `<p>🏆 Récord del circuito: <b>${fmt(record.t)}</b> de <b>${esc(record.name)}</b></p>` : ''}${bot(T.quedan(P) ? 'sigmapa' : 'final', T.quedan(P) ? 'Siguiente mapa ▶' : solo ? 'Terminar ▶' : 'Ver el podio ▶', 1)}`, 'lado');
}
function final() {
  const o = T.final(P), q = o.map(i => P.jug[i]), solo = q.length === 1; state = 'final'; hud(false); quita(); try { localStorage.removeItem('ca.partida'); } catch { } coloca(); const w = q[0]; if (w.puntos) { car.viste(pinta(w.num), w.num); A.victoria(); confeti(); }
  const e = (i, h) => q[i] ? `<div><b>${esc(q[i].nombre)}</b><i style="--c:${claro(q[i].num)};height:${h}%">${i + 1}</i></div>` : '<div></div>';
  panel(`<p class="sub">Final · ${P.mapas} ${P.mapas === 1 ? 'mapa' : 'mapas'}</p><h2 style="color:${claro(w.num)}">${w.puntos ? (solo ? '' : '🏆 ') + esc(w.nombre) : 'Sin ganador'}</h2>${solo ? '' : `<div class="podio">${e(1, 58)}${e(0, 78)}${e(2, 42)}</div>`}<table>${q.map((j, i) => `<tr><td>${i + 1}</td><td style="color:${claro(j.num)}">${esc(j.nombre)}</td><td>${j.victorias} ${j.victorias === 1 ? 'mapa' : 'mapas'}</td><td><b>${j.puntos}</b> puntos</td></tr>`).join('')}</table>${bot('start', 'Revancha', 1)}${bot('menu', 'Menú')}`, 'lado', 'menu');
}
function guardaPartida(cierra) { if (!P?.m || P.prueba) return; if (cierra && !T.quedan(P)) return; const { casa, oro, firma: _, ...m } = mapa, g = { v: 1, sin: 1, fis: F.P.ver, cuando: Date.now(), P, mapa: { ...m, casa: { t: casa.t, cp: casa.cp, f: casa.f, k: casa.k, humano: casa.humano } } }; if (!save('ca.partida', g)) save('ca.partida', { ...g, P: { ...P, m: { ...P.m, ghost: null, j: P.m.j.map(j => ({ ...j, ghost: null })) } } }); }
async function sigue() { const g = guardada(); if (!g) return menu(); A.unlock(); noDuermas(); if (tactil) aPantalla(1); const yo = ++flujo; P = g.P; panel(''); state = 'obra'; obra = { fase: 'busca', t: 0 }; veloA = 1; const m = g.mapa; if (m.fijo !== undefined) m.clave ||= 'f' + m.fijo; if (!(m.casa?.k > 0)) m.casa = await tiempoCasa(m.layout, m.y0); if (yo !== flujo) return; await espera(200); if (!await monta(m) || yo !== flujo) return; veloA = 0; P.m.cur >= 0 && P.m.j[P.m.cur].fuel > 0 && P.m.cur !== P.m.lider || P.jug.length === 1 && P.m.j[0].fuel > 0 ? listo() : turno(); }

function pausa() {
  if (paused || state !== 'run' && state !== 'count') return; paused = true; A.engine(null); const x = esXbox(), b = (a, t, c) => bot(a, t + (c && ent.visto ? ` <small>${c}</small>` : '')), fin = !hayTiempos() || T.quedan(P);
  panel(`<h2>Pausa</h2>${bot('resume', 'Seguir', 1)}${b('retry', 'Reiniciar vuelta', x ? 'B' : '○')}${b('control', 'Volver al último control', x ? 'Y' : '△')}${P.prueba ? bot('evuelve', '🛠 Volver al editor') : `${P.jug.length > 1 ? bot('pasa', '🏳 Rendirse en este mapa') : ''}${bot('salta', fin ? '⏭ Siguiente circuito' : '🏁 Acabar la partida')}${fila('giro')}${fila('sombra')}`}<div class="dosb">${bot('camara', '📷 Cámara')}${bot('mute', '🔊 Sonido')}${bot('musica', '🎵 Música')}</div><div class="dosb">${bot('ayuda', '🎮 Mando y reglas')}${bot('menu', 'Salir al menú')}</div>`, 'lado', 'resume');
}
function despausa() { paused = false; panel(''); last = 0; }
/** Rendirse: se queda sin gasolina en este mapa y corre el que ahora vaya último. */
function pasa() { paused = false; A.engine(null); T.seca(P); panel(''); turno(); }
function action(a) {
  A.unlock(); let z; [a, z] = a.split(/:(.*)/); if (a !== 'ayuda' && a !== 'camara') A.elige();
  ({ start: () => empieza(), sigue, opciones, piezas, circuitos, circ: () => circ(z), corre: () => empieza(z || hoja.clave), salta, ficha: fichaMapa, piezas0: () => { cfg.pide = {}; cfg.resto = 'sorpresa'; guardaCfg(); mismo(piezas); }, fav: () => { AR.guardaMapa(mapa, 'fav'); pop('⭐ Mapa guardado', '#8cff2e', 1800, 'Está en «Los míos»'); mismo(fichaMapa); }, retoca: () => editor({ ...(hoja.como === 'mano' ? { id: hoja.m.id } : {}), nombre: mapa.nombre, tema: mapa.tema, semilla: mapa.semilla, piezas: desmonta(mapa), humano: mapa.casa.humano ? { t: mapa.casa.t, cp: mapa.casa.cp } : null }), comparte: () => comparte(state === 'editor' ? ed.mapa() : mapa), brec: () => { if (deVerdad('brec')) { AR.borraRecord(AR.firma(hoja.m.layout)); record = null; mismo(pintaHoja); } }, bmapa: () => { if (deVerdad('bmapa')) { AR.borraMapa(hoja.clave.slice(1)); if (cfg.modo === 'mios' && !AR.mapas().length) cfg.modo = 'azar'; circuitos(); } },
    crear, ebor: () => editor(AR.borrador()), enuevo: () => editor({ piezas: [{ k: 'curva', lado: 1, grados: 90, radio: 70 }], tema: temaLibre() }), eazar: eAzar, emas: () => edita(() => ed.anade() || pop('No caben más piezas', '#ffc21a'), 'et'), emenos: () => edita(() => ed.quita()), edes: () => edita(() => ed.deshace()), eprueba: pruebaMapa, eguarda: guardar, eguarda2: () => { vuelveEditor(); guardar(); }, eok: guardado, evuelve: () => { if (state === 'editor') pintaEditor(); else vuelveEditor(); }, esal: () => { quita(); menu(); }, nombres, ayuda, prueba, menu, final, turno, go: () => sal(2.4), otro: () => { P.vistos?.pop(); construye(); }, sigmapa: otroMapa, resume: despausa, retry: () => { despausa(); if (state === 'run') reinicia(true); }, control: () => { despausa(); alControl(); }, pasa, pantalla: () => aPantalla(), volver: () => { if (paused) { paused = false; pausa(); } else menu(); }, camara: () => { cam.modo ^= 1; pop(cam.modo ? 'Cámara en el capó' : 'Cámara de detrás', '#fff', 900); }, mute: () => pop(A.toggleMute() ? 'Sonido apagado' : 'Sonido encendido'), musica: () => { cfg.music = !cfg.music; guardaCfg(); A.musica(cfg.music); pop(cfg.music ? 'Música encendida' : 'Música apagada'); } })[a]?.();
}
$('#over').addEventListener('click', e => { const f = e.target.closest('[data-f]'); if (f) { cambia(f.dataset.f, +(e.target.closest('[data-d]')?.dataset.d || 1)); return; } const b = e.target.closest('[data-a]'); if (b) action(b.dataset.a); });
$('#over').addEventListener('input', e => { if (e.target.id === 'enom') { ed.m.nombre = e.target.value.trim() || ed.m.nombre; ed.guardado = false; return; } if (e.target.dataset.i != null) { cfg.names[+e.target.dataset.i] = e.target.value; guardaCfg(); } });

// el plano del editor con el dedo o el ratón: tocar elige pieza, arrastrar gira y pellizcar o la rueda acercan
{ const D = new Map(), lienzo = $('#c'); let movido = 0, sep = 0; const en = () => state === 'editor' && ed?.plano, fuera = e => { if (!D.delete(e.pointerId) || !en()) return; if (e.type === 'pointerup' && !D.size && movido < 9 && $('#edi')) { const k = ed.plano.toca(e.clientX, e.clientY); if (ed.ve(k)) { A.pasa(); mismo(pintaEditor); } } };
  lienzo.addEventListener('pointerdown', e => { if (!en()) return; A.unlock(); if (!D.size) movido = 0; D.set(e.pointerId, [e.clientX, e.clientY]); sep = 0; try { lienzo.setPointerCapture(e.pointerId); } catch { /* da igual */ } });
  lienzo.addEventListener('pointermove', e => { const a = D.get(e.pointerId); if (!a || !en()) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; movido += Math.abs(dx) + Math.abs(dy); a[0] = e.clientX; a[1] = e.clientY; if (D.size === 1) { if (movido > 8) ed.plano.gira(dx, dy); } else if (D.size === 2) { const [p, q] = [...D.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (sep) ed.plano.acerca(sep / d); sep = d; } });
  for (const t of ['pointerup', 'pointercancel']) lienzo.addEventListener(t, fuera); lienzo.addEventListener('wheel', e => { if (en()) { e.preventDefault(); ed.plano.acerca(Math.exp(e.deltaY * .0012)); } }, { passive: false }); }

/** Todo lo que se pulsa, venga del mando, del teclado o de la pantalla. */
const ALIAS = { triangulo: 'control', cuadrado: 'control', l1: 'camara', r1: 'camara' }, TALLER = { l1: () => edita(() => ed.elige(-1)), r1: () => edita(() => ed.elige(1)), triangulo: () => action('emas'), cuadrado: () => action('emenos'), reinicia: () => action('emenos'), deshace: () => action('edes') }; TALLER.antes = TALLER.l1; TALLER.despues = TALLER.r1; TALLER.anade = TALLER.triangulo;
function suceso(s) {
  if (state === 'editor' && $('#edi') && TALLER[s]) return TALLER[s](); s = ALIAS[s] || s;
  if (s === 'sinmando') { if (state === 'menu') menu(); return; } if (s === 'conectado') { pop('🎮 Mando conectado', '#8cff2e'); conFoco = true; marca(); return; } if (s === 'desconectado') { pop('🎮 Mando desconectado', '#ffc21a'); return pausa(); } if (s === 'mudo') return action('mute'); if (s === 'pantalla') return aPantalla();
  if (abierto()) {
    if (probando) { if (s === 'escape' || s === 'enter') action('ayuda'); return; } const l = navs(), e = l[foco];
    if (/^(arriba|abajo|izq|der)$/.test(s)) { conFoco = true; if (/izq|der/.test(s) && e?.dataset.f) cambia(e.dataset.f, s === 'der' ? 1 : -1); else { foco += /arriba|izq/.test(s) ? -1 : 1; A.pasa(); } return marca(); }
    if (/^(ok|enter|espacio)$/.test(s)) { const b = conFoco || s === 'ok' ? e : l.find(x => x.classList.contains('big')); if (!b) return; if (b.dataset.f) return cambia(b.dataset.f, 1), marca(); return action(b.dataset.a); }
    if (/^(o|escape|borra)$/.test(s)) { if (atras) action(atras); return; } if (s === 'pausa') { if (paused) despausa(); else l.find(x => x.classList.contains('big'))?.click(); } return;
  }
  if (state === 'obra') { if (/^(ok|enter|espacio|o)$/.test(s)) saltaObra(); return; }
  if (state === 'result') { if (fin.t > .55 && /^(ok|enter|espacio|o|reinicia|borra)$/.test(s)) turno(); return; }
  if (/^(o|reinicia|borra)$/.test(s)) reinicia(); else if (/^(control|enter)$/.test(s)) alControl(); else if (/^(pausa|escape)$/.test(s)) pausa(); else if (s === 'camara') action('camara');
}
tacto($('#vol'), $('#pomo'), $('#tb'), () => A.unlock()); $('#tx').addEventListener('click', () => finge('reinicia')); $('#tp').addEventListener('click', () => finge('pausa'));
document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('visibilitychange', () => { if (document.hidden) pausa(); else if (P) noDuermas(); });

// si hay una versión más nueva publicada, se carga sola (nunca en mitad de una partida)
async function nueva() { if (!VER || !/^https?:$/.test(location.protocol) || state !== 'menu') return; try { const v = (await (await fetch('version.json?' + Date.now(), { cache: 'no-store' })).json()).juego; if (!/^[0-9a-f]{8}$/.test(v) || v === VER || sessionStorage.getItem('ca.ver') === v || state !== 'menu') return; sessionStorage.setItem('ca.ver', v); const u = new URL(location.href); u.searchParams.set('v', v); location.replace(u); } catch { /* sin conexión o sin permiso: se sigue con esta */ } }
setTimeout(nueva, 1500); setInterval(nueva, 60000);

// ---------- bucle ----------
let auto = false, soplo = 0, ventaja = 0, fuego = 0, eraTurbo = false, mar = 1, hitCool = 0, humoT = 0, chispaT = 0, bots = { steer: 0, gas: 1, brake: 0 }, demoT = 0; const ev = { hit: 0, lado: 0, cae: 0 }, quieto = { steer: 0, gas: 0, brake: .35, digital: false };
/** Apunta dónde está el coche, para su sombra (30 veces por segundo; la primera, justo al arrancar). */
function graba() { const p = C.p, q = C.q, r = Math.round; rec.push([r(p[0] * 100) / 100, r(p[1] * 100) / 100, r(p[2] * 100) / 100, r(q[0] * 1e3) / 1e3, r(q[1] * 1e3) / 1e3, r(q[2] * 1e3) / 1e3, r(q[3] * 1e3) / 1e3]); }
function paso(i, dt) { const f = C.fell; F.step(tr, C, i, dt); if (C.hit > ev.hit) { ev.hit = C.hit; ev.lado = C.raspaLado; } if (C.landed > ev.cae) ev.cae = C.landed; if (C.fell !== f) { planta(); if (state === 'run' && C.fell !== f) A.burst(900, .3, .25, 200); } }
function tick(dt) {
  if (state === 'count') { const a = Math.ceil(countT / .8); countT -= dt; const b = Math.ceil(countT / .8); if (countT <= 0) { state = 'run'; bum($('#count'), ''); A.beep(880, .45); pop('¡YA!', '#8cff2e', 550); } else if (b !== a && b > 0) { bum($('#count'), b); A.beep(440, .16); } }
  else if (state === 'run') {
    const j = jug(); if (auto) bots = F.autopilot(tr, C, plan); if (!rec.length) { const m = auto ? bots : inp; if (!(m.gas > .1 || m.brake > .1)) return; graba(); } paso(auto ? bots : inp, dt); if (j.fuel > 0 && (j.fuel -= dt) <= 0) { j.fuel = 0; pop('⛽ Sin gasolina', '#ffc21a', 2300, 'Acaba esta vuelta: es la última'); A.beep(160, .6, 'sawtooth', .25); } recT += dt; if (recT >= 1 / 30) { recT -= 1 / 30; graba(); }
    if (cpN < tr.cps.length && C.sTot >= tr.cps[cpN]) { const o = objetivo(), t = Math.round(C.t * 1000) / 1000, ref = o.cp && o.cp.length === tr.cps.length ? o.cp[cpN] : null, d = ref == null ? null : t - ref; if (d != null) ventaja = d; cps.push(t); ultCp = { s: tr.cps[cpN], d: clamp(C.d, -6, 6), v: Math.max(18, C.vel) }; parcial('CONTROL ' + (cpN + 1), d == null ? fmt(t) : dif(d), d == null ? '#fff' : d <= 0 ? '#8cff2e' : '#ff6b5e'); A.control(cpN, d == null || d <= 0); cpN++; }
    if (C.parado > 1.1 && clock - atasco > 6) { atasco = clock; pop('Marcha atrás', '#ffc21a', 2600, (ent.visto ? (esXbox() ? 'Mantén LT, o pulsa Y' : 'Mantén L2, o pulsa △') : tactil ? 'Mantén FRENO, o ve al último control desde la pausa' : 'Mantén ↓, o pulsa Intro') + (tactil && !ent.visto ? '' : ' para volver al último control')); } if (C.vel > 6 && !C.air && C.f[0] * C.q2.t[0] + C.f[1] * C.q2.t[1] + C.f[2] * C.q2.t[2] < -.4 && C.v[0] * C.q2.t[0] + C.v[1] * C.q2.t[1] + C.v[2] * C.q2.t[2] < -4) { if ((reves += dt) > .7 && clock - atasco > 3) { atasco = clock; pop('↻ Vas al revés', '#ffc21a', 1800); } } else reves = 0;
    if (C.done) acabaIntento('vuelta');
  } else if (state === 'result') { if (C.vel > .5) { C.done = false; const t = C.t, s = C.sTot; C.sTot = 0; const a = F.autopilot(tr, C); quieto.steer = a.steer; quieto.brake = C.vel > 14 ? .35 : 0; paso(quieto, dt); C.t = t; C.sTot = s; } }
  else if (state === 'menu') { bots = F.autopilot(tr, C, plan); paso(bots, dt); if (C.done || C.parado > 3 || C.t > 150) { C = F.newCar(tr); planta(); } }
}
function avanza(dt) {
  if (paused || !tr) return; if (state === 'obra') avanzaObra(dt); if (state === 'result') { fin.t += dt; if (fin.t > fin.dura) return turno(); }
  if (/run|count|result|menu/.test(state)) { acc += dt; while (acc >= F.DT) { A0.p.copy(A1.p); A0.q.copy(A1.q); tick(F.DT); guarda(A1); acc -= F.DT; } efectos(dt); }
}

// lo que se nota al conducir: humo, chispas, sacudidas, vibración. Una vez por cuadro, no por paso de la física
const nV = new THREE.Vector3(), vV = new THREE.Vector3(), lV = new THREE.Vector3(), pV = new THREE.Vector3(), K = [0, 0, 0, 0]; let vibraT = 0;
function vib(k, ms) { if (state !== 'run') return; vibra(k, ms); if (tactil && k > .3 && clock - vibraT > .12) { vibraT = clock; try { navigator.vibrate?.(Math.min(60, ms * k * .4)); } catch { /* sin vibración */ } } }
function efectos(dt) {
  hitCool -= dt; humoT -= dt; chispaT -= dt; nV.fromArray(C.n); vV.fromArray(C.v);
  if (ev.hit > 2) { cam.sacude(Math.min(1.2, ev.hit / 22)); if (hitCool <= 0) { A.golpe(Math.min(1, ev.hit / 25)); hitCool = .18; vib(Math.min(1, ev.hit / 18), 90 + ev.hit * 6); } fx.chispa(pV.fromArray(F.lateral(C, -ev.lado * 1.05, -.05, 1.8)), nV, vV, Math.min(3, ev.hit / 6)); }
  else if (C.raspa > .8 && C.vel > 15 && chispaT <= 0) { chispaT = .03; fx.chispa(pV.fromArray(F.lateral(C, -C.raspaLado * 1.05, -.1 + Math.random() * .3, Math.random() * 3.6 - 1.8)), nV, vV, .5); vib(.22, 40); }
  if (ev.cae > 4) { const k = Math.min(1, ev.cae / 24); cam.sacude(k * .9); A.cae(k); vib(k, 160); if (k > .3) for (let i = 0; i < 4; i++) fx.golpe(pV.fromArray(F.pieRueda(C, i)), nV, vV, k); } ev.hit = ev.cae = 0;
  if (C.boostT > 0 && !eraTurbo) { A.turbo(); vib(.35, 260); } eraTurbo = C.boostT > 0; soplo = eraTurbo ? 1 : Math.max(0, soplo - dt * 2.2); if (C.marcha !== mar) { if (C.marcha > mar && C.gas > .5) { fuego = 1; A.cambia(); } mar = C.marcha; } fuego = Math.max(0, fuego - dt * 7);
  // cada rueda marca y echa humo solo mientras desliza
  const derr = clamp((C.dr - .15) * 1.2, 0, 1) * clamp(C.vel / 25, 0, 1), arr = C.gas > .6 && C.vel < 9 && state === 'run' ? 1 - C.vel / 9 : 0, blo = C.brake > .1 && C.vel > 8 ? .5 : 0; let mx = 0; for (let i = 0; i < 4; i++) { K[i] = C.toca[i] ? Math.max(C.e.desl[i] ? Math.max(derr * (i < 2 ? .6 : 1), blo, .16) : 0, i > 1 ? arr * .8 : 0) : 0; mx = Math.max(mx, K[i]); } C.chirria = C.air ? 0 : mx * 1.15;
  const hu = humoT <= 0; if (mx > .05) lV.fromArray(C.l); for (let i = 0; i < 4; i++) { const k = K[i]; if (k < .05) { fx.marca(i, pV, nV, lV, 0, 0); continue; } pV.fromArray(F.pieRueda(C, i)); fx.marca(i, pV, nV, lV, k, i < 2 ? .13 : .16); if (hu && k > .22) fx.humo(pV, vV, nV, Math.min(1, k * 1.1)); } if (hu) humoT = 1 / 48;
}

// ---------- dibujo ----------
const NADIE = [], MV = { comp: null, delta: 0, vel: 0, brake: 0, boost: 0, dr: 0 }, DB = { vel: 0, turbo: 0, velo: 0, golpe: 0, t: 0, coche: null };
function pintaCuadro(dt, alfa) {
  if (state === 'editor') { clock += dt; ed.plano.paso(dt, PANEL()); DB.vel = DB.turbo = DB.velo = DB.golpe = 0; DB.coche = null; DB.t = clock; DB.escena = ed.plano.es; return M.dibuja(ed.plano.cam, DB); } DB.escena = null;
  if (!tr) return; clock += dt; velo += clamp(veloA - velo, -dt * 4.2, dt * 4.2); golpeLuz = Math.max(0, golpeLuz - dt * 1.6); const corre = state === 'run' || state === 'menu', aire = state === 'obra';
  P0.lerpVectors(A0.p, A1.p, alfa); Q0.slerpQuaternions(A0.q, A1.q, alfa); car.root.position.copy(P0); car.root.quaternion.copy(Q0);
  if (aire) { if (obra.fase === 'sube' || obra.fase === 'remata') cam.obra(dt, tr, Math.min(obra.s, tr.length - 60), clock); else if (obra.fase === 'paseo') cam.dron(dt, tr, obra.s, clock, { alto: 24, atras: 70 }); else cam.general(dt, caja, clock); cam.lado(abierto() && innerWidth > innerHeight ? .55 : 0); }
  else if (/ready|podio|final/.test(state)) { cam.escaparate(dt, P0, Q0, C, clock); cam.lado(1); }
  else { cam.carrera(dt, P0, Q0, C, tr, soplo); cam.lado(state === 'menu' ? .75 : 0); }
  const vis = !aire && !(cam.modo === 1 && /run|count|result/.test(state)); car.root.visible = vis; car.detalle(/ready|podio|final/.test(state)); U.uNorte.value.fromArray(C.q2.n); if (vis) { MV.comp = C.comp; MV.delta = state === 'ready' ? Math.sin(clock * .8) * .35 : C.delta; MV.vel = corre || state === 'result' ? C.vel : 0; MV.brake = state === 'menu' ? bots.brake : state === 'result' ? .4 : state === 'run' ? (auto ? bots.brake : inp.brake) : 0; MV.boost = Math.max(soplo, fuego * .45); MV.dr = C.dr; car.mueve(MV, dt, clock); }
  const L = state === 'run' ? quienesVan() : NADIE, gi = Math.floor(C.t * 30); let finos = 0; for (let i = 0; i < Math.max(L.length, sombras.length); i++) { const q = L[i], g = q && q[0]; if (!g || gi >= g.length) { if (sombras[i]) sombras[i].root.visible = false; continue; } const x = sombra(i), a = g[gi], b = g[Math.min(g.length - 1, gi + 1)], k = C.t * 30 - gi; x.root.visible = true; x.root.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)); x.root.quaternion.set(a[3], a[4], a[5], a[6]).slerp(tq.set(b[3], b[4], b[5], b[6]), k); const fino = finos < 6 && x.root.position.distanceTo(cam.c.position) < 70; if (fino) finos++; x.pinta(clamp((x.root.position.distanceTo(P0) - 2) / 7, .10, 1), fino); if (x.col !== q[1] || x.num !== q[2]) x.color(x.col = q[1], x.num = q[2]); }
  fx.paso(paused ? 0 : dt, M.h); const sp = C.vel / 91; DB.vel = corre ? Math.max(0, sp - .42) * .95 + soplo * .45 : 0; DB.turbo = corre ? soplo : 0; DB.velo = velo; DB.golpe = golpeLuz * golpeLuz; DB.t = clock; DB.coche = vis ? car.root : null; if (!vis) U.uCocheN.value = 0; M.dibuja(cam.c, DB);
}
// ---------- marcador ----------
const marcadorRecord = () => { $('#meds').style.display = $('#rivalt').style.display = P?.prueba && mapa.casa.t >= 99 ? 'none' : ''; const e = $('#recor'); e.style.display = record && !P?.prueba && P?.m?.lider >= 0 ? '' : 'none'; if (record) e.firstChild.innerHTML = `🏆 ${fmt(record.t)} <small>${esc(record.name)}</small>`; };
const ult = {}, pon = (id, t) => { if (ult[id] !== t) { ult[id] = t; $(id).textContent = t; } }, est = (id, t) => { const k = id + '~'; if (ult[k] !== t) { ult[k] = t; $(id).style.transform = t; } };
function marcadorTurno() { const p = quien(), o = objetivo(); $('#hud').style.setProperty('--jug', claro(p.num)); $('#nom').textContent = p.nombre; $('#mapa div').innerHTML = `<small>${P.prueba ? 'Prueba' : `Mapa ${P.n} de ${P.mapas}`}</small>${esc(mapa.nombre)}`; marcadorRecord(); $('#rivalt div').innerHTML = `<small>A batir</small> ${fmt(o.t)} <small>${esc(o.nombre)}</small>`; const b = jug().best, i = b == null ? 4 : mapa.oro.findIndex(m => b <= m[1]), s = mapa.oro.slice(0, i < 0 ? 4 : i).slice(-2); $('#meds div').textContent = s.length ? s.map(m => m[0] + ' ' + fmt(m[1])).join('  ') : '💎 ¡Todas las medallas!'; tabla(); marcador(1); }
const nivelGas = f => f <= 0 ? '' : f < 10 ? 'low' : f / P.gasolina < .35 ? 'med' : ''; let miBarra = null;
/** Lista de la izquierda: puesto, nombre, mejor vuelta y depósito de cada uno. Si no caben todos, siempre sale quien conduce. */
/** Lo que le saca el primero, como en las carreras. */
const detras = (t, primero) => t == null || t === primero ? '' : `<s>+${(t - primero).toFixed(3)}</s>`;
function tabla() {
  if (P.prueba) { $('#tabla').innerHTML = ''; miBarra = null; return; }
  const o = T.orden(P), primero = P.m.j[o[0]].best, c = P.m.cur, n = innerHeight < 520 || innerHeight > innerWidth ? 4 : 8; let l = o; if (o.length > n) l = o.indexOf(c) < n ? o.slice(0, n) : [...o.slice(0, n - 1), c];
  $('#tabla').innerHTML = l.map(i => { const q = P.jug[i], m = P.m.j[i]; return `<div class="tf${i === c ? ' yo' : ''}${m.fuel <= 0 ? ' no' : ''}"><div><span>${m.best == null ? '·' : o.indexOf(i) + 1}</span><em style="color:${claro(q.num)}">${i === P.m.lider ? '👑 ' : ''}${esc(q.nombre)}</em>${detras(m.best, primero)}<b>${fmt(m.best)}</b></div><u class="${nivelGas(m.fuel)}"><i data-g="${i}" style="transform:scaleX(${(m.fuel / P.gasolina).toFixed(4)})"></i></u></div>`; }).join(''); miBarra = $(`[data-g="${c}"]`);
}
function marcador() {
  if (!P?.m || P.m.cur < 0 || !/run|count|result/.test(state)) return; const j = jug(); pon('#time', fmt(state === 'count' ? 0 : C.t)); pon('#kmh', String(Math.round(C.vel * 3.6))); pon('#mar', state !== 'count' && C.vel > 2 ? C.marcha + 'ª' : 'N'); est('#rpm i', `scaleX(${clamp(state === 'count' ? inp.gas * .6 : C.rpm, .04, 1).toFixed(2)})`);
  if (miBarra) { const t = `scaleX(${(j.fuel / P.gasolina).toFixed(4)})`, c = nivelGas(j.fuel); if (miBarra.k !== t) miBarra.style.transform = miBarra.k = t; if (miBarra.c !== c) miBarra.parentNode.className = miBarra.c = c; }
}
function sonido() {
  if (state === 'run' && !paused) A.engine({ v: C.vel, gas: auto ? bots.gas : inp.gas, marcha: C.marcha, aire: C.air, chirria: C.chirria || 0, raspa: C.raspa, cambio: C.cambio, turbo: C.boostT, rpm: C.rpm }); else if (state === 'count' && !paused) A.engine({ v: 0, gas: inp.gas, marcha: 1, aire: false, chirria: 0, raspa: 0, parado: true }); else A.engine(null);
  AM.state = state === 'editor' ? 'menu' : state; AM.paused = paused; AM.v = state === 'run' ? C.vel : 0; AM.turbo = soplo; AM.on = cfg.music; AM.obra = obra && state === 'obra' ? obra.fase === 'sube' ? obra.s / tr.length : obra.fase === 'busca' ? 0 : 1 : 0; AM.delante = state === 'result' ? !!fin?.x?.lider : ventaja <= 0; A.ambiente(AM);
}
const AM = {}; let last = 0, acc = 0, stop = false, bajo = 0, DG = /[?&]diag/.test(location.search), dg = 0;
function cuadro(t) {
  requestAnimationFrame(cuadro); cuadros++; const cpu0 = performance.now(); if (stop) { last = t; return; } const real = last ? (t - last) / 1000 : 1 / 60; last = t;
  const l = lee(Math.min(.1, real)); inp.steer = ent.steer; inp.gas = ent.gas; inp.brake = ent.brake; inp.digital = ent.digital; for (let i = 0; i < l.length; i++) suceso(l[i]); if (probando) pintaPrueba(Math.min(.1, real)); if (!tr) return;
  const dt = ritmo.suaviza(real); if (cfg.quality === 'auto' && !document.hidden && real < .25) { const d = ritmo.vigila(real, M, state !== 'run'); const co = /run|count/.test(state); if (d === 2) { M.calidad(nivelDe(), co); save('ca.cal', M.nivel); } else if (d && M.nivel + d >= 0 && M.nivel + d <= 3 && (d < 0 || !subio)) { if (d > 0) subio = true; M.escala = 1; M.calidad(M.nivel + d, co); save('ca.cal', M.nivel); } if (!co) M.alDia(); }
  avanza(dt); if (state === 'run' && !paused) { const f = jug().fuel; if (f > 0 && f < 10 && (bajo -= dt) <= 0) { A.beep(990, .08, 'square', .10); bajo = Math.max(.25, f / 10); } } sonido(); marcador(); pintaCuadro(paused ? 0 : dt, paused ? 1 : acc / F.DT);
  cpu = performance.now() - cpu0; if (DG && (dg += real) > .5) { dg = 0; $('#diag').textContent = `${ritmo.fps.toFixed(0)} fps · refresco ${(1 / ritmo.T).toFixed(0)} Hz · gráfica ${M.gpu ? M.gpu.toFixed(1) + ' ms' : 'sin medir'} · procesador ${cpu.toFixed(1)} ms\ncalidad ${M.nivel} · nitidez ${M.escala.toFixed(2)} · ${M.w}×${M.h}\n${M.r.info.render.calls} dibujos · ${(M.r.info.render.triangles / 1000).toFixed(0)}k triángulos\n${gpuNombre.slice(0, 70)}`; }
}
let subio = false, cuadros = 0, cpu = 0;
async function arranca() { ponCalidad(); const m = await carga(cfg.modo === 'azar' ? 'f' + Math.floor(Math.random() * CIRCUITOS.length) : elegido().clave); await monta(m); veloA = 0; menu(); recibe(); requestAnimationFrame(cuadro); }

// ganchos de prueba
window.__ca = {
  get quienes() { return quienesVan().map(x => x[2]); },
  get state() { return state; }, get P() { return P; }, get car() { return C; }, get tr() { return tr; }, get mapa() { return mapa; }, get record() { return record; }, get nivel() { return M.nivel; }, get obra() { return obra; }, get fin() { return fin; }, get reinicios() { return salidas; }, get cuadros() { return cuadros; }, get cpu() { return cpu; }, get paused() { return paused; }, get ed() { return ed; }, get sombras() { return sombras.filter(x => x.root.visible).length; }, AR, action, suceso, cfg, inp, ent, scene: M.es, cam, renderer: M.r, M, U, A, ritmo, menu,
  stop(v = true) { stop = v; }, auto(v) { auto = v; }, quality(q) { cfg.quality = q; ponCalidad(); }, manda(o) { Object.assign(inp, o); }, prisa(v = true) { prisa = v; },
  async mapaFijo(i) { flujo++; const m = await fijo(i); await monta(m); if (state === 'menu') demo(); return m.nombre; }, async azar(tema, s) { await construye(tema, s); return mapa.nombre; },
  dibuja: () => pintaCuadro(1 / 60, 1), run(sec, dib = true) { const n = Math.max(1, Math.round(sec * 60)); for (let i = 0; i < n; i++) { A.reg.t += 1 / 60; avanza(1 / 60); sonido(); if (n - i < 150) { const r = M.dibuja; M.dibuja = () => { }; pintaCuadro(1 / 60, 1); M.dibuja = r; } } marcador(1); if (dib) pintaCuadro(1 / 60, 1); },
};
arranca().catch(e => { const s = $('#over .sub'); if (s) s.textContent = 'El juego no ha podido arrancar (' + (e?.message || 'error') + '). Recarga la página.'; throw e; });
void HALF;
