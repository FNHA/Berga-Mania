# Carreritas

Juego de coches 3D por turnos con un solo mando: contrarreloj en un circuito corto. Cada piloto tiene un depósito de gasolina; gana la vuelta más rápida.

- `src/track.js` circuito por piezas (el trazado se cierra solo). `src/phys.js` física del coche (constantes en `P`). `src/car.js`, `src/world.js`, `src/fx.js` dibujo. `src/audio.js` sonido. `src/game.js` turnos, menús, mandos y cámara.
- `node build.mjs` genera `dist/`.
- Pruebas: `node tests/fisica.mjs`, `node tests/pista.mjs`, `node tests/mando.mjs`, `node tests/sonido.mjs`; fotos: `tests/capturas.mjs`, `tests/en-pista.mjs`, `tests/derrape.mjs`.
- `lab/` banco de pruebas: `medidas.mjs` (manejo), `humanos.mjs` (pilotos con reflejos humanos), `curva.mjs` y `horquilla.mjs` (frenar, derrapar o chocar), `optimo.mjs` (vuelta casi perfecta).
- Si cambian el circuito o la física: volver a buscar la vuelta de la casa (`GAS=.74 PENA=.2 FICH=x.json node lab/optimo.mjs 220 9`) y guardarla con `herramientas/casa.mjs`.
- `herramientas/coche-base.mjs` y `coche-monta.mjs` generan `src/coche-datos.js`; `herramientas/sonido/` genera `src/sonido-datos.js`.

## Créditos
- Coche: adaptado (piezas quitadas, simplificado, pintura y kit de carreras nuevos) de [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept), © 2024 Darmstadt Graphics Group GmbH, autor Eric Chadwick, licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), a partir de un modelo de dominio público de Unity Fan.
- Neumáticos: grabación de Landeplage (CC0) y golpe de Kenney (CC0), del Starter Kit Racing de Kenney. Motor: sintetizado con `herramientas/sonido/motor.c`.
- three.js (MIT).

## De dónde sale la conducción
El comportamiento busca el de los juegos arcade de contrarreloj, sobre todo los de coche que derrapa. No hay código ni archivos de ningún juego: solo física propia en `src/phys.js`, ajustada a medidas publicadas por aficionados.
- Aceleración: tiempos 0-100, 0-200, 0-300 y 0-400 km/h de https://forum.maniaplanet.com/viewtopic.php?t=3385 (`node lab/medidas.mjs` los compara).
- Turbo: 0-1000 km/h en 8,69 s con turbos seguidos (https://www.youtube.com/watch?v=CXagQQD9nls), que da 29 m/s² sobre el motor.
- Volante: de recto a fondo en 0,05 s, https://www.trackmania.wiki/wiki/Turning_Rate. Al soltarlo se conserva el rumbo (`node tests/rumbo.mjs`).
- Freno, agarre lateral según la velocidad y gravedad: https://github.com/ToothyDev/TrackManiaMaker (`data/physics/Stadium.json`, medido de repeticiones).
- Cambios de marcha: https://sessiom.github.io/TrackmaniaSkills/
- Derrape y vuelo: descripciones de jugadores (un toque lo inicia, girar más lo cierra, contravolante para salir, freno en el aire para parar el giro). Sin cifras publicadas: ajustado con `lab/tm.mjs`. A petición de Fernando, mantener el freno solo frena (`node tests/freno.mjs`) y el derrape acaba al soltar el volante.
