// El mundo: cambia de mapa, calcula la sombra una sola vez, dibuja la escena y le pone los efectos de pantalla.
import * as THREE from 'three';
import { U, Cielo, SombraCoche, filtro, solEn } from './pintura.js';
import { TEMAS } from './temas.js';
import { hazPista } from './pista3d.js';
import { hazTerreno, hazDecorado } from './decorado.js';

const V3 = THREE.Vector3, PANT = 'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const pase = (fragmentShader, uniforms, o = {}) => new THREE.ShaderMaterial({ vertexShader: PANT, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...o });
// calidad: 3 ultra, 2 alta, 1 media, 0 ligera
const NIVELES = [{ dpr: 1, ms: 0, som: 2048, brillo: 0, taps: 0, af: 2 }, { dpr: 1.25, ms: 2, som: 2048, brillo: 1, taps: 4, af: 4 }, { dpr: 1.5, ms: 4, som: 4096, brillo: 1, taps: 6, af: 6 }, { dpr: 2, ms: 4, som: 4096, brillo: 1, taps: 10, af: 16 }];

export class Mundo {
  constructor(canvas, silueta) {
    const R = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' }); this.gl = R.getContext();
    R.toneMapping = THREE.NoToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.info.autoReset = false; R.sortObjects = true;
    this.es = new THREE.Scene(); this.es.matrixWorldAutoUpdate = true; this.sol = new THREE.DirectionalLight(0xffffff, 3); this.sol.castShadow = true; this.sol.shadow.autoUpdate = false; this.es.add(this.sol, this.sol.target);
    this.fmt = this.formato(); this.cielo = new Cielo(R, 1024, this.fmt); this.es.add(this.cielo.malla); this.somCoche = new SombraCoche(R, silueta); this.q = new THREE.Scene(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.tri = new THREE.Mesh(g); this.tri.frustumCulled = false; this.q.add(this.tri); this.qc = new THREE.Camera();
    this.escala = 1; this.nivel = -1; this.w = this.h = 1; this.bl = [];
    const t = () => ({ value: null }), p = () => ({ value: new THREE.Vector2() });
    this.mPre = pase(`uniform sampler2D t;uniform vec2 px,k;varying vec2 v;vec3 s(vec2 o){return min(texture2D(t,min(v*k+o*px,k-px)).rgb,vec3(24.));}
      void main(){vec3 a=s(vec2(-1.,-1.)),b=s(vec2(1.,-1.)),c=s(vec2(-1.,1.)),d=s(vec2(1.,1.));vec4 w=1./(1.+vec4(max(a.r,max(a.g,a.b)),max(b.r,max(b.g,b.b)),max(c.r,max(c.g,c.b)),max(d.r,max(d.g,d.b))));vec3 e=(a*w.x+b*w.y+c*w.z+d*w.w)/(w.x+w.y+w.z+w.w);float m=max(e.r,max(e.g,e.b)),sa=1.-min(e.r,min(e.g,e.b))/max(m,.001);gl_FragColor=vec4(e*smoothstep(.95,2.1,m)*mix(.16,1.,smoothstep(.12,.6,sa))+e*smoothstep(5.,9.,m)*.6,1.);}`, { t: t(), px: p(), k: p() });
    this.mBaja = pase('uniform sampler2D t;uniform vec2 px;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c*.125,1.);}', { t: t(), px: p() });
    this.mSube = pase('uniform sampler2D t;uniform vec2 px;uniform float f;varying vec2 v;void main(){vec3 c=texture2D(t,v+vec2(-px.x*2.,0.)).rgb+texture2D(t,v+vec2(px.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,px.y*2.)).rgb+texture2D(t,v-vec2(0.,px.y*2.)).rgb+(texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb)*2.;gl_FragColor=vec4(c*.08333*f,1.);}', { t: t(), px: p(), f: { value: 1 } }, { blending: THREE.AdditiveBlending, transparent: true });
    // un acabado por calidad, listos desde el principio: cambiar de calidad en plena vuelta no compila nada
    this.fin = { t: t(), b: t(), px: p(), k: p(), ct: { value: new THREE.Vector2(.5, .47) }, vel: { value: 0 }, turbo: { value: 0 }, tm: { value: 0 }, expo: { value: 1 }, brillo: { value: .55 }, nit: { value: 0 }, asp: { value: 1 }, velo: { value: 0 }, golpe: { value: 0 }, tinS: { value: new THREE.Color(0, 0, 0) }, tinL: { value: new THREE.Color(0, 0, 0) } }; this.mFins = NIVELES.map(c => pase(`uniform sampler2D t,b;uniform vec2 px,k,ct;uniform float vel,turbo,tm,expo,brillo,nit,asp,velo,golpe;uniform vec3 tinS,tinL;varying vec2 v;
      float h(float n){return fract(sin(n*91.3458)*47453.5453);}float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      vec3 s(vec2 u){return texture2D(t,clamp(u,vec2(0.),vec2(1.)-px/k)*k).rgb;}
      void main(){vec2 d=v-ct;float r=length(d*vec2(asp,1.));vec3 c;float ru=h2(gl_FragCoord.xy+fract(tm)*61.);
      #if TAPS>0
      float a=vel*smoothstep(.20,.95,r)*.075;
      if(a>.0025){c=vec3(0.);for(int i=0;i<TAPS;i++)c+=s(ct+d*(1.-a*(float(i)+ru)/float(TAPS)));c/=float(TAPS);}else
      #endif
      {c=s(v);if(nit>0.){vec3 n=s(v+vec2(px.x,0.)/k),o=s(v-vec2(px.x,0.)/k),e=s(v+vec2(0.,px.y)/k),f=s(v-vec2(0.,px.y)/k);vec3 mi=min(c,min(min(n,o),min(e,f))),ma=max(c,max(max(n,o),max(e,f)));c=clamp(c+(c*4.-n-o-e-f)*nit,mi,ma);}}
      #ifdef BRILLO
      c+=texture2D(b,v).rgb*brillo;
      #endif
      if(turbo>.01){float an=atan(d.y,d.x*asp)*32.,id=floor(an),l=step(.84,h(id+floor(tm*20.)))*(1.-smoothstep(.0,.5,abs(fract(an)-.5)))*smoothstep(.42,1.,r);c+=vec3(.75,.88,1.)*l*turbo*.6;}
      c*=1.-.24*smoothstep(.55,1.25,r);c*=expo;float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.14),0.);
      c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(.41667))-.055,step(.0031308,c));
      {float y=dot(c,vec3(.3,.59,.11));c+=mix(tinS,tinL,y)*(y-y*y)*4.;c=clamp(c+(c*c*(3.-2.*c)-c)*.22,0.,1.);}
      c=mix(c,vec3(1.),golpe);c*=1.-velo;gl_FragColor=vec4(c+(ru-.5)/255.,1.);}`, this.fin, { defines: { TAPS: c.taps, ...(c.brillo ? { BRILLO: 1 } : {}) } }));
    this.reloj = this.gl.getExtension('EXT_disjoint_timer_query_webgl2'); this.pend = []; this.gpu = 0;
  }
  // formato de color con mucho rango y pocos bytes; si el equipo no puede, el de siempre
  formato() { const R = this.r, gl = this.gl; for (const o of [{ format: THREE.RGBFormat, type: THREE.UnsignedInt101111Type }, { format: THREE.RGBAFormat, type: THREE.HalfFloatType }]) { try { while (gl.getError()); const t = new THREE.WebGLRenderTarget(8, 8, { ...o, samples: 4, depthBuffer: true }); R.setRenderTarget(t); const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE && !gl.getError(); R.setRenderTarget(null); t.dispose(); if (ok) return o; } catch { R.setRenderTarget(null); } } return {}; }

  /** Cambia la calidad. Con `corriendo` solo toca lo que es inmediato; la sombra del escenario espera a que no se esté conduciendo. */
  calidad(n, corriendo) { if (n !== this.nivel) { this.nivel = n; const c = NIVELES[n]; U.uTaps.value = n > 1 ? 1 : 0; filtro(c.af, this.r); this.mFin = this.mFins[n]; this.tam(); } if (!corriendo) this.alDia(); }
  alDia() { const c = NIVELES[this.nivel], s = this.sol.shadow; if (s.mapSize.x === c.som) return; s.mapSize.set(c.som, c.som); s.map?.dispose(); s.map = null; this.sombra(); }
  tam() {
    const w0 = innerWidth, h0 = innerHeight, c = NIVELES[Math.max(0, this.nivel)]; let d = Math.min(devicePixelRatio || 1, c.dpr); d = Math.min(d, Math.sqrt([1.6e6, 2.4e6, 3.8e6, 8.4e6][Math.max(0, this.nivel)] / (w0 * h0))); const w = Math.max(2, Math.round(w0 * d)), h = Math.max(2, Math.round(h0 * d));
    this.r.setPixelRatio(1); this.r.setSize(w, h, false); const st = this.r.domElement.style; st.width = w0 + 'px'; st.height = h0 + 'px'; this.w = w; this.h = h; this.rt?.dispose(); for (const b of this.bl) b.dispose(); const o = { ...this.fmt, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false };
    this.rt = new THREE.WebGLRenderTarget(w, h, { ...o, samples: c.ms, depthBuffer: true, stencilBuffer: false }); this.bl = []; if (c.brillo) for (let i = 0, x = w >> 2, y = h >> 2; i < 5 && x > 4 && y > 4; i++, x >>= 1, y >>= 1) this.bl.push(new THREE.WebGLRenderTarget(x, y, { ...o, depthBuffer: false })); this.aspecto = w0 / h0;
  }

  /** Cambia de mapa. `tr` es la pista ya montada; `respira` deja pintar un cuadro entre trabajos largos. */
  async pon(tr, tema, semilla = 1, respira) {
    const T = TEMAS[tema], turno = this.turno = (this.turno || 0) + 1, sigue = async () => { await respira?.(); return this.turno === turno; };
    const terr = hazTerreno(tr, T, tema, semilla); if (!await sigue()) { terr.malla.geometry.dispose(); terr.malla.material.dispose(); return false; }
    const pista = hazPista(tr, T, terr.alto); if (!await sigue()) { pista.suelta(); terr.malla.geometry.dispose(); terr.malla.material.dispose(); return false; }
    const deco = hazDecorado(tr, T, tema, semilla, terr); if (!await sigue()) { pista.suelta(); deco.suelta(); terr.malla.geometry.dispose(); terr.malla.material.dispose(); return false; }
    this.quita(); this.mapa = { tr, T, tema, terr, pista, deco }; this.es.add(pista.grupo, deco.grupo, terr.malla);
    for (const g of [pista.grupo, deco.grupo]) g.traverse(o => { o.matrixAutoUpdate = false; }); terr.malla.matrixAutoUpdate = false;
    if (this.tema !== tema) { this.tema = tema; const c = (u, a) => u.value.setRGB(...a); U.uSol.value.set(...T.sol).normalize(); c(U.uLuz, T.luz); c(U.uAlto, T.alto); c(U.uBajo, T.bajo); c(U.uNiebla, T.niebla); c(U.uNieblaSol, T.nieblaSol); c(U.uCenit, T.cenit); c(U.uHoriz, T.horiz); U.uNieblaK.value = T.nieblaK; this.fin.expo.value = T.expo; U.uFaro.value = T.faros ? 3.2 : 0; U.uNubK.value = T.sombraNube || 0; c(this.fin.tinS, T.tinS); c(this.fin.tinL, T.tinL);
      this.cielo.pon(T); U.uCieloK.value = T.faros ? 1.8 : 1; U.uPiso.value.set(T.asfalto).multiplyScalar(T.faros ? .55 : 1.35); }
    this.encaja(tr); this.sombra(); return true;
  }
  quita() { const m = this.mapa; if (!m) return; this.es.remove(m.pista.grupo, m.deco.grupo, m.terr.malla); m.pista.suelta(); m.deco.suelta(); m.terr.malla.geometry.dispose(); m.terr.malla.material.dispose(); m.terr.suelta?.(); this.mapa = null; }
  // la cámara del sol se ajusta a la pista para que la sombra tenga el máximo detalle
  encaja(tr) {
    const s = U.uSol.value, r0 = new V3().crossVectors(new V3(0, 1, 0), s).normalize(), u0 = new V3().crossVectors(s, r0), a = r0.clone(), b = u0.clone(), p = new V3(), Q = []; for (let i = 0; i < tr.N; i += 6) { p.set(...tr.pts[i].p); Q.push([p.dot(r0), p.dot(u0), p.dot(s)]); }
    let mejor = null; const m = 34; for (let g = 0; g < 180; g += 3) { const c = Math.cos(g * Math.PI / 180), n = Math.sin(g * Math.PI / 180); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of Q) { const u = x * c + y * n, v = y * c - x * n; if (u < x0) x0 = u; if (u > x1) x1 = u; if (v < y0) y0 = v; if (v > y1) y1 = v; } const A = (x1 - x0 + 2 * m) * (y1 - y0 + 2 * m); if (!mejor || A < mejor.A * .995) mejor = { A, c, n, x0, x1, y0, y1 }; } // se gira el dibujo de la sombra para que la pista lo llene
    const { c: co, n: se, x0, x1, y0, y1 } = mejor; a.multiplyScalar(co).addScaledVector(u0, se); b.multiplyScalar(co).addScaledVector(r0, -se); let z0 = 1e9, z1 = -1e9; for (const q of Q) { z0 = Math.min(z0, q[2]); z1 = Math.max(z1, q[2]); }
    const c = a.clone().multiplyScalar((x0 + x1) / 2).addScaledVector(b, (y0 + y1) / 2).addScaledVector(s, z1), k = this.sol.shadow.camera, w = (x1 - x0) / 2 + m, h = (y1 - y0) / 2 + m; k.up.copy(b); k.left = -w; k.right = w; k.top = h; k.bottom = -h; k.near = 1; k.far = 260 + z1 - z0 + 160; this.sol.position.copy(c).addScaledVector(s, 260); this.sol.target.position.copy(c); k.updateProjectionMatrix(); this.sol.updateMatrixWorld(); this.sol.target.updateMatrixWorld();
  }
  sombra() { this.pideSombra = 1; }
  pintaSombra(cam) { // un dibujo de cuatro puntos con todo a la vista: calcula la sombra y deja cada cosa cargada en la tarjeta, para que luego nada dé un tirón
    this.pideSombra = 0; if (!this.mapa) return; const R = this.r, k = U.uSombraK.value, o = U.uObra.value, ocultos = []; U.uSombraK.value = 0; U.uObra.value = 1e9; this.sol.shadow.needsUpdate = true; R.shadowMap.needsUpdate = true; this.es.traverse(x => { if (!x.visible) { ocultos.push(x); x.visible = true; } }); const rt = this.rt; rt.viewport.set(0, 0, 4, 4); rt.scissor.set(0, 0, 4, 4); rt.scissorTest = true; R.setRenderTarget(rt); R.render(this.es, cam); if (!this.probados) { this.probados = 1; for (const m of this.mFins) this.pasa(m, null); } R.setRenderTarget(null); for (const x of ocultos) x.visible = false; const s = this.sol.shadow; U.uSombra.value = s.map.depthTexture; U.uMSombra.value = s.matrix; U.uTexel.value = 1 / s.mapSize.x; U.uSombraK.value = k; U.uObra.value = o;
  }
  /** Compila los sombreadores antes de que hagan falta, con el mismo destino con el que se van a usar. */
  async calienta(cam) { const R = this.r; try { R.setRenderTarget(this.rt); const p = R.compileAsync(this.es, cam); R.setRenderTarget(null); await Promise.race([p, new Promise(r => setTimeout(r, 3000))]); } catch { R.setRenderTarget(null); } }

  pasa(m, a) { const R = this.r; this.tri.material = m; R.setRenderTarget(a); R.render(this.q, this.qc); }
  /** Dibuja un cuadro. o: vel, turbo (0..1), velo (fundido a negro), golpe (destello), t. */
  dibuja(cam, o) {
    const R = this.r, gl = this.gl, c = NIVELES[this.nivel]; R.info.reset(); if (this.pideSombra && !o.escena) this.pintaSombra(cam); U.uT.value = o.t % 1000;
    let q = null; if (this.reloj && !this.mide) { this.recoge(); if (this.pend.length < 4) { q = gl.createQuery(); gl.beginQuery(this.reloj.TIME_ELAPSED_EXT, q); } }
    U.uSolC.value = o.coche ? solEn(o.coche.position.x, o.coche.position.z) : 1; if (o.coche) this.somCoche.pinta(o.coche.position, o.coche.quaternion);
    const w = Math.max(2, Math.round(this.w * this.escala)), h = Math.max(2, Math.round(this.h * this.escala)), rt = this.rt; rt.viewport.set(0, 0, w, h); rt.scissor.set(0, 0, w, h); rt.scissorTest = true; if (!o.escena) this.mapa?.deco.mira?.(cam.position); R.setRenderTarget(rt); R.render(o.escena || this.es, cam);
    const u = this.fin, B = this.bl; u.k.value.set(w / this.w, h / this.h); u.px.value.set(1 / this.w, 1 / this.h);
    if (B.length) {
      const p = this.mPre.uniforms; p.t.value = rt.texture; p.k.value.copy(u.k.value); p.px.value.copy(u.px.value); this.pasa(this.mPre, B[0]); const b = this.mBaja.uniforms, s = this.mSube.uniforms;
      for (let i = 1; i < B.length; i++) { b.t.value = B[i - 1].texture; b.px.value.set(.5 / B[i].width, .5 / B[i].height); this.pasa(this.mBaja, B[i]); }
      R.autoClear = false; for (let i = B.length - 1; i > 0; i--) { s.t.value = B[i].texture; s.px.value.set(.5 / B[i].width, .5 / B[i].height); s.f.value = .85; this.pasa(this.mSube, B[i - 1]); } R.autoClear = true; u.b.value = B[0].texture;
    }
    u.t.value = rt.texture; u.vel.value = o.vel || 0; u.turbo.value = o.turbo || 0; u.velo.value = o.velo || 0; u.expo.value = o.escena ? 1.15 : this.mapa?.T.expo ?? 1; u.golpe.value = o.golpe || 0; u.tm.value = o.t % 100; u.asp.value = Math.min(1.8, this.aspecto); u.nit.value = this.escala < .97 ? .16 : .09; this.pasa(this.mFin, null);
    if (q) { gl.endQuery(this.reloj.TIME_ELAPSED_EXT); this.pend.push(q); }
  }
  recoge() { const gl = this.gl; while (this.pend.length) { const q = this.pend[0]; if (!gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE)) break; if (!gl.getParameter(this.reloj.GPU_DISJOINT_EXT)) { const ms = gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6; if (ms > 0 && ms < 400) this.gpu = this.gpu ? this.gpu + (Math.min(ms, this.gpu * 1.6 + 1.5) - this.gpu) * .15 : Math.min(ms, 30); /* un pico suelto no cuenta */ } gl.deleteQuery(q); this.pend.shift(); } }
}
