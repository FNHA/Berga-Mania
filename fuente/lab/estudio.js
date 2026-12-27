import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
window.THREE = THREE;
window.listo = (async () => {
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1);
  r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; document.body.appendChild(r.domElement);
  const s = new THREE.Scene(); s.background = new THREE.Color(0x8fa3b8);
  const pm = new THREE.PMREMGenerator(r); s.environment = pm.fromScene(new RoomEnvironment(), .03).texture;
  const sun = new THREE.DirectionalLight(0xffe2c0, 2.6); sun.position.set(-5, 9, -4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); s.add(sun);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: 0x3a3d44, roughness: .8 })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; s.add(g);
  const gl = await new GLTFLoader().loadAsync(window.MODELO || '/CarConcept.glb');
  const car = gl.scene; car.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); s.add(car);
  window.car = car; window.scene = s;
  const cam = new THREE.PerspectiveCamera(35, 1, .1, 200);
  window.foto = (w, h, eye, at, fov = 35) => { r.setSize(w, h); cam.aspect = w / h; cam.fov = fov; cam.updateProjectionMatrix(); cam.position.set(...eye); cam.lookAt(...at); r.render(s, cam); return r.domElement.toDataURL('image/jpeg', .85); };
  const b = new THREE.Box3().setFromObject(car); return [b.min.toArray(), b.max.toArray(), r.info.render];
})();
