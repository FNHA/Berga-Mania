// Coche de pocos triángulos: sirve para la sombra del coche, para los rivales que van lejos y para el plano del editor.
import * as THREE from 'three';
import S from './silueta.js';
import { HC, Z0, forma } from './medidas.js';
import { U } from './pintura.js';
let G;
export function siluetaGeo() {
  if (G) return G; const de = t => Uint8Array.from(atob(t), c => c.charCodeAt(0)).buffer, p = new Int16Array(de(S.p)), f = new Float32Array(p.length); for (let i = 0; i < f.length; i++) f[i] = p[i] / 32767 * S.e; for (let i = 0; i < f.length; i += 3) { const q = forma(f[i], f[i + 1], f[i + 2]); f.set(q, i); f[i + 1] -= HC; f[i + 2] += Z0; }
  G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(f, 3)); G.setIndex(new THREE.BufferAttribute(new Uint16Array(de(S.i)), 1)); G.computeVertexNormals(); G.computeBoundingSphere(); return G;
}
/** Coche de un solo color con su brillo en los bordes, macizo y barato. */
export function cocheLejos() {
  const c = { value: new THREE.Color(.35, .85, 1.2) }, m = new THREE.Mesh(siluetaGeo(), new THREE.ShaderMaterial({ toneMapped: false, uniforms: { c }, vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec3 n,v;uniform vec3 c;void main(){vec3 N=normalize(n);float f=pow(1.-clamp(abs(dot(N,normalize(v))),0.,1.),2.),d=.28+.6*max(dot(N,normalize(vec3(.35,.8,.5))),0.);gl_FragColor=vec4(c*(d+f*1.1),1.);}' }));
  m.frustumCulled = false; m.renderOrder = -1; return { root: m, color(x) { c.value.set(x).multiplyScalar(1.2); } };
}
/** Rival visto de lejos: la misma silueta con la luz del mapa. Qué es cristal, goma, alerón o faro sale del sitio que ocupa en el coche. */
export function cocheMedio() {
  const c = { value: new THREE.Color() }, a = { value: new THREE.Color() }, h = { value: new THREE.Color() }, m = new THREE.Mesh(siluetaGeo(), new THREE.ShaderMaterial({ uniforms: { uSol: U.uSol, uLuz: U.uLuz, uPiso: U.uPiso, uNorte: U.uNorte, uCielo: U.uCielo, uCieloK: U.uCieloK, c, a, h }, vertexShader: `varying vec3 n,w,o,k;void main(){o=position+vec3(0.,${HC.toFixed(3)},${(-Z0).toFixed(3)});k=normal;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}`, fragmentShader: `
varying vec3 n,w,o,k;uniform samplerCube uCielo;uniform float uCieloK;uniform vec3 uSol,uLuz,uPiso,uNorte,c,a,h;
vec3 cie(vec3 d,float l){vec3 q=textureLod(uCielo,vec3(-d.x,d.yz),l).rgb*uCieloK;return mix(q,uPiso,smoothstep(.10+l*.03,-.10-l*.03+.0001,dot(d,uNorte)));}
float en(float x,float p,float q){return step(p,x)*step(x,q);}
void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);if(dot(N,V)<0.)N=-N;float x=abs(o.x),y=o.y,z=o.z,nv=max(dot(N,V),.02);
 float r=min(length(vec2(y-.375,z-1.486)),length(vec2(y-.375,z+1.314))),rueda=step(r,.385)*step(.8,x),cola=step(z,-1.52)*en(y,.24,.86)*step(k.z,-.35),oscuro=max(max(en(y,.83,1.2)*step(x,.8)*en(z,-1.35,1.62),cola),max(rueda,step(y,z<-1.6?.36:.22))),alero=step(1.2,y);
 vec3 b=mix(c,vec3(.014,.016,.022),oscuro);b=mix(b,mix(vec3(.02),a,step(.93,x)),alero);b=mix(b,vec3(.17,.18,.20),rueda*step(r,.27)*step(.06,r));
 float som=mix(.42,1.,smoothstep(.12,.72,y)),f=(.04+.96*pow(1.-nv,5.))*(1.-rueda*.85)*som;
 vec3 col=b*(cie(N,8.3)*som+uLuz*max(dot(N,uSol),0.)*mix(1.,som,.5))*(1.-f)+cie(reflect(-V,N),2.)*f+h*pow(1.-nv,3.);
 col+=cola*en(y,.62,.80)*step(.28,x)*vec3(2.2,.15,.07)+step(1.95,z)*step(.2,k.z)*en(y,.60,.69)*en(x,.48,.84)*vec3(3.,3.2,3.6);
 gl_FragColor=vec4(col,1.);}` }));
  m.frustumCulled = false; m.renderOrder = -1; return { root: m, viste(pint, acento, halo, fuerza) { c.value.set(pint); a.value.set(acento); h.value.set(halo).multiplyScalar(fuerza); } };
}
