# Portrait Stage for Atlas VTT

Extensión comunitaria para [Atlas VTT](https://github.com/atlas-vtt/atlas-vtt): muestra hasta seis retratos de cuerpo entero sobre la ventana de jugadores de Atlas, al estilo novela visual, con foco y transiciones. No la ha hecho ni la respalda Atlas VTT.

## Instalación manual

1. Copia `main.js`, `manifest.json` y `styles.css` en `<tu vault>/.obsidian/plugins/atlas-portrait-stage/`.
2. Reinicia Obsidian y activa **Portrait Stage for Atlas VTT** en Ajustes → Plugins de la comunidad.

Requiere Obsidian 1.8.7 o posterior, en escritorio, y Atlas VTT activado.

## Uso

La primera vez que se activa aparece un tutorial de cinco pasos. Puedes volver a verlo con el comando *Ver el tutorial* o desde Ajustes → Portrait Stage for Atlas VTT → Tutorial.

- **Desde Atlas:** en el gestor de recursos, pasa el ratón sobre un token (pestañas Tokens y Personajes) y pulsa el ojo de la esquina superior derecha. Vuelve a pulsarlo para retirarlo. El ojo queda resaltado mientras el token está en escena.
- **Desde Obsidian:** clic derecho sobre cualquier imagen → *Mostrar en el escenario de retratos*, o *Cambiar imagen* para dársela a un retrato que ya está en escena (por ejemplo, otra expresión).
- **Panel del escenario**: botón de las máscaras en la barra de herramientas del mapa de Atlas (junto a los de otros plugins). Se abre sobre el mapa, encima de la barra, y se cierra con la X, con Escape o con el mismo botón. Si no hay ningún mapa abierto, el icono de la barra lateral de Obsidian lo abre en la barra lateral (también con el comando *Abrir el panel del escenario en la barra lateral*).
  - **Escenario en pequeño**, con la forma de la ventana de jugadores: arrastra un retrato a los lados para colocarlo a mano y evitar que se tape con otro. Las flechas lo ajustan (Mayús: pasos más grandes) y Alt + clic lo devuelve a su sitio. El cambio llega a los jugadores al soltar.
  - Debajo, las seis posiciones de izquierda a derecha, tal y como las ven los jugadores.
  - Clic en un retrato (en el escenario en pequeño o en su tarjeta): le da el foco y oscurece al resto. Mayús + clic: lo añade al foco, para tener a varios a la vez.
  - Casilla **En escena**: desmárcala y el retrato se queda en blanco y negro y un poco más abajo, fuera de escena pero listo para volver. Darle el foco también lo devuelve a escena.
  - Flechas: cambiar de posición; voltear; − / +: tamaño (se recuerda por imagen); cambiar imagen; volver a su sitio (si lo has movido a mano); quitar.
  - Arrastra un retrato a otra posición para moverlo. Suelta una imagen del explorador en una posición libre para colocarla allí, o sobre un retrato para cambiarle la imagen.
  - Arriba: añadir imagen, quitar el foco y ocultar/mostrar el escenario sin vaciarlo; y los botones **Protagonistas**, **Todos fuera de escena** / **Todos de vuelta a escena** y **Retirar a todos**.
- **Protagonistas:** en el gestor de recursos de Atlas, pon la etiqueta `Protagonista` a los tokens del grupo (el nombre se cambia en ajustes). El botón *Protagonistas* los saca a todos a escena, a la izquierda, y devuelve a escena a quien estuviera fuera. Un protagonista enviado con el ojo también se coloca a la izquierda.
- **Escenas guardadas:** *Guardar escena* recuerda quién está en cada posición, volteado o no, su tamaño, quién tiene el foco y quién está fuera de escena. Pulsa una escena para cargarla: quien ya estaba camina a su nueva posición, quien sobra sale y quien falta entra. Junto a cada escena: guardar en ella lo que hay ahora, renombrar y borrar. Las escenas se guardan en los datos del plugin.
- **Comandos con atajo:** *Foco al retrato 1…6*, *Quitar el foco*, *Mostrar u ocultar el escenario*, *Vaciar el escenario*, *Sacar a escena a los protagonistas*, *Todos fuera de escena, o de vuelta*, *Guardar el escenario como escena* y *Cargar una escena guardada*.

**Emociones** (botón de la cara en cada retrato): alegría, tristeza, ira, miedo, amor, herida y cansancio. Cada una tiñe la imagen, le da un brillo y una forma de moverse (saltitos, temblor, latido, balanceo…). Se guardan con las escenas.

**Combate:** con *Seguir la iniciativa de Atlas* (activado por defecto), cuando pasa el turno en el combate del mapa que ven los jugadores, el retrato de quien lo tiene recibe el foco. Si el turno es de alguien sin retrato, nadie se queda con el foco, y al terminar el combate se quita. Sobre el retrato aparece una barra de vida con los PG actuales del token, leídos en directo de Atlas: los cambias en el token con − y + y la barra se actualiza (verde, ámbar por debajo de la mitad y roja por debajo de un cuarto). En los ajustes eliges cuándo se ve (durante su turno, siempre en combate o nunca) y si quien tiene el turno sale a escena aunque no esté. En el panel, la pastilla de PG de cada retrato oculta o muestra su barra. El enlace retrato–token se hace por el token de la biblioteca de Atlas, por su imagen o por el nombre.

**Efectos** (fila *Efectos* del panel y comandos): *Cine* (bandas negras; también aparecen solas mientras alguien tiene el foco, desactivable en los ajustes), *Lluvia* (lluvia leve por delante de los personajes), *Desenfocar mapa* (el mapa se desenfoca detrás de los retratos), *Sacudida* (tiembla toda la ventana de jugadores) y *Destello* (blanco, rojo, dorado o fundido a negro). Mientras hay retratos en escena, una viñeta oscurece los bordes de la ventana; su intensidad se ajusta en los ajustes (0 la quita).

**Sonidos** (ajustes): un archivo de audio del vault para cuando entra o sale un retrato, cambia el foco o la emoción, o hay sacudida o destello, y el volumen. Suenan en este ordenador.

**Calidad de imagen:** Atlas guarda cada token como una copia de 400×400 px, que se ve borrosa en el escenario. Al pulsar el ojo, el plugin busca en el vault (fuera de la carpeta `atlas-vtt`) la imagen más grande con el nombre del token y muestra esa. También acepta nombres parciales («Kaelen» encuentra «Kaelen - cuerpo entero.png»), y los retratos y escenas que aún muestran la copia se cambian solos al original en cuanto aparece. Si no encuentra ninguno, o la imagen mide menos de 700 px de alto, la tarjeta del retrato muestra *Baja resolución · N px*: púlsalo para elegir el original, que queda asociado al token. Se puede desactivar en los ajustes.

**Gestor de recursos:** el botón *Gestor de recursos de Atlas* del panel lo abre (en la pestaña Tokens) o lo cierra.

**Orden y proporciones:** la posición 1 queda delante de la 2, la 2 delante de la 3, y así sucesivamente. Por defecto, quien tiene el foco pasa al frente; se puede desactivar en los ajustes. Cada retrato mantiene siempre las proporciones de su imagen, aunque se superponga a otros o la ventana sea estrecha.

El escenario se guarda: al reabrir la ventana de jugadores o Obsidian, los retratos siguen ahí.

## Ajustes

Distribución (a los lados o repartidos), altura de los retratos, si el foco pasa al frente, viñeta, desenfoque, originales en alta calidad, sonidos, descenso fuera de escena, etiqueta de protagonista, distancia al borde inferior y a los laterales, separación, brillo fuera del foco, tipo de entrada (deslizar, fundido, subir), duración de las animaciones y el botón del ojo.

## Cómo se integra con Atlas

Atlas no ofrece una API para esto, así que la extensión:

- busca la ventana de jugadores de Atlas (vista `atlas-vtt-local-player`, clase `atlas-player-window`) y coloca el escenario al fondo de su capa `.atlas-player-overlays`: por encima del mapa y por debajo de los widgets, la iniciativa, los dados y las imágenes que muestra Atlas. Si Atlas reconstruye esa capa, el escenario se vuelve a colocar solo;
- añade su botón al principio de la zona final de la barra de herramientas de cada mapa (`.atlas-main-toolbar > .atlas-toolbar-end`), con el marcado de los botones de Atlas, igual que hace Tabletop for Atlas VTT; si Atlas redibuja la barra, el botón vuelve;
- añade el ojo junto a las tarjetas `.atlas-asset-card[data-type="tokens"]` del gestor de recursos y obtiene la imagen leyendo el registro del token en `atlas-vtt/collections/<colección>/tokens/<id>.json`, o el índice de Atlas si no lo encuentra.

Si una actualización de Atlas cambia esos nombres, la extensión deja de ver la ventana o las tarjetas, pero no rompe nada.

**Atlas Online:** los jugadores online no ven el escenario. El cliente web de Atlas Online no forma parte del código abierto de Atlas y no acepta contenido de otros plugins; para eso hace falta que Atlas añada una forma oficial de hacerlo.

## Desarrollo

```bash
npm install
npm run build   # tsc + esbuild → main.js
npm test        # vitest
```

`tests/visual/` contiene páginas de prueba que imitan la ventana de jugadores y el gestor de recursos de Atlas para comprobar el renderizado en Chrome sin necesidad de Obsidian.
