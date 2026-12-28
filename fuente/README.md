# Carreritas

Juego de coches 3D por turnos con un solo mando: contrarreloj en un circuito corto. Cada piloto tiene un depósito de gasolina; gana la vuelta más rápida.

- `src/track.js` circuito por piezas (el trazado se cierra solo). `src/fuerzas.js` conducción: motor, marchas, dirección, agarre, derrape y freno (números en `E`). `src/phys.js` cuerpo del coche: suspensión, vuelo, muros y piloto automático (números en `P`). `src/car.js`, `src/world.js`, `src/fx.js` dibujo. `src/audio.js` sonido. `src/game.js` turnos, menús, mandos y cámara.
- `node build.mjs` genera `dist/`.
- Pruebas sin navegador: `real.mjs` (el coche frente a una carrera real con los mismos mandos), `freno.mjs`, `rumbo.mjs`, `fisica.mjs`, `caidas.mjs`, `pista.mjs`. Con navegador: `mando.mjs`, `sonido.mjs`, `version.mjs`, `marco.mjs`, `directo.mjs`. Fotos: `capturas.mjs`, `en-pista.mjs`, `derrape.mjs`.
- `lab/` banco de pruebas: `llano.mjs` (giros y frenadas en llano), `pared.mjs` (choques), `replica.mjs` (repite los mandos de una repetición), `vuelos.mjs` (dónde salta y desliza), `humanos.mjs` (pilotos con reflejos humanos), `donde.mjs` (dónde chocan), `optimo.mjs` (vuelta casi perfecta).
- Si cambian el circuito o la conducción: subir `P.ver` (los récords viejos dejan de valer), volver a buscar la vuelta de la casa (`GAS=.62 PENA=.2 FICH=x.json node lab/optimo.mjs 150 5 nuevo`) y guardarla con `herramientas/casa.mjs`.
- `herramientas/coche-base.mjs` y `coche-monta.mjs` generan `src/coche-datos.js`; `herramientas/sonido/` genera `src/sonido-datos.js`.

## Créditos
- Coche: adaptado (piezas quitadas, simplificado, pintura y kit de carreras nuevos) de [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept), © 2024 Darmstadt Graphics Group GmbH, autor Eric Chadwick, licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), a partir de un modelo de dominio público de Unity Fan.
- Neumáticos: grabación de Landeplage (CC0) y golpe de Kenney (CC0), del Starter Kit Racing de Kenney. Motor: sintetizado con `herramientas/sonido/motor.c`.
- three.js (MIT).

## De dónde sale la conducción
El coche se comporta como el de estadio de Trackmania Nations Forever. El código de `src/fuerzas.js` es propio y no hay archivos ni arte de ese juego; las fórmulas y los números son los que ha descrito y medido su comunidad:
- Fórmulas de fuerzas: notas de [cheatoskar/trackmania-internals](https://github.com/cheatoskar/trackmania-internals) (CC BY 4.0) y [adonis-singh/TMNF-C](https://github.com/adonis-singh/TMNF-C) (MIT).
- Números del coche (empuje por velocidad, tope de agarre, par de giro, freno, marchas, inercias): tabla publicada en [juanpagp/tmnf-physics](https://github.com/juanpagp/tmnf-physics) (MIT).
- Comprobación: la carrera de pruebas grabada que publica [ToothyDev/TrackManiaMaker](https://github.com/ToothyDev/TrackManiaMaker). Con los mismos mandos, este coche se separa como mucho 1,3 km/h y 0,03 rad/s en los tramos comparados (`node tests/real.mjs`).
- El derrape con freno sale solo de esos números: hace falta llevar más de medio segundo girando e ir a más de unos 210 km/h (`node lab/umbral.mjs`).

Qué se comporta igual: motor a escalones, pausa al cambiar de marcha, volante, inercia del giro, freno que bloquea las ruedas, derrape, pérdida de tracción al ir cruzado, retención al soltar el gas (también en el aire), turbo, gravedad y freno en el aire.

Qué es propio: el circuito, la suspensión, el looping (lleva al coche por el centro), la malla del salto, cómo se recoloca el coche al caerse, y los muros, que siguen las mismas reglas (absorben el golpe, rozan y frenan medio segundo) sobre una forma de coche más sencilla. No están el trompo parado con gas y freno a la vez ni otras superficies (hierba, tierra, hielo).
