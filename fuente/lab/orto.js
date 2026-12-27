import * as THREE from 'three';
window.pinta = (G, rejilla) => {
  const r = window.R || (window.R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })); document.body.appendChild(r.domElement);
  const s = new THREE.Scene(); s.background = new THREE.Color(0xdfe6ee); s.add(new THREE.HemisphereLight(0xffffff, 0x667788, 2)); const d = new THREE.DirectionalLight(0xffffff, 2); d.position.set(3, 6, -4); s.add(d);
  const col = { pintura: 0xd8303a, negro: 0x23262c, mate: 0x4a4f58, cristal: 0x4a90c0, piloto: 0xff2200, faro: 0xffffaa, llanta: 0x888888, llanta2: 0xcccccc, disco: 0x999977, pinza: 0xffcc00, carbono: 0x20242a, acento: 0xf4f4f4, luz: 0xff3010, goma: 0x15151a };
  for (const k in G) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(G[k].p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(G[k].n, 3)); g.setIndex(G[k].i); const m = new THREE.MeshStandardMaterial({ color: col[k] ?? 0xaa00ff, roughness: .5, side: 2 });
    if (/llanta|disco|pinza|goma/.test(k)) for (const [x, z] of [[.975, 1.486], [-.975, 1.486], [.983, -1.314], [-.983, -1.314]]) { const o = new THREE.Mesh(g, m); o.position.set(x, .384, z); if (x < 0) o.rotation.y = Math.PI; s.add(o); } else s.add(new THREE.Mesh(g, m)); }
  const out = [];
  for (const [w, h, eye, up, hw, hh, cx, cy] of [[1100, 420, [-20, 0, 0], [0, 1, 0], 2.75, 1.05, 0, .7], [1100, 520, [0, 20, 0], [-1, 0, 0], 2.75, 1.3, 0, 0], [700, 420, [0, 0, -20], [0, 1, 0], 1.75, 1.05, 0, .7], [700, 420, [0, 0, 20], [0, 1, 0], 1.75, 1.05, 0, .7]]) {
    const c = new THREE.OrthographicCamera(-hw, hw, hh, -hh, .1, 60); c.position.set(...eye); c.up.set(...up); const t = new THREE.Vector3(0, 0, 0); if (eye[1] === 0) { c.position.y = cy; t.y = cy; } c.lookAt(t); r.setSize(w, h); r.render(s, c);
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'); g.drawImage(r.domElement, 0, 0); g.font = '11px sans-serif'; g.lineWidth = 1;
    // rejilla cada 0,2 m con cotas del coche
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(c.quaternion), upv = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quaternion), ax = ['x', 'y', 'z'], ra = [right.x, right.y, right.z].findIndex(v => Math.abs(v) > .9), ua = [upv.x, upv.y, upv.z].findIndex(v => Math.abs(v) > .9), rs = Math.sign(right.getComponent(ra)), us = Math.sign(upv.getComponent(ua));
    for (let q = -3; q <= 3.01; q += .2) { const X = (q * rs / hw + 1) / 2 * w, Y = (1 - ((q - (ua === 1 ? cy : 0)) * us) / hh) / 2 * h, z = Math.abs(q) < .01; g.strokeStyle = z ? 'rgba(0,0,255,.6)' : 'rgba(0,0,0,.18)'; g.beginPath(); g.moveTo(X, 0); g.lineTo(X, h); g.moveTo(0, Y); g.lineTo(w, Y); g.stroke(); g.fillStyle = '#003'; if (Math.round(q * 10) % 4 === 0) { g.fillText(ax[ra] + q.toFixed(1), X + 2, 10); g.fillText(ax[ua] + q.toFixed(1), 2, Y - 2); } }
    out.push(cv.toDataURL('image/jpeg', .85));
  }
  return out;
};
