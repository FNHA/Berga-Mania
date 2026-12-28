// Editor de mapas: una fila de piezas que se cambia con el mando, el teclado o el dedo, y se ve al momento en el plano.
import { TIPOS, PIEZA, nuevaPieza, ajustes, compila, repasa, desmonta, LIMITE } from './piezas.js';
import { buildTrack } from './track.js';
import { nombreAzar } from './mapas.js';
import { tiempoCasa } from './taller.js';
import { Plano } from './plano.js';
import * as AR from './archivo.js';
const ORDEN = Object.keys(TIPOS), cl = (x, a, b) => x < a ? a : x > b ? b : x, copia = x => JSON.parse(JSON.stringify(x));
export class Editor {
  /** `avisa` se llama cuando cambia el veredicto del piloto. */
  constructor(avisa) { this.avisa = avisa; this.plano = null; this.m = null; this.sel = 0; this.hist = []; this.n = 0; }
  /** Empieza a trabajar con un mapa: { nombre, tema, semilla, piezas, id } */
  abre(m) { this.plano ||= new Plano(); this.m = { semilla: 1 + Math.floor(Math.random() * 1e6), nombre: '', tema: 'valle', ...copia(m) }; this.m.nombre ||= nombreAzar(this.m.tema); this.sel = Math.max(0, this.m.piezas.length - 1); this.hist = []; this.guardado = !!m.id; this.plano.snap = true; this.plano.zoom = 1; this.humano = m.humano || null; this.rehace(true); }
  get p() { return this.m.piezas[this.sel]; }
  /** Vuelve a montar la pista y la revisa; el piloto la prueba en segundo plano. */
  rehace(quieto) {
    const n = ++this.n, c = this.c = compila(this.m.piezas), tr = this.tr = buildTrack(c.layout, c.y0), de = this.de = new Int16Array(tr.N); c.plan.forEach(([, a, k], j) => { const b = a + k < tr.bordes.length ? tr.bordes[a + k] : tr.N; for (let i = tr.bordes[a]; i < b; i++) de[i] = j; });
    this.mal = repasa(tr.pts, c.plan, tr.bordes); if (!quieto) { this.humano = null; this.guardado = false; } this.casa = null; this.pinta(); this.plano.corre(null); AR.borrador({ ...this.m, humano: this.humano });
    clearTimeout(this.reloj); if (!this.mal && this.m.piezas.length) this.reloj = setTimeout(async () => { const r = await tiempoCasa(c.layout, c.y0); if (n !== this.n) return; this.casa = r; if (!r.caidas && r.t < 99) this.plano.corre(r.ghost); this.avisa(); }, 260);
  }
  pinta() { const x = this.mal; this.plano.pon(this.tr, this.de, this.m.piezas.length ? this.sel + 1 : -1, x ? [x.a, x.b].filter(k => k !== undefined) : []); }
  apunta() { this.hist.push([copia(this.m.piezas), this.sel]); if (this.hist.length > 80) this.hist.shift(); }
  deshace() { const h = this.hist.pop(); if (!h) return false; [this.m.piezas, this.sel] = h; this.rehace(); return true; }
  elige(d) { const n = this.m.piezas.length; if (!n) return; this.sel = (this.sel + d + n) % n; this.pinta(); }
  ve(k) { if (k < 1 || k > this.m.piezas.length || k - 1 === this.sel) return false; this.sel = k - 1; this.pinta(); return true; }
  anade() { const L = this.m.piezas; if (L.length >= LIMITE.piezas) return false; this.apunta(); const a = this.p, k = !a ? 'curva' : /curva|horquilla|bol|media|rapida|chicane|eses|espiral/.test(a.k) ? 'recta' : 'curva', s = nuevaPieza(k); this.sel = L.length ? this.sel + 1 : 0; L.splice(this.sel, 0, s); this.rehace(); return true; }
  quita() { const L = this.m.piezas; if (!L.length) return false; this.apunta(); L.splice(this.sel, 1); this.sel = cl(this.sel, 0, Math.max(0, L.length - 1)); this.rehace(); return true; }
  mueve(d) { const L = this.m.piezas, i = this.sel, j = i + d; if (j < 0 || j >= L.length) return false; this.apunta(); [L[i], L[j]] = [L[j], L[i]]; this.sel = j; this.rehace(); return true; }
  tipo(d) { const a = this.p; if (!a) return; this.apunta(); const i = ORDEN.indexOf(a.k), k = ORDEN[(Math.max(0, i) + (i < 0 ? 0 : d) + ORDEN.length) % ORDEN.length]; this.m.piezas[this.sel] = nuevaPieza(k, a); this.rehace(); }
  ajusta(a, d) { const o = ajustes(this.p)[a].op, i = o.findIndex(x => x[0] === this.p[a]), j = o.length === 2 ? 1 - i : cl(i + d, 0, o.length - 1); if (i === j) return; this.apunta(); this.p[a] = o[j][0]; this.rehace(); }
  /** Las filas que toca enseñar para la pieza elegida: [clave, rótulo, valor]. */
  filas() { const L = this.m.piezas, a = this.p; if (!a) return []; return [['ez', 'Pieza', `${this.sel + 1} de ${L.length}`], ['et', 'Tipo', PIEZA[a.k]], ...Object.entries(ajustes(a)).map(([k, d]) => ['ea:' + k, d.rot, d.op.find(o => o[0] === a[k])?.[1] ?? ''])]; }
  nombra(k) { const n = this.m.piezas.length; return k === 0 ? 'la salida' : k === n + 1 ? 'la recta de meta' : `la pieza ${k} (${PIEZA[this.m.piezas[k - 1].k]})`; }
  /** Qué tal va el mapa: [clase, texto]. */
  estado() {
    const x = this.mal, c = this.casa, may = t => t[0].toUpperCase() + t.slice(1); if (!this.m.piezas.length) return ['', 'Añade la primera pieza. La salida y la meta ya están puestas.'];
    if (x) return ['ma', x.que === 'cruce' ? `${may(this.nombra(x.a))} choca con ${this.nombra(x.b)}. Cambia el giro o pasa por encima con una cuesta o una espiral.` : x.que === 'lejos' ? `${may(this.nombra(x.a))} se va demasiado lejos. Gira hacia dentro.` : x.que === 'alto' ? `${may(this.nombra(x.a))} queda demasiado alta. Baja con una cuesta.` : 'El mapa es demasiado largo. Quita alguna pieza.'];
    if (this.humano) return ['bi', `✓ Listo: lo has acabado en ${this.humano.t.toFixed(3)} s`]; if (!c) return ['', 'El piloto lo está probando…'];
    if (!this.vale()) { let k = -1; if (c.cae != null) { const i = this.tr.pts.findIndex(q => q.s >= c.cae); k = this.de[Math.max(0, i)]; } return ['ma', `El piloto no lo acaba limpio${k >= 0 ? ': se cae en ' + this.nombra(k) : ''}. Dale más carrerilla o un turbo antes, o acábalo tú al probarlo.`]; }
    return ['bi', `✓ Se puede correr. Vuelta de unos ${Math.round(c.t)} s`];
  }
  vale() { return !this.mal && this.m.piezas.length > 0 && (!!this.humano || !!this.casa && !this.casa.caidas && this.casa.t < 99); }
  /** El mapa listo para correr o guardar. */
  mapa() { const { layout, plan, y0 } = this.c, c = this.casa && !this.casa.caidas && this.casa.t < 99 ? this.casa : this.humano ? { t: this.humano.t, cp: this.humano.cp, f: .5, k: .9, humano: 1 } : { t: 99, cp: null, f: 0, k: .8 }; return { ...this.m, piezas: copia(this.m.piezas), layout, plan, y0, casa: { t: c.t, cp: c.cp, f: c.f, k: c.k, ...(c.humano ? { humano: 1 } : {}) } }; }
  acabado(t, cp) { if (!this.humano || t < this.humano.t) this.humano = { t, cp }; AR.borrador({ ...this.m, humano: this.humano }); }
  guarda() { if (!this.vale()) return null; const id = AR.guardaMapa(this.mapa(), 'mano'); if (id) { this.m.id = id; this.guardado = true; AR.borrador(null); } return id; }
}
export { desmonta };
