# Cómo se preparó Ingolstadt

Todo sale de datos abiertos; aquí están los guiones, no los datos (hay que descargarlos). Las rutas de carpetas son las de la máquina donde se hizo.

Coordenadas: metros UTM 32 menos (678000, 5404000); en el juego, `x = este - 500`, `z = -(norte - 350)` e `y = altura - 360`. A lo largo del recorrido se usa `(s, d)`: metros recorridos y metros al eje, positivos a la izquierda.

## trazado/
1. `mosaico.py` junta la foto aérea oficial (20 cm, a 4 puntos por metro). `sol.py` separa sombras y vegetación.
2. `via.py`, `libre.py` y `limites.py`: eje de las calles del recorrido, casas de OpenStreetMap y el hueco libre a cada lado. `tum.py` y `poli.py` leen el modelo LoD3 y los polígonos de SUMO Ingolstadt.
3. `traza_real.py` y `traza2.py` ajustan la curva del circuito dentro de ese hueco, con la altura oficial del terreno. `exporta.py` la escribe en `src/circuitos.json` (pieza `V` de `src/track.js`).
4. `alturas.py` y `tejados.py`: altura de las casas por su sombra y color del tejado en la foto. `tira.py` saca la calle puesta en recto, para mirarla.

## ciudad/
Por orden: `plantas.py` (plantas de las casas), `suelo.py` (franjas de suelo de cada calle), `foto.py` (foto del suelo sin sombras, tejados ni coches), `arboles.py` (copas vistas en la foto), `casas.py` (tejados por esqueleto recto y qué pared da a la calle), `tinte.py` (lo claro que es cada tramo de asfalto) `exporta2.py` (escribe `src/ciudad-datos.js`) y `despeja.py` (aparta coches, setos, verjas y postes que pisen la pista; usa `pista.json`, el trazado del juego: x, z, medio ancho y s de cada punto).
- `eje.py`: el eje del circuito y el paso de `(s, d)` a metros y al revés.
- `calles.py`: a mano, calle por calle, calzada, aceras, adoquines, marcas y flechas, leídas en la foto puesta en recto.
- `fichas.py`: a mano, cómo es cada casa que se ve (plantas, color, ventanas, bajos y tejado). Lo que no se ha podido ver va con una paleta por defecto.
- `detalles.py`: a mano, dónde cierran las barreras, setos, muros, verjas, coches aparcados, farolas, semáforos y rótulos.
