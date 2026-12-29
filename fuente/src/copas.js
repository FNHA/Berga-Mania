// Las copas: paquetes de cinco carreras, de la más fácil a la más difícil. Los números son los puestos en src/circuitos.json
// (los doce primeros son los de siempre, y conservan su sitio para que sus récords y las partidas guardadas sigan valiendo).
export const COPAS = [
  { id: 'tuerca', nombre: 'Copa Tuerca', icono: '🔩', color: '#9fb4d6', nivel: 'Para empezar', c: [4, 3, 1, 12, 13] },
  { id: 'piston', nombre: 'Copa Pistón', icono: '⚙️', color: '#d98d52', nivel: 'Fácil', c: [0, 11, 14, 2, 15] },
  { id: 'bujia', nombre: 'Copa Bujía', icono: '⚡', color: '#ffd02e', nivel: 'Normal', c: [8, 7, 5, 16, 17] },
  { id: 'turbo', nombre: 'Copa Turbo', icono: '🔥', color: '#ff7a1a', nivel: 'Difícil', c: [18, 19, 9, 6, 20] },
  { id: 'nitro', nombre: 'Copa Nitro', icono: '🚀', color: '#2ea8ff', nivel: 'Muy difícil', c: [21, 22, 23, 10, 24] },
  { id: 'berga', nombre: 'Copa Berga', icono: '👑', color: '#ff3b6b', nivel: 'La más larga y la más dura', c: [25, 26, 27, 29, 28] },
];
export const claves = q => q.c.map(i => 'f' + i);
