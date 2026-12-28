// Fluidez: reparte el tiempo entre cuadros sin tirones y ajusta la nitidez a lo que da de sí la tarjeta gráfica.
const cl = (x, a, b) => x < a ? a : x > b ? b : x, N = 60, MIN = .6;
export class Ritmo {
  constructor() { this.T = 1 / 60; this.ref = 1 / 50; this.h = new Float64Array(N); this.o = new Float64Array(N); this.n = 0; this.deuda = 0; this.fps = 60; this.lentos = this.total = 0; this.t = 0; this.techo = 1; this.techoT = 0; this.bien = this.mal = this.holgado = 0; this.media0 = 0; this.rendido = false; }
  medio(o, n, c) { let s = 0, k = 0; for (let i = 0; i < n; i++) if (o[i] > c * .8 && o[i] < c * 1.2) { s += o[i]; k++; } return k > n * .1 ? s / k : 0; }
  /** Del tiempo real entre cuadros al que se simula: múltiplos exactos del paso de la pantalla, corrigiendo el desvío poco a poco. */
  suaviza(dt) {
    if (!(dt > 0)) return 0; if (dt > .12) { this.deuda = 0; return .05; }
    this.h[this.n++ % N] = dt; if (this.n >= 24 && this.n % 15 === 0) { const n = Math.min(N, this.n), o = this.o.subarray(0, n); o.set(this.h.subarray(0, n)); o.sort(); const T = this.medio(o, n, o[n >> 1]), r = this.medio(o, n, o[Math.floor(n * .1)]); if (T) this.T = cl(T, 1 / 250, 1 / 20); if (r && r < this.ref) this.ref = Math.max(r, 1 / 250); }
    const T = this.T, m = Math.max(1, Math.round(dt / T)); if (Math.abs(dt - m * T) > T * .3) { this.deuda = 0; return dt; } const u = m * T; this.deuda += dt - u; const c = cl(this.deuda, -.02 * T, .02 * T); this.deuda -= c; return u + c;
  }
  /** Cada medio segundo decide si hace falta menos nitidez. Devuelve -1 si hay que bajar de calidad, 1 si sobra mucho, 2 si no sirve de nada bajarla y 0 si todo sigue igual. */
  vigila(dt, mundo, quieto) {
    if (!(dt > 0) || dt > .25) return 0; const meta = cl(this.ref, 1 / 75, 1 / 50); this.t += dt; this.total++; if (dt > meta * 1.45) this.lentos++; this.techoT -= dt; if (this.t < .5) return 0;
    const media = this.t / this.total, malo = this.lentos / this.total, g = mundo.gpu; this.fps = 1 / media; this.t = this.lentos = this.total = 0; if (this.rendido) return 0; let e = mundo.escala;
    if (g) { const r = g / (meta * 800); if (r > 1.04 || malo > .12 && r > .85) e *= cl(Math.sqrt(1 / Math.max(r, 1.06)), .82, .97); else if (r < .82 && malo < .05) e *= 1.03; }
    else if (malo > .08) { if (e > .97) this.media0 = media; e -= malo > .5 ? .13 : .06; this.techo = Math.max(MIN, e + .02); this.techoT = 40; this.bien = 0; } else if (++this.bien > 6 && malo === 0) { e += .03; this.bien = 0; }
    if (this.techoT < 0) this.techo = 1; mundo.escala = cl(e, MIN, g ? 1 : this.techo); const tope = mundo.escala <= MIN + .001 && (g ? g > meta * 900 : malo > .10); this.mal = tope ? this.mal + 1 : 0; this.holgado = g && mundo.escala >= .999 && g < meta * 420 && malo < .03 ? this.holgado + 1 : 0;
    if (this.mal > (quieto ? 2 : 6)) { this.mal = 0; if (!g && mundo.nivel === 0 && media > this.media0 * .9) { this.rendido = true; mundo.escala = 1; return 2; } return -1; } // si ni al mínimo mejora, el freno no es la gráfica
    if (quieto && this.holgado > 12) { this.holgado = 0; return 1; } return 0;
  }
}
