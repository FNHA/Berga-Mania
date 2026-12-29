// Ambientes: luz, cielo, colores del suelo y de la pista. Los colores en lista son luz lineal; los hexadecimales, pintura.
export const TEMAS = {
  desierto: {
    tinS: [-.01, .00, .05], tinL: [.05, .018, -.03], sombraNube: .42, neonPiso: .10, prado: 0,
    nombre: 'Desierto', sol: [-.50, .58, .52], luz: [2.05, 1.62, 1.14], alto: [.27, .38, .62], bajo: [.42, .24, .14],
    cenit: [.018, .10, .46], medio: [.075, .31, .86], horiz: [.70, .72, .72], halo: [1, .72, .40], nubes: [.50, [1.05, 1.02, .98], [.52, .56, .72]], monteC: [.60, .34, .26], monte: .12,
    niebla: [.74, .66, .60], nieblaSol: [1.10, .82, .54], nieblaK: .00050, expo: .92,
    suelo: [0xc0653a, 0xd98a52, 0x8f4228], borde: ['#d8232a', '#f6f3ee'], chapa: ['#e9e4da', '#c3142b', '#20304f'], neon: [0x19c8ff, 0x9a5cff, 0xff6a1a, 0xffc21a], arco: 0xffb020, asfalto: '#6d6560', polvo: [.86, .60, .42], amplitud: 7,
  },
  valle: {
    tinS: [-.02, .012, .05], tinL: [.045, .025, -.03], sombraNube: .58, neonPiso: .10, prado: 1,
    nombre: 'Valle', sol: [.56, .55, .42], luz: [1.95, 1.68, 1.22], alto: [.25, .38, .58], bajo: [.20, .25, .12],
    cenit: [.022, .13, .48], medio: [.11, .38, .88], horiz: [.66, .78, .88], halo: [1, .84, .56], nubes: [.56, [1.05, 1.04, 1.02], [.55, .61, .74]], monteC: [.20, .33, .46], monte: .17,
    niebla: [.47, .66, .90], nieblaSol: [1.0, .88, .68], nieblaK: .00038, expo: .92,
    suelo: [0x5a8038, 0x8a9f4a, 0x75654a], borde: ['#f5a21a', '#f7f5ee'], chapa: ['#eef0ea', '#1f7a3d', '#24302a'], neon: [0x8cff3a, 0x2fe0c0, 0xffd21a, 0xff7a2a], arco: 0x8cff3a, asfalto: '#64676e', polvo: [.62, .56, .42], amplitud: 15,
  },
  costa: {
    tinS: [-.03, .01, .05], tinL: [.04, .02, -.012], sombraNube: .36, neonPiso: .10, prado: 1,
    nombre: 'Costa', sol: [.35, .68, -.48], luz: [2.05, 1.80, 1.38], alto: [.30, .45, .68], bajo: [.42, .39, .30],
    cenit: [.014, .15, .55], medio: [.075, .42, .94], horiz: [.62, .86, .98], halo: [1, .90, .66], nubes: [.44, [1.08, 1.07, 1.05], [.60, .70, .84]], monteC: [.36, .54, .66], monte: .055,
    niebla: [.52, .78, .96], nieblaSol: [1.05, 1.0, .84], nieblaK: .00036, expo: .92,
    suelo: [0xf2dfb6, 0xe4c890, 0x7a9450], borde: ['#ff5a3c', '#fffaf0'], chapa: ['#f7f7f2', '#0f8fb8', '#ff7a4a'], neon: [0x20e6ff, 0x3a7bff, 0xff5fa8, 0xffc83a], arco: 0xff5fa8, asfalto: '#686c75', polvo: [.95, .86, .68], amplitud: 8, agua: 0,
  },
  ciudad: { // Ingolstadt una mañana de verano
    tinS: [-.015, .005, .045], tinL: [.045, .02, -.028], sombraNube: .30, neonPiso: .08, prado: 1,
    nombre: 'Ciudad', sol: [.50, .78, .36], luz: [1.98, 1.72, 1.32], alto: [.48, .54, .68], bajo: [.40, .37, .32],
    cenit: [.020, .13, .50], medio: [.10, .37, .90], horiz: [.72, .80, .86], halo: [1, .82, .52], nubes: [.50, [1.06, 1.04, 1.0], [.56, .62, .76]], monteC: [.30, .42, .44], monte: .05,
    niebla: [.62, .74, .86], nieblaSol: [1.06, .92, .70], nieblaK: .00042, expo: .86,
    suelo: [0x7f9a55, 0x93a862, 0x8d8778], borde: ['#d8232a', '#f7f5ee'], chapa: ['#f2f0e8', '#1d4f9c', '#c3142b'], neon: [0x3aa0ff, 0x6fd0ff, 0xff5a3a, 0xffc21a], arco: 0xffb020, asfalto: '#5f6068', polvo: [.66, .62, .55], amplitud: 0, agua: 2.5,
  },
  noche: {
    tinS: [.01, -.01, .07], tinL: [.0, .01, .04], sombraNube: 0, neonPiso: .9, prado: 0,
    nombre: 'Noche', sol: [-.42, .52, -.60], luz: [.52, .68, 1.20], alto: [.18, .22, .46], bajo: [.12, .09, .17],
    cenit: [.004, .006, .030], medio: [.018, .022, .085], horiz: [.16, .085, .20], halo: [.42, .52, .85], nubes: [.34, [.10, .11, .20], [.030, .034, .075]], monteC: [.05, .035, .085], monte: .06, estrellas: 1,
    niebla: [.105, .062, .145], nieblaSol: [.17, .16, .30], nieblaK: .00080, expo: 1.30,
    suelo: [0x2b3a46, 0x3b4a5c, 0x2c2c44], borde: ['#ff2d78', '#e8ecff'], chapa: ['#c9d0e8', '#4a1f8a', '#141a34'], neon: [0x18e0ff, 0x4a6bff, 0xff2d9a, 0xb45cff], arco: 0x18e0ff, asfalto: '#4a4e5e', polvo: [.40, .40, .52], amplitud: 3, faros: 1,
  },
};
