// Coche de pocos triángulos: sirve para la sombra y para el fantasma del rival.
import * as THREE from 'three';
import S from './silueta.js';
import { HC, Z0 } from './medidas.js';
let G;
export function siluetaGeo() {
  if (G) return G; const de = t => Uint8Array.from(atob(t), c => c.charCodeAt(0)).buffer, p = new Int16Array(de(S.p)), f = new Float32Array(p.length); for (let i = 0; i < f.length; i++) f[i] = p[i] / 32767 * S.e; for (let i = 0; i < f.length; i += 3) { f[i + 1] -= HC; f[i + 2] += Z0; }
  G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(f, 3)); G.setIndex(new THREE.BufferAttribute(new Uint16Array(de(S.i)), 1)); G.computeVertexNormals(); G.computeBoundingSphere(); return G;
}
// rival fantasma: holograma del color de su piloto. Cerca se ve el coche entero; lejos, una silueta de pocos triángulos
export function fantasma(cerca) {
  const g = siluetaGeo(), root = new THREE.Group(), m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: { c: { value: new THREE.Color(.35, .85, 1.2) }, a: { value: 1 } }, vertexShader: 'varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);f=pow(1.-abs(dot(n,normalize(p.xyz))),1.6);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying float f;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c*(.40+1.7*f),(.25+.60*f)*a);}' });
  const pre = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ colorWrite: false })), o = new THREE.Mesh(g, m); pre.renderOrder = 43; pre.material.transparent = true; o.renderOrder = 44; root.add(pre, o); if (cerca) root.add(cerca.root);
  return {
    root, color(x, num) { m.uniforms.c.value.set(x).multiplyScalar(1.25); cerca?.uniforms.c.value.set(x).multiplyScalar(1.15); cerca?.dorsal(num); },
    /** `a`: cuánto se ve (se apaga al echarse encima del coche); `fino`: dibujar el coche entero. */
    pinta(a, fino) { m.uniforms.a.value = a; if (!cerca) return; cerca.uniforms.a.value = a; cerca.root.visible = fino; pre.visible = o.visible = !fino; },
  };
}
