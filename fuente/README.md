# Schanzer GP

Antes se llamaba Carreritas.

Juego de coches 3D por turnos con un solo mando, de 1 a 16 jugadores. Mapas cortos (20 a 35 s): copas de cinco carreras, circuitos elegidos uno a uno o mapas al azar construidos a la vista. Cada piloto tiene un depósito por mapa: quien va primero descansa y corre el último hasta que adelanta a alguien.

## Reglas (`src/turnos.js`)
- Reiniciar la vuelta (○, R o ↺) es al momento y sigue la misma persona; la gasolina gastada no vuelve. Al empezar cada uno corre una vez; después corre siempre el último de los que tienen gasolina, hasta que adelanta a alguien o se queda seco (en la pausa puede rendirse en ese mapa). Si el depósito se vacía a media vuelta, esa vuelta se termina y cuenta, pero es la última.
- «Sin límite» en la gasolina sirve para entrenar: el último corre hasta que adelanta o se rinde.
- El mapa acaba cuando nadie puede retar al primero. Puntos: 10, 6, 4, 3, 2 y 1. En el mapa siguiente se sale en el orden en que se acabó el anterior, el ganador primero. El reloj, la gasolina y las sombras empiezan a contar cuando el coche arranca, no al decir «¡YA!».

## Copas, elegir circuitos y favoritos
- `src/copas.js`: seis copas de cinco carreras con los 30 circuitos fijos (`src/circuitos.json`), de la más fácil a la más difícil. La gana quien suma más puntos; se guarda quién la ha ganado, cuántas veces y la mejor suma de tiempos de las cinco. Si en la pausa se salta una carrera, la copa deja de contar.
- «Elegir»: se marcan los circuitos en el orden en que se quieren correr, entre favoritos, copas, mapas propios y mapas al azar ya corridos.
- La estrella (▢ con el mando) guarda un circuito como favorito, también los que salen al azar; un mapa al azar con estrella ya no caduca.

## Aspecto
- `src/vistas.js`: piezas dibujadas de los menús y del marcador (trofeos, barras, muestras, plano con los coches, velocímetro, mando con sus botones). En `src/game.js`, `DIBUJO` dice qué ajustes se enseñan dibujados.
- Las fotos de los circuitos (`src/fotos-datos.js`, 273 KB, se cargan aparte) se hacen con `node herramientas/fotos.mjs`. Hay que repetirlo si cambian los circuitos o los paisajes.
- Suelo, mar, luz de los neones en el asfalto y sombras de nubes van en los sombreadores (`src/pintura.js`, `src/decorado.js`, `src/pista3d.js`). Lo grande va en los vértices para no gastar por píxel. El color de cada ambiente está en `src/temas.js`.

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
Un salto mal apuntado te saca de la pista. El coche cae de verdad: choca contra el suelo o se hunde en el agua (`choca` en `src/phys.js`), y un segundo después vuelve a la pista con el reloj en marcha. Un control o la meta solo cuentan si se cruzan por dentro. La altura del suelo la da el paisaje (`tr.suelo`, `tr.agua`) y solo en el juego: el generador y los tiempos de la casa no la usan.

## Sin conexión
`src/sw.js` guarda el juego entero la primera vez que se abre la página y `src/sinred.js` avisa cuando está listo. La página se pide siempre a la red y, si no contesta, sale la copia; cada versión nueva renueva la copia. Se puede instalar como aplicación (`src/manifest.webmanifest`).

## Código
- Pista y mapas: `src/track.js` (piezas), `src/mapas.js` (generador, trazada, tiempo de la casa y medallas), `src/taller.js` y `src/obrero.js` (los calcula en segundo plano), `src/circuitos.json` (los fijos).
- Conducción: `src/fuerzas.js` (motor, marchas, dirección, agarre, derrape y freno; números en `E`) y `src/phys.js` (amortiguadores, botes, vuelo, golpes y piloto automático; números en `P`).
- Dibujo: `src/mundo.js` (cambio de mapa y efectos de pantalla), `src/pintura.js` (sombreador del mundo, cielo y sombra del coche), `src/temas.js` (luz y colores de cada paisaje), `src/pista3d.js`, `src/decorado.js`, `src/car.js`, `src/coche-ligero.js` (sombra y coches lejanos), `src/rivales.js`, `src/repeticion.js`, `src/fx.js` (humo, chispas, tierra y agua), `src/camara.js`.
- `src/entrada.js` mandos, teclado y táctil. `src/ritmo.js` fluidez. `src/audio.js` sonido. `src/game.js` menús, turnos y bucle.
- `node build.mjs` genera `dist/`. Con `?diag` en la dirección se ven los cuadros por segundo, el tiempo de la tarjeta gráfica y la calidad en uso.

## Barreras y saltos
Hay barreras a los lados, hasta la altura que se ve. En los saltos no hay red: si apuntas mal, pasas por encima, te sales y vuelves al último sitio seguro. 

## Ritmos: a fondo, mixto y de frenar
Los circuitos y los mapas al azar tienen tres ritmos (`ritmo` en `src/mapas.js`): 🟢 a fondo, donde ninguna curva pide frenar; 🟡 mixto, con una o dos frenadas; y 🔴 de frenar, con cuatro o más (ángulo recto, horquilla cerrada y chicane lenta) y la pista algo más estrecha. En los dos últimos, ir contra el muro cuesta velocidad, y el generador descarta los trazados en los que ir a fondo rebotando saldría a cuenta. `herramientas/variedad.mjs` busca candidatos y mide cuánto le cuestan a una persona; `herramientas/reparte.mjs` los coloca en las copas.

## Ideas de los jugadores
Al salir del podio final se pregunta si alguien tiene una idea (se puede saltar). Se elige una respuesta rápida o se escribe con el teclado o con el mando. Se guardan en el navegador, con las de los demás juegos (`src/ideas.js`, el mismo archivo en todos), y se leen en Opciones o en la página de inicio.

## Ingolstadt
Circuito urbano de 2,8 km por las calles de verdad, a tamaño real y sin caminos inventados: sale en la Friedrich-Ebert-Straße, 300 m antes de Casa Primos, y sigue por Frühlingstraße, Schloßlände (bajo el puente del tren), Roßmühlstraße (con el castillo a la izquierda), Esplanade, Beckerstraße, Holzmarkt, Ziegelbräustraße, Milchstraße (Casa Murcia), Am Stein, Moritzstraße, Rathausplatz, Spitalstraße, Wagnerwirtsgasse (El Castillo) y Anatomiestraße. Las barreras cierran las bocacalles, que se ven detrás.
- La pista es una pieza `V` de `src/track.js`: el eje de la calle, con su altura oficial y su ancho en cada punto (de 5 a 15 m entre barreras). Los muros siguen ese ancho (`muroEn` en `src/phys.js`).
- `src/calle3d.js` dibuja el suelo franja a franja (asfalto, losas, adoquín grande, adoquín menudo en arcos), las marcas, las barreras y los arcos. `src/ciudad.js`, el terreno pintado con la foto aérea oficial, 1.057 casas con su planta y su tejado, los monumentos, el puente, el río, las farolas y los rótulos. `src/arboles.js`, unos 3.500 árboles, uno por cada copa que se ve en la foto. `src/capas.js` pinta los dibujos de suelos y fachadas, apilados en dos texturas de capas; `src/pila.js` reparte las caras por cuadros de 110 m para dibujar solo lo que se ve.
- Lo que no se sabe con certeza: los colores y las plantas de las casas que no salen en ninguna foto consultada (paleta por defecto), los muebles de la calle y los árboles de la otra orilla. El suelo de Wagnerwirtsgasse y Anatomiestraße está deducido.
- Los datos van en `src/ciudad-datos.js`, que solo se descarga al entrar en él. Los guiones que los preparan están en `herramientas/ingolstadt/`.
- Con vueltas de más de 40 s el depósito crece en proporción (`llena` en `src/turnos.js`), para que den casi las mismas vueltas que en los demás mapas. En los adoquines suenan las ruedas y vibra un poco el mando.

## Volante: los mapas 🟢 se corren a fondo
El coche de referencia gira 48° por segundo a 400 km/h, y así las curvas de estos mapas no se pueden tomar sin frenar. Por eso, con el freno suelto, este gira hasta 145° por segundo también a tope de velocidad y agarra algo más (`E.fondo` en `src/fuerzas.js`): lo difícil es dosificar el volante. En llano se queda en unos 390 km/h (`E.viento`).
- Palanca (`curva`): cerca del centro responde como siempre y el giro de más está al final del recorrido. Cruceta y teclas (`cruceta`): un toque gira como el coche de referencia y, si se mantiene, llega a tope en tres décimas.
- El ajuste de giro tiene cinco niveles: Muy baja, Baja, Normal, Alta y Máxima. Los dos bajos hacen la palanca más blanda cerca del centro y la cruceta más lenta. Con todos se puede llegar al giro máximo.
- `node tests/gasafondo.mjs` corre los circuitos 🟢 sin soltar el gas ni frenar: con la trazada buena, con pilotos que tienen reflejos y pulso de persona (`lab/manos.mjs`) y solo con la cruceta (`lab/cruceta.mjs`, `lab/reactivo.mjs`).

## Sin ayudas
El coche no recibe nada que el jugador no haya mandado: ni guía al centro, ni imán, ni menos peso en el looping o el tirabuzón, ni enderezado al quedarse contra un muro (se sale marcha atrás, o con △ al último control). En el looping y el tirabuzón el asfalto se retuerce y cada eje lo pisa torcido; esos golpes no giran el volante por su cuenta (`rosca` en `src/phys.js`), y nada empuja al coche hacia el centro. Lo que hace que looping y tirabuzón se pasen con el volante recto es su forma (`rosca` en `src/track.js`): la marcha gira alrededor de un eje tumbado, así la pista solo se curva hacia arriba, y en el tirabuzón el asfalto se ahueca como un tubo. Hace falta velocidad: unos 180 km/h en el looping y 150 en el tirabuzón. `node tests/fisica.mjs` lo comprueba y `node lab/loopings.mjs` lo mide.

## Cómo va fluido
- La física va a 240 pasos por segundo y el dibujo se interpola; el tiempo de cada cuadro se ajusta al refresco de la pantalla.
- La sombra del escenario se calcula una vez por mapa; la del coche es una silueta pequeña. El cielo se pinta una vez por paisaje.
- Todo el mapa son unos 50 dibujos por cuadro. El coche tiene dos versiones: completa en el escaparate y ligera en carrera.
- En «Auto» mide lo que tarda la tarjeta gráfica y ajusta la nitidez poco a poco; solo si no basta baja la calidad.

## Pruebas (`tests/`)
- Sin navegador: `piezas` (cada pieza con todos sus ajustes y mapas pedidos), `real` (el coche frente a una carrera real con los mismos mandos), `vuelo` (saltos, caídas y botes frente a un salto real y a la referencia), `gasafondo` (los circuitos 🟢 sin levantar, y que en los demás haya que frenar), `freno`, `rumbo`, `fisica`, `caidas`, `pista`, `turnos`, `entrada` (mandos de PS4 y Xbox en Chrome, Firefox y Linux).
- Con navegador: `partida` (una partida entera con mando), `ingolstadt` (el circuito urbano y su descarga), `copas` (copas, elegir circuitos, favoritos y volante), `editor` (sombras, récords, siguiente circuito, piezas, editor y enlaces), `ultimo` (cola de turnos con tres pilotos), `extras` (pilotos, salirse del mapa, marcador, repetición, premios, revancha y partida guardada), `sinred` (jugar con la red cortada), `version`, `sonido`, `marco`, `directo`. `PW` es la ruta de Playwright y `CHROME` la del navegador.
- `partida` con `MANDO_REAL=1` usa un mando de PS4 virtual conectado al sistema (`mando-virtual.py`); se ejecuta en GitHub Actions, en Windows y en Linux, antes de publicar (flujo `previa`, rama `nueva`).
- `lab/`: bancos de pruebas (`genera` y `novatos` para el generador, `mundo` y `juego` para fotos, `original` es la referencia para saltos y botes, `vuelos` lista los saltos de los circuitos, y los demás son de conducción). `herramientas/circuitos.mjs` elige los circuitos fijos.
- Si cambia la conducción hay que subir `P.ver`: los récords viejos dejan de valer.
- Coche: `herramientas/coche-base.mjs`, `coche-monta.mjs` y `coche-lod.mjs` generan `src/coche-datos.js`; `silueta.mjs`, `src/silueta.js`. Sonido: `herramientas/sonido/`.

## Créditos
- Coche: adaptado (piezas quitadas, simplificado, pintura y kit de carreras nuevos) de [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept), © 2024 Darmstadt Graphics Group GmbH, autor Eric Chadwick, licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), a partir de un modelo de dominio público de Unity Fan.
- Neumáticos: grabación de Landeplage (CC0) y golpe de Kenney (CC0), del Starter Kit Racing de Kenney. Motor: sintetizado con `herramientas/sonido/motor.c`.
- Ingolstadt: foto aérea, alturas del terreno y catastro de la [Bayerische Vermessungsverwaltung](https://geodaten.bayern.de/opengeodata/) (www.geodaten.bayern.de), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de), datos modificados; casas y calles de © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL); polígonos de [sumo_ingolstadt](https://github.com/TUM-VT/sumo_ingolstadt) (TUM, Apache 2.0); y alturas de algunas casas de [LOD3 Road Space Models](https://github.com/savenow/lod3-road-space-models/tree/main/models/building/lod3), de Benedikt Schwab y Thomas H. Kolbe (TUM), modelados sobre nubes de puntos de 3D Mapping Solutions, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). `src/ciudad-datos.js` es una adaptación y se comparte con esas mismas licencias. Las calles y las casas se han mirado también en vistas públicas de la calle y en la lista de monumentos de la ciudad, sin copiar imágenes.
- Letra: [Barlow](https://github.com/jpt/barlow), © 2017 The Barlow Project Authors, licencia SIL OFL 1.1 (`src/fuentes/LICENCIA-OFL.txt`).
- three.js (MIT).

## De dónde sale la conducción
El coche se comporta como el de estadio de Trackmania Nations Forever. El código de `src/fuerzas.js` es propio y no hay archivos ni arte de ese juego; las fórmulas y los números son los que ha descrito y medido su comunidad:
- Fórmulas de fuerzas: notas de [cheatoskar/trackmania-internals](https://github.com/cheatoskar/trackmania-internals) (CC BY 4.0) y [adonis-singh/TMNF-C](https://github.com/adonis-singh/TMNF-C) (MIT).
- Números del coche (empuje por velocidad, tope de agarre, par de giro, freno, marchas, inercias): tabla publicada en [juanpagp/tmnf-physics](https://github.com/juanpagp/tmnf-physics) (MIT).
- Comprobación: la carrera de pruebas grabada que publica [ToothyDev/TrackManiaMaker](https://github.com/ToothyDev/TrackManiaMaker). Con los mismos mandos, este coche se separa como mucho 1,3 km/h y 0,03 rad/s en los tramos comparados (`node tests/real.mjs`).
- Saltos, vuelo, aterrizajes, botes y golpes: mismas fuentes. `lab/original.mjs` es una referencia escrita con esas reglas, a 100 pasos por segundo como el original. En la vuelta grabada hay un salto de 220 m: en el aire este coche se separa como mucho 0,2 m y 1 km/h, y la caída a 36 m/s se repite con 0,02 m de alto y 1,6° de morro de diferencia (`node tests/vuelo.mjs`). Un bote así depende de décimas de milímetro: con las mismas medidas el morro sube entre 15° y 19°; en la grabada, 14,6°.
- El derrape con freno sale solo de esos números. Como aquí se entra girando más, el freno cruza el coche desde unos 140 km/h (`node lab/umbral.mjs`); en el original, desde unos 210.

Qué se comporta igual: motor a escalones, pausa al cambiar de marcha, inercia del giro, freno que bloquea las ruedas, derrape, pérdida de tracción al ir cruzado, retención al soltar el gas (también en el aire), turbo y muros que absorben el golpe, rozan y frenan medio segundo. A lo alto: menos peso en el aire que en el suelo, roce del aire, amortiguadores (20 cm de recorrido), forma y tamaño de las ruedas y de la carrocería, golpes que no rebotan sino que pierden parte de la velocidad en cada contacto, y el vuelo: el coche conserva el giro con el que despegó, el volante hacia el lado que gira lo mantiene y hacia el otro lo corta, y el freno sujeta el morro.

Qué es propio: el giro y el agarre de más con el freno suelto (arriba), el tope de velocidad en llano, los mapas y su generador, unos baches más bajos, la forma del looping y del tirabuzón, y cómo vuelve el coche al caerse. No están el trompo parado con gas y freno a la vez ni la hierba.

**Tierra y hielo** (`SUP` en `src/fuerzas.js`): son multiplicadores sobre el asfalto medidos por la comunidad de Trackmania Nations Forever (una sola fuente, `cheatoskar/trackmania-internals`). Tierra: empuje 0,9, freno 0,4, agarre 0,25. Hielo: empuje 0,1, sin freno ni agarre. `node tests/superficies.mjs` lo comprueba y `node tests/igual.mjs` vigila que el asfalto no cambie ni un bit.
