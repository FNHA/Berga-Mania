# Berga-Mania

Antes se llamaba Carreritas.

Juego de coches 3D por turnos con un solo mando, de 1 a 16 jugadores. Mapas cortos (20 a 35 s), al azar y construidos a la vista, o 12 circuitos fijos. Cada piloto tiene un depósito por mapa: quien va primero descansa y corre el último hasta que adelanta a alguien.

## Reglas (`src/turnos.js`)
- Reiniciar la vuelta (○, R o ↺) es al momento y sigue la misma persona; la gasolina gastada no vuelve. Al empezar cada uno corre una vez; después corre siempre el último de los que tienen gasolina, hasta que adelanta a alguien o se queda seco (en la pausa puede rendirse en ese mapa). Si el depósito se vacía a media vuelta, esa vuelta se termina y cuenta, pero es la última.
- «Sin límite» en la gasolina sirve para entrenar: el último corre hasta que adelanta o se rinde.
- El mapa acaba cuando nadie puede retar al primero. Puntos: 10, 6, 4, 3, 2 y 1. En el mapa siguiente se sale en el orden en que se acabó el anterior, el ganador primero. El reloj, la gasolina y las sombras empiezan a contar cuando el coche arranca, no al decir «¡YA!».

## Mapas, récords y sombras
- Al azar (`src/mapas.js`): se junta lo pedido en «Piezas» con curvas de enlace, se busca el orden que mejor se corre (`coste`: engancha pronto, guarda lo fuerte para el último tercio, no junta dos sustos, frena después de lo rápido) y se encadena sin cruces. El piloto automático tiene que acabarlo, también yendo despacio.
- A mano (`src/editor.js`, `src/plano.js`): una fila de piezas del catálogo `src/piezas.js`, vista como un plano en 3D. Se guarda si el piloto lo acaba o si lo acaba una persona al probarlo.
- `src/archivo.js` guarda en el navegador los mapas propios y el récord de cada circuito con su nombre, su fecha y su sombra. Se recuerdan los 24 últimos mapas al azar corridos; los guardados a propósito no caducan. Un mapa se puede pasar a otro equipo con un enlace (`#mapa=…`).
- Las sombras son la última vuelta de cada rival, nunca la propia, y solo salen cuando alguien ha acabado una. En Opciones se puede elegir solo la del primero, la del récord histórico, las dos o ninguna.
- De cada circuito se guardan además las seis mejores marcas, una por piloto (`marcas`), y su ficha deja ver la vuelta récord.

## Pilotos, rivales, repetición y premios
- `src/pilotos.js`: nombre, color, número, giro, cámara y palmarés de cada uno, guardados en `cfg.pil` con su nombre. El nombre se puede escribir con el mando. Quien ya ha jugado sale en «Quién».
- `src/rivales.js`: los coches de los demás llevan los mismos materiales que el de quien conduce (`cocheRival` en `src/car.js`); de lejos, una silueta con la misma luz (`cocheMedio` en `src/coche-ligero.js`). A menos de 8 m se transparentan para no tapar la vista. Se preparan y compilan al montar el mapa, para que no haya tirones en carrera.
- `src/repeticion.js`: al acabar cada mapa se ven las mejores vueltas de todos a la vez, con cámaras de tele que buscan sitio sin nada delante.
- El marcador compara con quien va justo delante (`presa` en `src/turnos.js`) y, en pequeño, con el primero. Los premios del final salen de lo que se cuenta en `cuentas` (`premios`).

## Salirse del mapa
Un salto mal apuntado te saca de la pista. El coche cae de verdad: choca contra el suelo o se hunde en el agua (`terreno` en `src/phys.js`), y un segundo después vuelve a la pista con el reloj en marcha. Un control o la meta solo cuentan si se cruzan por dentro. La altura del suelo la da el paisaje (`tr.suelo`, `tr.agua`) y solo en el juego: el generador y los tiempos de la casa no la usan.

## Sin conexión
`src/sw.js` guarda el juego entero la primera vez que se abre la página y `src/sinred.js` avisa cuando está listo. La página se pide siempre a la red y, si no contesta, sale la copia; cada versión nueva renueva la copia. Se puede instalar como aplicación (`src/manifest.webmanifest`).

## Código
- Pista y mapas: `src/track.js` (piezas), `src/mapas.js` (generador, trazada, tiempo de la casa y medallas), `src/taller.js` y `src/obrero.js` (los calcula en segundo plano), `src/circuitos.json` (los fijos).
- Conducción: `src/fuerzas.js` (motor, marchas, dirección, agarre, derrape y freno; números en `E`) y `src/phys.js` (suspensión, vuelo, muros y piloto automático; números en `P`).
- Dibujo: `src/mundo.js` (cambio de mapa y efectos de pantalla), `src/pintura.js` (sombreador del mundo, cielo y sombra del coche), `src/temas.js` (luz y colores de cada paisaje), `src/pista3d.js`, `src/decorado.js`, `src/car.js`, `src/coche-ligero.js` (sombra y coches lejanos), `src/rivales.js`, `src/repeticion.js`, `src/fx.js` (humo, chispas, tierra y agua), `src/camara.js`.
- `src/entrada.js` mandos, teclado y táctil. `src/ritmo.js` fluidez. `src/audio.js` sonido. `src/game.js` menús, turnos y bucle.
- `node build.mjs` genera `dist/`. Con `?diag` en la dirección se ven los cuadros por segundo, el tiempo de la tarjeta gráfica y la calidad en uso.

## Barreras y saltos
Hay barreras a los lados, hasta la altura que se ve. En los saltos no hay red: si apuntas mal, pasas por encima, te sales y vuelves al último sitio seguro. El giro se ajusta en la pausa: Normal (la palanca y el coche originales), Alta o Máxima (la de serie: la palanca llega antes a tope y el coche cierra un 15 % más a velocidades bajas y medias).

## Sin ayudas
El coche no recibe nada que el jugador no haya mandado: ni guía al centro, ni imán, ni menos peso en el looping o el tirabuzón, ni enderezado al quedarse contra un muro (se sale marcha atrás, o con △ al último control). Lo que hace que looping y tirabuzón se pasen con el volante recto es su forma (`rosca` en `src/track.js`): la marcha gira alrededor de un eje tumbado, así la pista solo se curva hacia arriba, y en el tirabuzón el asfalto se ahueca como un tubo. Hace falta velocidad: unos 180 km/h en el looping y 150 en el tirabuzón. `node tests/fisica.mjs` lo comprueba y `node lab/loopings.mjs` lo mide.

## Cómo va fluido
- La física va a 240 pasos por segundo y el dibujo se interpola; el tiempo de cada cuadro se ajusta al refresco de la pantalla.
- La sombra del escenario se calcula una vez por mapa; la del coche es una silueta pequeña. El cielo se pinta una vez por paisaje.
- Todo el mapa son unos 50 dibujos por cuadro. El coche tiene dos versiones: completa en el escaparate y ligera en carrera.
- En «Auto» mide lo que tarda la tarjeta gráfica y ajusta la nitidez poco a poco; solo si no basta baja la calidad.

## Pruebas (`tests/`)
- Sin navegador: `piezas` (cada pieza con todos sus ajustes y mapas pedidos), `real` (el coche frente a una carrera real con los mismos mandos), `freno`, `rumbo`, `fisica`, `caidas`, `pista`, `turnos`, `entrada` (mandos de PS4 y Xbox en Chrome, Firefox y Linux).
- Con navegador: `partida` (una partida entera con mando), `editor` (sombras, récords, siguiente circuito, piezas, editor y enlaces), `ultimo` (cola de turnos con tres pilotos), `extras` (pilotos, salirse del mapa, marcador, repetición, premios, revancha y partida guardada), `sinred` (jugar con la red cortada), `version`, `sonido`, `marco`, `directo`. `PW` es la ruta de Playwright y `CHROME` la del navegador.
- `partida` con `MANDO_REAL=1` usa un mando de PS4 virtual conectado al sistema (`mando-virtual.py`); se ejecuta en GitHub Actions, en Windows y en Linux, antes de publicar (flujo `previa`, rama `nueva`).
- `lab/`: bancos de pruebas (`genera` y `novatos` para el generador, `mundo` y `juego` para fotos, y los de conducción). `herramientas/circuitos.mjs` elige los circuitos fijos.
- Si cambia la conducción hay que subir `P.ver`: los récords viejos dejan de valer.
- Coche: `herramientas/coche-base.mjs`, `coche-monta.mjs` y `coche-lod.mjs` generan `src/coche-datos.js`; `silueta.mjs`, `src/silueta.js`. Sonido: `herramientas/sonido/`.

## Créditos
- Coche: adaptado (piezas quitadas, simplificado, pintura y kit de carreras nuevos) de [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept), © 2024 Darmstadt Graphics Group GmbH, autor Eric Chadwick, licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), a partir de un modelo de dominio público de Unity Fan.
- Neumáticos: grabación de Landeplage (CC0) y golpe de Kenney (CC0), del Starter Kit Racing de Kenney. Motor: sintetizado con `herramientas/sonido/motor.c`.
- Letra: [Barlow](https://github.com/jpt/barlow), © 2017 The Barlow Project Authors, licencia SIL OFL 1.1 (`src/fuentes/LICENCIA-OFL.txt`).
- three.js (MIT).

## De dónde sale la conducción
El coche se comporta como el de estadio de Trackmania Nations Forever. El código de `src/fuerzas.js` es propio y no hay archivos ni arte de ese juego; las fórmulas y los números son los que ha descrito y medido su comunidad:
- Fórmulas de fuerzas: notas de [cheatoskar/trackmania-internals](https://github.com/cheatoskar/trackmania-internals) (CC BY 4.0) y [adonis-singh/TMNF-C](https://github.com/adonis-singh/TMNF-C) (MIT).
- Números del coche (empuje por velocidad, tope de agarre, par de giro, freno, marchas, inercias): tabla publicada en [juanpagp/tmnf-physics](https://github.com/juanpagp/tmnf-physics) (MIT).
- Comprobación: la carrera de pruebas grabada que publica [ToothyDev/TrackManiaMaker](https://github.com/ToothyDev/TrackManiaMaker). Con los mismos mandos, este coche se separa como mucho 1,3 km/h y 0,03 rad/s en los tramos comparados (`node tests/real.mjs`).
- El derrape con freno sale solo de esos números: hace falta llevar más de medio segundo girando e ir a más de unos 210 km/h (`node lab/umbral.mjs`).

Qué se comporta igual: motor a escalones, pausa al cambiar de marcha, volante, inercia del giro, freno que bloquea las ruedas, derrape, pérdida de tracción al ir cruzado, retención al soltar el gas (también en el aire), turbo, gravedad y freno en el aire.

Qué es propio: los mapas y su generador, la suspensión, la forma del looping y del tirabuzón, cómo se recoloca el coche al caerse, y los muros, que siguen las mismas reglas (absorben el golpe, rozan y frenan medio segundo) sobre una forma de coche más sencilla. No están el trompo parado con gas y freno a la vez ni otras superficies (hierba, tierra, hielo).
