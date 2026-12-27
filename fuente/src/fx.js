// Humo, chispas, polvo, marcas de rueda y sombra de contacto.
import * as THREE from 'three';
const V = a => new THREE.Vector3(a[0], a[1], a[2]);

export function makeFx(scene) {
  // --- partículas: un solo dibujo para humo y polvo, otro para chispas
  const N = 420, pos = new Float32Array(N * 3), dat = new Float32Array(N * 4), col = new Float32Array(N * 3), P = Array.from({ length: N }, () => ({ v: 0, vida: 1, p: new THREE.Vector3(), d: new THREE.Vector3(), s0: 1, s1: 3, a: .5, r: 0 })); let sig = 0;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('dat', new THREE.BufferAttribute(dat, 4).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('col', new THREE.BufferAttribute(col, 3).setUsage(THREE.DynamicDrawUsage)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { alto: { value: 800 }, tope: { value: 512 } },
    vertexShader: 'attribute vec4 dat;attribute vec3 col;varying float a,r,z;varying vec3 c;uniform float alto,tope;void main(){vec4 p=modelViewMatrix*vec4(position,1.);a=dat.y*smoothstep(1.2,4.5,-p.z);r=dat.z;z=dat.w;c=col;gl_Position=projectionMatrix*p;gl_PointSize=a<.004?0.:min(tope,dat.x*alto*projectionMatrix[1][1]/-p.z);}',
    fragmentShader: `varying float a,r,z;varying vec3 c;float h(vec2 p){p=fract(p*vec2(123.3,456.2));p+=dot(p,p+45.3);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec2 q=gl_PointCoord-.5;float s=sin(r),k=cos(r);q=mat2(k,s,-s,k)*q;float l=length(q),f=n(q*5.+z)*.6+n(q*11.+z)*.4,x=smoothstep(.5,.12,l+(f-.5)*.32);if(x*a<.004)discard;vec3 o=c*(.72+.5*f-q.y*.35);gl_FragColor=vec4(o,x*a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` });
  const humo = new THREE.Points(g, m); humo.renderOrder = 6; humo.frustumCulled = false; scene.add(humo);
  const nace = (p, d, s0, s1, vida, a, c) => { const x = P[sig]; x.p.copy(p); x.d.copy(d); x.s0 = s0; x.s1 = s1; x.vida = vida; x.v = vida; x.a = a; x.r = Math.random() * 6.3; x.g = (Math.random() - .5) * 1.4; col.set(c, sig * 3); dat[sig * 4 + 3] = Math.random() * 40; sig = (sig + 1) % N; };
  const NC = 260, cp = new Float32Array(NC * 6), cc = new Float32Array(NC * 6), C = Array.from({ length: NC }, () => ({ v: 0, vida: 1, p: new THREE.Vector3(), d: new THREE.Vector3() })); let sc = 0;
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.BufferAttribute(cp, 3).setUsage(THREE.DynamicDrawUsage)); cg.setAttribute('color', new THREE.BufferAttribute(cc, 3).setUsage(THREE.DynamicDrawUsage)); cg.boundingSphere = g.boundingSphere;
  const chispas = new THREE.LineSegments(cg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); chispas.frustumCulled = false; chispas.renderOrder = 7; scene.add(chispas);
  // --- marcas de goma: cinta circular por rueda
  const NM = 520, mp = new Float32Array(NM * 4 * 3 * 4), ma = new Float32Array(NM * 4 * 4), mi = new Uint32Array(NM * 6 * 4); let huellas = [0, 1, 2, 3].map(i => ({ n: 0, on: false, ult: null, base: i * NM }));
  for (let k = 0; k < NM * 4; k++) mi.set([k * 4, k * 4 + 1, k * 4 + 2, k * 4 + 1, k * 4 + 3, k * 4 + 2], k * 6);
  const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(mp, 3).setUsage(THREE.DynamicDrawUsage)); mg.setAttribute('al', new THREE.BufferAttribute(ma, 1).setUsage(THREE.DynamicDrawUsage)); mg.setIndex(new THREE.BufferAttribute(mi, 1)); mg.boundingSphere = g.boundingSphere;
  const marcas = new THREE.Mesh(mg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, vertexShader: 'attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float a;void main(){gl_FragColor=vec4(.012,.012,.016,a);}' })); marcas.frustumCulled = false; marcas.renderOrder = 2; scene.add(marcas);
  // --- sombra de contacto bajo el coche
  const sc2 = document.createElement('canvas'); sc2.width = 64; sc2.height = 128; { const x = sc2.getContext('2d'), im = x.createImageData(64, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 64; i++) { const u = Math.abs(i - 31.5) / 32, v = Math.abs(j - 63.5) / 64, e = Math.max(0, 1 - Math.pow(Math.pow(u / .82, 4) + Math.pow(v / .86, 5), .55)); im.data[(j * 64 + i) * 4 + 3] = 255 * Math.min(1, e * 1.7) * .82; } x.putImageData(im, 0, 0); }
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(2.75, 5.5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc2), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, toneMapped: false })); sombra.renderOrder = 3; scene.add(sombra);
  const t1 = new THREE.Vector3(), t2 = new THREE.Vector3(), HUMO = [.93, .90, .88], POLVO = [.86, .62, .45];
  return {
    limpia() { P.forEach(x => x.v = 0); C.forEach(x => x.v = 0); ma.fill(0); mg.attributes.al.needsUpdate = true; huellas.forEach(h => { h.on = false; h.ult = null; }); },
    // rueda: punto de contacto, normal, derecha del coche, ancho, fuerza 0..1
    marca(i, p, n, lado, fuerza, ancho = .15) {
      const h = huellas[i]; if (fuerza < .05) { h.on = false; h.ult = null; return; }
      const a = p.clone().addScaledVector(lado, ancho).addScaledVector(n, .02), b = p.clone().addScaledVector(lado, -ancho).addScaledVector(n, .02), u = h.ult; if (!u) { h.ult = [a, b, fuerza]; return; }
      if (u[0].distanceToSquared(a) < .5) return; if (u[0].distanceToSquared(a) > 60) { h.ult = [a, b, fuerza]; return; }
      const k = (h.base + h.n) * 4; h.n = (h.n + 1) % NM; [u[0], u[1], a, b].forEach((q, j) => { mp[(k + j) * 3] = q.x; mp[(k + j) * 3 + 1] = q.y; mp[(k + j) * 3 + 2] = q.z; }); ma[k] = ma[k + 1] = u[2] * .62; ma[k + 2] = ma[k + 3] = fuerza * .62; h.ult = [a, b, fuerza]; mg.attributes.position.needsUpdate = mg.attributes.al.needsUpdate = true;
    },
    humo(p, vel, n, k, polvo) { t1.copy(vel).multiplyScalar(.16 + Math.random() * .12).addScaledVector(n, .8 + Math.random() * 1.6); t1.x += (Math.random() - .5) * 2.2; t1.z += (Math.random() - .5) * 2.2; nace(t2.copy(p).addScaledVector(n, .18), t1, .5 + Math.random() * .35, 2.6 + Math.random() * 2.4 * k, .55 + Math.random() * .7, .34 * k, polvo ? POLVO : HUMO); },
    golpe(p, n, vel, k) { for (let i = 0; i < 16 * k; i++) { t1.set(Math.random() - .5, Math.random() * .25, Math.random() - .5).multiplyScalar(9 * k).addScaledVector(vel, .25 + Math.random() * .2).addScaledVector(n, 1); nace(p, t1, .5, 2.4 + 2 * k, .5 + Math.random() * .5, .3, POLVO); } },
    chispa(p, n, vel, k) { const c = Math.ceil(9 * k); for (let i = 0; i < c; i++) { const x = C[sc]; sc = (sc + 1) % NC; x.p.copy(p); x.d.copy(vel).multiplyScalar(.45 + Math.random() * .45); x.d.addScaledVector(n, 2 + Math.random() * 7); x.d.y += Math.random() * 6; x.d.x += (Math.random() - .5) * 6; x.d.z += (Math.random() - .5) * 6; x.v = x.vida = .18 + Math.random() * .4; } },
    sombra(p, n, f, alto) { t1.crossVectors(n, f).normalize(); const M = new THREE.Matrix4().makeBasis(t1, f, n); sombra.quaternion.setFromRotationMatrix(M); sombra.position.copy(p).addScaledVector(n, .025); const k = Math.max(0, 1 - alto / 5); sombra.material.opacity = k * k; sombra.visible = k > .02; sombra.scale.setScalar(1 + alto * .12); },
    paso(dt, altoPx) {
      m.uniforms.alto.value = altoPx * .5; m.uniforms.tope.value = altoPx * .6; let vivo = false;
      for (let i = 0; i < N; i++) { const x = P[i]; if (x.v <= 0) { if (dat[i * 4 + 1]) { dat[i * 4 + 1] = 0; vivo = true; } continue; } vivo = true; x.v -= dt; const k = 1 - Math.max(0, x.v) / x.vida, fr = Math.exp(-2.4 * dt); x.d.multiplyScalar(fr); x.d.y += .9 * dt; x.p.addScaledVector(x.d, dt); x.r += x.g * dt; pos[i * 3] = x.p.x; pos[i * 3 + 1] = x.p.y; pos[i * 3 + 2] = x.p.z; dat[i * 4] = x.s0 + (x.s1 - x.s0) * Math.sqrt(k); dat[i * 4 + 1] = x.v > 0 ? x.a * Math.min(1, k * 7) * (1 - k) * (1 - k * .3) : 0; dat[i * 4 + 2] = x.r; }
      if (vivo) { g.attributes.position.needsUpdate = g.attributes.dat.needsUpdate = g.attributes.col.needsUpdate = true; } humo.visible = vivo;
      let ch = false; for (let i = 0; i < NC; i++) { const x = C[i]; if (x.v <= 0) { cc.fill(0, i * 6, i * 6 + 6); continue; } ch = true; x.v -= dt; x.d.y -= 22 * dt; x.p.addScaledVector(x.d, dt); const k = Math.max(0, x.v / x.vida), l = .022; cp[i * 6] = x.p.x; cp[i * 6 + 1] = x.p.y; cp[i * 6 + 2] = x.p.z; cp[i * 6 + 3] = x.p.x - x.d.x * l; cp[i * 6 + 4] = x.p.y - x.d.y * l; cp[i * 6 + 5] = x.p.z - x.d.z * l; cc[i * 6] = 5 * k; cc[i * 6 + 1] = 2.6 * k * k; cc[i * 6 + 2] = .7 * k * k * k; }
      chispas.visible = ch; if (ch) cg.attributes.position.needsUpdate = cg.attributes.color.needsUpdate = true;
    },
  };
}
