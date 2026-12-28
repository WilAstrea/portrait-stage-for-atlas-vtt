# Portrait Stage for Atlas VTT

> [!NOTE]
> **Todo el código de este plugin está escrito con Claude** (la IA de Anthropic), dirigido por alguien que no programa. Funciona y está probado, pero si sabes programar y sabes hacerlo mejor, hazlo, por favor: abre una incidencia, manda un pull request o lleva la idea más lejos en un plugin propio.

Extensión comunitaria para [Atlas VTT](https://community.obsidian.md/plugins/atlas-vtt): muestra retratos de cuerpo entero (hasta doce) sobre la ventana de jugadores de Atlas, al estilo novela visual, con foco, estados del sistema de juego y retrato de turno con vida en combate. No la ha hecho, respaldado ni la mantiene Atlas VTT ni Atlas Online.

![Tres retratos sobre un mapa de Atlas, uno con el foco entre bandas de cine](https://raw.githubusercontent.com/WilAstrea/portrait-stage-for-atlas-vtt/main/docs/stage-spotlight.jpg)

*[English](README.md)*

## Instalación

1. Ajustes → Plugins de la comunidad → Explorar: instala y activa **Atlas VTT**, y después **Portrait Stage for Atlas VTT**.
2. A mano: descarga `main.js`, `manifest.json` y `styles.css` de la [última versión](https://github.com/WilAstrea/portrait-stage-for-atlas-vtt/releases/latest) en `<tu vault>/.obsidian/plugins/atlas-portrait-stage/`, recarga Obsidian y activa el plugin.

Requiere Obsidian 1.13 o posterior, en escritorio, y Atlas VTT activado. No hace peticiones de red: todo ocurre dentro de Obsidian.

## Uso

| Fuera de escena | Mapa desenfocado | Lluvia | Panel |
| --- | --- | --- | --- |
| ![Todos fuera de escena](https://raw.githubusercontent.com/WilAstrea/portrait-stage-for-atlas-vtt/main/docs/stage-out-of-scene.jpg) | ![Mapa desenfocado](https://raw.githubusercontent.com/WilAstrea/portrait-stage-for-atlas-vtt/main/docs/stage-blur.jpg) | ![Lluvia](https://raw.githubusercontent.com/WilAstrea/portrait-stage-for-atlas-vtt/main/docs/stage-rain.jpg) | <img src="https://raw.githubusercontent.com/WilAstrea/portrait-stage-for-atlas-vtt/main/docs/panel.png" alt="Panel del escenario" width="200"> |

La primera vez que se activa aparece un tutorial de diez pasos. Tras actualizar a una versión con funciones nuevas vuelve a aparecer. Puedes volver a verlo con el comando *Ver el tutorial* o desde Ajustes → Portrait Stage for Atlas VTT → Tutorial.

- **Desde Atlas:** en el gestor de recursos, pasa el ratón sobre un token (pestañas Tokens y Personajes) y pulsa el ojo de la esquina superior derecha. Vuelve a pulsarlo para retirarlo. El ojo queda resaltado mientras el token está en escena.
- **Desde Obsidian:** clic derecho sobre cualquier imagen → *Mostrar en el escenario de retratos*, o *Cambiar imagen* para dársela a un retrato que ya está en escena (por ejemplo, otra expresión).
- **Panel del escenario**: botón de las máscaras en la barra de herramientas del mapa de Atlas (junto a los de otros plugins). Se abre sobre el mapa, encima de la barra, y se cierra con la X, con Escape o con el mismo botón. Si no hay ningún mapa abierto, el icono de la barra lateral de Obsidian lo abre en la barra lateral (también con el comando *Abrir el panel del escenario en la barra lateral*).
  - **Escenario en pequeño**, con la forma de la ventana de jugadores: arrastra un retrato para colocarlo a mano, también arriba y abajo, y tira de su esquina o usa la rueda para cambiarle el tamaño. Las flechas lo ajustan (Mayús: pasos más grandes) y Alt + clic lo deja como estaba. El cambio llega a los jugadores al soltar.
  - Debajo, las posiciones de izquierda a derecha, tal y como las ven los jugadores: seis, y hasta doce con **+**.
  - Clic en un retrato (en el escenario en pequeño o en su tarjeta): le da el foco y oscurece al resto. Mayús + clic: lo añade al foco, para tener a varios a la vez.
  - Casilla **En escena**: desmárcala y el retrato se queda en blanco y negro y un poco más abajo, fuera de escena pero listo para volver. Darle el foco también lo devuelve a escena.
  - Flechas: cambiar de posición; voltear; − / +: tamaño (se recuerda por imagen); cambiar imagen; volver a su sitio (si lo has movido a mano); quitar.
  - Arrastra un retrato a otra posición para moverlo. Suelta una imagen del explorador en una posición libre para colocarla allí, o sobre un retrato para cambiarle la imagen.
  - Arriba: **Protagonistas**, **Tokens de Atlas**, añadir imagen y ocultar/mostrar el escenario sin vaciarlo; en ⋯, **Todos fuera de escena** / **Todos de vuelta a escena**, guardar escena y **Retirar a todos**.
- **Protagonistas:** en el gestor de recursos de Atlas, pon la etiqueta `Protagonista` a los tokens del grupo (el nombre se cambia en ajustes). El botón *Protagonistas* los saca a todos a escena, a la izquierda, y devuelve a escena a quien estuviera fuera. Un protagonista enviado con el ojo también se coloca a la izquierda.
- **Escenas guardadas:** *Guardar escena* recuerda quién está en cada posición, volteado o no, su tamaño, quién tiene el foco y quién está fuera de escena. Pulsa una escena para cargarla: quien ya estaba camina a su nueva posición, quien sobra sale y quien falta entra. Junto a cada escena: guardar en ella lo que hay ahora, renombrar y borrar. Las escenas se guardan en los datos del plugin.
- **Comandos con atajo:** *Foco al retrato 1…12*, *Quitar el foco*, *Mostrar u ocultar el escenario*, *Vaciar el escenario*, *Sacar a escena a los protagonistas*, *Todos fuera de escena, o de vuelta*, *Guardar el escenario como escena* y *Cargar una escena guardada*.

**Estados** (botón de pulso en cada retrato): los del sistema de juego de la colección o campaña del mapa que ven los jugadores, tal y como los define Atlas (en D&D 5e: Cegado, Hechizado, Agotamiento, Asustado, Envenenado, Derribado…). Marcar uno lo escribe en el token del mapa, igual que el menú de estados de Atlas (y el deshacer de Atlas lo revierte); un estado puesto desde Atlas también aparece en el retrato. Sobre la cabeza aparece el circulito de cada estado con su color e icono de Atlas, y cada condición de 5e tiene su efecto sobre la imagen: Petrificado la vuelve piedra con grietas, Paralizado la deja quieta entre chispas, Envenenado la tiñe de verde con venas y burbujas, Apresado la envuelve en cadenas, Asustado levanta una sombra detrás, Hechizado sube corazones, Aturdido hace girar estrellas, Inconsciente la inclina con zetas, Invisible la deja translúcida… El efecto se elige por el icono de Atlas (común a todos los sistemas) y, si no, por el nombre, en inglés o español; un estado desconocido brilla con su color. Un retrato sin token en el mapa también puede llevar estados: se quedan en el propio retrato, también al reiniciar, hasta que los desmarques o lo quites del escenario (a esos no llega el deshacer de Atlas). Cuando su token está en el mapa, los cambios van al token.

**Combate:** lanza la iniciativa con el panel del escenario abierto y el combate se cuenta con los retratos: se reconoce a los que ya están, entran los que faltan, el turno mueve el foco y todos muestran sus PG. **Seguir en escena** lo quita, para un combate táctico que necesita la pantalla para el mapa. En los combates por bandos Atlas no dice quién tiene el turno, así que ahí el foco no se mueve.
- **Lanzar iniciativa** (sección *Combate* del panel): mete en el rastreador de Atlas a todos los que están en escena, según las reglas de tu sistema. Los enemigos tiran con el modificador de su ficha; los números de los jugadores los escribes tú o los tiras con el dado. Quien está en la mitad izquierda sin token cuenta como jugador. Después, *Siguiente turno* hace avanzar el combate.
- **Statblocks:** *Vincular statblock…*, en el ⋯ de cada retrato, le da los PG y el modificador de iniciativa de esa criatura, sin necesidad de token. Si su token está en el mapa, también se vincula. Si el token ya tiene un statblock en Atlas, o su nota es uno, lo usa sin hacer nada.
- **Retrato de turno** (botón en la sección *Combate* del panel, y comando): quien tiene el turno aparece grande entre las bandas de cine, a la izquierda (o a la derecha, en los ajustes), con un brillo suave; el resto del escenario se aparta mientras dure el combate. Usa el arte de su retrato si está en escena, el arte de su nota de personaje si no, o el original de su token; si solo tiene la copia pequeña de Atlas, no aparece. En los ajustes eliges su altura y si es para todos o solo para el bando de los jugadores. Apágalo cuando necesites la pantalla para el mapa (por ejemplo, online).
- **Barra de vida** bajo el retrato (justo encima de la banda inferior de cine, que tapa los bordes de la imagen sin encoger a nadie), con los PG del token leídos en directo de Atlas (o, para un personaje del grupo sin token en el mapa, los que guarda la campaña): verde, ámbar por debajo de la mitad y roja por debajo de un cuarto. En los ajustes eliges cuándo se ve en el escenario (en su turno, siempre en combate o nunca); la pastilla de PG de cada tarjeta la oculta o la muestra.
- **Sección Combate** del panel: los combatientes en el orden de la iniciativa (también los que no tienen token en el mapa), con sus PG. Escribe una cantidad y pulsa *Dañar* o *Curar* (Intro daña, Mayús + Intro cura). Se escribe en el token como el control de vida de Atlas y como Combat+: el daño gasta antes los PG temporales, la vida que se llena con el daño (las marcas de Daggerheart) cuenta al revés, y todo queda entre 0 y el máximo. Cualquier cambio de PG, desde aquí o desde Atlas, se ve en el retrato: un destello rojo con su silueta, una sacudida y el número (−8) al recibir daño; un brillo verde con chispas y el número (+5) al curarse.

**Ficha única: nota, retrato y token.** La nota del personaje en Obsidian es el centro:
- El botón de nota de cada retrato vincula el retrato a una nota (o la abre en otra pestaña, o la desvincula). Con la nota vinculada, el retrato encuentra su token en el mapa por esa nota (el campo *Nota* o *Statblock* del token en Atlas), aunque la imagen o el nombre no coincidan; si no, por el token de la biblioteca, la imagen o el nombre.
- El campo `retrato` del frontmatter de la nota (el nombre se cambia en los ajustes) dice qué arte se muestra: `retrato: "[[Kaelen cuerpo entero.png]]"`. Si no existe, se usan `portrait`, `image`, `token` o `token-image` (los que lee Atlas al importar), y si no, una imagen incrustada en la nota: primero la que se llama como la figura entera («fullbody», «cuerpo entero») y si no la primera que no sea un token o una ficha. Un retrato cuyo token no enlaza ninguna nota toma la nota de personaje que se llama como él («Tabaxi Umbra 12» encuentra «Umbra»), entre las notas marcadas como personaje por su `tipo` o su carpeta. Al vincular una nota sin `retrato`, el plugin lo rellena con el arte del retrato.
- El ojo del gestor de recursos, los protagonistas y el retrato de turno usan ese arte cuando el token apunta a la nota.

**Tutorial:** la primera vez, un recorrido señala cada parte de la barra y del panel. El **?** de la cabecera del panel lo vuelve a mostrar.

**Panel:** las acciones y los efectos son iconos; deja el ratón encima para leer qué hacen. Bajo cada retrato solo están voltear, más pequeño, más grande y estados; lo demás (mover, nota del personaje, cambiar imagen, imagen original, barra de vida, quitar) está en ⋯ o con clic derecho sobre el retrato.

**Efectos** (fila *Efectos* del panel y comandos): *Cine* (bandas negras; también aparecen solas mientras alguien tiene el foco, desactivable en los ajustes), *Clima* (el de la escena de Atlas pasa por delante de los retratos, o eliges lluvia, nieve, tormenta de arena, ascuas, niebla o sombras de nubes solo para el escenario), *Luz del mapa* (la luz dinámica cae sobre cada retrato según dónde esté su token; cada uno puede librarse desde su ⋯), *Desenfocar mapa* (el mapa se desenfoca detrás de los retratos), *Sacudida* (tiembla toda la ventana de jugadores; mantenida, no para) y *Destello* (blanco, rojo, dorado o fundido a negro). Mientras hay retratos en escena, una viñeta oscurece los bordes de la ventana; su intensidad se ajusta en los ajustes (0 la quita). El clima es un dibujo propio que imita el de Atlas, no la misma imagen, porque Atlas pinta mapa, luz y clima en una sola; por eso también la luz ignora los muros, y un retrato sin token en el mapa solo recibe la luz ambiental. Las caras nunca quedan del todo a oscuras.

**Sonidos** (ajustes): un archivo de audio del vault para cuando entra o sale un retrato, cambia el foco, alguien gana un estado, recibe daño o se cura, o hay sacudida o destello, y el volumen. Suenan en este ordenador.

**Calidad de imagen:** Atlas guarda cada token como una copia de 400×400 px, que se ve borrosa en el escenario. Al pulsar el ojo, el plugin busca en el vault (fuera de la carpeta `atlas-vtt`) la imagen más grande con el nombre del token y muestra esa. También acepta nombres parciales («Kaelen» encuentra «Kaelen - cuerpo entero.png»), y los retratos y escenas que aún muestran la copia se cambian solos al original en cuanto aparece. Si no encuentra ninguno, o la imagen mide menos de 700 px de alto, la tarjeta del retrato muestra *Baja resolución · N px*: púlsalo para elegir el original, que queda asociado al token. Se puede desactivar en los ajustes.

**Gestor de recursos:** el botón *Gestor de recursos de Atlas* del panel lo abre (en la pestaña Tokens) o lo cierra.

**Orden y proporciones:** la posición 1 queda delante de la 2, la 2 delante de la 3, y así sucesivamente. Por defecto, quien tiene el foco pasa al frente; se puede desactivar en los ajustes. Cada retrato mantiene siempre las proporciones de su imagen, aunque se superponga a otros o la ventana sea estrecha.

El escenario se guarda: al reabrir la ventana de jugadores o Obsidian, los retratos siguen ahí.

## Ajustes

Distribución (a los lados o repartidos), campo del retrato en las notas, lado, altura y destinatarios del retrato de turno, cuándo se ve la barra de vida, altura de los retratos, si el foco pasa al frente, viñeta, desenfoque, originales en alta calidad, sonidos, descenso fuera de escena, etiqueta de protagonista, distancia al borde inferior y a los laterales, separación, brillo fuera del foco, tipo de entrada (deslizar, fundido, subir), duración de las animaciones y el botón del ojo.

## Cómo se integra con Atlas

Atlas no ofrece una API para esto, así que la extensión:

- busca la ventana de jugadores de Atlas (vista `atlas-vtt-local-player`, clase `atlas-player-window`) y coloca el escenario al fondo de su capa `.atlas-player-overlays`: por encima del mapa y por debajo de los widgets, la iniciativa, los dados y las imágenes que muestra Atlas. Si Atlas reconstruye esa capa, el escenario se vuelve a colocar solo;
- añade su botón al principio de la zona final de la barra de herramientas de cada mapa (`.atlas-main-toolbar > .atlas-toolbar-end`), con el marcado de los botones de Atlas, igual que hace Tabletop for Atlas VTT; si Atlas redibuja la barra, el botón vuelve;
- lee el mapa que ven los jugadores desde el estado de su vista (tokens, estados, PG e iniciativa) y escribe estados y PG con las mismas acciones que usan los controles del token, de modo que el deshacer de Atlas los revierte; las definiciones de estados salen de `collection.json` o `campaign.json`;
- añade el ojo junto a las tarjetas `.atlas-asset-card[data-type="tokens"]` del gestor de recursos y obtiene la imagen leyendo el registro del token en `atlas-vtt/collections/<colección>/tokens/<id>.json`, o el índice de Atlas si no lo encuentra.

Si una actualización de Atlas cambia esos nombres, la extensión deja de ver la ventana o las tarjetas, pero no rompe nada.

**Atlas Online:** los jugadores online no ven el escenario. El cliente web de Atlas Online no forma parte del código abierto de Atlas y no acepta contenido de otros plugins; para eso hace falta que Atlas añada una forma oficial de hacerlo.

## Desarrollo

```bash
npm install
npm run build   # tsc + esbuild → main.js
npm test        # vitest
npm run lint    # reglas de revisión de Obsidian (eslint-plugin-obsidianmd)
```

Para publicar una versión: sube `version` en `manifest.json` y `package.json`, añade la versión a `versions.json`, haz commit y súbelo a `main`. En GitHub, Releases → *Draft a new release*: crea una etiqueta con el número exacto (`0.6.2`, sin «v») sobre `main` y publícala. La acción de GitHub comprueba, compila y adjunta a la versión `main.js`, `manifest.json` y `styles.css`.

`tests/visual/` contiene páginas de prueba que imitan la ventana de jugadores y el gestor de recursos de Atlas para comprobar el renderizado en Chrome sin necesidad de Obsidian.

## Licencia y créditos

MIT, ver [LICENSE](LICENSE).

Los iconos de los estados vienen de [game-icons.net](https://game-icons.net), el mismo conjunto que usa Atlas VTT, bajo licencia [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) (Lorc, Delapouite y colaboradores).
