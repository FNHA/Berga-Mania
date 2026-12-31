// Los coches de los demás mientras se corre y en la repetición: cerca, el modelo entero; lejos, uno ligero. Cada uno con su
// sombra en el asfalto y su nombre encima. Todo se crea al montar el mapa para que en plena vuelta no haya que preparar nada.
import * as THREE from 'three';
import { locate, hueco } from './track.js';
import { cocheRival, franjas } from './car.js';
import { cocheMedio } from './coche-ligero.js';
import { lienzo } from './pintura.js';
const cl = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k, FINOS = [1, 2, 4, 6], CERCA = [16, 30, 42, 60], HALO = .45; // por calidad: cuántos van con todo el detalle y hasta dónde
const V = () => new THREE.Vector3(), r = V(), n = V(), f = V(), v = V(), q = new THREE.Quaternion(), M = new THREE.Matrix4(), W = hueco(), pt = [0, 0, 0];
const mancha = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -7, polygonOffsetUnits: -7, uniforms: { a: { value: 1 } }, vertexShader: 'varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform float a;void main(){vec2 d=max(abs(v)-vec2(.55,1.6),0.);gl_FragColor=vec4(0.,0.,.01,exp(-dot(d,d)*3.4)*a*(1.-smoothstep(1.,1.6,abs(v.x)))*(1.-smoothstep(2.2,2.9,abs(v.y))));}' });
const CARTELES = {}, LOSA = new THREE.PlaneGeometry(3.2, 5.8).rotateX(-Math.PI / 2);
const cartel = (nombre, color) => lienzo(512, 96, (g, w, h) => { g.clearRect(0, 0, w, h); g.font = 'italic 800 62px Titulos,"Arial Narrow",Arial,sans-serif'; const l = Math.min(w - 70, g.measureText(nombre).width), x0 = (w - l) / 2 - 24, x1 = (w + l) / 2 + 24; g.fillStyle = 'rgba(9,13,28,.82)'; g.beginPath(); g.moveTo(x0 + 12, 8); g.lineTo(x1 + 12, 8); g.lineTo(x1 - 6, h - 8); g.lineTo(x0 - 6, h - 8); g.fill(); g.fillStyle = color; g.beginPath(); g.moveTo(x0 - 3, h - 22); g.lineTo(x1 - 3, h - 22); g.lineTo(x1 - 6, h - 8); g.lineTo(x0 - 6, h - 8); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(nombre, w / 2 + 3, h / 2 - 5, w - 70); }, { rep: false, aniso: 1 });

export class Rivales {
  constructor(es) { this.es = es; this.L = []; this.hay = 0; this.puestos = []; }
  /** Deja listos `k` coches. Se llama al montar el mapa, nunca corriendo. */
  prepara(k) {
    while (this.L.length < k) {
      const root = new THREE.Group(), fino = cocheRival(), lejos = cocheMedio(), som = new THREE.Mesh(LOSA, mancha()), rot = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: CARTELES[''] ||= cartel(' ', '#fff') }));
      som.matrixAutoUpdate = false; som.frustumCulled = false; som.renderOrder = 41; rot.renderOrder = 52; rot.frustumCulled = false; root.add(fino.root, lejos.root); fino.velo(1); root.visible = som.visible = rot.visible = false; this.es.add(root, som, rot); this.L.push({ root, fino, lejos, som, rot, i: 0, quien: null, d: 0 });
    }
    return this;
  }
  viste(x, z) { const k = z.num + z.color + z.pint + z.nombre + z.halo + z.d + z.ll; if (x.quien === k) return; x.quien = k; const h = z.halo ?? HALO; x.fino.viste(z.pint, z.num, z.color, h, z); x.lejos.viste(z.pint, franjas(z.pint), z.color, h); x.rot.material.map = CARTELES[z.nombre + z.color] ||= cartel(z.nombre || ' ', z.color); }
  /** Compila una sola vez todo lo que hará falta (coche macizo, transparente, ligero, sombra y nombre), para que no dé un tirón en la salida. */
  async calienta(compila) { if (this.listo) return; this.listo = true; const x = this.prepara(1).L[0]; this.viste(x, { color: '#ffffff', pint: '#ffffff', num: 1, nombre: ' ' }); for (const a of [.5, 1]) { x.fino.velo(a); await compila(); } }
  /**
   * Coloca los coches de `lista` ({ g: posturas a 30 por segundo, pint: pintura, color: el de su nombre y su filo, num, nombre, halo: fuerza del filo }) en el segundo `t`.
   * `yo`: posición del coche propio, para que se transparenten al echarse encima. `nivel`: calidad de los gráficos.
   */
  pinta(lista, t, { cam, tr, yo = null, nivel = 2, rotulos = 3 }) {
    t = Math.max(0, t); const gi = Math.floor(t * 30), k = t * 30 - gi; let vivos = 0; this.prepara(lista.length); const P = this.puestos; P.length = 0;
    for (let j = 0; j < this.L.length; j++) {
      const x = this.L[j], z = lista[j], g = z && z.g; if (!g || gi >= g.length) { if (x.root.visible) x.root.visible = false; x.som.visible = x.rot.visible = false; continue; }
      this.viste(x, z); x.sin = z.sin; const a = g[gi], b = g[Math.min(g.length - 1, gi + 1)]; x.root.visible = true; x.root.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)); x.root.quaternion.set(a[3], a[4], a[5], a[6]).slerp(q.set(b[3], b[4], b[5], b[6]), k); x.d = x.root.position.distanceTo(cam.position); P.push(x); vivos++;
    }
    P.sort((a, b) => a.d - b.d); let puestos = 0;
    for (let j = 0; j < P.length; j++) {
      const x = P[j], p = x.root.position, cerca = yo ? cl((p.distanceTo(yo) - 2) / 6, .10, 1) : 1, fino = cerca < .985 || j < FINOS[nivel] && x.d < CERCA[nivel]; x.fino.root.visible = fino && !x.sin; x.lejos.root.visible = !fino && !x.sin; if (fino) x.fino.velo(cerca);
      // sombra pegada al asfalto que tiene debajo
      p.toArray(pt); const c = tr.pts[x.i] || tr.pts[0]; if ((c.p[0] - pt[0]) ** 2 + (c.p[1] - pt[1]) ** 2 + (c.p[2] - pt[2]) ** 2 > 900) x.i = this.busca(tr, pt); const L = locate(tr, pt, x.i, W); x.i = L.i; const alto = L.h - .46, ok = !L.gap && Math.abs(L.d) < 10.4 && alto > -.4 && alto < 5 && x.d < 160 && !x.sin; x.som.visible = ok;
      if (ok) { n.fromArray(L.n); f.set(0, 0, 1).applyQuaternion(x.root.quaternion); f.addScaledVector(n, -f.dot(n)).normalize(); r.crossVectors(n, f); v.copy(p).addScaledVector(n, -L.h + .035); M.makeBasis(r, n, f).setPosition(v); x.som.matrix.copy(M); x.som.matrixWorldNeedsUpdate = true; x.som.material.uniforms.a.value = .62 * (1 - alto / 5) * Math.max(.25, cerca); }
      // nombre: del mismo tamaño en pantalla vaya cerca o lejos; si dos se pisan, el de más lejos sube
      const h = cl(x.d * .062 * Math.tan(cam.fov * Math.PI / 360), .3, 8), al = (yo ? cl((x.d - 9) / 5, 0, 1) : 1) * (1 - cl((x.d - 190) / 60, 0, 1)); let ver = al > .02 && puestos < rotulos; if (ver) { v.set(p.x, p.y, p.z).addScaledVector(cam.up, 1.25 + h * .62); r.copy(v).project(cam); if (r.z > 1) ver = false; else { let sube = 0; for (let m = 0; m < j; m++) { const o = P[m]; if (o.nx !== undefined && Math.abs(o.nx - r.x) < .17 && Math.abs(o.ny - r.y - sube) < .062) sube = o.ny + .066 - r.y; } if (sube > .3) ver = false; else { x.nx = r.x; x.ny = r.y + sube; r.y += sube; r.unproject(cam); x.rot.position.copy(r); } } }
      x.rot.visible = ver; if (ver) { puestos++; x.rot.scale.set(h * 512 / 96, h, 1); x.rot.material.opacity = al; } else x.nx = undefined;
    }
    for (const x of P) x.nx = undefined; this.hay = vivos; return vivos;
  }
  busca(tr, p) { let m = 1e9, k = 0; for (let i = 0; i < tr.N; i += 5) { const c = tr.pts[i].p, d = (c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2 + (c[2] - p[2]) ** 2; if (d < m) { m = d; k = i; } } return k; }
  quita() { if (!this.hay && !this.L.some(x => x.root.visible)) return; for (const x of this.L) x.root.visible = x.som.visible = x.rot.visible = false; this.hay = 0; }
}
