// Las copas: paquetes de cinco carreras, de la más fácil a la más difícil. Los números son los puestos en src/circuitos.json
// En cada copa se mezclan circuitos a fondo, mixtos (una o dos frenadas) y de frenar; la última acaba en las calles de Ingolstadt.
export const COPAS = [
  { id: 'tuerca', nombre: 'Copa Tuerca', icono: '🔩', color: '#9fb4d6', nivel: 'Para empezar', c: [4, 1, 3, 12, 13] },
  { id: 'piston', nombre: 'Copa Pistón', icono: '⚙️', color: '#d98d52', nivel: 'Fácil', c: [0, 14, 11, 2, 15] },
  { id: 'bujia', nombre: 'Copa Bujía', icono: '⚡', color: '#ffd02e', nivel: 'Normal', c: [8, 16, 5, 7, 17] },
  { id: 'turbo', nombre: 'Copa Turbo', icono: '🔥', color: '#ff7a1a', nivel: 'Difícil', c: [18, 19, 9, 6, 20] },
  { id: 'nitro', nombre: 'Copa Nitro', icono: '🚀', color: '#2ea8ff', nivel: 'Muy difícil', c: [21, 22, 23, 10, 24] },
  { id: 'berga', nombre: 'Copa Berga', icono: '👑', color: '#ff3b6b', nivel: 'La más larga y la más dura', c: [25, 26, 27, 29, 28] },
  { id: 'rally', nombre: 'Copa Rally', icono: '🧊', color: '#7fd8ff', nivel: 'Tierra y hielo', c: [30, 31, 32, 33, 34] },
];
export const claves = q => q.c.map(i => 'f' + i);
