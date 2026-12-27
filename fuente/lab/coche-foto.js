import * as THREE from 'three'; import { buildTrack, sampleAt } from '../src/track.js'; import { buildWorld } from '../src/world.js'; import { makeCar, makeGhost, HC } from '../src/car.js';
window.prep = () => {
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; document.body.appendChild(r.domElement);
  const tr = buildTrack(), w = buildWorld(r, tr), car = makeCar(); w.scene.add(car.root); const cam = new THREE.PerspectiveCamera(50, 1, .3, 6000);
  window.foto = (o) => {
    const q = sampleAt(tr, o.s), P = new THREE.Vector3(...q.p), U = new THREE.Vector3(...q.up), T = new THREE.Vector3(...q.t), L = new THREE.Vector3().crossVectors(U, T);
    car.root.position.copy(P).addScaledVector(U, HC).addScaledVector(L, -(o.d || 0)); car.root.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(L, U, T)); if (o.gira) car.root.rotateY(o.gira);
    if (o.color) car.viste(o.color, o.num || 7); if (window.fan) w.scene.remove(window.fan); if (o.fan) { const g = makeGhost(); g.root.position.copy(car.root.position).addScaledVector(T, 7).addScaledVector(L, 2.6); g.root.quaternion.copy(car.root.quaternion); w.scene.add(g.root); window.fan = g.root; }
    car.mueve({ comp: [.06, .06, .06, .06], delta: o.delta || 0, vel: 30, brake: o.freno || 0, boost: o.turbo || 0, dr: 0 }, .1, 1.2); if (o.freno) car.calor = 1;
    const loc = v => car.root.localToWorld(new THREE.Vector3(v[0], v[1] - HC, v[2])); r.setSize(o.w || 900, o.h || 520); cam.aspect = (o.w || 900) / (o.h || 520); cam.fov = o.fov || 38; cam.updateProjectionMatrix(); cam.position.copy(loc(o.eye)); cam.up.copy(U); cam.lookAt(loc(o.at || [0, .55, 0])); w.update(1, car.root.position); r.render(w.scene, cam); return r.domElement.toDataURL('image/jpeg', .88);
  };
  return r.info.render.triangles;
};
