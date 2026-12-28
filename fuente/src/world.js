import * as THREE from 'three';
import { HALF, cross, norm, sampleAt } from './track.js';

const V = a => new THREE.Vector3(a[0], a[1], a[2]);
export const GROUND = -5;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function canvasTex(w, h, draw, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}
const speckle = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '255,255,255'},${rnd() * a})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); } };

export const SKY_GLSL = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*nz(p);p*=2.03;a*=.5;}return v;}`;
export const SUN = new THREE.Vector3(-0.45, 0.42, 0.55).normalize();

function makeSky() {
  return new THREE.Mesh(new THREE.SphereGeometry(2600, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: SUN } },
    vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 sun;varying vec3 d;${SKY_GLSL}
    void main(){vec3 n=normalize(d);float h=max(n.y,0.);
    vec3 c=mix(vec3(1.0,.62,.34),vec3(.30,.55,.92),smoothstep(0.,.28,h));c=mix(c,vec3(.06,.17,.48),smoothstep(.25,.9,h));
    float s=max(dot(n,sun),0.);c+=vec3(1.,.72,.4)*pow(s,8.)*.35+vec3(1.,.9,.7)*pow(s,900.)*9.;
    float cl=fbm(n.xz/(h+.12)*1.7);cl=smoothstep(.5,.82,cl)*smoothstep(.02,.14,h);
    c=mix(c,vec3(1.,.86,.74)+vec3(.3,.15,0.)*pow(s,4.),cl*.85);
    if(n.y<0.)c=mix(vec3(1.0,.62,.34),vec3(.30,.17,.10),min(1.,-n.y*5.));
    gl_FragColor=vec4(c,1.);}`
  }));
}

// cinta a lo largo del circuito: prof(q) devuelve 2 puntos [lateral, altura]
function ribbon(tr, a, b, mat, { vlen = 12, color, skip } = {}) {
  const pos = [], uv = [], col = [], idx = [];
  const N = tr.N;
  for (let i = 0; i <= N; i++) {
    const q = tr.pts[i % N], s = i === N ? tr.length : q.s;
    for (const [k, [x, y]] of [a, b].entries()) {
      pos.push(q.p[0] + q.r[0] * x + q.up[0] * y, q.p[1] + q.r[1] * x + q.up[1] * y, q.p[2] + q.r[2] * x + q.up[2] * y);
      uv.push(k, s / vlen);
      if (color) { const c = color(s); col.push(c.r, c.g, c.b); }
    }
  }
  for (let i = 0; i < N; i++) {
    if (tr.pts[i].gap || (skip && skip(tr.pts[i]))) continue;
    const v = i * 2; idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (color) g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; return m;
}

// la textura de la valla va tumbada: el largo de la pista es el ancho del dibujo
function girada(t, s) { const c = document.createElement('canvas'), i = t.image; c.width = i.height; c.height = i.width; const g = c.getContext('2d'); if (s > 0) { g.translate(0, c.height); g.rotate(-Math.PI / 2); } else { g.translate(c.width, 0); g.rotate(Math.PI / 2); g.translate(0, c.width); g.scale(1, -1); } g.drawImage(i, 0, 0); const r = new THREE.CanvasTexture(c); r.wrapS = r.wrapT = THREE.RepeatWrapping; r.colorSpace = THREE.SRGBColorSpace; r.anisotropy = 16; return r; }
const std = o => new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, ...o });
const glow = (hex, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), side: THREE.DoubleSide, toneMapped: false });

function buildRoad(scene, tr) {
  const asphalt = canvasTex(1024, 1024, (g, w, h) => { // 21 m de ancho por 24 m de largo
    g.fillStyle = '#3a3c42'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { const x = rnd() * w, y = rnd() * h, r = 40 + rnd() * 160; for (const oy of [-h, 0, h]) { const gr = g.createRadialGradient(x, y + oy, 0, x, y + oy, r); gr.addColorStop(0, rnd() < .5 ? 'rgba(20,20,26,.16)' : 'rgba(120,118,112,.10)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y + oy - r, r * 2, r * 2); } }
    const im = g.getImageData(0, 0, w, h), d = im.data; for (let i = 0; i < d.length; i += 4) { const n = (rnd() - .5) * 26 + (rnd() < .02 ? 22 : 0); d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(im, 0, 0);
    for (const [x, l, k] of [[.30, .10, .30], [.42, .07, .34], [.58, .07, .34], [.70, .10, .30]]) { const gr = g.createLinearGradient((x - l) * w, 0, (x + l) * w, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.5, `rgba(6,6,10,${k})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect((x - l) * w, 0, 2 * l * w, h); }
    g.strokeStyle = 'rgba(8,8,12,.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, h * .5); g.lineTo(w, h * .5); g.stroke(); g.strokeStyle = 'rgba(160,160,165,.16)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, h * .5 + 3); g.lineTo(w, h * .5 + 3); g.stroke();
    g.fillStyle = '#e9ecf0'; g.fillRect(50, 0, 13, h); g.fillRect(w - 63, 0, 13, h);
    g.fillStyle = 'rgba(233,236,240,.9)'; g.fillRect(w / 2 - 5, 0, 10, h * .25); g.fillRect(w / 2 - 5, h * .5, 10, h * .25);
  });
  const rough = std({ map: asphalt, roughness: .74, metalness: .0, envMapIntensity: .55 });
  scene.add(ribbon(tr, [-HALF, 0], [HALF, 0], rough, { vlen: 24 }));
  const chapa = canvasTex(2048, 256, (g, w, h) => { // valla: paneles, juntas y rótulo cada 32 m
    g.fillStyle = '#dfe3ea'; g.fillRect(0, 0, w, h); const N = 16;
    for (let i = 0; i < N; i++) { const x = i * w / N; if (i % 4 === 2) { g.fillStyle = '#c3142b'; g.fillRect(x, 0, w / N, h); } else if (i % 4 === 0) { g.fillStyle = '#1b2740'; g.fillRect(x, 0, w / N, h); }
      g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(x, 0, 4, h); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 4, 0, 2, h); }
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.62, 'rgba(20,14,10,.05)'); gr.addColorStop(1, 'rgba(24,16,12,.6)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1b2740'; g.font = 'italic 900 118px "Arial Black",Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const c of [1.5, 9.5]) g.fillText('◢◢◢', c * w / N, h * .46); g.fillStyle = '#fff';
  });
  const metal = std({ color: 0x39404d, roughness: .45, metalness: .8 });
  scene.add(ribbon(tr, [-HALF - 1, -1.3], [HALF + 1, -1.3], metal));
  // malla alta a los lados del salto: para el coche si va torcido
  const red = canvasTex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#cfd8e6'; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke(); g.fillStyle = '#ffb21a'; g.fillRect(0, 0, 10, h); }), redM = new THREE.MeshBasicMaterial({ map: red, transparent: true, opacity: .5, side: THREE.DoubleSide, depthWrite: false }); red.repeat.set(5, 1);
  for (const s of [-1, 1]) for (const [a, b, m] of [[1.1, 7.6, redM], [7.5, 7.75, metal]]) {
    const pos = [], uv = [], idx = []; let k = 0; tr.pts.forEach((q, i) => { if (!q.malla) return; const w = tr.pts[(i + 1) % tr.N]; for (const [r, y, u, v] of [[q, a, 0, q.s], [q, b, 1, q.s], [w, a, 0, q.s + q.len], [w, b, 1, q.s + q.len]]) { const x = s * (HALF + .33); pos.push(r.p[0] + r.r[0] * x + r.up[0] * y, r.p[1] + r.r[1] * x + r.up[1] * y, r.p[2] + r.r[2] * x + r.up[2] * y); uv.push(u, v / 1.5); } idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); k += 4; });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); scene.add(new THREE.Mesh(g, m));
  }
  for (const s of [-1, 1]) {
    scene.add(ribbon(tr, [s * (HALF + 1), -1.3], [s * (HALF + .7), .15], metal));
    const kerb = canvasTex(64, 128, g => { g.fillStyle = '#d8232a'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#f4f4f4'; g.fillRect(0, 64, 64, 64); });
    scene.add(ribbon(tr, [s * (HALF - .9), .04], [s * HALF, .06], std({ map: kerb, roughness: .5 }), { vlen: 6 }));
    scene.add(ribbon(tr, [s * (HALF + .35), 1.15], [s * HALF, 0], std({ map: girada(chapa, s), roughness: .42, metalness: .25 }), { vlen: 32 }));
    scene.add(ribbon(tr, [s * (HALF + .35), 1.15], [s * (HALF + .7), .15], metal));
    const c1 = new THREE.Color(s < 0 ? 0x00d5ff : 0xff5a14), c2 = new THREE.Color(s < 0 ? 0x9a4dff : 0xffc400);
    scene.add(ribbon(tr, [s * (HALF + .27), 1.0], [s * (HALF + .4), 1.34], new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false }), {
      color: at => c1.clone().lerp(c2, .5 + .5 * Math.sin(at / tr.length * Math.PI * 6)).multiplyScalar(1.25)
    }));
  }
  // pads de turbo
  const chev = canvasTex(256, 256, g => {
    g.clearRect(0, 0, 256, 256); g.strokeStyle = '#fff'; g.lineWidth = 34;
    for (const y of [60, 180]) { g.beginPath(); g.moveTo(30, y - 30); g.lineTo(128, y + 45); g.lineTo(226, y - 30); g.stroke(); }
  });
  const boostMat = new THREE.MeshBasicMaterial({ map: chev, color: new THREE.Color(0x12e6c0).multiplyScalar(1.02), opacity: .9, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  scene.add(ribbon(tr, [-5, .09], [5, .09], boostMat, { vlen: 9, skip: q => !q.boost }));
  // pilares
  const pg = new THREE.CylinderGeometry(1.1, 1.5, 1, 12); pg.translate(0, .5, 0);
  const list = tr.pts.filter((q, i) => i % 22 === 0 && !q.gap && !q.loop && q.p[1] - GROUND > 3 && q.up[1] > .8);
  const inst = new THREE.InstancedMesh(pg, std({ color: 0x8b8f99, roughness: .7, metalness: .3 }), list.length);
  const m = new THREE.Matrix4();
  list.forEach((q, i) => { m.makeScale(1, q.p[1] - GROUND - 1.4, 1); m.setPosition(q.p[0], GROUND, q.p[2]); inst.setMatrixAt(i, m); });
  inst.castShadow = true; scene.add(inst);
  return boostMat;
}

function flechas(scene, tr) {
  const tex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#10131a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffd21a'; g.lineWidth = 46; g.lineJoin = 'miter'; for (const x of [70, 156]) { g.beginPath(); g.moveTo(x - 26, 34); g.lineTo(x + 48, 128); g.lineTo(x - 26, 222); g.stroke(); } g.strokeStyle = '#ffd21a'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); });
  const L = []; let ult = -99; for (const q of tr.pts) { if (Math.abs(q.kr) < 1 / 92 || q.loop || q.s - ult < 11) continue; ult = q.s; L.push(q); }
  const g = new THREE.PlaneGeometry(3, 3), m = new THREE.MeshStandardMaterial({ map: tex, roughness: .5, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .55, side: THREE.FrontSide }), pie = std({ color: 0x232936, metalness: .8, roughness: .4 });
  const im = new THREE.InstancedMesh(g, m, L.length), dorso = new THREE.InstancedMesh(new THREE.BoxGeometry(3.1, 3.1, .14), pie, L.length), M = new THREE.Matrix4();
  L.forEach((q, i) => {
    const lado = -Math.sign(q.kr), up = V(q.up), r = V(q.r), t = V(q.t), P = V(q.p).addScaledVector(r, lado * (HALF + 1.5)).addScaledVector(up, 2.9);
    // mira hacia el que llega y un poco hacia dentro; el dibujo apunta hacia donde gira la curva
    const z = t.clone().negate().addScaledVector(r, -lado * .75).normalize(), x = new THREE.Vector3().crossVectors(up, z).normalize(), sg = Math.sign(x.dot(r)) * -lado;
    M.makeBasis(sg > 0 ? x : x.clone().negate(), sg > 0 ? up : up.clone().negate(), z).setPosition(P); im.setMatrixAt(i, M);
    M.makeBasis(x, up, z).setPosition(P.clone().addScaledVector(z, -.09)); dorso.setMatrixAt(i, M);
  });
  dorso.castShadow = true; scene.add(im, dorso);
}

function frame(q) { return new THREE.Matrix4().makeBasis(V(q.r), V(q.up), V(q.t).negate()).setPosition(V(q.p)); }

function sign(text, bg) {
  return canvasTex(1024, 160, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) { g.fillStyle = '#fff'; g.fillRect(i * 20, j * 40, 20, 40); g.fillRect(w - 160 + i * 20, j * 40, 20, 40); }
    g.fillStyle = '#fff'; g.font = 'italic 900 104px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 6);
  });
}

function gate(scene, q, color, text, bg) {
  const g = new THREE.Group();
  const dark = std({ color: 0x232936, metalness: .85, roughness: .35 });
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(1.2, 10, 1.2), dark); leg.position.set(s * (HALF + 1.6), 4, 0); leg.castShadow = true; g.add(leg);
    const l = new THREE.Mesh(new THREE.BoxGeometry(.28, 9, .28), glow(color, 2.6)); l.position.set(s * (HALF + .9), 4.3, .65); g.add(l);
  }
  const top = new THREE.Mesh(new THREE.BoxGeometry(HALF * 2 + 4.4, 2.6, 1.3), dark); top.position.y = 10; top.castShadow = true; g.add(top);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(HALF * 2 + 2, .28, .28), glow(color, 2.6)); bar.position.set(0, 8.55, .65); g.add(bar);
  if (text) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 1.7, HALF * 1.7 * 160 / 1024), new THREE.MeshBasicMaterial({ map: sign(text, bg), toneMapped: false }));
    p.position.set(0, 10, .68); g.add(p);
  }
  g.applyMatrix4(frame(q)); scene.add(g);
}

function arch(scene, q, color) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.TorusGeometry(HALF + 2.5, .55, 10, 48, Math.PI), std({ color: 0x252b38, metalness: .85, roughness: .3 })));
  const n = new THREE.Mesh(new THREE.TorusGeometry(HALF + 1.9, .16, 8, 48, Math.PI), glow(color, 1.45)); g.add(n);
  g.applyMatrix4(frame(q)); scene.add(g);
}

function noise3(x, y, z) { return Math.sin(x * 2.1 + z * 1.3) * .5 + Math.sin(z * 3.7 - y * 2.2) * .3 + Math.sin(x * 5.3 + y * 4.1) * .2; }

function mesaGeo(r, h) {
  const g = new THREE.CylinderGeometry(r * .72, r, h, 40, 22);
  const p = g.attributes.position, col = [];
  const bands = [0x7a2f1d, 0xa9482a, 0xc7683a, 0x8f3a24, 0xd98c52, 0xb4542f].map(c => new THREE.Color(c));
  const k = rnd() * 10;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const a = Math.atan2(z, x), t = y / h + .5;
    const f = 1 + .2 * noise3(Math.cos(a) * 2 + k, t * 1.2, Math.sin(a) * 2) + .07 * noise3(Math.cos(a) * 9, t * 6 + k, Math.sin(a) * 9) + .09 * (Math.floor(t * 6) % 2);
    p.setX(i, x * f); p.setZ(i, z * f);
    const c = bands[Math.floor((t * 9 + k + .35 * noise3(a, t * 3, k)) % bands.length)] || bands[0];
    col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const f = g.toNonIndexed(); f.computeVertexNormals(); return f;
}

function buildScenery(scene, tr) {
  const sand = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#b9693c'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { const x = rnd() * w, y = rnd() * h, r = 10 + rnd() * 60, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rnd() < .5 ? 'rgba(120,56,30,.35)' : 'rgba(236,166,100,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
    speckle(g, w, h, 22000, .16);
  }, 60, 60);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshStandardMaterial({ map: sand, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = GROUND; ground.receiveShadow = true; scene.add(ground);
  const xs = tr.pts.map(q => q.p[0]), zs = tr.pts.map(q => q.p[2]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
  const far = (x, z, r) => tr.pts.every((q, i) => i % 6 || Math.hypot(q.p[0] - x, q.p[2] - z) > r);
  const rock = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, flatShading: true });
  let n = 0;
  for (let i = 0; i < 900 && n < 70; i++) {
    const x = cx + (rnd() - .5) * 1700, z = cz + (rnd() - .5) * 1700, r = 14 + rnd() * 34, h = 18 + rnd() * 80;
    if (!far(x, z, r * 1.45 + 22)) continue;
    const m = new THREE.Mesh(mesaGeo(r, h), rock); m.position.set(x, GROUND + h / 2 - 1, z); m.rotation.y = rnd() * 6; m.castShadow = m.receiveShadow = true; scene.add(m); n++;
  }
  for (let i = 0; i < 36; i++) {
    const a = i / 36 * Math.PI * 2, R = 1500 + rnd() * 300, h = 120 + rnd() * 220;
    const m = new THREE.Mesh(mesaGeo(90 + rnd() * 130, h), rock); m.position.set(cx + Math.cos(a) * R, GROUND + h / 2 - 3, cz + Math.sin(a) * R); scene.add(m);
  }
  const boulders = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: 0x8d452a, roughness: 1, flatShading: true }), 1200);
  const m = new THREE.Matrix4(), qu = new THREE.Quaternion(), e = new THREE.Euler();
  for (let i = 0, k = 0; k < 1200 && i < 5000; i++) {
    const x = cx + (rnd() - .5) * 1100, z = cz + (rnd() - .5) * 1100; if (!far(x, z, 16)) continue;
    const s = .4 + Math.pow(rnd(), 3) * 5;
    m.compose(new THREE.Vector3(x, GROUND + s * .3, z), qu.setFromEuler(e.set(rnd() * 3, rnd() * 3, rnd() * 3)), new THREE.Vector3(s, s * .7, s)); boulders.setMatrixAt(k++, m);
  }
  boulders.castShadow = true; scene.add(boulders);
  const cols = [0xff3d6e, 0xffc400, 0x19d3ff, 0x8cff2e, 0xb06bff];
  for (let i = 0; i < 9; i++) {
    const b = new THREE.Group(), c = cols[i % cols.length];
    const e1 = new THREE.Mesh(new THREE.SphereGeometry(11, 24, 18), new THREE.MeshStandardMaterial({ color: c, roughness: .4, emissive: c, emissiveIntensity: .15 })); e1.scale.y = 1.2; b.add(e1);
    const box = new THREE.Mesh(new THREE.BoxGeometry(3.5, 3, 3.5), new THREE.MeshStandardMaterial({ color: 0x5a3a22 })); box.position.y = -18; b.add(box);
    b.position.set(cx + (rnd() - .5) * 900, 90 + rnd() * 90, cz + (rnd() - .5) * 900); scene.add(b);
  }
}

export function buildWorld(renderer, tr) {
  const scene = new THREE.Scene();
  const sky = makeSky(); scene.add(sky);
  const pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene(); es.add(makeSky());
  scene.environment = pm.fromScene(es, 0, 1, 4000).texture; pm.dispose();
  scene.fog = new THREE.Fog(0xe79a6a, 320, 2300);
  scene.add(new THREE.HemisphereLight(0xa9c8ff, 0x8a4a2a, .85));
  const sun = new THREE.DirectionalLight(0xffd9ae, 2.7);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .05;
  Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70, near: 1, far: 420 });
  scene.add(sun, sun.target);
  const boost = buildRoad(scene, tr); flechas(scene, tr);
  buildScenery(scene, tr);
  gate(scene, sampleAt(tr, 8), 0xffffff, 'CARRERITAS', '#c4162a');
  gate(scene, sampleAt(tr, tr.length / 3), 0x19d3ff, 'CONTROL 1', '#0d5c8c');
  gate(scene, sampleAt(tr, tr.length * 2 / 3), 0xffc400, 'CONTROL 2', '#8a5a00');
  const colors = [0x00d5ff, 0xff2d78, 0xffc400, 0x8cff2e];
  for (let s = 140, i = 0; s < tr.length - 60; s += 95, i++) {
    const q = sampleAt(tr, s);
    if (!q.gap && !q.loop && Math.abs(s - tr.length / 3) > 50 && Math.abs(s - tr.length * 2 / 3) > 50) arch(scene, q, colors[i % 4]);
  }
  const update = (t, carPos) => {
    boost.map.offset.y = t * 2.2 % 1;
    sky.position.copy(carPos);
    sun.target.position.copy(carPos); sun.position.copy(carPos).addScaledVector(SUN, 200);
  };
  return { scene, sun, update };
}
