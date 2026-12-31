import * as THREE from 'three';
import { buildTrack, LAYOUT, HALF } from './track.js';
import * as F from './phys.js';
import { curva, cruceta } from './fuerzas.js';
import { TEMAS, trazada, medallas, PIEZA, nombreAzar } from './mapas.js';
import { PEDIBLES, desmonta, compila, LIMITE } from './piezas.js';
import * as AR from './archivo.js';
import { Editor } from './editor.js';
import { mapaNuevo, tiempoCasa } from './taller.js';
import CIRCUITOS from './circuitos.json';
import { COPAS, claves } from './copas.js';
import { mini } from './mini.js';
import './ideas.js';
import { barras, muestras, parrilla, trofeo, guia, plano, esfera, aguja, fotos, foto, mando } from './vistas.js';
import * as T from './turnos.js';
import { COLORES, pinta, claro, tinta, equipo, ficha, cambiaColor, cambiaNumero, renombra, conocidos, LETRAS, estilo, DISENOS, LLANTAS } from './pilotos.js';
import { Mundo } from './mundo.js';
import { TEMAS as AMB } from './temas.js';
import { U } from './pintura.js';
import { traeCiudad } from './ciudad.js';
import { hazFirme, TRAQUETEO } from './calle3d.js';
import { Camara, cajaDe } from './camara.js';
import { Ritmo } from './ritmo.js';
import { makeCar } from './car.js';
import { siluetaGeo } from './coche-ligero.js';
import { Rivales } from './rivales.js';
import { Repeticion } from './repeticion.js';
import { sinred, renueva } from './sinred.js';
import { makeFx } from './fx.js';
import qrcode from './qr.js';
import { tele, salaNueva } from './enlace.js';
import { ent, remoto, pideSensor, lee, pon as finge, tacto, tactil, vibra, esPS, esXbox } from './entrada.js';
import * as A from './audio.js';

const $ = s => document.querySelector(s), clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k;
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const fmt = t => t == null ? '--.---' : t.toFixed(3), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), dif = d => (Math.abs(d) < .0005 ? '±' : d < 0 ? '−' : '+') + Math.abs(d).toFixed(3);
const cfg = Object.assign({ names: ['Jugador 1', 'Jugador 2'], fuel: 120, maps: 3, modo: 'azar', tema: 'todos', circ: 0, quality: 'auto', music: true, sombra: 'todos', sv: 0, giro: 'maxima', pil: {}, vm: 2, ve: 2, borde: 0, fps: 0, pide: {}, resto: 'sorpresa', ritmo: 'sorpresa', mapita: 0, copa: 0, fav: [], sel: [], elim: 0, dedo: 0 }, load('ca.cfg', {}));
// el volante: [nombre, recorrido de la palanca con el que ya va a tope, lo deprisa que cierra la cruceta al mantenerla, lo blanda que es la palanca cerca del centro,
// lo que gira un toque de cruceta]. El coche da lo mismo con todos: a fondo, o manteniendo la cruceta, todos llegan al giro máximo
const GIRO = { muybaja: ['Muy baja', 1, 1.2, 2, .65], baja: ['Baja', 1, 2.2, 1.45, .9], normal: ['Normal', .87, 3.7, 1, 1.15], alta: ['Alta', .6, 6, 1, 1.15], maxima: ['Máxima', .45, 9, 1, 1.15] }; let suave = 1, toca = 1.15, subeCruz = 9, cruz = 0, cruzD = 0;
/** Lo que se pide al volante. Con la palanca, `curva`. Con cruceta o teclas, un toque gira como el coche de referencia y, si se mantiene, va cerrando más. */
function volante(dt) { const v = C ? C.vel : 0, d = ent.digital ? Math.sign(ent.steer) : 0; cruz = d && d === cruzD ? cruz + dt : 0; cruzD = d; return d ? d * cruceta(v, cruz, subeCruz, toca) : curva(Math.sign(ent.steer) * Math.abs(ent.steer) ** suave, v); }
if (!(cfg.sv >= 2)) cfg.sombra = 'todos'; // quien ya había jugado también estrena las sombras de todos
if (!(cfg.sv >= 3)) cfg.giro = 'maxima'; // y el giro más vivo
if (cfg.modo === 'fijos') { cfg.modo = 'copas'; cfg.copa = Math.max(0, COPAS.findIndex(q => q.c.includes(cfg.circ))); } // «Los 12» son ahora las copas
if (cfg.modo === 'mios') { cfg.modo = 'elegir'; cfg.sel = AR.mapas().filter(m => m.como !== 'azar').map(m => 'm' + m.id); } // y «Los míos», una lista que se elige
if (!Array.isArray(cfg.fav)) cfg.fav = []; if (!Array.isArray(cfg.sel)) cfg.sel = []; if (!COPAS[cfg.copa]) cfg.copa = 0;
cfg.sv = 4; if (!GIRO[cfg.giro]) cfg.giro = 'maxima'; ent.tope = GIRO[cfg.giro][1]; const giroDe = n => GIRO[cfg.pil[n]?.giro] ? cfg.pil[n].giro : cfg.giro;
if (!Array.isArray(cfg.names) || !cfg.names.length) cfg.names = ['Jugador 1', 'Jugador 2']; if (!cfg.pide || typeof cfg.pide !== 'object') cfg.pide = {}; if (!cfg.pil || typeof cfg.pil !== 'object') cfg.pil = {}; const guardaCfg = () => save('ca.cfg', cfg);
const VER = (document.querySelector('script[src*="juego."]')?.getAttribute('src').match(/juego\.([0-9a-f]{8})\.js/) || [])[1] || '';

// volumen y margen de la pantalla
const NIVELES = ['No', 'Bajo', 'Medio', 'Alto'], volumen = () => { A.musica(cfg.music); A.volumen([0, .45, 1, 1.5][cfg.vm] ?? 1, [0, .45, 1, 1.5][cfg.ve] ?? 1); }, margenes = () => { document.documentElement.style.setProperty('--mx', [0, 1.8, 3.6][cfg.borde] + 'vw'); document.documentElement.style.setProperty('--my', [0, 1.8, 3.6][cfg.borde] + 'vh'); };
if (!(cfg.vm >= 1 && cfg.vm <= 3)) cfg.vm = 2; if (!(cfg.ve >= 0 && cfg.ve <= 3)) cfg.ve = 2; if (!(cfg.borde >= 0 && cfg.borde <= 2)) cfg.borde = 0; volumen(); margenes();

// ---------- gráficos ----------
const M = new Mundo($('#c'), siluetaGeo()), cam = new Camara(), ritmo = new Ritmo(), car = makeCar(), fx = makeFx(M.es), riv = new Rivales(M.es), rep = new Repeticion(); M.es.add(car.root);
const NIVEL = { ultra: 3, alta: 2, media: 1, baja: 0 };
const gpuNombre = (() => { try { const e = M.gl.getExtension('WEBGL_debug_renderer_info'); return String(M.gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : M.gl.RENDERER)); } catch { return ''; } })();
const nivelDe = () => /swiftshader|llvmpipe|basic render/i.test(gpuNombre) ? 0 : tactil ? (/Adreno.* [3-5]\d\d|Mali-[T4]|Mali-G[35]|PowerVR/i.test(gpuNombre) ? 1 : 2) : /RTX|GTX|Radeon RX|Radeon Pro|Apple M|Intel.*Arc/i.test(gpuNombre) ? 3 : /Intel.*(U?HD) Graphics/i.test(gpuNombre) ? 1 : 2;
function ponCalidad() { const n = cfg.quality === 'auto' ? load('ca.cal', nivelDe()) : NIVEL[cfg.quality] ?? 2; M.escala = 1; ritmo.techo = 1; M.calidad(n); ajusta(); }
function ajusta() { M.tam(); cam.aspecto(innerWidth / innerHeight); }
addEventListener('resize', () => { ajusta(); pintaGuia(); pintaCuadro(0, 1); });

// ---------- estado ----------
let state = 'carga', P = null, mapa = null, tr = null, C = null, plan = null, caja = null, countT = 0, rec = [], recT = 0, cpN = 0, cps = [], ultCp = null, paused = false, flujo = 0, obra = null, fin = null, salidas = 0, record = null, clock = 0, velo = 1, veloA = 0, golpeLuz = 0;
const A0 = { p: new THREE.Vector3(), q: new THREE.Quaternion() }, A1 = { p: new THREE.Vector3(), q: new THREE.Quaternion() }, P0 = new THREE.Vector3(), Q0 = new THREE.Quaternion(), tq = new THREE.Quaternion(), inp = { steer: 0, gas: 0, brake: 0, digital: true };
const guarda = o => { o.p.fromArray(C.p); o.q.fromArray(C.q); }, planta = () => { guarda(A1); guarda(A0); cam.snap = true; fx.limpia(); soplo = 0; };
const jug = () => P.m.j[P.m.cur], quien = () => P.jug[P.m.cur], respira = () => new Promise(r => setTimeout(r, 0));

/** Mapa fijo con su tiempo de la casa. */
async function fijo(i) { const c = CIRCUITOS[i % CIRCUITOS.length], m = { ...c, clave: 'f' + i % CIRCUITOS.length, fijo: i % CIRCUITOS.length, layout: c.layout || LAYOUT, y0: c.y0 || 14 }; m.casa = await tiempoCasa(m.layout, m.y0); return m; }
/** Los circuitos de una lista: 'fijos' (los de las copas) o 'mios' (los guardados en este navegador). */
const FIJOS = CIRCUITOS.map((c, i) => ({ clave: 'f' + i, nombre: c.nombre, tema: c.tema, como: 'fijo', m: { layout: c.layout || LAYOUT, y0: c.y0 || 14, ritmo: c.ritmo } })), lista = modo => modo === 'mios' ? AR.mapas().map(m => ({ clave: 'm' + m.id, nombre: m.nombre, tema: m.tema, como: m.como, m })) : FIJOS;
const deClave = k => k[0] === 'f' ? FIJOS[+k.slice(1)] : lista('mios').find(c => c.clave === k);
async function carga(clave) { if (clave?.[0] === 'm') { const m = AR.mapa(clave.slice(1)); if (m) { if (m.casa.v !== 3 && !m.casa.humano) { /* su tiempo era de un coche que corría menos */ const c = await tiempoCasa(m.layout, m.y0); if (c.t < 99 && !c.caidas) { m.casa = { ...c, ghost: null }; AR.guardaMapa(m, m.como); } } return { ...m, clave }; } } return fijo(+clave?.slice(1) || 0); }
/** Monta un mapa en el mundo. Hasta que está listo se sigue viendo el anterior. */
async function monta(m) {
  if (m.tema === 'ciudad' && !await traeCiudad()) { pop('No se ha podido descargar la ciudad', '#ff6b5e', 3000, 'Mira la conexión y prueba otra vez'); return false; }
  const t = buildTrack(m.layout, m.y0); if (!await M.pon(t, m.tema, m.semilla || 1, respira)) return false; tr = t; firme = tr.calle ? hazFirme() : null; tr.suelo = M.mapa.terr.alto; tr.agua = AMB[m.tema].agua; mapa = m; caja = cajaDe(tr); const l = trazada(tr, 3), c = m.casa || {}; plan = F.planea(tr, s => l(s) * (c.f ?? .5), c.k ?? .96); fx.tema(AMB[m.tema]); C = F.newCar(tr); planta();
  m.oro = medallas(m.casa.t); m.firma = AR.firma(m.layout); record = AR.leeRecord(m.firma); riv.prepara(Math.min(15, cfg.names.length - 1)); await riv.calienta(() => M.calienta(cam.c)); await M.calienta(cam.c); return true;
}
/** El tiempo a batir: el del líder; si aún no ha corrido nadie, el récord del circuito; si no hay, el de la casa. */
function objetivo() { if (P?.m?.lider >= 0) { const j = P.jug[P.m.lider]; return { t: P.m.j[P.m.lider].best, nombre: j.nombre, cp: P.m.j[P.m.lider].cp }; } if (record) return { t: record.t, nombre: '🏆 ' + record.name, cp: record.cp }; return mapa.casa.t < 99 ? { t: mapa.casa.t, nombre: 'la casa', cp: mapa.casa.cp } : { t: null, nombre: 'nadie', cp: null }; }
/** Contra quién se corre ahora: el que va justo delante (al ganarle se suelta el mando). Si no hay nadie delante, el tiempo a batir. */
function contra() { const i = P?.m && !P.prueba ? T.presa(P, P.m.cur) : -1; if (i < 0) return objetivo(); const j = P.m.j[i]; return { t: j.best, nombre: P.jug[i].nombre, cp: j.cp, i }; }
/** Los rivales que se ven al correr: la última vuelta de cada uno (o solo la del primero) y, si se pide, la del récord histórico. La tuya, nunca. Se decide al salir. */
let VES = []; function quienesVan() {
  const m = P?.m, q = cfg.sombra, L = [], va = (i, g) => g && i !== m.cur && L.push({ g, pint: pinta(P.jug[i]), color: claro(P.jug[i]), num: P.jug[i].num, nombre: P.jug[i].nombre, ...estilo(cfg, P.jug[i].nombre) }); if (!m || P.prueba) return L;
  if (q === 'todos') m.j.forEach((j, i) => va(i, j.ghost || i === m.lider && m.ghost)); else { if (m.lider >= 0 && /lider|dos/.test(q)) va(m.lider, m.ghost); if (record?.ghost && /record|dos/.test(q) && !(L.length && record.t === m.j[m.lider].best)) L.push({ g: record.ghost, pint: '#d89a10', color: '#ffd35a', num: 0, nombre: '🏆 ' + record.name }); } return L;
}

// ---------- paneles ----------
let quieto1 = false, lucir = false, guias = null, conClas = false, conPrem = false, foco = 0, conFoco = false, atras = null, probando = false; const navs = () => [...document.querySelectorAll('#over .nav')];
function panel(html, clase = '', vuelve = null) {
  const o = $('#over'); o.className = clase; o.innerHTML = html ? `<div class="card${quieto1 ? '' : ' entra'}">${html}</div>` : ''; guias = null; if (lucir && !/id="pnt"|class="pils"|class="tecl"/.test(html)) { lucir = false; if (state === 'menu') demo(); } o.style.display = html ? 'flex' : 'none'; atras = vuelve; probando = false; repinta = lr = null; tactilVisible(); $('#hud').classList.toggle('tras', !!html); conClas = html.includes('id="clas"'); conPrem = html.includes('id="prem"');
  const l = navs(), b = l.findIndex(e => e.classList.contains('big')); foco = Math.max(0, b); marca(); pintaGuia();
}
/** La tira de abajo con lo que hace cada botón del mando en la pantalla que se ve. */
function pintaGuia(L) {
  if (L) guias = L; const g = $('#guia'), ver = ent.visto && !tactil && abierto() && state !== 'editor' && !probando; g.style.display = ver ? 'flex' : 'none'; const R = document.documentElement; R.classList.toggle('guia', ver); if (!ver) return;
  const e = navs()[foco], q = [['ok', e?.dataset.f ? 'Cambiar' : 'Elegir'], ...(navs().some(x => x.dataset.f) ? [['dd', 'Cambiar']] : []), ...(atras ? [['no', paused ? 'Seguir' : 'Volver']] : []), ...(guias || [])], h = guia(q[0][1] === 'Cambiar' ? q.slice(1) : q, esXbox()); if (g.k !== h) g.innerHTML = g.k = h;
  R.style.setProperty('--gh', Math.ceil(innerHeight - g.getBoundingClientRect().top + 10) + 'px'); // lo que ocupa la tira: nada puede quedar debajo
}
const abierto = () => $('#over').style.display === 'flex', tactilVisible = () => { $('#touch').style.display = tactil && !abierto() && /run|count|result/.test(state) ? 'block' : 'none'; };
function marca() { const l = navs(); if (!l.length) return; foco = (foco + l.length) % l.length; l.forEach((e, i) => e.classList.toggle('foc', conFoco && i === foco)); pintaGuia(); if (conFoco) l[foco].scrollIntoView({ block: 'nearest' }); }
const bot = (a, t, big) => `<button class="nav${big ? ' big' : ''}" data-a="${a}"><span>${t}</span></button>`, tecla = (ps, tec) => ent.visto ? ps + ' ' : tactil ? '' : '';
const hud = on => { $('#hud').style.display = on ? 'block' : 'none'; tactilVisible(); };
const CAL = [['auto', 'Auto'], ['ultra', 'Ultra'], ['alta', 'Altos'], ['media', 'Medios'], ['baja', 'Ligeros']], SINFIN = 9999, GAS = [60, 90, 120, 180, 300, SINFIN], SITIOS = ['todos', ...TEMAS];
const gira = (L, x, d) => L[(Math.max(0, L.indexOf(x)) + d + L.length) % L.length], minutos = s => s === SINFIN ? 'Sin límite' : s < 60 ? s + ' s' : (s / 60).toString().replace('.', ',') + ' min';
const pedidas = () => Object.values(cfg.pide).reduce((n, x) => n + Math.max(0, x), 0), largoPedido = p => 420 + Object.entries(p).reduce((n, [k, x]) => n + Math.max(0, x) * (PEDIBLES[k] + 100), 0), segundos = () => Math.round(Math.max(1950, largoPedido(cfg.pide)) / 80);
const resumen = () => { const n = pedidas(); return n ? n + (n === 1 ? ' elegida' : ' elegidas') : Object.values(cfg.pide).some(x => x < 0) || cfg.resto === 'curvas' ? 'A medida' : 'Sorpresa'; };
const SOMBRA = [['todos', 'Todos los coches'], ['lider', 'Quien va primero'], ['record', 'Récord histórico'], ['dos', 'Las dos'], ['no', 'Ninguna']], MODOS = { azar: 'Al azar 🎲', copas: 'Copas 🏆', elegir: 'Los que elijas ⭐' }, suma = (n, d, l) => ((n + d) % l + l) % l;
// cada fila: rótulo, valor, qué hace al cambiarla y, si cambia lo que hay alrededor, cómo se vuelve a pintar el panel
const OPC = {
  jug: ['Jugadores', () => cfg.names.length, d => { const n = clamp(cfg.names.length + d, 1, 16); while (cfg.names.length < n) cfg.names.push('Jugador ' + (cfg.names.length + 1)); cfg.names.length = n; }],
  maps: ['Mapas', () => cfg.maps, d => { cfg.maps = clamp(cfg.maps + d, 1, 12); }],
  modo: ['Tipo de mapas', () => MODOS[cfg.modo] || 'Todos', d => { cfg.modo = gira(Object.keys(MODOS), cfg.modo, d); previa(); }, () => pintaMenu()],
  sitio: ['Paisaje', () => cfg.tema === 'todos' ? 'Todos' : AMB[cfg.tema].nombre, d => { cfg.tema = gira(SITIOS, cfg.tema, d); }],
  elim: ['Reglas', () => cfg.elim ? 'Eliminación ❌' : 'Puntos 🏆', () => { cfg.elim = cfg.elim ? 0 : 1; }, () => pintaMenu()],
  dedo: ['Volante', () => cfg.dedo ? 'Con el dedo' : 'Girando el móvil', () => { cfg.dedo = cfg.dedo ? 0 : 1; ent.dedo = cfg.dedo; pideSensor(); }],
  fuel: ['Gasolina', () => minutos(cfg.fuel), d => { cfg.fuel = GAS[clamp(Math.max(0, GAS.indexOf(cfg.fuel)) + d, 0, GAS.length - 1)]; }],
  cal: ['Gráficos', () => CAL.find(c => c[0] === cfg.quality)?.[1] || 'Auto', d => { cfg.quality = gira(CAL.map(c => c[0]), cfg.quality, d); ponCalidad(); }],
  // en plena partida cambia solo el de quien conduce; en Opciones, el de todos
  giro: [() => enCurso() ? 'Giro de ' + quien().nombre : 'Giro', () => GIRO[giroDe(enCurso() ? quien().nombre : '')][0], d => { const t = Object.keys(GIRO); if (enCurso()) { const n = quien().nombre; ficha(cfg, n).giro = gira(t, giroDe(n), d); } else { cfg.giro = gira(t, cfg.giro, d); for (const k in cfg.pil) delete cfg.pil[k].giro; } ajustaPiloto(); }],
  // ficha de un piloto
  pq: ['Quién', () => equipo(cfg)[pil].nombre, d => { const yo = equipo(cfg)[pil].nombre, L = [yo, ...conocidos(cfg)]; if (L.length > 1) renombra(cfg, pil, L[(d + L.length) % L.length]); luce(); }, () => piloto(pil)],
  pc: ['Color', () => COLORES[equipo(cfg)[pil].c][0], d => { cambiaColor(cfg, pil, d); luce(); }], pn: ['Número', () => equipo(cfg)[pil].num, d => { cambiaNumero(cfg, pil, d); luce(); }],
  pd: ['Diseño', () => DISENOS[estilo(cfg, equipo(cfg)[pil].nombre).d], d => { const q = ficha(cfg, equipo(cfg)[pil].nombre); q.d = ((q.d || 0) + d + DISENOS.length) % DISENOS.length; luce(); }],
  pl: ['Llantas', () => LLANTAS[estilo(cfg, equipo(cfg)[pil].nombre).ll], d => { const q = ficha(cfg, equipo(cfg)[pil].nombre); q.ll = ((q.ll || 0) + d + LLANTAS.length) % LLANTAS.length; luce(); }],
  pg: ['Giro', () => GIRO[giroDe(equipo(cfg)[pil].nombre)][0], d => { const n = equipo(cfg)[pil].nombre; ficha(cfg, n).giro = gira(Object.keys(GIRO), giroDe(n), d); }], pk: ['Cámara', () => cfg.pil[equipo(cfg)[pil].nombre]?.cam ? 'En el capó' : 'Detrás', () => { const q = ficha(cfg, equipo(cfg)[pil].nombre); q.cam = q.cam ? 0 : 1; }],
  sombra: ['Sombra', () => SOMBRA.find(c => c[0] === cfg.sombra)?.[1] || SOMBRA[0][1], d => { cfg.sombra = gira(SOMBRA.map(c => c[0]), cfg.sombra, d); VES = quienesVan(); }],
  musica: ['Música', () => cfg.music ? NIVELES[cfg.vm] : 'No', d => { const n = suma(cfg.music ? cfg.vm : 0, d, 4); cfg.music = n > 0; if (n) cfg.vm = n; volumen(); }], efectos: ['Efectos', () => NIVELES[cfg.ve], d => { cfg.ve = suma(cfg.ve, d, 4); volumen(); A.elige(); }],
  borde: ['Margen', () => ['Sin margen', 'Un poco', 'Más'][cfg.borde], d => { cfg.borde = suma(cfg.borde, d, 3); margenes(); }], fps: ['Fluidez', () => cfg.fps ? 'Sí' : 'No', () => { cfg.fps = cfg.fps ? 0 : 1; }],
  plano: ['Plano al correr', () => cfg.mapita ? 'Sí' : 'No', () => { cfg.mapita = cfg.mapita ? 0 : 1; }],
  ritmo: ['Ritmo', () => RITMOS[cfg.ritmo] || 'Sorpresa', d => { cfg.ritmo = gira(Object.keys(RITMOS), cfg.ritmo, d); }],
  resto: ['Lo demás', () => cfg.resto === 'curvas' ? 'Solo curvas' : 'Sorpresa', () => { cfg.resto = cfg.resto === 'curvas' ? 'sorpresa' : 'curvas'; }],
  // editor
  ez: ['Pieza', () => '', d => ed.elige(d), () => pintaEditor()], et: ['Tipo', () => '', d => ed.tipo(d), () => pintaEditor()],
  etema: ['Paisaje', () => AMB[ed.m.tema].nombre, d => { ed.m.tema = gira(TEMAS, ed.m.tema, d); ed.guardado = false; }], enom: ['Otro nombre', () => '🎲', () => { ed.m.nombre = nombreAzar(ed.m.tema); ed.guardado = false; const e = $('#enom'); if (e) e.value = ed.m.nombre; }],
};
/** El circuito que se ve detrás del menú: el primero que se va a correr. */
function elegido() { return cfg.modo === 'copas' ? deClave(claves(COPAS[cfg.copa])[0]) : cfg.modo === 'elegir' ? deClave(seleccion()[0] || 'f0') : FIJOS[cfg.circ % FIJOS.length]; }
/** Los circuitos marcados para correr, en su orden, sin los que ya no existan. */
function seleccion() { const M = cfg.sel.some(k => k[0] === 'm') ? new Set(lista('mios').map(c => c.clave)) : null; return cfg.sel.filter(k => k[0] === 'f' ? FIJOS[+k.slice(1)] : M?.has(k)); }
// lo que se enseña dibujado en vez de escrito
const DIBUJO = {
  jug: () => `${parrilla(equipo(cfg), pinta, tinta)}<em>${cfg.names.length}</em>`,
  fuel: () => `${barras(cfg.fuel === SINFIN ? 5 : GAS.indexOf(cfg.fuel) + 1, 5)}<em>${minutos(cfg.fuel)}</em>`,
  sitio: () => `${muestras(SITIOS.map(t => ['', t === 'todos' ? 'todo5' : foto('', t)]), Math.max(0, SITIOS.indexOf(cfg.tema)))}<em>${cfg.tema === 'todos' ? 'Todos' : AMB[cfg.tema].nombre}</em>`,
  pc: () => { const c = equipo(cfg)[pil].c; return `${muestras(COLORES.map(q => ['background:' + q[1]]), c)}<em class="oculto">${COLORES[c][0]}</em>`; },
  musica: () => `${barras(cfg.music ? cfg.vm : 0, 3)}<em>${cfg.music ? NIVELES[cfg.vm] : 'No'}</em>`, efectos: () => `${barras(cfg.ve, 3)}<em>${NIVELES[cfg.ve]}</em>`,
}, valor = (k, o) => DIBUJO[k] ? DIBUJO[k]() : esc(o[1]()), INDICE = { sitio: () => Math.max(0, SITIOS.indexOf(cfg.tema)), pc: () => equipo(cfg)[pil].c, modo: () => Object.keys(MODOS).indexOf(cfg.modo) };
/** Los tres modos de juego, como tres carteles. Se cambia con ◀ ▶ o tocando uno. */
const modos = () => `<div class="nav fila modos" data-f="modo"><span>Tipo de mapas</span>${[['azar', '🎲', 'Al azar', 'Circuitos nuevos'], ['copas', '🏆', 'Copas', 'Cinco carreras'], ['elegir', '⭐', 'Los que elijas', 'Tu lista']].map(([k, i, n, t], j) => `<button tabindex="-1" data-v="${j}"${cfg.modo === k ? ' class="si"' : ''}><u class="${foto('', ['desierto', 'valle', 'noche'][j])}"></u><i>${i}</i><b>${n}</b><small>${t}</small></button>`).join('')}</div>`;
const VECES = x => x > 0 ? String(x) : x < 0 ? 'Ninguna' : 'Da igual';
function opcion(k) {
  if (k.startsWith('p:')) { const z = k.slice(2); return [PIEZA[z], () => VECES(cfg.pide[z] || 0), d => { const n = clamp((cfg.pide[z] || 0) + d, -1, 3), q = { ...cfg.pide, [z]: n }; if (d > 0 && largoPedido(q) > 5400) return pop('No cabe más', '#ffc21a', 1500, 'La vuelta pasaría de un minuto'); if (n) cfg.pide[z] = n; else delete cfg.pide[z]; const e = $('#dura'); if (e) e.textContent = dura(); }]; }
  if (k.startsWith('ea:')) return ['', () => '', d => ed.ajusta(k.slice(3), d), () => pintaEditor()]; return OPC[k];
}
const dura = () => `Vuelta de unos ${segundos()} s.`;
const rotuloDe = o => typeof o[0] === 'function' ? o[0]() : o[0], filaDe = (k, r, v) => `<div class="nav fila" data-f="${k}"><span>${r}</span><button data-d="-1" tabindex="-1">◀</button><b>${esc(v)}</b><button data-d="1" tabindex="-1">▶</button></div>`, fila = k => { const o = opcion(k); return DIBUJO[k] ? `<div class="nav fila dib" data-f="${k}"><span>${rotuloDe(o)}</span><button data-d="-1" tabindex="-1">◀</button><b>${valor(k, o)}</b><button data-d="1" tabindex="-1">▶</button></div>` : filaDe(k, rotuloDe(o), o[1]()); }, abre = (a, t, v) => `<button class="nav fila" data-a="${a}"><span>${t}</span><b>${esc(v)}</b></button>`;
/** Vuelve a pintar un panel sin perder el sitio en el que se estaba. */
function mismo(f) { quieto1 = true; try { repite1(f); } finally { quieto1 = false; } }
function repite1(f) { const n = x => x?.dataset.k || x?.dataset.f || x?.dataset.a, e = navs()[foco], k = n(e), y = $('#over .card')?.scrollTop || 0, t = e?.dataset.k ? e.getBoundingClientRect().top : null; f(); const l = navs(), i = l.findIndex(x => n(x) === k), c = $('#over .card'); if (i >= 0) foco = i; if (c) { c.scrollTop = y; if (t !== null && i >= 0) c.scrollTop += l[i].getBoundingClientRect().top - t; } marca(); }
function cambia(k, d) { const q = opcion(k); q[2](d); guardaCfg(); A.pasa(); if (q[3]) return mismo(q[3]); for (const e of document.querySelectorAll('#over [data-f]')) { const o = opcion(e.dataset.f); e.firstChild.textContent = rotuloDe(o); e.querySelector('b').innerHTML = valor(e.dataset.f, o); } pintaGuia(); }
let tPrevia = 0; // en el menú se ve el circuito elegido
function previa() { clearTimeout(tPrevia); if (cfg.modo === 'azar') return; tPrevia = setTimeout(async () => { const n = flujo, c = elegido().clave; if (state !== 'menu' || mapa?.clave === c) return; const m = await carga(c); if (n === flujo && state === 'menu' && await monta(m)) demo(); }, 450); }

const guardada = () => { const g = load('ca.partida', null); return g && g.v === 1 && (g.sin || !AR.conRosca(g.mapa?.layout || [])) && g.fis === F.P.ver && Date.now() - g.cuando < 12 * 36e5 && g.P?.m && !g.P.m.cerrado ? g : null; };
function menu() {
  flujo++; state = 'menu'; P = null; hud(false); obraVer(false); paused = false; fin = null; U.uObra.value = 1e9; U.uSombraK.value = 1; const g = guardada(); demo();
  pintaMenu();
}
function pintaMenu() {
  const g = guardada(), q = COPAS[cfg.copa], S = cfg.modo === 'elegir' ? seleccion() : [], ico = (a, i, t) => `<button class="nav ico" data-a="${a}"><i>${i}</i><span>${t}</span></button>`, tira = L => `<p class="tira">${L.slice(0, 6).map(k => { const c = deClave(k); return `<span class="${foto(k, c.tema)} t-${c.tema}">${mini(AR.firma(c.m.layout), c.m.layout, c.m.y0)}</span>`; }).join('')}</p>`;
  const lista1 = cfg.modo === 'copas' ? `<button class="nav fila rica" data-a="copas"><span>Copa</span><b>${q.icono} ${q.nombre.slice(5)} ›</b>${tira(claves(q))}</button>` : cfg.modo === 'elegir' ? `<button class="nav fila rica" data-a="elegir"><span>Circuitos</span><b>${S.length ? `${S.length} ${S.length === 1 ? 'elegido' : 'elegidos'} ›` : 'Elegir ›'}</b>${S.length ? tira(S) : ''}</button>` : `${cfg.elim && cfg.names.length > 1 ? '' : fila('maps')}${fila('sitio')}${abre('piezas', 'Piezas y ritmo', (cfg.ritmo !== 'sorpresa' ? RITMOS[cfg.ritmo] + ' · ' : '') + resumen() + ' ›')}`;
  panel(`<div><h1>SCHANZER<b> GP</b></h1><p class="sub" id="turn">📱↻ Gira el móvil para jugar en horizontal</p>
  ${bot('start', '▶ CORRER', 1)}${g ? bot('sigue', `↩ Seguir la partida (mapa ${g.P.n}${g.P.elim ? '' : ` de ${g.P.mapas}`})`) : ''}</div><div>${fila('elim')}${modos()}${lista1}${fila('jug')}${fila('fuel')}</div>
  <div class="pieme"><div class="icos">${ico('nombres', '👥', 'Pilotos')}${ico('circuitos', '🏆', 'Récords')}${ico('crear', '🛠', 'Crear mapa')}${ico('ayuda', '🎮', 'Reglas')}${tactil ? '' : ico('mandomovil', '📱', 'Mando móvil')}${ico('opciones', '⚙️', 'Opciones')}</div>
  <p class="mini">${VER ? 'versión ' + VER : ''}${sinred.lista ? ' · 📴 listo para jugar sin conexión' : ''}${ent.sin ? ' · Aquí dentro el navegador no deja usar el mando; en la página web sí.' : ''}</p></div>`, 'ini');
}
sinred.cambia = () => { if (state === 'menu' && $('.ini .card')) mismo(pintaMenu); };
// ---------- el teléfono como mando ----------
// La sala se guarda, así recargar la tele no echa a los teléfonos. Solo se conecta a quien lo ha usado alguna vez.
let enlace = null, abriendo = null, dicho = '';
function sala() { let s = load('ca.sala', null); if (!s?.id || !s.k) { s = salaNueva(); save('ca.sala', s); } return s; }
const enWeb = () => /^https?:$/.test(location.protocol) && !/claude|anthropic/.test(location.hostname) || !!window.__MQTT;
function conecta() { return abriendo ||= tele(sala(), (m, q) => remoto(m, q), () => { estadoMandos(); dicho = ''; }).then(e => { enlace = e; save('ca.mandomovil', 1); estadoMandos(); return e; }).catch(() => { abriendo = null; }); }
function textoEnlace() { return !enlace?.enRed ? '📡 Conectando…' : !enlace.moviles ? 'Esperando al teléfono…' : `✅ ${enlace.moviles === 1 ? 'Un teléfono conectado' : enlace.moviles + ' teléfonos conectados'}${enlace.directos ? ' · conexión directa' : ' · por internet, con algo de retraso'}`; }
function estadoMandos() { const e = $('#enlace'); if (e) e.textContent = textoEnlace(); }
function mandomovil() {
  if (!enWeb()) return panel(`<h2>📱 El teléfono de mando</h2><p>Aquí dentro no se pueden conectar teléfonos. Abre el juego en su web: <b>fnha.github.io/Berga-Mania</b></p>${bot('volver', 'Volver', 1)}`, 'lado', 'volver');
  const s = sala(), url = location.href.split('#')[0].split('?')[0].replace(/index\.html$/, '') + 'mando.html#' + s.id + '.' + s.k, q = qrcode(0, 'L'); q.addData(url); q.make(); const n = q.getModuleCount(); let d = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + 3},${r + 3}h1v1h-1z`;
  panel(`<h2>📱 El teléfono de mando</h2><p class="sub">Escanead el código con la cámara. Se gira el teléfono como un volante y en su pantalla están el gas, el freno y reiniciar.</p><svg id="qr" data-url="${esc(url)}" viewBox="0 0 ${n + 6} ${n + 6}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg><p id="enlace">${textoEnlace()}</p><p class="mini">Con la misma wifi que la tele responde mucho antes.</p>${bot('volver', 'Listo', 1)}`, 'lado', 'volver'); conecta();
}
/** Cuenta a los teléfonos quién conduce, para que lo enseñen en su pantalla. */
function cuentaMandos() { if (!enlace?.moviles) return; const hay = P?.m?.cur >= 0 && enCurso(), s = JSON.stringify(hay ? { k: 'turno', nombre: quien().nombre, color: claro(quien()), corre: state === 'run' } : { k: 'turno' }); if (s !== dicho) { dicho = s; enlace.aTodos(JSON.parse(s)); } }
setInterval(() => { cuentaMandos(); estadoMandos(); }, 700); setInterval(() => { dicho = ''; }, 3000);
function opciones() { panel(`<h2>Opciones</h2><div class="rej dos"><div><h3>Conducir</h3>${tactil ? fila('dedo') : ''}${fila('giro')}${fila('sombra')}<h3>Sonido</h3>${fila('musica')}${fila('efectos')}</div><div><h3>Imagen</h3>${fila('cal')}${fila('plano')}${fila('borde')}${fila('fps')}</div></div><p class="mini">El giro de aquí vale para todos; cada piloto puede tener el suyo en «Pilotos» o en la pausa. Pon margen si la tele corta los bordes de la imagen.</p><div class="dosb">${document.fullscreenEnabled && !document.fullscreenElement ? bot('pantalla', '⛶ Pantalla completa') : ''}${sinred.instala ? bot('instala', '📥 Instalar') : ''}${bot('verideas', '💡 Ideas')}</div>${bot('volver', 'Listo', 1)}`, 'lado ancho', 'volver'); }
/** Elegir qué piezas tienen que salir en los mapas al azar. */
let dePiezas = 'menu'; function piezas() { if (state !== 'obra') dePiezas = 'menu'; const o = state === 'obra'; panel(`<h2>Piezas del mapa</h2><p class="sub">Elige cuántas quieres de cada una y el juego las coloca en el orden que mejor se corre. <b id="dura">${dura()}</b></p>${fila('ritmo')}<div class="rej">${Object.keys(PEDIBLES).map(k => fila('p:' + k)).join('')}${fila('resto')}</div><div class="dosb">${bot('piezas0', 'Quitar todo')}${bot(o ? 'otro' : 'menu', o ? '🎲 Construir' : 'Listo', 1)}</div>`, 'lado ancho', o ? 'ficha' : 'menu'); }

// ---------- circuitos y récords ----------
const fecha = t => t ? new Date(t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
let repinta = null, lr = null, hojaVuelve = 'circuitos'; // qué panel de circuitos se está viendo, qué hacen L1 y R1 y a dónde vuelve la ficha
/** ¿Está en favoritos? Los de las copas se apuntan en los ajustes; los demás, en los mapas guardados. */
const favorito = m => m.clave?.[0] === 'f' ? cfg.fav.includes(m.clave) : AR.mapas().some(x => x.como === 'fav' && AR.firma(x.layout) === AR.firma(m.layout));
function ponFav(m) {
  const si = !favorito(m); if (m.clave?.[0] === 'f') { cfg.fav = cfg.fav.filter(k => k !== m.clave); if (si) cfg.fav.push(m.clave); guardaCfg(); } else { const x = AR.mapas().find(x => AR.firma(x.layout) === AR.firma(m.layout)); if (x) AR.marcaFav(x.id, si); else if (si && !AR.guardaMapa(m, 'fav')) return pop('No se ha podido guardar', '#ff6b5e', 2600, 'El navegador no deja guardar más cosas'); }
  pop(si ? '⭐ En favoritos' : 'Fuera de favoritos', si ? '#ffd35a' : '#fff', 1500, si && state !== 'menu' ? 'Lo encontrarás en «Los que elijas»' : '');
}
const botFav = m => m.como === 'mano' || m.clave?.[0] === 'm' && AR.mapa(m.clave.slice(1))?.como === 'mano' ? '' : bot('fav', favorito(m) ? '⭐ En favoritos' : '☆ Guardar en favoritos');
/** Ficha de un circuito para elegirlo o abrirlo: planta, nombre, paisaje y récord. `n`: su puesto entre los elegidos. */
function loseta(c, a, k, n = 0) { const f = AR.firma(c.m.layout), x = AR.leeRecord(f, false), fav = c.como === 'fijo' ? cfg.fav.includes(c.clave) : c.como === 'fav'; return `<div class="nav los t-${c.tema}${n ? ' si' : ''}" data-a="${a}:${c.clave}" data-k="${esc(k)}:${c.clave}"><div class="${foto(c.clave, c.tema)}">${mini(f, c.m.layout, c.m.y0)}</div>${n ? `<em>${n}</em>` : ''}${c.como === 'mano' ? '' : `<u class="est${fav ? ' si' : ''}" data-a="favq:${c.clave}">${fav ? '★' : '☆'}</u>`}<b>${esc(c.nombre)}</b><small>${x ? `🏆 ${fmt(x.t)} · ${esc(x.name)}` : `${AMB[c.tema].nombre} · sin récord`}</small></div>`; }
function secciones(a, S = []) {
  const M = lista('mios'), L = [['⭐ Favoritos', [...cfg.fav.map(deClave).filter(Boolean), ...M.filter(c => c.como === 'fav')]], ['🛠 Hechos a mano', M.filter(c => c.como === 'mano')], ...COPAS.map(q => [q.icono + ' ' + q.nombre, claves(q).map(deClave)]), ['🎲 Al azar, los últimos corridos', M.filter(c => c.como === 'azar')]];
  return L.filter(q => q[1].length).map(([t, l]) => `<h3>${t}</h3><div class="loss">${l.map(c => loseta(c, a, t, S.indexOf(c.clave) + 1)).join('')}</div>`).join('');
}
function circuitos() { hojaVuelve = 'circuitos'; panel(`<div class="barra"><div><h2>Circuitos y récords</h2><p class="sub">Entra en uno para ver sus marcas, correrlo, retocarlo o compartirlo. Se guarda todo en este navegador.</p></div><div class="dosb">${bot('menu', 'Volver', 1)}</div></div>${secciones('circ')}`, 'todo', 'menu'); repinta = circuitos; pintaGuia([['cu', 'Favorito']]); }
/** Elegir uno a uno los circuitos que se van a correr. */
function elegir() {
  const S = cfg.sel = seleccion(), n = S.length; panel(`<div class="barra"><div><h2>Elige los circuitos</h2><p class="sub">${n ? S.map((k, i) => `<b>${i + 1}</b> ${esc(deClave(k).nombre)}`).join(' · ') : `Márcalos en el orden en que los queréis correr.${cfg.fav.length ? '' : ' La estrella los guarda en favoritos.'}`}</p></div><div class="dosb">${bot('corresel', n ? `▶ CORRER ${n === 1 ? 'uno' : 'los ' + n}` : '▶ CORRER', 1)}${n ? bot('sel0', 'Vaciar') : ''}${bot('menu', 'Volver')}</div></div>${secciones('marca', S)}`, 'todo', 'menu'); repinta = elegir; pintaGuia([['cu', 'Favorito'], ['op', 'Correr']]);
}
// ---------- copas ----------
const minutosDe = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(3).padStart(6, '0')}`;
function copas() {
  panel(`<h2>Copas</h2><p class="sub">Cinco carreras seguidas, de la copa más fácil a la más difícil. Se la lleva quien suma más puntos.</p><div class="copas">${COPAS.map((q, i) => { const g = AR.copa(q.id); return `<div class="nav copa" data-a="copa:${i}" style="--cc:${q.color}"><div class="${foto(claves(q)[q.c.length - 1], deClave(claves(q)[4]).tema)}"></div>${trofeo(q.color)}<b>${q.nombre}</b><small>${q.nivel}</small><p>${claves(q).map(k => { const c = deClave(k); return `<span class="t-${c.tema}">${mini(AR.firma(c.m.layout), c.m.layout, c.m.y0)}</span>`; }).join('')}</p><small class="cam">${g?.n ? `🏆 ${esc(g.n)}${g.t ? ` · ${minutosDe(g.t)}` : ''}` : 'Sin campeón todavía'}</small></div>`; }).join('')}</div>${bot('menu', 'Volver')}`, 'todo', 'menu'); foco = cfg.copa; marca();
}
function verCopa(i) {
  const N = COPAS.length; i = (i % N + N) % N; cfg.copa = i; guardaCfg(); hojaVuelve = 'copa:' + i; const q = COPAS[i], g = AR.copa(q.id), v = g ? Object.entries(g.veces).sort((a, b) => b[1] - a[1]).slice(0, 4) : [], a = (i + N - 1) % N, b = (i + 1) % N;
  panel(`<p class="sub">${q.nivel} · cinco carreras</p><h2 class="cop" style="color:${q.color}">${trofeo(q.color)}${q.nombre}</h2><p>${g?.n ? `🏆 Campeón: <b>${esc(g.n)}</b>${v.length > 1 || v[0]?.[1] > 1 ? ` <small>(${v.map(([n, k]) => `${esc(n)} ${k}`).join(' · ')})</small>` : ''}` : 'Todavía no la ha ganado nadie.'}${g?.t ? ` · Mejor suma de las cinco: <b>${minutosDe(g.t)}</b> de ${esc(g.tn)}` : ''}</p><div class="loss">${claves(q).map(k => loseta(deClave(k), 'circ', 'copa')).join('')}</div>${bot('correcopa', '▶ CORRER LA COPA', 1)}<div class="dosb">${bot('copa:' + a, `◀ ${COPAS[a].icono} ${COPAS[a].nombre.slice(5)}`)}${bot('copas', 'Todas las copas')}${bot('copa:' + b, `${COPAS[b].icono} ${COPAS[b].nombre.slice(5)} ▶`)}</div>`, 'todo', 'copas'); lr = ['copa:' + a, 'copa:' + b]; repinta = () => verCopa(i); pintaGuia([['lr', 'Otra copa'], ['cu', 'Favorito']]); if (cfg.modo === 'copas') previa();
}
let hoja = null; // el circuito que se está mirando
async function circ(clave) { const n = ++flujo; hoja = { ...deClave(clave) }; pintaHoja(); const m = await carga(clave); if (n !== flujo || state !== 'menu') return; if (mapa?.clave !== clave && !await monta(m)) return; if (n !== flujo || state !== 'menu') return; hoja.lista = true; demo(); mismo(pintaHoja); }
function pintaHoja() {
  const h = hoja, ok = h.lista, x = AR.leeRecord(AR.firma(h.m.layout), false), mar = AR.marcas(AR.firma(h.m.layout)), mio = h.clave[0] === 'm', pz = ok && mapa.plan;
  panel(`<p class="sub">${AMB[h.tema].nombre}${ok ? ` · ${Math.round(tr.meta - tr.s0)} m` : ''}</p><h2>${esc(h.nombre)}</h2>${x ? `<p>🏆 <b>${fmt(x.t)}</b> de <b>${esc(x.name)}</b>${x.cuando ? `, el ${fecha(x.cuando)}` : ''}</p>` : '<p>Todavía no tiene récord.</p>'}${mar.length > 1 ? `<table class="mar">${mar.map(([n, t, c], i) => `<tr><td>${i + 1}</td><td>${esc(n)}</td><td>${fmt(t)}</td><td>${i ? `<s>+${(t - mar[0][1]).toFixed(3)}</s>` : ''}</td></tr>`).join('')}</table>` : ''}${ok ? medallero(mapa) + (pz ? fichas(mapa) : '') : ''}
  ${bot('corre', '▶ Correr aquí', 1)}${botFav({ clave: h.clave, como: h.como, layout: h.m.layout })}${pz ? `<div class="dosb">${bot('retoca', mio && h.como === 'mano' ? '🛠 Editar' : '🛠 Editar una copia')}${bot('comparte', '🔗 Compartir')}</div>` : ''}<div class="dosb">${x && ok && record?.ghost ? bot('record', '🎬 Ver la vuelta') : ''}${x ? bot('brec', 'Borrar récord') : ''}${mio ? bot('bmapa', 'Borrar mapa') : ''}</div>${bot(hojaVuelve, 'Volver')}`, 'lado', hojaVuelve);
}
/** Las piezas de un mapa, contadas. */
const fichas = m => { const N = new Map(); for (const [k] of m.plan || []) if (!/salida|meta|recta/.test(k)) N.set(k, (N.get(k) || 0) + 1); return N.size ? `<div class="chips">${[...N].map(([k, n]) => `<span>${PIEZA[k]}${n > 1 ? ` <b>×${n}</b>` : ''}</span>`).join('')}</div>` : ''; }, medallero = m => `<div class="med">${m.oro.map(([e, t]) => `<span>${e} ${fmt(t)}</span>`).join('')}</div>`;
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
function guardar() { const v = ed.vale(); panel(`<h2>Guardar el mapa</h2><input id="enom" maxlength="24" value="${esc(ed.m.nombre)}">${fila('enom')}${fila('etema')}${v ? '' : `<p class="aviso ma">${ed.mal ? 'Así todavía no se puede correr: arregla primero lo que marca en rojo.' : 'Antes hay que saber que se puede acabar. El piloto no puede, así que acábalo tú una vez en «Probar».'}</p>`}${v ? bot('eok', '💾 Guardar', 1) : ''}${bot('evuelve', 'Volver al editor', !v)}`, 'lado ed', 'evuelve'); }
function guardado() { const id = ed.guarda(); if (!id) return pop('No se ha podido guardar', '#ff6b5e', 2600, 'El navegador no deja guardar más cosas'); const m = ed.mapa(); panel(`<p class="sub">✓ Guardado en «Hechos a mano»</p><h2>${esc(m.nombre)}</h2><p>Los récords de este circuito se guardan desde ahora con el nombre de quien los haga.</p>${bot('corre:m' + id, '▶ Correr con todos', 1)}${bot('comparte', '🔗 Compartir')}${bot('evuelve', 'Seguir editando')}${bot('menu', 'Menú')}`, 'lado ed', 'evuelve'); }
async function eAzar() { const yo = ++flujo; pop('Buscando un trazado…', '#fff', 20000); const m = await buscaMapa(Math.floor(Math.random() * 2 ** 31), temaLibre()); quita(); if (yo !== flujo || !m) return; editor({ nombre: m.nombre, tema: m.tema, semilla: m.semilla, piezas: desmonta(m) }); }
/** Correr a solas el mapa que se está haciendo, sin gasolina ni récords. */
async function pruebaMapa() { if (ed.mal || !ed.m.piezas.length) return; const yo = ++flujo, m = ed.mapa(); panel(''); if (mapa?.clave === 'prueba' && mapa.vez === ed.n) return saleSolo(); quita(); state = 'obra'; obra = { fase: 'busca', t: 0 }; veloA = 1; velo = 1; $('#obrat').textContent = 'Montando el mapa'; $('#pieza').textContent = m.nombre; $('#obrab').style.visibility = 'hidden'; obraVer(true); await espera(60); if (yo !== flujo || !await monta({ ...m, clave: 'prueba', vez: ed.n }) || yo !== flujo) return; saleSolo(); }
function saleSolo() { P = T.nuevaPartida(['Probando'], { mapas: 1, gasolina: 9999 }); P.prueba = 1; T.empiezaMapa(P); T.siguiente(P); U.uObra.value = 1e9; U.uSombraK.value = 1; obraVer(false); veloA = 0; coloca(); viste(); sal(1.6); }
function finPrueba(t) { ed.acabado(t, cps); state = 'podio'; hud(false); quita(); coloca(); const c = mapa.casa.t; panel(`<p class="sub">Prueba de «${esc(mapa.nombre)}»</p><h2>${fmt(t)}</h2><p>${c < 99 ? `El piloto hace ${fmt(c)}.` : 'Con esto el mapa queda validado: ya se puede guardar.'}</p>${bot('eprueba', '↻ Otra vuelta', 1)}${bot('evuelve', '🛠 Volver al editor')}${bot('eguarda2', '💾 Guardar')}`, 'lado', 'evuelve'); }
/** Un mapa que llega en un enlace. */
async function recibe() { const h = /^#mapa=([\w-]+)$/.exec(location.hash), d = h && AR.deEnlace(h[1]); if (!h) return; try { history.replaceState(null, '', location.pathname + location.search); } catch { /* da igual */ } if (!d) return pop('Ese enlace no trae ningún mapa', '#ffc21a', 3500); editor(d); pop('🔗 Mapa recibido', '#8cff2e', 3200, d.nombre); }

/** El coche del menú: el de uno de los que juegan. */
function demo() { rep.quita(); if (!tr) return; C = F.newCar(tr); planta(); const L = equipo(cfg), p = L[Math.floor(Math.random() * L.length)]; car.viste(pinta(p), p.num, null, estilo(cfg, p.nombre)); }
// ---------- pilotos ----------
let pil = 0, escribe = '', tecleado = null; // lo que se está tecleando no cuenta hasta salir de la casilla
function confirma() { if (tecleado === null) return; const t = tecleado; tecleado = null; renombra(cfg, pil, t); guardaCfg(); luce(); }
const chapa = p => `<i class="chapa" style="background:${pinta(p)};color:${/Blanco|Amarillo|Lima|Oro|Plata/.test(COLORES[p.c][0]) ? '#111' : '#fff'}">${p.num}</i>`, luce = () => { const p = equipo(cfg)[pil]; if (state === 'menu') car.viste(pinta(p), p.num, null, estilo(cfg, p.nombre)); };
function expone() { if (state !== 'menu' || lucir || !tr) return; lucir = true; rep.quita(); C = F.newCar(tr); planta(); }
function nombres() { expone(); const p0 = equipo(cfg)[Math.min(pil, cfg.names.length - 1)]; if (state === 'menu') car.viste(pinta(p0), p0.num, null, estilo(cfg, p0.nombre)); panel(`<h2>Pilotos</h2><p class="sub">Entra en cada uno para ponerle nombre, color, número, giro y cámara. Se recuerda para la próxima vez.</p><div class="pils">${equipo(cfg).map((p, i) => `<button class="nav fila pilo" data-a="piloto:${i}" style="--c:${pinta(p)}"><span>${chapa(p)} ${esc(p.nombre)}</span><b>${cfg.pil[p.nombre]?.g ? '🏆 ' + cfg.pil[p.nombre].g : ''} ›</b></button>`).join('')}</div>${bot('menu', 'Listo', 1)}`, 'lado', 'menu'); }
function piloto(i) { expone(); const n = cfg.names.length; pil = ((i % n) + n) % n; luce(); const p = equipo(cfg)[pil]; const q = cfg.pil[p.nombre], pq = conocidos(cfg).length; panel(`<p class="sub">Piloto ${pil + 1} de ${n}${q?.j ? ` · ha ganado ${q.g || 0} de ${q.j} partidas` : ''}</p><h2 id="pnt" style="color:${claro(p)}">${esc(p.nombre)}</h2><input id="pnom" maxlength="14" value="${esc(cfg.names[pil])}" autocomplete="off" spellcheck="false">${ent.visto ? bot('teclas', '✎ Escribir con el mando') : ''}${pq ? fila('pq') : ''}${fila('pc')}${fila('pd')}${fila('pl')}${fila('pn')}${fila('pg')}${fila('pk')}<div class="dosb">${n > 1 ? bot('pant', '◀ Anterior') + bot('psig', 'Siguiente ▶') : ''}</div>${bot('nombres', 'Listo', 1)}`, 'lado', 'nombres'); }
/** Teclado en pantalla para escribir el nombre con el mando. */
function teclas(dejar) { if (!dejar && !tIdea) escribe = /^Jugador \d+$/.test(cfg.names[pil]) ? '' : cfg.names[pil]; const k = navs()[foco]?.dataset.a; panel(`<p class="sub">${tIdea ? 'Tu idea' : 'Nombre del piloto ' + (pil + 1)}</p><h2${tIdea ? ' class="larga"' : ''}>${esc(escribe)}<i class="cur"></i></h2><div class="tecl">${[...LETRAS].map(x => bot('t:' + x, x)).join('')}</div><div class="dosb">${bot('t: ', 'Espacio')}${bot('tborra', '⌫ Borrar')}</div>${bot('tlisto', 'Listo', 1)}<p class="mini">✕ escribe · ○ borra · OPTIONS termina</p>`, 'lado ancho', 'tborra'); const l = navs(), i = l.findIndex(e => e.dataset.a === k); foco = dejar && i >= 0 ? i : 0; marca(); }
function tecla2(x) { if (escribe.length < (tIdea ? 140 : 14)) escribe += escribe && (tIdea || !/[ .-]$/.test(escribe)) ? x.toLowerCase() : x; teclas(true); }
function ayuda(hoja = 'reglas') {
  const x = esXbox(), hs = ['reglas', 'mando', 'creditos'], hi = hs.indexOf(hoja), h = t => `<button class="nav hoja${hoja === t[0] ? ' ya' : ''}" data-a="ayuda:${t[0]}"><span>${t[1]}</span></button>`;
  panel(`<div class="dosb hojas">${[['reglas', 'Reglas'], ['mando', 'Mando'], ['creditos', 'Créditos']].map(h).join('')}</div>${hoja === 'mando' ? `${tactil && !ent.visto ? '' : mando(x)}<table class="mandos"><tr><td></td>${['Acelerar', 'Frenar', 'Girar', 'Reiniciar', 'Último control', 'Cámara', 'Pausa'].map(t => `<td>${t}</td>`).join('')}</tr>${[['Teclado', '↑', '↓ o espacio', '← →', 'R', 'Intro', 'C', 'Esc'], ['Móvil', 'Solo', 'FRENO', '◀ ▶', '↺', 'En la pausa', 'En la pausa', '❚❚']].map(L => `<tr>${L.map(t => `<td>${t}</td>`).join('')}</tr>`).join('')}</table><p class="sub">Con la palanca se afina más. La cruceta gira poco con un toque y cierra deprisa si la mantienes.</p><p class="sub">Si notas que el coche tarda en responder, pon la tele en modo juego y usa cable en vez de enviar la pantalla.</p>${bot('prueba', '🎮 Probar el mando')}`
    : hoja === 'creditos' ? `<p class="mini">Coche: adaptado de <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept" target="_blank" rel="noopener">«Car Concept»</a> de Eric Chadwick (Darmstadt Graphics Group), con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, sobre un modelo libre de Unity Fan; pintura y kit de carreras propios.</p><p class="mini">Ingolstadt, con datos abiertos: calles, casas y árboles a partir de la foto aérea, las alturas y el catastro de la <a href="https://geodaten.bayern.de/opengeodata/" target="_blank" rel="noopener">Bayerische Vermessungsverwaltung</a> (www.geodaten.bayern.de, licencia CC BY 4.0, datos modificados), de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (© sus colaboradores, licencia ODbL) y de <a href="https://github.com/TUM-VT/sumo_ingolstadt" target="_blank" rel="noopener">SUMO Ingolstadt</a> (TUM, licencia Apache 2.0); alturas de algunas casas, del modelo <a href="https://github.com/savenow/lod3-road-space-models" target="_blank" rel="noopener">LoD3</a> de Benedikt Schwab y Thomas H. Kolbe (TUM), con datos de 3D Mapping Solutions (licencia CC BY-SA 4.0). Lo que no sale en esos datos (ventanas, muchos colores, muebles de la calle) está puesto a ojo.</p><p class="mini">Letra: Barlow, de Jeremy Tribby (licencia OFL).</p><p class="mini">${A.creditos || ''}</p>`
    : `<div class="reglas">${[['⛽', 'Gasolina', 'Cada uno tiene su depósito en cada mapa. Reiniciar vale siempre, pero lo gastado no vuelve.'], ['🧊', 'Tierra y hielo', 'En la tierra el coche agarra mucho menos y frena peor. En el hielo casi no frena ni empuja: entra ya apuntando y no des volantazos. Están en la Copa Rally, en mapas al azar y en el editor.'], ['🔄', 'Turnos', 'Primero corre cada uno una vez. Después corre el último, hasta que adelanta a alguien o se queda seco.'], ['🏁', 'Sin gasolina', 'Acabas la vuelta que llevas, y cuenta, pero ya no corres más en ese mapa.'], ['🥇', 'Puntos por mapa', '10, 6, 4, 3, 2 y 1. Quien gana sale primero en el siguiente.'], ['👻', 'Rivales', 'Ves la última vuelta de cada uno. No chocan contigo.'], ['❌', 'Eliminación', 'Se elige en el menú. Al acabar cada mapa cae el último, hasta que queda uno. Sin vuelta acabada es el peor tiempo.'], ['🏆', 'Copas', 'Cinco carreras seguidas. Se la lleva quien suma más puntos.'], ['🎯', 'Curvas', 'Si hay que frenar, frena recto y antes de girar, que frenar girando derrapa. Apoyarse en el muro cuesta velocidad.'], ['🛫', 'Saltos', 'No hay red. En el aire sigues girando como despegaste, así que sal recto. El freno sujeta el morro; soltar el gas te frena.'], ['➰', 'Looping y tirabuzón', 'Entra lanzado y recto.'], ['♾️', 'Entrenar', 'Con gasolina «Sin límite» se corre hasta adelantar o rendirse en la pausa.']].map(([i, t, d]) => `<div><i>${i}</i><p><b>${t}</b>${d}</p></div>`).join('')}</div>`}${bot('volver', 'Volver', 1)}`, 'lado ancho', 'volver'); lr = ['ayuda:' + hs[(hi + 2) % 3], 'ayuda:' + hs[(hi + 1) % 3]];
}
function prueba() {
  panel(`<h2>Probar el mando</h2><p class="sub" id="pn"></p><div id="prueba"><div>${esXbox() ? 'RT' : 'R2'} · Acelerar<div class="ba"><i id="pg"></i></div></div><div>${esXbox() ? 'LT' : 'L2'} · Frenar<div class="ba"><i id="pf"></i></div></div><div>Girar<div class="ba ej"><i id="px" style="height:100%"></i></div></div><div id="pb">${[['equis', '✕'], ['o', '○ Reiniciar'], ['cuadrado', '▢'], ['triangulo', '△ Control'], ['r1', 'R1'], ['opciones', 'OPTIONS']].map(b => `<span class="bot" data-b="${b[0]}">${b[1]}</span>`).join('')}</div></div>
  <p class="sub">Pulsa y mira si se mueve lo que toca. Para salir, mantén ○ un segundo.</p>${bot('ayuda:mando', 'Volver', 1)}`, 'lado', 'ayuda:mando'); probando = true; tO = 0;
}
let tO = 0; function pintaPrueba(dt) {
  const m = ent.m, s = (id, v) => { const e = $(id); if (e) e.style.transform = v; }; const n = $('#pn'), t = m ? (esPS() ? 'Mando de PlayStation detectado' : esXbox() ? 'Mando de Xbox detectado' : 'Mando detectado: ' + ent.nombre.slice(0, 40)) : ent.sin ? 'Aquí dentro el navegador no deja usar el mando.' : 'No llega ningún mando. Conéctalo por Bluetooth y pulsa un botón.'; if (n && n.textContent !== t) n.textContent = t;
  s('#pg', `scaleX(${ent.gas.toFixed(3)})`); s('#pf', `scaleX(${ent.brake.toFixed(3)})`); const x = $('#px'); if (x) x.style.left = 50 + ent.steer * 47 + '%'; if (m) for (const e of document.querySelectorAll('[data-b]')) e.classList.toggle('on', m[e.dataset.b] > .5); tO = m && m.o > .5 ? tO + dt : 0; if (tO > 1) { tO = 0; ayuda('mando'); }
}

// ---------- mensajes sobre la imagen ----------
function pop(t, color = '#fff', ms = 1500, chico = '', mini = false) { const e = $('#pop'); e.innerHTML = esc(t) + (chico ? `<small>${esc(chico)}</small>` : ''); e.style.color = color; e.className = (chico || ms > 1000 ? 'show' : 'show solo') + (mini ? ' mini' : ''); clearTimeout(pop.t); pop.t = setTimeout(() => { e.classList.remove('show'); }, ms); }
function parcial(titulo, t, color, cola = '', ms = 2100) { const e = $('#parcial'); e.innerHTML = `<small>${esc(titulo)}</small>${esc(t)}${cola ? `<small class="c">${esc(cola)}</small>` : ''}`; e.style.color = color; e.className = 'show'; clearTimeout(parcial.t); parcial.t = setTimeout(() => { e.className = ''; }, ms); }
const bum = (e, t) => { e.textContent = t; e.className = ''; void e.offsetWidth; e.className = 'bum'; }, quita = () => { $('#pop').className = ''; $('#parcial').className = ''; $('#count').textContent = ''; };
const obraVer = on => { $('#obra').style.display = on ? 'block' : 'none'; };
function confeti() { for (let i = 0; i < 70; i++) { const d = document.createElement('div'); d.className = 'conf'; d.style.cssText = `left:${Math.random() * 100}vw;background:${COLORES[i % 8][2]};--x:${(Math.random() - .5) * 30}vw;--g:${Math.random() * 1400 - 700}deg;animation-duration:${2.6 + Math.random() * 2.6}s;animation-delay:${Math.random() * .9}s`; d.addEventListener('animationend', () => d.remove()); document.body.append(d); } }

// ---------- partida ----------
let despierta = null; async function noDuermas() { try { if (!despierta || despierta.released) despierta = await navigator.wakeLock?.request('screen'); } catch { /* da igual */ } }
async function aPantalla(solo) { try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); if (tactil) await screen.orientation?.lock?.('landscape'); } catch { /* da igual */ } if (!solo && state === 'menu') menu(); }
document.addEventListener('fullscreenchange', () => { if (state === 'menu' && abierto() && $('.ini')) menu(); });
let sinPantalla = false; document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && P && !tactil) { sinPantalla = true; pausa(); } });
let ultimo; // con qué se empezó la última partida, para la revancha
/** Empieza una partida: con `clave`, solo ese circuito; si no, lo que diga el menú (al azar, una copa o los elegidos). */
function empieza(clave) {
  const uno = typeof clave === 'string' && clave, m = uno ? 'uno' : cfg.modo, S = m === 'elegir' ? seleccion() : null; if (S && !S.length) return elegir(); ultimo = clave; A.unlock(); noDuermas(); if (tactil || ent.visto && !sinPantalla) aPantalla(1);
  const E = equipo(cfg), antes = state === 'final' && P?.jug.length === E.length ? T.final(P) : null, copa = m === 'copas' ? COPAS[cfg.copa] : null, L = copa ? claves(copa) : S || (m === 'azar' ? null : lista(uno && uno[0] === 'm' ? 'mios' : 'fijos').map(c => c.clave));
  P = T.nuevaPartida(E.map(p => p.nombre), { mapas: uno ? 1 : copa || S ? L.length : cfg.maps, gasolina: cfg.fuel, modo: L ? 'fijos' : 'azar', sale: antes, elim: !!cfg.elim }); P.jug.forEach((q, i) => { q.c = E[i].c; q.num = E[i].num; }); P.tema = cfg.tema;
  if (L) { P.lista = [...L]; P.circ = copa || S ? 0 : Math.max(0, L.indexOf(uno || elegido().clave)); if (copa || S) P.cerrada = 1; if (copa && !P.elim) P.copa = copa.id; }
  otroMapa(); setTimeout(() => { const a = A._estado().ac; if (a && a !== 'running') pop('🔇 Pulsa una tecla del ordenador', '#ffc21a', 4500, 'El navegador la pide una vez para dejar sonar el juego'); }, 1500);
}
/** La copa que se está corriendo, si la hay. */
const laCopa = () => P?.copa ? COPAS.find(q => q.id === P.copa) : null, cuenta = () => P.elim ? `Mapa ${P.n} · quedan ${T.vivos(P).length}` : `Mapa ${P.n} de ${P.mapas}`, tituloMapa = () => { const q = laCopa(); return q ? `${q.icono} ${q.nombre} · carrera ${P.n} de ${P.mapas}` : (P.elim ? 'Eliminación · ' : '') + cuenta(); };
function otroMapa() { rep.quita(); T.empiezaMapa(P); hud(false); quita(); if (P.modo === 'azar') construye(); else presenta(); }
/** Pasar al circuito siguiente a media partida: valen los tiempos hechos; si aún no hay ninguno, el mapa se cambia por otro sin contar. */
const hayTiempos = () => P.m.j.some(j => j.best != null) && !(P.elim && P.m.orden.some(i => !P.m.j[i].salidas && P.m.j[i].fuel > 0)); function salta() {
  paused = false; A.engine(null); if (hayTiempos()) return finMapa(); P.n--; if (P.modo === 'azar') P.vistos?.pop(); else if (!P.cerrada || P.elim) P.circ++;
  else { P.lista.splice(P.n, 1); P.mapas--; P.copa = null; if (P.n >= P.mapas) return P.n ? final() : menu(); } // de una lista cerrada se quita, y la copa ya no vale
  otroMapa();
}
const RITMOS = { sorpresa: 'Sorpresa', fondo: 'A fondo', mixto: 'Mixto', tecnico: 'De frenar' }, ritmoYa = () => cfg.ritmo !== 'sorpresa' ? cfg.ritmo : ['fondo', 'mixto', 'tecnico', 'mixto', 'fondo'][Math.floor(Math.random() * 5)]; // cuánto hay que frenar
/** Un mapa al azar con las piezas pedidas. Si algo muy raro no cabe, se prueba otra vez y al final se avisa. */
async function buscaMapa(semilla, tema) {
  let m = null; for (let k = 0; k < 3 && !m; k++) m = await mapaNuevo(semilla + k, tema, { pide: { ...cfg.pide }, resto: cfg.resto, ritmo: ritmoYa() }); if (!m) { pop('No ha cabido todo lo pedido', '#ffc21a', 3000, 'Este mapa sale sin elegir piezas'); m = await mapaNuevo(semilla, tema, { ritmo: 'fondo' }); }
  if (m) { const ya = new Set([...FIJOS, ...lista('mios')].map(c => c.nombre)); for (let k = 0; k < 30 && ya.has(m.nombre); k++) m.nombre = nombreAzar(m.tema); } return m; // que no se llame como otro circuito
}
const temaLibre = () => cfg.tema !== 'todos' ? cfg.tema : TEMAS[Math.floor(Math.random() * TEMAS.length)];
const temaAzar = () => { if (P.tema !== 'todos') return P.tema; let l = TEMAS.filter(t => !(P.vistos || []).includes(t)); if (!l.length) { P.vistos = P.vistos.slice(-1); l = TEMAS.filter(t => !P.vistos.includes(t)); } return l[Math.floor(Math.random() * l.length)]; };
/** Busca un mapa al azar y lo levanta pieza a pieza delante de todos. */
async function construye(tema = temaAzar(), semilla = Math.floor(Math.random() * 2 ** 31)) {
  const yo = ++flujo; state = 'obra'; panel(''); hud(false); quita(); obra = { fase: 'busca', t: 0 }; obraVer(true); $('#obrat').textContent = tituloMapa(); $('#pieza').textContent = 'Buscando un trazado…'; $('#obrab').style.visibility = 'hidden'; cam.snap = false;
  const m = await buscaMapa(semilla, tema); if (yo !== flujo || !m) return; veloA = 1; await espera(260); if (yo !== flujo) return; if (!await monta(m) || yo !== flujo) return; P.vistos = [...(P.vistos || []), m.tema];
  U.uObra.value = 0; U.uSombraK.value = 0; const tramos = m.plan.map(([n, a, k]) => [n, tr.pts[tr.bordes[a]].s, a + k < tr.bordes.length ? tr.pts[tr.bordes[a + k]].s : tr.length]); await espera(60); if (yo !== flujo) return;
  obra = { fase: 'sube', i: -1, t: 0, dur: 0, a: 0, b: 0, s: 0, tramos }; cam.snap = true; veloA = 0; $('#obrat').textContent = `Construyendo «${m.nombre}»`; $('#obrab').style.visibility = 'visible';
}
const espera = ms => new Promise(r => setTimeout(r, prisa ? 0 : ms)); let prisa = false;
async function presenta() {
  const yo = ++flujo; state = 'obra'; panel(''); hud(false); quita(); obra = { fase: 'busca', t: 0 }; P.lista ||= lista('fijos').map(c => c.clave); const i = P.lista[(P.circ + P.n - 1) % P.lista.length];
  if (mapa?.clave !== i) { obraVer(true); $('#obrat').textContent = tituloMapa(); const m = await carga(i); if (yo !== flujo) return; $('#pieza').textContent = m.nombre; $('#obrab').style.visibility = 'hidden'; if (yo !== flujo) return; veloA = 1; await espera(260); if (yo !== flujo || !await monta(m) || yo !== flujo) return; }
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
  const azar = P.modo === 'azar';
  panel(`<p class="sub">${tituloMapa()} · ${AMB[mapa.tema].nombre}</p><h2>${esc(mapa.nombre)}</h2><div class="cabe"><div class="plam t-${mapa.tema}">${mini(mapa.firma, mapa.layout, mapa.y0)}</div><div><p><b class="gr">${Math.round(tr.meta - tr.s0)}</b> metros</p>${fichas(mapa)}</div></div>${medallero(mapa)}${record ? `<p>🏆 Récord: <b>${fmt(record.t)}</b> de <b>${esc(record.name)}</b></p>` : ''}${azar ? '<h3>¿Os gusta?</h3>' : ''}${bot('turno', '▶ A CORRER', 1)}${azar ? `${bot('otro', '🎲 Otro mapa')}<div class="dosb">${bot('piezas', '🧩 Elegir piezas')}${botFav(mapa)}</div>` : `<div class="dosb">${botFav(mapa)}${P.copa ? '' : bot('salta', '⏭ Siguiente circuito')}</div>`}`, 'lado');
}
function coloca() { rep.quita(); C = F.newCar(tr); ajustaPiloto(); rec = []; recT = 0; cpN = 0; cps = []; ultCp = null; ventaja = 0; veloA = 0; avisado = false; VES = quienesVan(); planta(); }
const enCurso = () => P && !P.prueba && P.m?.cur >= 0 && /run|count|result|ready/.test(state);
/** Pone el giro y la cámara de quien conduce. */
function ajustaPiloto() { if (!C) return; const n = P && !P.prueba && P.m?.cur >= 0 ? quien().nombre : '', g = GIRO[giroDe(n)]; ent.tope = g[1]; subeCruz = g[2]; suave = g[3]; toca = g[4]; if (n) cam.modo = cfg.pil[n]?.cam ? 1 : 0; }
const viste = () => car.viste(pinta(quien()), quien().num, null, estilo(cfg, quien().nombre));
/** Decide quién conduce. Si repite el mismo, sale sin más preguntas. */
function turno() { T.llena(P, mapa.casa.t); const a = P.m.cur, i = T.siguiente(P); fin = null; if (i < 0) return finMapa(); guardaPartida(); if (P.prueba || i === a && P.m.j[i].salidas) { coloca(); viste(); return sal(1.2); } listo(); }
function listo() {
  state = 'ready'; obraVer(false); U.uObra.value = 1e9; U.uSombraK.value = 1; coloca(); viste(); hud(false); quita(); const p = quien(), j = jug(), o = contra(), solo = P.jug.length === 1, L = P.m.lider, ref = j.best || P.m.j[L]?.best || (mapa.casa.t < 99 ? mapa.casa.t * 1.15 : 35), dan = Math.floor(j.fuel / ref) + 1; $('#quien').style.setProperty('--jug', claro(p));
  const sigue1 = o.i >= 0 && o.i !== L, lleno = P.gasolina === SINFIN ? 1 : j.fuel / T.tanque(P); panel(`<p class="sub">${solo ? 'Al volante' : 'Pasa el mando a'}</p><div class="quien" style="--c:${pinta(p)}"><h2>${esc(p.nombre)}</h2>${chapa(p)}</div><div class="dep ${nivelGas(j.fuel)}"><p>⛽ ${P.gasolina === SINFIN ? 'Gasolina sin límite' : `${j.salidas ? 'Te quedan' : 'Tienes'} <b>${Math.ceil(j.fuel)} s</b>: ${dan === 1 ? 'la última vuelta' : `unas ${dan} vueltas`}`}</p><u><i style="transform:scaleX(${lleno.toFixed(3)})"></i></u></div><div class="reto"><span><small>${sigue1 ? 'Adelanta a ' + esc(o.nombre) : 'A batir: ' + esc(o.nombre)}</small><b>${fmt(o.t)}</b></span>${sigue1 ? `<span><small>1.º ${esc(P.jug[L].nombre)}</small><b>${fmt(P.m.j[L].best)}</b></span>` : ''}${record && P.m.lider >= 0 ? `<span><small>🏆 ${esc(record.name)}</small><b>${fmt(record.t)}</b></span>` : ''}</div>${P.n === 1 && !j.salidas ? `<p class="mini">${ent.visto ? (esXbox() ? 'RT acelera · LT frena · B reinicia la vuelta' : 'R2 acelera · L2 frena · ○ reinicia la vuelta') : tactil ? 'El gas va solo · FRENO frena · ↺ reinicia la vuelta' : '↑ acelera · ↓ frena · R reinicia la vuelta'}</p>` : ''}${bot('go', (ent.visto ? (esXbox() ? 'A ' : '✕ ') : '') + 'SALIR', 1)}${!solo && hayTiempos() ? `<div id="clas"><h3>Clasificación del mapa</h3>${filas(T.orden(P).slice(0, 10), -1)}</div>` : ''}`, 'lado');
}
function sal(t = 2.4) { A.unlock(); T.sale(P); state = 'count'; countT = t; paused = false; panel(''); hud(true); quita(); marcadorTurno(); if (t > 2) { bum($('#count'), '3'); A.beep(440, .16); } }
let avisado = false, reves = 0, atasco = -9, dejo = -9; // con el depósito a cero, reiniciar acaba el turno: se pide dos veces para que no sea sin querer
/** Reiniciar: misma persona, desde la salida y al momento. La gasolina gastada no vuelve. */
function reinicia(ya) { if (state === 'result' && fin) { if (fin.sigue) turno(); return; } if (state !== 'run') return; if (jug().fuel <= 0) { if (ya || clock - dejo < 2.5) { dejo = -9; return acabaIntento('seca'); } dejo = clock; return pop('⛽ Es tu última vuelta', '#ffc21a', 2300, 'Reinicia otra vez para dejarla sin acabar', true); } salidas++; quien().st.reinicios++; coloca(); A.reinicia(); sal(1.0); }
/** Volver al último control con la velocidad con la que se pasó; el reloj no para. */
function alControl() { if (state !== 'run' || C.done) return; if (!ultCp) return reinicia(); const t = C.t, f = C.fell; F.coloca(tr, C, ultCp.s, ultCp.d, ultCp.v); C.t = t; C.fell = f; C.sTot = ultCp.s; C.seguro = { s: ultCp.s, v: ultCp.v }; planta(); A.reinicia(); }
function acabaIntento(como) {
  const p = quien(), j = jug(); A.engine(null); if (P.prueba) return finPrueba(Math.round(C.t * 1000) / 1000); fin = { t: 0, como }; let sigue; $('#parcial').className = '';
  if (como === 'vuelta') {
    const t = Math.round(C.t * 1000) / 1000, yo = P.m.cur, solo = P.jug.length === 1, med = mapa.oro.findIndex(m => t <= m[1]), medA = j.best == null ? 9 : mapa.oro.findIndex(m => j.best <= m[1]);
    const caen = P.m.j.map((q, i) => [q.best, i]).filter(([b, i]) => i !== yo && b != null && b > t && (j.best == null || b <= j.best)).sort((a, b) => a[0] - b[0]), x = T.acaba(P, t, cps), va = T.siguiente({ jug: P.jug, m: { ...P.m } }), pz = T.presa(P, yo), st = p.st; if (x.lider) P.m.ghost = rec; j.ghost = rec; if (x.mejora) j.mejorG = rec; st.vueltas++; if (!AR.marcas(mapa.firma).length && record) AR.apuntaMarca(mapa.firma, record.name, record.t); AR.apuntaMarca(mapa.firma, p.nombre, t);
    for (const [b, i] of caen) { st.puestos++; if (!st.justo || b - t < st.justo) { st.justo = Math.round((b - t) * 1000) / 1000; st.justoA = P.jug[i].nombre; } } const quien1 = caen.length > 2 ? `${P.jug[caen[0][1]].nombre} y ${caen.length - 1} más` : caen.map(c => P.jug[c[1]].nombre).join(' y ');
    let chico = '', col = '#fff', gran = fmt(t); C.t = t; if (!record || t < record.t) { chico = record ? `🏆 ¡Récord del circuito! El anterior: ${fmt(record.t)} de ${record.name}` : '🏆 Primer récord del circuito'; if (record) col = '#ffd35a'; record = { t, name: p.nombre, ghost: rec, cp: cps, cuando: Date.now() }; apuntaRecord(); }
    const falta = pz >= 0 ? `${Math.max(.001, j.best - P.m.j[pz].best).toFixed(3)} s para adelantar a ${P.jug[pz].nombre}` : '';
    if (x.lider) { col = '#8cff2e'; gran = (solo ? '' : '👑 ') + gran; const l = solo ? 'Tu mejor vuelta' : 'Vas primero'; chico = chico || (x.ref != null ? `${l}: ${dif(x.dif)}` : l); }
    else if (caen.length) { col = '#8cff2e'; gran = '▲ ' + gran; chico = `Adelantas a ${quien1} · vas ${x.puesto}.º`; }
    else if (solo) { col = '#ff6b5e'; chico = `A ${x.dif.toFixed(3)} s de tu mejor vuelta`; }
    else if (x.mejora && x.antes != null) { col = '#ffc21a'; chico = `Mejoras ${(x.antes - t).toFixed(3)} s · te faltan ${falta}`; }
    else { col = '#ff6b5e'; chico = va === yo ? `Sigues tú: te faltan ${falta}` : falta ? `Te faltan ${falta}` : `Vas ${x.puesto}.º`; }
    if (med >= 0 && (medA < 0 || med < medA)) chico += ` · ${mapa.oro[med][0]} ${['Diamante', 'Oro', 'Plata', 'Bronce'][med]}`; if (j.fuel <= 0) chico += ' · ⛽ Ya no corres más'; pop(gran, col, 2600, chico); x.lider ? A.victoria() : caen.length ? A.adelanta() : A.llega(); golpeLuz = .35; fin.x = x;
  } else { T.seca(P); pop('⛽ Sin gasolina', '#ff6b5e', 2300, j.best != null ? 'Tu mejor: ' + fmt(j.best) : 'La vuelta a medias no cuenta'); A.beep(160, .6, 'sawtooth', .25); }
  state = 'result'; sigue = T.siguiente({ jug: P.jug, m: { ...P.m } }); fin.sigue = sigue === P.m.cur; fin.dura = fin.sigue ? 2.3 : 2.7; tabla(); marcador(1);
}
/** El récord se guarda por circuito; si el mapa era al azar, se guarda también el mapa para poder volver a él. */
function apuntaRecord() { if (mapa.clave?.[0] !== 'f' && mapa.clave?.[0] !== 'm') AR.guardaMapa(mapa, 'azar'); if (!AR.ponRecord(mapa.firma, record)) pop('El récord no se ha podido guardar', '#ffc21a', 2500, 'El navegador no deja guardar más cosas'); marcadorRecord(); }
function finMapa() {
  const o = T.cierraMapa(P, mapa.oro[1][1]), g = o[0]; state = 'podio'; hud(false); quita(); guardaPartida(1); coloca(); if (P.m.j[g].best != null) { car.viste(pinta(P.jug[g]), P.jug[g].num, null, estilo(cfg, P.jug[g].nombre)); A.victoria(); }
  rep.pon(o.filter(i => P.m.j[i].best != null && P.m.j[i].mejorG?.length > 9).map(i => ({ g: P.m.j[i].mejorG, t: P.m.j[i].best, halo: .06, pint: pinta(P.jug[i]), color: claro(P.jug[i]), num: P.jug[i].num, nombre: P.jug[i].nombre, ...estilo(cfg, P.jug[i].nombre) })), tr); repeSale = panelMapa; panelMapa();
}
const caido = () => { const i = T.cae(P); if (!P.elim) return ''; if (i < 0) return '<p>Nadie ha acabado: no cae nadie.</p>'; const q = P.jug[i], n = T.vivos(P).length; return `<p class="cae">❌ Cae <b style="color:${claro(q)}">${esc(q.nombre)}</b>${n > 1 ? `. Quedan ${n}.` : ''}</p>`; };
function panelMapa() {
  const o = T.orden(P), g = o[0], hay = P.m.j[g].best != null, solo = P.jug.length === 1, med = t => t == null ? '' : mapa.oro.find(m => t <= m[1])?.[0] || '';
  panel(`<p class="sub">${tituloMapa()} · ${esc(mapa.nombre)}</p><h2 style="color:${hay ? claro(P.jug[g]) : '#fff'}">${hay ? (solo ? '' : '🏁 ') + esc(P.jug[g].nombre) : 'Nadie ha acabado'}</h2><table class="res">${o.map((i, k) => { const q = P.jug[i], m = P.m.j[i]; return `<tr style="--c:${pinta(q)};--k:${k}"><td>${k + 1}</td><td style="color:${claro(q)}">${esc(q.nombre)}</td><td>${fmt(m.best)} ${med(m.best)}</td><td>${detras(m.best, P.m.j[o[0]].best)}</td>${solo ? '' : P.elim ? `<td>${q.caido === P.n ? '❌' : '✅'}</td>` : `<td>+${q.ult}</td><td><b>${q.puntos}</b></td>`}</tr>`; }).join('')}</table>${record ? `<p>🏆 Récord del circuito: <b>${fmt(record.t)}</b> de <b>${esc(record.name)}</b></p>` : ''}${caido()}${bot(T.quedan(P) ? 'sigmapa' : 'final', T.quedan(P) ? (P.copa ? 'Siguiente carrera ▶' : 'Siguiente mapa ▶') : solo ? 'Terminar ▶' : 'Ver el podio ▶', 1)}${rep.on ? bot('repe', '🎬 Ver la repetición entera') : ''}${botFav(mapa)}`, 'lado');
}
// la repetición se ve detrás de la clasificación; a pantalla completa se sale con cualquier botón
let repeSale = null, repeVe = false; function repe() { if (!rep.on) return; panel(''); rep.empieza(); veloA = 0; } const saleRepe = () => repeSale?.();
function veRecord() { if (!record?.ghost) return; const c = hoja.clave; state = 'podio'; const n = 1; car.viste(COLORES[2][1], n, null, { n: record.name }); rep.pon([{ g: record.ghost, t: record.t, halo: .06, pint: COLORES[2][1], color: '#ffd35a', num: n, nombre: '🏆 ' + record.name }], tr); repeSale = () => { rep.quita(); state = 'menu'; demo(); circ(c); }; repe(); }
// ---------- ideas para mejorar el juego ----------
// Al salir del podio final se pregunta una vez por partida, y se puede saltar. Se guardan en este navegador, con las de los demás juegos (src/ideas.js).
const JUEGO = 'Schanzer GP', RAPIDAS = ['Más circuitos en ciudades', 'Más coches', 'Más piezas raras', 'Copas más cortas', 'Más fácil', 'Más difícil']; let idea = '', tIdea = false, finDe = null, ideaDe = null, ideaVa = 'menu', ideasDe = [];
function pideIdea() {
  const n = IDEAS.lee().length; panel(`<h2>💡 ¿Alguna idea?</h2><p class="sub">Qué cambiaríais o qué le añadiríais a Schanzer GP. Se puede saltar.</p><input id="idea" maxlength="400" placeholder="Escribe aquí la idea" aria-label="Tu idea" value="${esc(idea).replace(/"/g, '&quot;')}"><div class="chips ides">${RAPIDAS.map((t, i) => `<button class="nav" data-a="ideap:${i}">${t}</button>`).join('')}</div>
  <div class="dosb">${ent.visto ? bot('ideat', '✍️ Con el mando') : ''}${bot('ideae', 'Enviar idea')}</div>${bot('ideas', ideasDe.length ? 'Seguir ▶' : 'Saltar ▶', 1)}${ideasDe.map(t => `<p class="idea">✅ ${esc(t)}</p>`).join('')}<p class="mini">Se guardan solo en este navegador${n ? `, y se leen en Opciones o en la página de inicio de los juegos (${n})` : ''}.</p>`, 'lado', 'ideas');
}
function verIdeas() { const L = IDEAS.lee().slice().reverse(); panel(`<h2>💡 Ideas</h2>${L.length ? `<p class="sub">Las que se han dejado en este navegador, de todos los juegos.</p>${L.slice(0, 14).map(x => `<p class="idea"><b>${esc(x.j)}</b> ${esc(x.t)}${x.q ? ` <small>${esc(x.q)}</small>` : ''}</p>`).join('')}${L.length > 14 ? `<p class="mini">Y ${L.length - 14} más: salen todas al copiarlas.</p>` : ''}${bot('ideac', '📋 Copiar todas')}` : '<p class="sub">Todavía no hay ninguna. Al acabar una partida se pregunta si alguien tiene una.</p>'}${bot('opciones', 'Volver', 1)}`, 'lado ancho', 'opciones'); }
async function copiaIdeas() { try { await navigator.clipboard.writeText(IDEAS.texto()); pop('📋 Copiadas', '#8cff2e', 1800); } catch { pop('No se han podido copiar', '#ff6b5e', 2600, 'El navegador no deja usar el portapapeles'); } }
function final() {
  finDe = P;
  const o = T.final(P), q = o.map(i => P.jug[i]), solo = q.length === 1, pr = T.premios(P), cop = laCopa(), nc = cop ? COPAS.indexOf(cop) + 1 : 0;
  if (!P.contada) { P.contada = 1; if (!solo) { for (const [i, j] of q.entries()) { const y = ficha(cfg, j.nombre); y.j = (y.j || 0) + 1; if (!i && j.puntos) y.g = (y.g || 0) + 1; } guardaCfg(); } if (cop) P.marcaCopa = AR.ganaCopa(cop.id, q[0].puntos ? q[0].nombre : '', q[0].c, P.jug.filter(j => j.hechos === P.mapas).map(j => [j.nombre, j.suma])); } const gc = cop && AR.copa(cop.id); state = 'final'; hud(false); quita(); try { localStorage.removeItem('ca.partida'); } catch { } coloca(); const w = q[0]; if (w.puntos) { car.viste(pinta(w), w.num, null, estilo(cfg, w.nombre)); A.victoria(); confeti(); }
  const e = (i, h) => q[i] ? `<div style="--k:${2 - i}"><b>${esc(q[i].nombre)}</b><i style="--c:${claro(q[i])};height:${h}%;color:${tinta(q[i])}">${i + 1}</i></div>` : '<div></div>';
  panel(`<p class="sub">Final · ${cop ? `${cop.icono} ${cop.nombre}` : `${P.elim ? 'Eliminación · ' : ''}${P.n} ${P.n === 1 ? 'mapa' : 'mapas'}`}</p><h2 style="color:${claro(w)}">${w.puntos ? (solo ? '' : '🏆 ') + esc(w.nombre) : 'Sin ganador'}</h2>${cop && w.puntos ? `<p>Se lleva la <b>${cop.nombre}</b>${gc?.veces[w.nombre] > 1 ? `, y ya son ${gc.veces[w.nombre]}` : ''}.${P.marcaCopa ? ` Mejor suma de las cinco: <b>${minutosDe(gc.t)}</b> de ${esc(gc.tn)}.` : ''}</p>` : ''}${solo ? '' : `<div class="podio">${e(1, 58)}${e(0, 78)}${e(2, 42)}</div>`}<table class="res">${q.map((j, i) => `<tr style="--c:${pinta(j)};--k:${i}"><td>${i + 1}</td><td style="color:${claro(j)}">${esc(j.nombre)}</td><td>${j.victorias} ${j.victorias === 1 ? 'mapa' : 'mapas'}</td><td>${P.elim ? j.caido ? `❌ mapa ${j.caido}` : '👑 En pie' : `<b>${j.puntos}</b> ${j.puntos === 1 ? 'punto' : 'puntos'}`}</td></tr>`).join('')}</table>${COPAS[nc] && cop ? bot('sigcopa', `Siguiente: ${COPAS[nc].icono} ${COPAS[nc].nombre} ▶`, 1) + `<div class="dosb">${bot('otra', 'Revancha')}${bot('menu', 'Menú')}</div>` : bot('otra', 'Revancha', 1) + bot('menu', 'Menú')}${pr.length ? `<div id="prem"><h3>Premios de la partida</h3>${pr.map(x => `<div><i>${x.icono}</i><p><b style="color:${claro(P.jug[x.i])}">${esc(P.jug[x.i].nombre)}</b> · ${x.nombre}<small>${esc(x.texto)}</small></p></div>`).join('')}</div>` : ''}`, 'lado', 'menu');
}
/** La partida se guarda en cada turno. Las sombras van empaquetadas, y si aun así no caben, sin ellas. */
function guardaPartida(cierra) {
  if (!P?.m || P.prueba) return; if (cierra && !T.quedan(P)) return; const { casa, oro, firma: _, ...m } = mapa, j = P.m.j.map(j => ({ ...j, ghost: AR.empaca(j.ghost), mejorG: !j.mejorG ? 0 : j.mejorG === j.ghost ? 1 : AR.empaca(j.mejorG) })), g = { v: 1, sin: 1, fis: F.P.ver, cuando: Date.now(), P: { ...P, m: { ...P.m, ghost: null, j } }, mapa: { ...m, casa: { t: casa.t, cp: casa.cp, f: casa.f, k: casa.k, humano: casa.humano } } };
  if (!save('ca.partida', g)) { for (const x of j) x.ghost = x.mejorG = null; save('ca.partida', g); }
}
const abreSombras = m => { for (const j of m.j) { j.ghost = AR.desempaca(j.ghost); j.mejorG = j.mejorG === 1 ? j.ghost : j.mejorG ? AR.desempaca(j.mejorG) : null; } m.ghost = m.lider >= 0 ? m.j[m.lider].mejorG || m.j[m.lider].ghost : null; };
async function sigue() { const g = guardada(); if (!g) return menu(); A.unlock(); noDuermas(); if (tactil) aPantalla(1); const yo = ++flujo; P = g.P; abreSombras(P.m); for (const q of P.jug) { q.st = { ...T.cuentas(), ...q.st }; q.c ??= (q.num - 1) % 8; } panel(''); state = 'obra'; obra = { fase: 'busca', t: 0 }; veloA = 1; const m = g.mapa; if (m.fijo !== undefined) m.clave ||= 'f' + m.fijo; if (!(m.casa?.k > 0)) m.casa = await tiempoCasa(m.layout, m.y0); if (yo !== flujo) return; await espera(200); if (!await monta(m) || yo !== flujo) return; veloA = 0; P.m.cur >= 0 && P.m.j[P.m.cur].fuel > 0 && P.m.cur !== P.m.lider || P.jug.length === 1 && P.m.j[0].fuel > 0 ? listo() : turno(); }

function pausa() {
  if (paused || state !== 'run' && state !== 'count') return; paused = true; A.engine(null); const x = esXbox(), b = (a, t, c) => bot(a, t + (c && ent.visto ? ` <small>${c}</small>` : '')), fin = !hayTiempos() || T.quedan(P);
  panel(`<h2>Pausa</h2>${bot('resume', 'Seguir', 1)}${b('retry', 'Reiniciar vuelta', x ? 'B' : '○')}${b('control', 'Volver al último control', x ? 'Y' : '△')}${P.prueba ? bot('evuelve', '🛠 Volver al editor') : `${P.jug.length > 1 ? bot('pasa', '🏳 Rendirse en este mapa') : ''}${bot('salta', fin ? '⏭ Siguiente circuito' : '🏁 Acabar la partida')}${fila('giro')}${fila('sombra')}`}<div class="dosb">${bot('camara', '📷 Cámara')}${bot('mute', '🔊 Sonido')}${bot('musica', '🎵 Música')}</div><div class="dosb">${bot('ayuda', '🎮 Mando y reglas')}${bot('menu', 'Salir al menú')}</div>`, 'lado', 'resume');
}
function despausa() { paused = false; panel(''); last = 0; }
/** Rendirse: se queda sin gasolina en este mapa y corre el que ahora vaya último. */
function pasa() { paused = false; A.engine(null); T.seca(P); panel(''); turno(); }
function action(a) {
  A.unlock(); confirma(); let z; [a, z] = a.split(/:(.*)/); if (/^(otra|sigcopa|menu)$/.test(a) && P && finDe === P && ideaDe !== P && state === 'final') { ideaDe = P; ideaVa = a; idea = ''; ideasDe = []; A.elige(); return pideIdea(); } if (!/^(camara|t|tborra|ayuda)$/.test(a)) A.elige(); else if (a !== 'camara') A.pasa();
  ({ start: () => empieza(), sigue, opciones, mandomovil, piezas, circuitos, circ: () => circ(z), corre: () => empieza(z || hoja.clave), salta, ficha: fichaMapa, piezas0: () => { cfg.pide = {}; cfg.resto = cfg.ritmo = 'sorpresa'; guardaCfg(); mismo(piezas); }, fav: () => { if (state === 'menu') { ponFav({ ...hoja.m, clave: hoja.clave, nombre: hoja.nombre, tema: hoja.tema }); hoja = { ...hoja, ...deClave(hoja.clave) }; return mismo(pintaHoja); } ponFav(mapa); mismo(state === 'podio' ? panelMapa : fichaMapa); },
    copas, copa: () => verCopa(+z), correcopa: () => { cfg.modo = 'copas'; guardaCfg(); empieza(); }, sigcopa: () => { cfg.copa = Math.min(COPAS.length - 1, COPAS.indexOf(laCopa()) + 1); cfg.modo = 'copas'; guardaCfg(); empieza(); }, otra: () => empieza(ultimo),
    elegir, marca: () => { const i = cfg.sel.indexOf(z); if (i >= 0) cfg.sel.splice(i, 1); else if (cfg.sel.length >= 20) return pop('Hasta 20 circuitos', '#ffc21a', 1500); else cfg.sel.push(z); guardaCfg(); mismo(elegir); if (cfg.modo === 'elegir') previa(); }, sel0: () => { cfg.sel = []; guardaCfg(); mismo(elegir); }, corresel: () => { if (!seleccion().length) return pop('Marca al menos un circuito', '#ffc21a', 1800); cfg.modo = 'elegir'; guardaCfg(); empieza(); }, favq: () => { const c = deClave(z); ponFav({ ...c.m, clave: z, nombre: c.nombre, tema: c.tema }); mismo(repinta); }, retoca: () => editor({ ...(hoja.como === 'mano' ? { id: hoja.m.id } : {}), nombre: mapa.nombre, tema: mapa.tema, semilla: mapa.semilla, piezas: desmonta(mapa), humano: mapa.casa.humano ? { t: mapa.casa.t, cp: mapa.casa.cp } : null }), comparte: () => comparte(state === 'editor' ? ed.mapa() : mapa), brec: () => { if (deVerdad('brec')) { AR.borraRecord(AR.firma(hoja.m.layout)); record = null; mismo(pintaHoja); } }, bmapa: () => { if (deVerdad('bmapa')) { AR.borraMapa(hoja.clave.slice(1)); circuitos(); } },
    ideap: () => { idea = (idea.trim() ? idea.trim().replace(/[.,;]?$/, '. ') : '') + RAPIDAS[z]; mismo(pideIdea); }, ideat: () => { tIdea = true; escribe = idea; teclas(); }, ideae: () => { const t = IDEAS.limpia(idea); if (!t) return pop('Escribe o elige una idea', '#ffc21a', 1600); if (IDEAS.guarda(JUEGO, t, '')) ideasDe.unshift(t); idea = ''; pideIdea(); }, ideas: () => action(ideaVa), verideas: verIdeas, ideac: copiaIdeas, repe, record: veRecord, piloto: () => piloto(+z), pant: () => mismo(() => piloto(pil - 1)), psig: () => mismo(() => piloto(pil + 1)), teclas: () => teclas(), t: () => tecla2(z), tborra: () => { escribe = escribe.slice(0, -1); teclas(true); }, tlisto: () => { if (tIdea) { tIdea = false; idea = escribe.trim(); return pideIdea(); } renombra(cfg, pil, escribe.trim()); guardaCfg(); piloto(pil); }, crear, ebor: () => editor(AR.borrador()), enuevo: () => editor({ piezas: [{ k: 'curva', lado: 1, grados: 90, radio: 70 }], tema: temaLibre() }), eazar: eAzar, emas: () => edita(() => ed.anade() || pop('No caben más piezas', '#ffc21a'), 'et'), emenos: () => edita(() => ed.quita()), edes: () => edita(() => ed.deshace()), eprueba: pruebaMapa, eguarda: guardar, eguarda2: () => { vuelveEditor(); guardar(); }, eok: guardado, evuelve: () => { if (state === 'editor') pintaEditor(); else vuelveEditor(); }, esal: () => { quita(); menu(); }, nombres, ayuda: () => ayuda(z), prueba, menu, final, turno, go: () => sal(2.4), otro: () => { P.vistos?.pop(); construye(); }, sigmapa: otroMapa, resume: despausa, retry: () => { despausa(); if (state === 'run') reinicia(true); }, control: () => { despausa(); alControl(); }, pasa, pantalla: () => aPantalla(), instala: () => { sinred.instala?.prompt(); sinred.instala = null; mismo(opciones); }, volver: () => { if (paused) { paused = false; pausa(); } else menu(); }, camara: () => { cam.modo ^= 1; if (enCurso()) { ficha(cfg, quien().nombre).cam = cam.modo; guardaCfg(); } pop(cam.modo ? 'Cámara en el capó' : 'Cámara de detrás', '#fff', 900); }, mute: () => pop(A.toggleMute() ? 'Sonido apagado' : 'Sonido encendido'), musica: () => { cfg.music = !cfg.music; guardaCfg(); A.musica(cfg.music); pop(cfg.music ? 'Música encendida' : 'Música apagada'); } })[a]?.();
}
$('#c').addEventListener('click', () => { if (state === 'podio' && !abierto()) saleRepe(); });
$('#over').addEventListener('click', e => { const f = e.target.closest('[data-f]'); if (f) { const v = e.target.closest('[data-v]')?.dataset.v, i = INDICE[f.dataset.f]; foco = Math.max(0, navs().indexOf(f)); if (v !== undefined && i) { if (+v !== i()) cambia(f.dataset.f, v - i()); } else if (e.target.closest('[data-d]') || !i) cambia(f.dataset.f, +(e.target.closest('[data-d]')?.dataset.d || 1)); return; } const b = e.target.closest('[data-a]'), n = navs().indexOf(e.target.closest('.nav')); if (n >= 0) { foco = n; if (conFoco) marca(); } if (b) action(b.dataset.a); });
$('#over').addEventListener('input', e => { if (e.target.id === 'enom') { ed.m.nombre = e.target.value.trim() || ed.m.nombre; ed.guardado = false; return; } if (e.target.id === 'idea') { idea = e.target.value; return; } if (e.target.id === 'pnom') { tecleado = e.target.value; $('#pnt').textContent = tecleado.trim() || 'Sin nombre'; } });
$('#over').addEventListener('change', e => { if (e.target.id === 'pnom') { confirma(); if ($('#pnom')) mismo(() => piloto(pil)); } });

// el plano del editor con el dedo o el ratón: tocar elige pieza, arrastrar gira y pellizcar o la rueda acercan
{ const D = new Map(), lienzo = $('#c'); let movido = 0, sep = 0; const en = () => state === 'editor' && ed?.plano, fuera = e => { if (!D.delete(e.pointerId) || !en()) return; if (e.type === 'pointerup' && !D.size && movido < 9 && $('#edi')) { const k = ed.plano.toca(e.clientX, e.clientY); if (ed.ve(k)) { A.pasa(); mismo(pintaEditor); } } };
  lienzo.addEventListener('pointerdown', e => { if (!en()) return; A.unlock(); if (!D.size) movido = 0; D.set(e.pointerId, [e.clientX, e.clientY]); sep = 0; try { lienzo.setPointerCapture(e.pointerId); } catch { /* da igual */ } });
  lienzo.addEventListener('pointermove', e => { const a = D.get(e.pointerId); if (!a || !en()) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; movido += Math.abs(dx) + Math.abs(dy); a[0] = e.clientX; a[1] = e.clientY; if (D.size === 1) { if (movido > 8) ed.plano.gira(dx, dy); } else if (D.size === 2) { const [p, q] = [...D.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (sep) ed.plano.acerca(sep / d); sep = d; } });
  for (const t of ['pointerup', 'pointercancel']) lienzo.addEventListener(t, fuera); lienzo.addEventListener('wheel', e => { if (en()) { e.preventDefault(); ed.plano.acerca(Math.exp(e.deltaY * .0012)); } }, { passive: false }); }

/** Mueve la selección al botón que hay en esa dirección en la pantalla; por arriba y por abajo da la vuelta. */
function mueveFoco(dir) {
  const l = navs(), v = /arriba|abajo/.test(dir), mas = /abajo|der/.test(dir) ? 1 : -1; if (l.length < 2 || !l[foco]) return false; if (v && l[foco].closest('.rej')) { foco += mas; return true; }
  const A = l[foco].getBoundingClientRect(), c = r => v ? (r.top + r.bottom) / 2 : (r.left + r.right) / 2, t = r => v ? [r.left, r.right] : [r.top, r.bottom], [a0, a1] = t(A); let k = -1, m = 1e9, z = -1, mz = 1e9;
  l.forEach((e, i) => { if (i === foco) return; const r = e.getBoundingClientRect(), d = (c(r) - c(A)) * mas, [b0, b1] = t(r), hueco = Math.max(0, b0 - a1, a0 - b1), lado = Math.abs(b0 + b1 - a0 - a1) / 2; if (!v && hueco > 0) return; if (d > (v ? A.height : Math.min(A.width, r.width)) * .4) { const p = d + hueco * 4 + lado * .3; if (p < m) { m = p; k = i; } } else if (v) { const p = d * 9 + lado; if (p < mz) { mz = p; z = i; } } });
  if (k < 0) k = v ? z : -1; if (k < 0) return false; foco = k; return true;
}
/** En un panel largo, arriba y abajo desplazan antes de saltar a un botón lejano: así se llega a ver lo que no se puede elegir. */
function rueda(s) { const c = $('#over .card'), e = navs()[foco]; if (!c || !e || !/arriba|abajo/.test(s)) return false; const d = s === 'abajo' ? 1 : -1, q = d > 0 ? c.scrollHeight - c.clientHeight - c.scrollTop : c.scrollTop; if (q < 2) return false; const y = x => { const r = x.getBoundingClientRect(); return (r.top + r.bottom) / 2; }, k = c.getBoundingClientRect(), p = c.clientHeight * .6; if (navs().some(x => x !== e && (y(x) - y(e)) * d > 4 && (d > 0 ? y(x) < k.bottom + p : y(x) > k.top - p))) return false; c.scrollTop += d * Math.min(q, p); return true; }
/** Todo lo que se pulsa, venga del mando, del teclado o de la pantalla. */
const ALIAS = { triangulo: 'control', cuadrado: 'control', l1: 'camara', r1: 'camara' }, TALLER = { l1: () => edita(() => ed.elige(-1)), r1: () => edita(() => ed.elige(1)), triangulo: () => action('emas'), cuadrado: () => action('emenos'), reinicia: () => action('emenos'), deshace: () => action('edes') }; TALLER.antes = TALLER.l1; TALLER.despues = TALLER.r1; TALLER.anade = TALLER.triangulo;
function suceso(s) {
  if (state === 'editor' && $('#edi') && TALLER[s]) return TALLER[s]();
  if (abierto() && lr && /^(l1|r1|antes|despues)$/.test(s)) return action(lr[/^(l1|antes)$/.test(s) ? 0 : 1]); if (abierto() && s === 'cuadrado') { const e = navs()[foco]?.querySelector('[data-a^=favq]'); if (e) return action(e.dataset.a); }
  s = ALIAS[s] || s;
  if (s === 'sinmando') { if (state === 'menu') menu(); return; } if (s === 'conectado') { pop('🎮 Mando conectado', '#8cff2e'); conFoco = true; marca(); return; } if (s === 'desconectado') { pop('🎮 Mando desconectado', '#ffc21a'); return pausa(); } if (s === 'mudo') return action('mute'); if (s === 'pantalla') return aPantalla();
  if (abierto()) {
    if (probando) { if (s === 'escape' || s === 'enter') action('ayuda:mando'); return; } const l = navs(), e = l[foco];
    if (/^(arriba|abajo|izq|der)$/.test(s)) { conFoco = true; if (rueda(s)) { A.pasa(); return; } if (/izq|der/.test(s) && e?.dataset.f) cambia(e.dataset.f, s === 'der' ? 1 : -1); else if (mueveFoco(s)) A.pasa(); return marca(); }
    if (/^(ok|enter|espacio)$/.test(s)) { const b = conFoco || s === 'ok' ? e : l.find(x => x.classList.contains('big')); if (!b) return; if (b.dataset.f) return cambia(b.dataset.f, 1), marca(); return action(b.dataset.a); }
    if (/^(o|escape|borra)$/.test(s)) { if (atras) action(atras); return; } if (s === 'pausa') { if (paused) despausa(); else l.find(x => x.classList.contains('big'))?.click(); } return;
  }
  if (state === 'podio') { if (/^(ok|enter|espacio|o|escape|borra|pausa|reinicia)$/.test(s)) saleRepe(); return; }
  if (state === 'obra') { if (/^(ok|enter|espacio|o)$/.test(s)) saltaObra(); return; }
  if (state === 'result') { if (fin.t > .55 && /^(ok|enter|espacio|o|reinicia|borra)$/.test(s)) turno(); return; }
  if (/^(o|reinicia|borra)$/.test(s)) reinicia(); else if (/^(control|enter)$/.test(s)) alControl(); else if (/^(pausa|escape)$/.test(s)) pausa(); else if (s === 'camara') action('camara');
}
ent.dedo = cfg.dedo; tacto($('#vol'), $('#pomo'), $('#tb'), $('#ta'), () => A.unlock()); $('#tx').addEventListener('click', () => finge('reinicia')); $('#tp').addEventListener('click', () => finge('pausa'));
document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('visibilitychange', () => { if (document.hidden) pausa(); else if (P) noDuermas(); });

// si hay una versión más nueva publicada, se carga sola (nunca en mitad de una partida)
async function nueva() { if (!VER || !/^https?:$/.test(location.protocol) || state !== 'menu') return; try { const v = (await (await fetch('version.json?' + Date.now(), { cache: 'no-store' })).json()).juego; if (!/^[0-9a-f]{8}$/.test(v) || v === VER || sessionStorage.getItem('ca.ver') === v || state !== 'menu') return; sessionStorage.setItem('ca.ver', v); renueva(); const u = new URL(location.href); u.searchParams.set('v', v); location.replace(u); } catch { /* sin conexión o sin permiso: se sigue con esta */ } }
setTimeout(nueva, 1500); setInterval(nueva, 60000);

// ---------- bucle ----------
let auto = false, soplo = 0, ventaja = 0, fuego = 0, eraTurbo = false, mar = 1, hitCool = 0, humoT = 0, chispaT = 0, bots = { steer: 0, gas: 1, brake: 0 }, demoT = 0; const ev = { hit: 0, lado: 0, cae: 0, tierra: 0, chof: 0, p: new THREE.Vector3() }, quieto = { steer: 0, gas: 0, brake: .35, digital: false };
/** Apunta dónde está el coche, para su sombra (30 veces por segundo; la primera, justo al arrancar). */
function graba() { const p = C.p, q = C.q, r = Math.round; rec.push([r(p[0] * 100) / 100, r(p[1] * 100) / 100, r(p[2] * 100) / 100, r(q[0] * 1e3) / 1e3, r(q[1] * 1e3) / 1e3, r(q[2] * 1e3) / 1e3, r(q[3] * 1e3) / 1e3]); }
function paso(i, dt) { const f = C.fell; F.step(tr, C, i, dt); if (C.hit > ev.hit) { ev.hit = C.hit; ev.lado = C.raspaLado; } if (C.landed > ev.cae) ev.cae = C.landed; if (C.tierra > ev.tierra && !C.moja) { ev.tierra = C.tierra; ev.p.fromArray(C.pTierra); } if (C.chof) { ev.chof = C.chof; ev.p.fromArray(C.pTierra); } if (C.fell !== f) { planta(); if (state === 'run' && C.fell !== f) A.burst(900, .3, .25, 200); } }
function tick(dt) {
  if (state === 'count') { const a = Math.ceil(countT / .8); countT -= dt; const b = Math.ceil(countT / .8); if (countT <= 0) { state = 'run'; bum($('#count'), ''); A.beep(880, .45); pop('¡YA!', '#8cff2e', 550); } else if (b !== a && b > 0) { bum($('#count'), b); A.beep(440, .16); } }
  else if (state === 'run') {
    const j = jug(); if (auto) bots = F.autopilot(tr, C, plan); if (!rec.length) { const m = auto ? bots : inp; if (!(m.gas > .1 || m.brake > .1)) return; graba(); } paso(auto ? bots : inp, dt); if (j.fuel > 0 && (j.fuel -= dt) <= 0) { j.fuel = 0; pop('⛽ Sin gasolina', '#ffc21a', 2300, 'Acaba esta vuelta: es la última', true); A.beep(160, .6, 'sawtooth', .25); } recT += dt; if (recT >= 1 / 30) { recT -= 1 / 30; graba(); }
    if (cpN < tr.cps.length && C.sTot >= tr.cps[cpN] && !C.ido && F.dentro(C)) { const o = contra(), t = Math.round((C.t - (C.sTot - tr.cps[cpN]) / Math.max(5, C.vel)) * 1000) / 1000, en = q => q?.cp?.length === tr.cps.length ? t - q.cp[cpN] : null, d = en(o), d1 = o.i >= 0 && o.i !== P.m.lider ? en(P.m.j[P.m.lider]) : null; if (d != null) ventaja = d; cps.push(t); ultCp = { s: tr.cps[cpN], d: clamp(C.d, -6, 6), v: Math.max(18, C.vel) }; parcial(d == null ? tr.nombres?.[cpN] || 'CONTROL ' + (cpN + 1) : (tr.nombres ? tr.nombres[cpN] + ' · ' : '') + o.nombre, d == null ? fmt(t) : dif(d), d == null ? '#fff' : d <= 0 ? '#8cff2e' : '#ff6b5e', d1 == null ? '' : '1.º ' + dif(d1)); A.control(cpN, d == null || d <= 0); cpN++; }
    if (C.parado > 1.1 && clock - atasco > 6) { atasco = clock; pop('Marcha atrás', '#ffc21a', 2600, (ent.visto ? (esXbox() ? 'Mantén LT, o pulsa Y' : 'Mantén L2, o pulsa △') : tactil ? 'Mantén FRENO, o ve al último control desde la pausa' : 'Mantén ↓, o pulsa Intro') + (tactil && !ent.visto ? '' : ' para volver al último control')); } if (C.vel > 6 && !C.air && C.f[0] * C.q2.t[0] + C.f[1] * C.q2.t[1] + C.f[2] * C.q2.t[2] < -.4 && C.v[0] * C.q2.t[0] + C.v[1] * C.q2.t[1] + C.v[2] * C.q2.t[2] < -4) { if ((reves += dt) > .7 && clock - atasco > 3) { atasco = clock; pop('↻ Vas al revés', '#ffc21a', 1800); } } else reves = 0;
    if (C.ido > .15 && !avisado) { avisado = true; quien().st.fuera++; A.fuera(); pop('¡FUERA DEL MAPA!', '#ff6b5e', 1700, ent.visto ? (esXbox() ? 'B reinicia la vuelta' : '○ reinicia la vuelta') : tactil ? '↺ reinicia la vuelta' : 'R reinicia la vuelta'); } else if (!C.ido) avisado = false; veloA = C.idoG > F.FUERA - .22 || C.ido > 3.18 ? 1 : 0;
    { const q = quien().st; if (C.vel > q.v) q.v = C.vel; if (C.air && !C.ido && C.airT > q.aire) q.aire = C.airT; }
    if (C.done) acabaIntento('vuelta');
  } else if (state === 'result') { if (C.vel > .5) { C.done = false; const t = C.t, s = C.sTot; C.sTot = 0; const a = F.autopilot(tr, C); quieto.steer = a.steer; quieto.brake = C.vel > 14 ? .35 : 0; paso(quieto, dt); C.t = t; C.sTot = s; } }
  else if (state === 'menu') { bots = F.autopilot(tr, C, plan); paso(bots, dt); if (C.done || C.parado > 3 || C.t > 150) { C = F.newCar(tr); planta(); } }
}
function avanza(dt) {
  if (paused || !tr) return; if (state === 'obra') avanzaObra(dt); if (state === 'result') { fin.t += dt; if (fin.t > fin.dura) return turno(); }
  if (/run|count|result|menu/.test(state) && !lucir) { acc += dt; while (acc >= F.DT) { A0.p.copy(A1.p); A0.q.copy(A1.q); tick(F.DT); guarda(A1); acc -= F.DT; } efectos(dt); }
}

// lo que se nota al conducir: humo, chispas, sacudidas, vibración. Una vez por cuadro, no por paso de la física
const nV = new THREE.Vector3(), vV = new THREE.Vector3(), lV = new THREE.Vector3(), pV = new THREE.Vector3(), K = [0, 0, 0, 0], POLVOS = [null, [.52, .24, .15], [.86, .93, 1]]; let vibraT = 0, bordeT = 0, firme = null;
function vib(k, ms) { if (state !== 'run') return; vibra(k, ms); if (tactil && k > .3 && clock - vibraT > .12) { vibraT = clock; try { navigator.vibrate?.(Math.min(60, ms * k * .4)); } catch { /* sin vibración */ } } }
function efectos(dt) {
  hitCool -= dt; humoT -= dt; chispaT -= dt; C.ido ? fx.suelo([0, 0, 0], [0, 1, 0], -piso(C.p[0], C.p[2])) : fx.suelo(C.p, C.n, C.h); nV.fromArray(C.n); vV.fromArray(C.v);
  if (ev.hit > 2) { cam.sacude(Math.min(1.2, ev.hit / 22)); if (hitCool <= 0) { A.golpe(Math.min(1, ev.hit / 25)); hitCool = .18; if (state === 'run') quien().st.golpes++; vib(Math.min(1, ev.hit / 18), 90 + ev.hit * 6); } fx.chispa(pV.fromArray(F.lateral(C, -ev.lado * 1.05, -.05, 1.8)), nV, vV, Math.min(3, ev.hit / 6)); }
  else if (C.raspa > .8 && C.vel > 15 && chispaT <= 0) { chispaT = .03; fx.chispa(pV.fromArray(F.lateral(C, -C.raspaLado * 1.05, -.1 + Math.random() * .3, Math.random() * 3.6 - 1.8)), nV, vV, .5); vib(.22, 40); }
  if (ev.cae > 4) { const k = Math.min(1, ev.cae / 24); cam.sacude(k * .9); A.cae(k); vib(k, 160); if (k > .3) for (let i = 0; i < 4; i++) if (C.toca[i]) fx.golpe(pV.fromArray(F.pieRueda(C, i)), nV, vV, k); } ev.hit = ev.cae = 0;
  // fuera del mapa: polvareda o salpicón, y un aviso; el fundido tapa la vuelta a la pista
  if (ev.chof) { fx.salpica(ev.p, vV, Math.min(1, ev.chof / 16)); A.chof(Math.min(1, ev.chof / 16)); cam.sacude(.7); vib(.8, 300); } else if (ev.tierra > 3) { const k = Math.min(1, ev.tierra / 24); fx.tierra(ev.p, vV, .25 + .75 * k); if (hitCool <= 0) { A.cae(k); A.golpe(k); hitCool = .1; } cam.sacude(k * 1.3); vib(k, 220); } ev.tierra = ev.chof = 0;
  if (C.boostT > 0 && !eraTurbo) { A.turbo(); vib(.35, 260); } eraTurbo = C.boostT > 0; soplo = eraTurbo ? 1 : Math.max(0, soplo - dt * 2.2); if (C.marcha !== mar) { if (C.marcha > mar && C.gas > .5) { fuego = 1; A.cambia(); } mar = C.marcha; } fuego = Math.max(0, fuego - dt * 7);
  if (state === 'run' && enBorde() && clock - bordeT > .07) { bordeT = clock; vib(.10 + .10 * Math.min(1, C.vel / 80), 70); cam.sacude(.16); }
  C.adoq = firme && !C.air && !C.ido ? TRAQUETEO[firme(C.s, C.d)] || 0 : 0; if (C.adoq > .7 && C.vel > 9 && clock - bordeT > .12) { bordeT = clock; vib(.05 + .06 * Math.min(1, C.vel / 45), 130); } // los adoquines se notan
  // cada rueda marca y echa humo solo mientras desliza
  const derr = clamp((C.dr - .15) * 1.2, 0, 1) * clamp(C.vel / 25, 0, 1), arr = C.gas > .6 && C.vel < 9 && state === 'run' ? 1 - C.vel / 9 : 0, blo = C.brake > .1 && C.vel > 8 ? .5 : 0; let mx = 0; for (let i = 0; i < 4; i++) { K[i] = C.toca[i] ? Math.max(C.e.desl[i] ? Math.max(derr * (i < 2 ? .6 : 1), blo, .16) : 0, i > 1 ? arr * .8 : 0) : 0; mx = Math.max(mx, K[i]); } C.chirria = C.air ? 0 : mx * 1.15;
  const hu = humoT <= 0; if (mx > .05) lV.fromArray(C.l); for (let i = 0; i < 4; i++) { const k = K[i]; if (k < .05) { fx.marca(i, pV, nV, lV, 0, 0); continue; } pV.fromArray(F.pieRueda(C, i)); const sup = C.sue[i]; fx.marca(i, pV, nV, lV, k, i < 2 ? .13 : .16, sup); if (hu && k > .22) fx.humo(pV, vV, nV, Math.min(1, k * 1.1), sup && POLVOS[sup]); }
  // en la tierra las ruedas de atrás levantan polvo aunque no derrapen
  if (hu && C.sue[0] === 1 && !C.air && C.vel > 12) for (const i of [2, 3]) if (C.toca[i]) { pV.fromArray(F.pieRueda(C, i)); fx.humo(pV, vV, nV, clamp(C.vel / 55, 0, .8), POLVOS[1]); }
  if (hu) humoT = 1 / 48;
}

// ---------- dibujo ----------
const piso = (x, z) => Math.max(tr.suelo ? tr.suelo(x, z) : -99, tr.agua ?? -99), MV = { comp: null, delta: 0, vel: 0, brake: 0, boost: 0, dr: 0 }, DB = { vel: 0, turbo: 0, velo: 0, golpe: 0, t: 0, coche: null };
function pintaCuadro(dt, alfa) {
  if (state === 'editor') { clock += dt; ed.plano.paso(dt, PANEL()); DB.vel = DB.turbo = DB.velo = DB.golpe = 0; DB.coche = null; DB.t = clock; DB.escena = ed.plano.es; return M.dibuja(ed.plano.cam, DB); } DB.escena = null;
  if (!tr) return; clock += dt; velo += clamp(veloA - velo, -dt * 4.2, dt * 4.2); golpeLuz = Math.max(0, golpeLuz - dt * 1.6); const corre = state === 'run' || state === 'menu', aire = state === 'obra';
  P0.lerpVectors(A0.p, A1.p, alfa); Q0.slerpQuaternions(A0.q, A1.q, alfa); car.root.position.copy(P0); car.root.quaternion.copy(Q0);
  const tele = rep.on && state === 'podio'; if (tele) { if (rep.paso(dt)) { rep.empieza(); velo = 1; } veloA = rep.t > rep.dura - .26 ? 1 : 0; P0.copy(rep.pos); Q0.copy(rep.q); car.root.position.copy(P0); car.root.quaternion.copy(Q0); rep.camara(cam.c, dt, piso); cam.snap = true; cam.lado(abierto() ? .85 : 0); pon('#rept', fmt(clamp(rep.t, 0, rep.dura - 2.4))); } const todo = tele && !abierto(); if (todo !== repeVe) { repeVe = todo; $('#repe').style.display = todo ? 'block' : 'none'; }
  if (tele) { /* la cámara ya está puesta */ } else if (aire) { if (obra.fase === 'sube' || obra.fase === 'remata') cam.obra(dt, tr, Math.min(obra.s, tr.length - 60), clock); else if (obra.fase === 'paseo') cam.dron(dt, tr, obra.s, clock, { alto: 24, atras: 70 }); else cam.general(dt, caja, clock); cam.lado(abierto() && innerWidth > innerHeight ? .55 : 0); }
  else if (/ready|podio|final/.test(state) || lucir && state === 'menu') { const ancho = innerWidth > innerHeight && !tactil, cl = ancho && conClas, pr = ancho && conPrem; cam.escaparate(dt, P0, Q0, C, clock, cl ? 1.22 : 1); cam.lado(cl ? .9 : 1, cl ? -.17 : pr ? .15 : 0); }
  else { if (C.ido > .12) cam.caida(dt, P0, C, piso); else if (state === 'menu' && !lucir) cam.cine(dt, P0, Q0, C, clock, tr.calle ? C.q2.w : tr.half); else cam.carrera(dt, P0, Q0, C, tr, soplo); cam.lado(state === 'menu' ? $('#over').classList.contains('ini') ? .95 : .9 : 0); }
  const vis = !aire && !(cam.modo === 1 && /run|count|result/.test(state)); car.root.visible = vis; car.detalle(!tele && (lucir || /ready|podio|final/.test(state))); U.uNorte.value.fromArray(tele ? rep.n : C.q2.n); if (vis) { MV.comp = C.comp; MV.delta = state === 'ready' || lucir ? Math.sin(clock * .8) * .35 : C.delta; MV.vel = lucir ? 0 : tele ? rep.v : corre || state === 'result' ? C.vel : 0; MV.brake = state === 'menu' ? bots.brake : state === 'result' ? .4 : state === 'run' ? (auto ? bots.brake : inp.brake) : 0; MV.boost = Math.max(soplo, fuego * .45); MV.dr = C.dr; car.mueve(MV, dt, clock); }
  if (state === 'run' && VES.length) { const cerca = C.ido > .12; riv.pinta(VES, C.t, { cam: cam.c, tr, yo: cerca ? null : P0, nivel: M.nivel }); } else if (tele) riv.pinta(rep.L, rep.t, { cam: cam.c, tr, nivel: Math.min(3, M.nivel + 1), rotulos: 8 }); else riv.quita();
  fx.paso(paused ? 0 : dt, M.h); const sp = C.vel / 91; DB.vel = state === 'menu' ? 0 : corre ? Math.max(0, sp - .42) * .95 + soplo * .45 : 0; DB.turbo = corre ? soplo : 0; DB.velo = velo; DB.golpe = golpeLuz * golpeLuz; DB.t = clock; DB.coche = vis ? car.root : null; if (!vis) U.uCocheN.value = 0; M.dibuja(cam.c, DB);
}
// ---------- marcador ----------
const marcadorRecord = () => { $('#meds').style.display = $('#rivalt').style.display = P?.prueba && mapa.casa.t >= 99 ? 'none' : ''; const e = $('#recor'); e.style.display = record && !P?.prueba && P?.m?.lider >= 0 && record.t !== P.m.j[P.m.lider].best ? '' : 'none'; if (record) e.firstChild.innerHTML = `🏆 ${fmt(record.t)} <small>${esc(record.name)}</small>`; };
const ult = {}, pon = (id, t) => { if (ult[id] !== t) { ult[id] = t; $(id).textContent = t; } }, est = (id, t) => { const k = id + '~'; if (ult[k] !== t) { ult[k] = t; $(id).style.transform = t; } };
function marcadorTurno() { const p = quien(), o = contra(), L = P.m.lider, dos = o.i >= 0 && o.i !== L; $('#hud').style.setProperty('--jug', claro(p)); $('#quien').style.color = tinta(p); $('#quien').style.textShadow = tinta(p) === '#fff' ? '' : 'none'; $('#nom').textContent = p.nombre; $('#mapa div').innerHTML = `<small>${P.prueba ? 'Prueba' : cuenta()}</small>${esc(mapa.nombre)}`; marcadorRecord(); $('#rivalt div').innerHTML = `<small>${dos ? 'Adelanta a' : 'A batir'}</small> ${fmt(o.t)} <small>${esc(o.nombre)}</small>`; $('#prim').style.display = dos ? '' : 'none'; if (dos) $('#meds').style.display = 'none'; if (dos) $('#prim div').innerHTML = `<small>1.º</small> ${fmt(P.m.j[L].best)} <small>${esc(P.jug[L].nombre)}</small>`; const b = jug().best, i = b == null ? 4 : mapa.oro.findIndex(m => b <= m[1]), s = mapa.oro.slice(0, i < 0 ? 4 : i).slice(-2); $('#meds div').textContent = s.length ? s.map(m => m[0] + ' ' + fmt(m[1])).join('  ') : '💎 ¡Todas las medallas!'; ponPlano(); tabla(); marcador(1); }
const nivelGas = f => f <= 0 ? '' : f < 10 ? 'low' : f / T.tanque(P) < .35 ? 'med' : ''; let miBarra = null;
/** Lo que le saca el primero, como en las carreras. */
const detras = (t, primero) => t == null || t === primero ? '' : `<s>+${(t - primero).toFixed(3)}</s>`;
const filas = (l, c) => { const o = T.orden(P), primero = P.m.j[o[0]].best; return l.map(i => { const q = P.jug[i], m = P.m.j[i]; return `<div class="tf${i === c ? ' yo' : ''}${m.fuel <= 0 ? ' no' : ''}"><div><span>${m.best == null ? '·' : o.indexOf(i) + 1}</span><em style="color:${claro(q)}">${i === P.m.lider ? '👑 ' : ''}${esc(q.nombre)}</em>${detras(m.best, primero)}<b>${fmt(m.best)}</b></div><u class="${nivelGas(m.fuel)}"><i data-g="${i}" style="transform:scaleX(${(m.fuel / T.tanque(P)).toFixed(4)})"></i></u></div>`; }).join(''); };
/** Lista de la izquierda: puesto, nombre, mejor vuelta y depósito de cada uno. Si no caben todos: el primero, los que van justo delante de quien conduce y quien conduce. */
function tabla() {
  $('#hud').classList.toggle('libre', P.gasolina === SINFIN);
  if (P.prueba) { $('#tabla').innerHTML = ''; miBarra = null; return; }
  const o = T.orden(P), c = P.m.cur, n = innerHeight < 520 || innerHeight > innerWidth ? 4 : 8; const k = o.indexOf(c), l = o.length <= n || k < n ? o.slice(0, n) : [o[0], ...o.slice(k - n + 2, k + 1)];
  $('#tabla').innerHTML = filas(l, c); miBarra = $(`#tabla [data-g="${c}"]`);
}
// el plano de la esquina: el circuito, tu coche y los rivales que se ven. Los puntos se mueven sin volver a dibujar el plano
let PL = null, PLde = null, puntos = [], plaN = 0; function ponPlano() {
  const e = $('#plano'); e.style.display = cfg.mapita ? '' : 'none'; if (!cfg.mapita) return; if (PLde !== tr) { PLde = tr; PL = plano(tr); e.innerHTML = PL.svg + '<i></i>'.repeat(16); puntos = [...e.querySelectorAll('i')]; } PL.an = e.clientWidth / PL.w; PL.al = e.clientHeight / PL.h;
  puntos.forEach((x, i) => { x.style.background = i ? VES[i - 1]?.color || '#fff' : claro(quien()); x.className = i ? '' : 'yo'; x.style.visibility = i ? 'hidden' : 'inherit'; x.v = i ? 0 : 1; });
}
function muevePlano() {
  if (!cfg.mapita || !PL || PLde !== tr || !puntos.length || (plaN = (plaN + 1) % 3)) return; const va = (x, p) => { const [a, b] = PL.lleva(p.x, p.z); x.style.transform = `translate(${(a * PL.an).toFixed(1)}px,${(b * PL.al).toFixed(1)}px)`; }; va(puntos[0], A1.p);
  for (let i = 1; i < puntos.length; i++) { const x = puntos[i], q = riv.L[i - 1], v = i <= VES.length && state === 'run' && q?.root.visible ? 1 : 0; if (x.v !== v) { x.v = v; x.style.visibility = v ? 'inherit' : 'hidden'; } if (v) va(x, q.root.position); }
}
let arcoV = ''; function marcador() {
  if (!P?.m || P.m.cur < 0 || !/run|count|result/.test(state)) return; const j = jug(); pon('#time', fmt(state === 'count' ? 0 : C.t)); pon('#kmh', String(Math.round(C.vel * 3.6))); { const a = aguja(C.vel * 3.6); if (a !== arcoV) $('#arco').style.strokeDashoffset = arcoV = a; } muevePlano(); pon('#mar', state !== 'count' && C.vel > 2 ? C.marcha + 'ª' : 'N'); est('#rpm i', `scaleX(${clamp(state === 'count' ? inp.gas * .6 : C.rpm, .04, 1).toFixed(2)})`);
  if (miBarra) { const t = `scaleX(${(j.fuel / T.tanque(P)).toFixed(4)})`, c = nivelGas(j.fuel); if (miBarra.k !== t) miBarra.style.transform = miBarra.k = t; if (miBarra.c !== c) miBarra.parentNode.className = miBarra.c = c; }
}
const enBorde = () => !C.air && !C.ido && C.vel > 8 && Math.abs(C.d) > 8.7 ? 1 : 0;
function sonido() {
  if (state === 'run' && !paused) A.engine({ v: C.vel, gas: auto ? bots.gas : inp.gas, marcha: C.marcha, aire: C.air && C.airT > .06, chirria: C.chirria || 0, raspa: C.raspa, cambio: C.cambio, turbo: C.boostT, rpm: C.rpm, borde: enBorde(), sup: C.air || C.ido ? 0 : C.sue[0], adoq: C.adoq || 0 }); else if (state === 'count' && !paused) A.engine({ v: 0, gas: inp.gas, marcha: 1, aire: false, chirria: 0, raspa: 0, parado: true }); else if (rep.on && state === 'podio' && !document.hidden) { const m = rep.motor(); A.engine({ v: rep.v, gas: rep.t > 0 && rep.t < rep.L[0].t ? 1 : 0, marcha: m.marcha, rpm: m.rpm, aire: false, chirria: 0, raspa: 0, cambio: 0, turbo: 0, vol: .4, parado: rep.t <= 0 }); } else A.engine(null);
  AM.state = state === 'editor' ? 'menu' : state; AM.paused = paused; AM.v = state === 'run' ? C.vel : 0; AM.turbo = soplo; AM.on = cfg.music; AM.obra = obra && state === 'obra' ? obra.fase === 'sube' ? obra.s / tr.length : obra.fase === 'busca' ? 0 : 1 : 0; AM.delante = state === 'result' ? !!fin?.x?.lider : ventaja <= 0; A.ambiente(AM);
}
const AM = {}; let last = 0, acc = 0, stop = false, bajo = 0, DG = /[?&]diag/.test(location.search), dg = 0;
function cuadro(t) {
  requestAnimationFrame(cuadro); cuadros++; const cpu0 = performance.now(); if (stop) { last = t; return; } const real = last ? (t - last) / 1000 : 1 / 60; last = t;
  const l = lee(Math.min(.1, real)); inp.steer = volante(Math.min(.1, real)); inp.gas = ent.gas; inp.brake = ent.brake; inp.digital = ent.digital; for (let i = 0; i < l.length; i++) suceso(l[i]); if (probando) pintaPrueba(Math.min(.1, real)); if (!tr) return;
  const dt = ritmo.suaviza(real); if (cfg.quality === 'auto' && !document.hidden && real < .25) { const d = ritmo.vigila(real, M, state !== 'run'); const co = /run|count/.test(state); if (d === 2) { M.calidad(nivelDe(), co); save('ca.cal', M.nivel); } else if (d && M.nivel + d >= 0 && M.nivel + d <= 3 && (d < 0 || !subio)) { if (d > 0) subio = true; M.escala = 1; M.calidad(M.nivel + d, co); save('ca.cal', M.nivel); } if (!co) M.alDia(); }
  avanza(dt); if (state === 'run' && !paused) { const f = jug().fuel; if (f > 0 && f < 10 && (bajo -= dt) <= 0) { A.beep(990, .08, 'square', .10); bajo = Math.max(.25, f / 10); } } sonido(); marcador(); pintaCuadro(paused ? 0 : dt, paused ? 1 : acc / F.DT);
  cpu = performance.now() - cpu0; if (!DG && cfg.fps !== verFps) { verFps = cfg.fps; $('#diag').textContent = ''; } if (cfg.fps && !DG && (dg += real) > .5) { dg = 0; $('#diag').textContent = `${ritmo.fps.toFixed(0)} imágenes por segundo${M.gpu ? ` · gráfica ${M.gpu.toFixed(1)} ms` : ''} · ${CAL[4 - M.nivel][1].toLowerCase()} ${Math.round(M.escala * 100)} %`; } if (DG && (dg += real) > .5) { dg = 0; $('#diag').textContent = `${ritmo.fps.toFixed(0)} fps · refresco ${(1 / ritmo.T).toFixed(0)} Hz · gráfica ${M.gpu ? M.gpu.toFixed(1) + ' ms' : 'sin medir'} · procesador ${cpu.toFixed(1)} ms\ncalidad ${M.nivel} · nitidez ${M.escala.toFixed(2)} · ${M.w}×${M.h}\n${M.r.info.render.calls} dibujos · ${(M.r.info.render.triangles / 1000).toFixed(0)}k triángulos\n${gpuNombre.slice(0, 70)}`; }
}
let subio = false, cuadros = 0, cpu = 0, verFps = 0;
async function arranca() { $('#vel').insertAdjacentHTML('afterbegin', esfera); ponCalidad(); const m = await carga(cfg.modo === 'azar' ? 'f' + Math.floor(Math.random() * CIRCUITOS.length) : elegido().clave); await monta(m); veloA = 0; menu(); recibe(); requestAnimationFrame(cuadro); if (!tactil && enWeb() && load('ca.mandomovil', 0)) conecta(); fotos(); setTimeout(nueva, 400); }

// ganchos de prueba
window.__ca = {
  fx, riv, rep, get quienes() { return quienesVan().map(x => x.num); },
  get state() { return state; }, get P() { return P; }, get car() { return C; }, get tr() { return tr; }, get mapa() { return mapa; }, get record() { return record; }, get nivel() { return M.nivel; }, get obra() { return obra; }, get fin() { return fin; }, get reinicios() { return salidas; }, get cuadros() { return cuadros; }, get cpu() { return cpu; }, get paused() { return paused; }, get ed() { return ed; }, get sombras() { return riv.L.filter(x => x.root.visible).length; }, AR, action, suceso, cfg, inp, ent, scene: M.es, cam, renderer: M.r, M, U, A, ritmo, menu,
  stop(v = true) { stop = v; }, auto(v) { auto = v; }, quality(q) { cfg.quality = q; ponCalidad(); }, manda(o) { Object.assign(inp, o); }, prisa(v = true) { prisa = v; },
  lista, COPAS, volante, mapaAzar: (semilla, tema) => mapaNuevo(semilla, tema), async mapaFijo(i) { flujo++; const m = await fijo(i); await monta(m); if (state === 'menu') demo(); return m.nombre; }, async azar(tema, s) { await construye(tema, s); return mapa.nombre; },
  dibuja: () => pintaCuadro(1 / 60, 1), run(sec, dib = true) { const n = Math.max(1, Math.round(sec * 60)); for (let i = 0; i < n; i++) { A.reg.t += 1 / 60; avanza(1 / 60); sonido(); if (n - i < 150) { const r = M.dibuja; M.dibuja = () => { }; pintaCuadro(1 / 60, 1); M.dibuja = r; } } marcador(1); if (dib) pintaCuadro(1 / 60, 1); },
};
arranca().catch(e => { const s = $('#over .sub'); if (s) s.textContent = 'El juego no ha podido arrancar (' + (e?.message || 'error') + '). Recarga la página.'; throw e; });
void HALF;
