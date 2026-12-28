"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => PortraitStagePlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian22 = require("obsidian");

// src/atlas/AssetManagerEyes.ts
var import_obsidian2 = require("obsidian");

// src/i18n.ts
var import_obsidian = require("obsidian");

// src/i18n/en.ts
var en = {
  "plugin.name": "Portrait stage",
  "view.title": "Portrait stage",
  "view.empty": "No one on stage. Press the eye on a token in the Atlas asset manager, right-click an image, or drop one here.",
  "view.slot.empty": "Empty",
  "view.drop": "Drop an image here",
  "view.playerWindow.open": "Player window open",
  "view.playerWindow.closed": "Player window closed: players see the stage once it opens.",
  "action.spotlight": "Spotlight (Shift: add to the spotlight)",
  "action.more": "More",
  "action.spotlightOn": "Give the spotlight",
  "action.spotlightOff": "Take the spotlight away",
  "action.toScene": "Back into the scene",
  "action.outOfScene": "Out of the scene",
  "action.flip": "Flip",
  "action.left": "Move left",
  "action.right": "Move right",
  "action.bigger": "Bigger",
  "action.smaller": "Smaller",
  "action.replace": "Change image",
  "action.remove": "Remove from stage",
  "action.add": "Add image",
  "action.clearSpotlight": "Clear spotlight",
  "action.hide": "Hide portraits",
  "action.show": "Show portraits",
  "action.clear": "Clear stage",
  "eye.show": "Show on the players\u2019 stage",
  "eye.hide": "Remove from the players\u2019 stage",
  "menu.show": "Show on portrait stage",
  "menu.hide": "Remove from portrait stage",
  "menu.replace": "Use as image of \u201C{name}\u201D",
  "notice.full": "The stage holds {max} portraits. Remove one first.",
  "notice.imagesForgotten": "Image cache cleared: portraits of tokens look for their original again.",
  "notice.notFound": "This Atlas asset has no image the stage can show.",
  "notice.atlasMissing": "Atlas VTT is not enabled: the stage shows in its player window.",
  "command.open": "Open stage panel",
  "command.add": "Add image to stage",
  "command.clear": "Clear stage",
  "command.toggle": "Show or hide stage",
  "command.forgetImages": "Clear the image cache",
  "command.clearSpotlight": "Clear spotlight",
  "command.spotlight": "Spotlight portrait {n}",
  "suggest.placeholder": "Find an image\u2026",
  "settings.layout": "Layout",
  "settings.layout.desc": "Sides: half the places on each side, as in a visual novel. Spread: whoever is on stage, evenly across it.",
  "settings.layout.sides": "Sides",
  "settings.layout.spread": "Spread",
  "settings.height": "Portrait height",
  "settings.height.desc": "Percent of the player window\u2019s height.",
  "settings.bottom": "Distance from the bottom",
  "settings.bottom.desc": "Percent of the window\u2019s height. Negative values sink the portraits below the edge.",
  "settings.edge": "Distance from the sides",
  "settings.edge.desc": "Centre of the outermost portraits, percent of the width.",
  "settings.spacing": "Spacing",
  "settings.spacing.desc": "Between neighbouring portraits, percent of the width. Smaller overlaps them more.",
  "settings.dim": "Brightness outside the spotlight",
  "settings.dim.desc": "Percent. Lower makes whoever does not have the spotlight darker.",
  "settings.entrance": "Entrance",
  "settings.entrance.slide": "Slide in from the side",
  "settings.entrance.fade": "Fade",
  "settings.entrance.rise": "Rise",
  "settings.duration": "Animation length",
  "settings.duration.desc": "Milliseconds.",
  "settings.eye": "Eye button in the Atlas asset manager",
  "settings.eye.desc": "Shows a button on token cards that sends the token\u2019s image to the stage.",
  "settings.benchDrop": "Drop out of the scene",
  "settings.benchDrop.desc": "How far a portrait out of the scene sinks, percent of its height.",
  "settings.protagonistTag": "Protagonist tag",
  "settings.protagonistTag.desc": "The Atlas asset manager tag that marks the party. The Protagonists button brings every token with it on stage, on the left.",
  "view.inScene": "In scene",
  "view.inScene.desc": "Untick to leave the portrait on stage in black and white, a little lower: out of the scene, ready to come back.",
  "action.benchAll": "Everyone out of the scene",
  "action.unbenchAll": "Everyone back in the scene",
  "action.clearAll": "Remove everyone",
  "action.protagonists": "Protagonists",
  "notice.protagonists.none": "No Atlas token has the tag \u201C{tag}\u201D.",
  "notice.protagonists.full": "{n} protagonists did not fit on stage.",
  "scenes.title": "Saved scenes",
  "scenes.empty": "No scenes yet. Arrange the portraits and press Save scene.",
  "scenes.save": "Save scene",
  "scenes.load": "Load scene",
  "scenes.update": "Save the current stage into this scene",
  "scenes.rename": "Rename",
  "scenes.delete": "Delete scene",
  "scenes.count": "{n} portraits",
  "scenes.prompt": "Scene name",
  "scenes.saved": "Scene \u201C{name}\u201D saved.",
  "scenes.replaced": "Scene \u201C{name}\u201D updated.",
  "scenes.missing": "{n} images of this scene no longer exist and were left out.",
  "scenes.confirmDelete": "Delete the scene \u201C{name}\u201D?",
  "scenes.confirmEmpty": "The stage is empty: save an empty scene?",
  "common.ok": "OK",
  "common.cancel": "Cancel",
  "command.benchAll": "Everyone out of the scene, or back in",
  "command.protagonists": "Bring the protagonists on stage",
  "command.saveScene": "Save the current stage as a scene",
  "command.loadScene": "Load a saved scene",
  "toolbar.button": "Portrait stage",
  "common.close": "Close",
  "preview.hint": "Click: spotlight (Shift: add) \xB7 drag: move, up and down too \xB7 corner or wheel: size \xB7 Alt+click: as it was",
  "action.resetPosition": "Back to its place",
  "settings.spotlightFront": "Spotlight in front",
  "settings.spotlightFront.desc": "Off: place 1 always stands in front of place 2, and so on, even with the spotlight.",
  "command.openSidebar": "Open stage panel in the sidebar",
  "settings.vignette": "Vignette",
  "settings.vignette.desc": "How dark the window\u2019s edges grow while portraits are on stage, so they stand apart from the map. 0: none.",
  "settings.blur": "Map blur",
  "settings.blur.desc": "How much the map blurs behind the portraits when Blur map is on, in pixels.",
  "settings.originals": "Full-quality originals",
  "settings.originals.desc": "Atlas keeps tokens as 400 px copies, which blur on stage. Look in the vault for an image with the token\u2019s name and show that instead.",
  "settings.sounds": "Sounds",
  "settings.sounds.desc": "Played on this computer when something happens on stage. Leave empty for silence.",
  "settings.sounds.none": "No sound",
  "settings.sounds.pick": "Choose an audio file",
  "settings.sounds.test": "Play",
  "settings.sounds.volume": "Volume",
  "sound.enter": "A portrait enters",
  "sound.exit": "A portrait leaves",
  "sound.spotlight": "Spotlight",
  "sound.shake": "Shake",
  "sound.flash": "Flash",
  "suggest.audio": "Find an audio file\u2026",
  "effects.cinema": "Cinema",
  "effects.blur": "Blur map",
  "effects.shake": "Shake",
  "effects.flash": "Flash",
  "flash.white": "White flash",
  "flash.red": "Red flash",
  "flash.gold": "Golden flash",
  "flash.black": "Blackout flash",
  "action.assetManager": "Atlas asset manager",
  "notice.noMap": "Open an Atlas map first.",
  "action.original": "Use the full-quality original\u2026",
  "view.lowres": "Low resolution",
  "view.lowres.desc": "This is Atlas\u2019s 400 px copy and will look blurry. Press to choose the original image.",
  "command.cinema": "Cinema bars on or off",
  "command.blur": "Map blur on or off",
  "command.shake": "Shake the screen",
  "command.flash": "Flash the screen white",
  "command.flashRed": "Flash the screen red",
  "settings.fight": "Fight",
  "effects.cinemaAuto": "Cinema (spotlight)",
  "action.hideHp": "Hide its health bar on stage",
  "action.showHp": "Show its health bar on stage",
  "settings.spotlightCinema": "Spotlight brings cinema",
  "settings.spotlightCinema.desc": "While anyone has the spotlight, the film bars show.",
  "settings.initiative": "Follow Atlas initiative",
  "settings.initiative.desc": "When the turn passes in a fight told on the stage, the portrait of whoever holds it takes the spotlight.",
  "settings.fightArranges": "The initiative arranges the stage",
  "settings.fightArranges.desc": "In a fight told on the stage, who fights and is not on it enters (the party on the left, the rest on the right) and who does not fight steps out of the scene until it ends. Off: the portraits stay as you placed them.",
  "settings.hpMode": "Health bar over the portrait",
  "settings.hpMode.desc": "In a fight told on the stage: the token\u2019s HP in Atlas, or what you type in the panel for whoever has no token. Each portrait can hide its own from the panel.",
  "settings.hpMode.turn": "During its turn",
  "settings.hpMode.always": "Always, in a fight",
  "settings.hpMode.never": "Never",
  "command.rain": "Rain on the stage, or the map's weather",
  "command.addSpotlight": "Add portrait {n} to the spotlight",
  "settings.forgetImages": "Clear the image cache",
  "settings.forgetImages.desc": "Forgets the originals found or chosen for Atlas tokens and the panel\u2019s small pictures, and looks for them again. Use it when a portrait is stuck with a wrong or broken picture.",
  "settings.tour": "Tutorial",
  "settings.tour.desc": "The short tour shown the first time.",
  "settings.tour.button": "Show tutorial",
  "command.tour": "Show tutorial",
  "tour.label": "Portrait stage",
  "tour.progress": "Step {n} of {total}",
  "tour.skip": "Skip",
  "tour.back": "Back",
  "tour.next": "Next",
  "tour.gotIt": "Got it",
  "tour.help": "Show the tutorial",
  "tour.key.shiftClick": "Shift + click",
  "tour.key.shiftEnter": "Shift + Enter",
  "tour.1.title": "Characters before your players",
  "tour.1.body": "Full-body portraits over the map, in Atlas\u2019s player window, visual novel style: six places, and up to twelve when you need them. This masks button opens the stage panel (with no map open, use the ribbon icon).",
  "tour.2.title": "Bring someone on stage",
  "tour.2.body": "\u201CProtagonists\u201D brings the party at once. \u201CAtlas assets\u201D opens the asset manager: press the eye in a token\u2019s corner. A right click on any vault image works too. The eye here hides the stage without emptying it, and \u201CRemove everyone\u201D is behind \u22EF.",
  "tour.3.title": "The stage in small",
  "tour.3.body": "What your players see. Drag a portrait to move it, up and down too; pull its corner or use the wheel to resize it. Alt + click puts it back as it was.",
  "tour.4.title": "Who is speaking",
  "tour.4.body": "Left to right as players see them; \u2212 and + take away or add places. Click a portrait to give it the spotlight: it steps forward and the rest dim. Untick \u201CIn scene\u201D to leave it in black and white, ready to come back.",
  "tour.5.title": "Under each portrait",
  "tour.5.body": "Flip, smaller, bigger and conditions. Conditions are the map\u2019s system\u2019s (in 5e Poisoned, Paralyzed\u2026; Exhaustion with its level) and are written on the token as Atlas\u2019s menu does, or kept on the portrait when it has no token on the map. The rest is behind \u22EF or a right click.",
  "tour.6.title": "One sheet per character",
  "tour.6.body": "Each portrait is tied to the character\u2019s note: the token\u2019s, or the one named like it. The art comes from the note\u2019s \u201Cretrato\u201D field or, without one, its full-body picture. Drop another image on the card to change the expression.",
  "tour.7.title": "Spotlight and effects",
  "tour.7.body": "Clear the spotlight, film bars, map blur, weather, light, shake (hold it to keep shaking) and flashes. Rest the pointer on an icon to read what it does.",
  "tour.8.title": "The map\u2019s weather and light",
  "tour.8.body": "The weather of the Atlas scene passes in front of the portraits too; choose another or none here. The bulb lets the map\u2019s dynamic light fall on them, by where their token stands; each one can be left out from its \u22EF.",
  "tour.9.title": "Fights",
  "tour.9.body": "Start Atlas\u2019s initiative with this panel open and the fight is told on the stage: who fights enters, the turn moves the spotlight and everyone shows their HP. \u201CTell it on the stage\u201D switches it on or off, for a tactical fight that needs the screen; \u201CTurn portrait\u201D leaves only the turn holder, large. Type an amount and damage or heal; whoever has no token gets their HP typed here once.",
  "tour.10.title": "Want to go over it again?",
  "tour.10.body": "This \u201C?\u201D opens the tutorial again. The settings hold the sounds, the health bar, the turn portrait and \u201CClear the image cache\u201D, for a portrait stuck with a wrong picture.",
  "sound.condition": "A condition is gained",
  "sound.damage": "Damage",
  "sound.heal": "Healing",
  "action.conditions": "Conditions",
  "conditions.none": "The map\u2019s game system defines no conditions.",
  "conditions.clear": "Remove all",
  "conditions.up": "{name}: raise to {n}",
  "conditions.down": "{name}: lower to {n}",
  "action.note": "Character note",
  "note.link": "Link note\u2026",
  "note.open": "Open note",
  "note.unlink": "Unlink note",
  "note.linked": "Note: {name}",
  "note.remembered": "Art saved in \u201C{field}\u201D of {name}.",
  "suggest.note": "Find the character\u2019s note\u2026",
  "effects.turnPortrait": "Turn portrait",
  "effects.turnPortrait.desc": "In a fight told on the stage, whoever holds the turn stands alone, large, between the film bars. Off: everyone stays in sight and the spotlight moves.",
  "combat.title": "Fight",
  "combat.round": "Round {n}",
  "combat.none": "No fight running: start the initiative in Atlas.",
  "combat.narrative": "Tell it on the stage",
  "combat.narrative.on": "On: the portraits follow the initiative. Press for a tactical fight that needs the screen for its map.",
  "combat.narrative.off": "Off: the stage does not follow the fight. Press to bring who fights on stage, with the spotlight on the turn and everyone\u2019s HP.",
  "combat.setHp": "HP (47 or 33/47)",
  "combat.setHp.save": "Set HP",
  "combat.editHp": "Change HP and maximum",
  "combat.noRoom": "{n} combatants do not fit on the stage: take someone off it.",
  "command.narrative": "Tell the fight on the stage, or leave the stage alone",
  "combat.amount": "Amount",
  "combat.damage": "Damage",
  "combat.heal": "Heal",
  "combat.hidden": "hidden",
  "settings.notes": "Character notes",
  "settings.portraitField": "Portrait field",
  "settings.portraitField.desc": "The frontmatter field of a character\u2019s note that names its portrait art. Linking a portrait to a note writes it when empty; the turn portrait and the token\u2019s eye read it first.",
  "settings.showcaseSide": "Turn portrait side",
  "settings.showcaseSide.desc": "Where whoever holds the turn stands.",
  "settings.side.left": "Left",
  "settings.side.right": "Right",
  "settings.showcaseHeight": "Turn portrait height",
  "settings.showcaseHeight.desc": "Percent of the frame between the film bars.",
  "settings.showcaseWho": "Turn portrait for",
  "settings.showcaseWho.desc": "Everyone with art, or only the players\u2019 side (tokens with vision, the party side, or the protagonist tag).",
  "settings.showcaseWho.all": "Everyone",
  "settings.showcaseWho.players": "Players only",
  "action.assetManager.short": "Atlas assets",
  "action.resetSize": "Back to its size (now {n} %)",
  "action.lit": "Let the map's light reach it",
  "action.unlit": "Keep it out of the map's light",
  "view.playerWindow.hidden": "Portraits hidden from players",
  "places.title": "Places",
  "places.more": "Two more places (up to {max})",
  "places.fewer": "Two places fewer",
  "preview.scale": "Drag to change its size (Alt+click: 100 %)",
  "effects.weather": "Weather",
  "effects.light": "Map light",
  "effects.light.desc": "the scene's dynamic light in Atlas falls on the portraits, by where their token stands. Each can be left out from its \u22EF menu.",
  "effects.shake.hold": "Shake (hold: keep shaking)",
  "weather.scene": "The map's, over the portraits",
  "weather.none": "None",
  "weather.rain": "Rain",
  "weather.snow": "Snow",
  "weather.sand": "Sandstorm",
  "weather.embers": "Embers",
  "weather.mist": "Mist",
  "weather.clouds": "Cloud shadows",
  "command.light": "Turn the map's light on portraits on or off"
};

// src/i18n/es.ts
var es = {
  "plugin.name": "Escenario de retratos",
  "view.title": "Escenario de retratos",
  "view.empty": "No hay nadie en escena. Pulsa el ojo de un token en el gestor de recursos de Atlas, haz clic derecho en una imagen o su\xE9ltala aqu\xED.",
  "view.slot.empty": "Libre",
  "view.drop": "Suelta aqu\xED una imagen",
  "view.playerWindow.open": "Ventana de jugadores abierta",
  "view.playerWindow.closed": "Ventana de jugadores cerrada: ver\xE1n el escenario en cuanto la abras.",
  "action.spotlight": "Foco (May\xFAs: a\xF1adir al foco)",
  "action.more": "M\xE1s",
  "action.spotlightOn": "Darle el foco",
  "action.spotlightOff": "Quitarle el foco",
  "action.toScene": "Volver a escena",
  "action.outOfScene": "Fuera de escena",
  "action.flip": "Voltear",
  "action.left": "Mover a la izquierda",
  "action.right": "Mover a la derecha",
  "action.bigger": "M\xE1s grande",
  "action.smaller": "M\xE1s peque\xF1o",
  "action.replace": "Cambiar imagen",
  "action.remove": "Quitar del escenario",
  "action.add": "A\xF1adir imagen",
  "action.clearSpotlight": "Quitar el foco",
  "action.hide": "Ocultar retratos",
  "action.show": "Mostrar retratos",
  "action.clear": "Vaciar escenario",
  "eye.show": "Mostrar en el escenario de los jugadores",
  "eye.hide": "Quitar del escenario de los jugadores",
  "menu.show": "Mostrar en el escenario de retratos",
  "menu.hide": "Quitar del escenario de retratos",
  "menu.replace": "Usar como imagen de \xAB{name}\xBB",
  "notice.full": "El escenario admite {max} retratos. Quita uno antes.",
  "notice.imagesForgotten": "Cach\xE9 de im\xE1genes vaciada: los retratos de tokens vuelven a buscar su original.",
  "notice.notFound": "Este recurso de Atlas no tiene una imagen que el escenario pueda mostrar.",
  "notice.atlasMissing": "Atlas VTT no est\xE1 activado: el escenario se ve en su ventana de jugadores.",
  "command.open": "Abrir el panel del escenario",
  "command.add": "A\xF1adir imagen al escenario",
  "command.clear": "Vaciar el escenario",
  "command.toggle": "Mostrar u ocultar el escenario",
  "command.forgetImages": "Vaciar la cach\xE9 de im\xE1genes",
  "command.clearSpotlight": "Quitar el foco",
  "command.spotlight": "Foco al retrato {n}",
  "suggest.placeholder": "Busca una imagen\u2026",
  "settings.layout": "Distribuci\xF3n",
  "settings.layout.desc": "A los lados: la mitad de las posiciones a cada lado, como en una novela visual. Repartidos: quien est\xE9 en escena, a lo ancho y equiespaciado.",
  "settings.layout.sides": "A los lados",
  "settings.layout.spread": "Repartidos",
  "settings.height": "Altura de los retratos",
  "settings.height.desc": "Porcentaje de la altura de la ventana de jugadores.",
  "settings.bottom": "Distancia al borde inferior",
  "settings.bottom.desc": "Porcentaje de la altura. Con valores negativos los retratos se hunden bajo el borde.",
  "settings.edge": "Distancia a los laterales",
  "settings.edge.desc": "Centro de los retratos m\xE1s exteriores, en porcentaje del ancho.",
  "settings.spacing": "Separaci\xF3n",
  "settings.spacing.desc": "Entre retratos vecinos, en porcentaje del ancho. Cuanto menor, m\xE1s se solapan.",
  "settings.dim": "Brillo fuera del foco",
  "settings.dim.desc": "Porcentaje. Cuanto menor, m\xE1s se oscurece a quien no tiene el foco.",
  "settings.entrance": "Entrada",
  "settings.entrance.slide": "Deslizar desde el lateral",
  "settings.entrance.fade": "Fundido",
  "settings.entrance.rise": "Subir",
  "settings.duration": "Duraci\xF3n de las animaciones",
  "settings.duration.desc": "Milisegundos.",
  "settings.eye": "Bot\xF3n del ojo en el gestor de recursos de Atlas",
  "settings.eye.desc": "Muestra en las tarjetas de token un bot\xF3n que env\xEDa su imagen al escenario.",
  "settings.benchDrop": "Descenso fuera de escena",
  "settings.benchDrop.desc": "Cu\xE1nto baja un retrato fuera de escena, en porcentaje de su altura.",
  "settings.protagonistTag": "Etiqueta de protagonista",
  "settings.protagonistTag.desc": "La etiqueta del gestor de recursos de Atlas que marca al grupo. El bot\xF3n Protagonistas saca a escena, a la izquierda, a todos los tokens que la tengan.",
  "view.inScene": "En escena",
  "view.inScene.desc": "Desm\xE1rcalo para dejar el retrato en blanco y negro y un poco m\xE1s abajo: fuera de escena, listo para volver.",
  "action.benchAll": "Todos fuera de escena",
  "action.unbenchAll": "Todos de vuelta a escena",
  "action.clearAll": "Retirar a todos",
  "action.protagonists": "Protagonistas",
  "notice.protagonists.none": "Ning\xFAn token de Atlas tiene la etiqueta \xAB{tag}\xBB.",
  "notice.protagonists.full": "{n} protagonistas no caben en el escenario.",
  "scenes.title": "Escenas guardadas",
  "scenes.empty": "A\xFAn no hay escenas. Coloca los retratos y pulsa Guardar escena.",
  "scenes.save": "Guardar escena",
  "scenes.load": "Cargar escena",
  "scenes.update": "Guardar en esta escena lo que hay ahora",
  "scenes.rename": "Renombrar",
  "scenes.delete": "Borrar escena",
  "scenes.count": "{n} retratos",
  "scenes.prompt": "Nombre de la escena",
  "scenes.saved": "Escena \xAB{name}\xBB guardada.",
  "scenes.replaced": "Escena \xAB{name}\xBB actualizada.",
  "scenes.missing": "{n} im\xE1genes de esta escena ya no existen y se han omitido.",
  "scenes.confirmDelete": "\xBFBorrar la escena \xAB{name}\xBB?",
  "scenes.confirmEmpty": "El escenario est\xE1 vac\xEDo: \xBFguardar una escena vac\xEDa?",
  "common.ok": "Aceptar",
  "common.cancel": "Cancelar",
  "command.benchAll": "Todos fuera de escena, o de vuelta",
  "command.protagonists": "Sacar a escena a los protagonistas",
  "command.saveScene": "Guardar el escenario como escena",
  "command.loadScene": "Cargar una escena guardada",
  "toolbar.button": "Escenario de retratos",
  "common.close": "Cerrar",
  "preview.hint": "Clic: foco (May\xFAs: a\xF1adir) \xB7 arrastrar: mover, tambi\xE9n arriba y abajo \xB7 esquina o rueda: tama\xF1o \xB7 Alt+clic: como estaba",
  "action.resetPosition": "Volver a su sitio",
  "settings.spotlightFront": "El foco pasa al frente",
  "settings.spotlightFront.desc": "Desactivado: la posici\xF3n 1 siempre queda delante de la 2, y as\xED sucesivamente, aunque tenga el foco.",
  "command.openSidebar": "Abrir el panel del escenario en la barra lateral",
  "settings.vignette": "Vi\xF1eta",
  "settings.vignette.desc": "Cu\xE1nto se oscurecen los bordes de la ventana mientras hay retratos en escena, para separarlos del mapa. 0: sin vi\xF1eta.",
  "settings.blur": "Desenfoque del mapa",
  "settings.blur.desc": "Cu\xE1nto se desenfoca el mapa detr\xE1s de los retratos cuando est\xE1 activado Desenfocar mapa, en p\xEDxeles.",
  "settings.originals": "Originales en alta calidad",
  "settings.originals.desc": "Atlas guarda los tokens como copias de 400 px, que se ven borrosas en el escenario. Busca en el vault una imagen con el nombre del token y muestra esa en su lugar.",
  "settings.sounds": "Sonidos",
  "settings.sounds.desc": "Suenan en este ordenador cuando pasa algo en el escenario. D\xE9jalo vac\xEDo para no o\xEDr nada.",
  "settings.sounds.none": "Sin sonido",
  "settings.sounds.pick": "Elegir un archivo de audio",
  "settings.sounds.test": "Reproducir",
  "settings.sounds.volume": "Volumen",
  "sound.enter": "Entra un retrato",
  "sound.exit": "Sale un retrato",
  "sound.spotlight": "Foco",
  "sound.shake": "Sacudida",
  "sound.flash": "Destello",
  "suggest.audio": "Busca un archivo de audio\u2026",
  "effects.cinema": "Cine",
  "effects.blur": "Desenfocar mapa",
  "effects.shake": "Sacudida",
  "effects.flash": "Destello",
  "flash.white": "Destello blanco",
  "flash.red": "Destello rojo",
  "flash.gold": "Destello dorado",
  "flash.black": "Fundido a negro",
  "action.assetManager": "Gestor de recursos de Atlas",
  "notice.noMap": "Abre antes un mapa de Atlas.",
  "action.original": "Usar la imagen original en alta calidad\u2026",
  "view.lowres": "Baja resoluci\xF3n",
  "view.lowres.desc": "Es la copia de 400 px de Atlas y se ver\xE1 borrosa. Pulsa para elegir la imagen original.",
  "command.cinema": "Activar o quitar las bandas de cine",
  "command.blur": "Activar o quitar el desenfoque del mapa",
  "command.shake": "Sacudir la pantalla",
  "command.flash": "Destello blanco",
  "command.flashRed": "Destello rojo",
  "settings.fight": "Combate",
  "effects.cinemaAuto": "Cine (por el foco)",
  "action.hideHp": "Ocultar su barra de vida en el escenario",
  "action.showHp": "Mostrar su barra de vida en el escenario",
  "settings.spotlightCinema": "El foco activa el modo cine",
  "settings.spotlightCinema.desc": "Mientras alguien tiene el foco, aparecen las bandas de cine.",
  "settings.initiative": "Seguir la iniciativa de Atlas",
  "settings.initiative.desc": "Cuando pasa el turno en un combate que se sigue en escena, el retrato de quien lo tiene recibe el foco.",
  "settings.fightArranges": "La iniciativa configura la escena",
  "settings.fightArranges.desc": "En un combate que se sigue en escena, entra quien combate y no est\xE1 (el grupo a la izquierda, el resto a la derecha), y quien no combate queda fuera de escena hasta que termine. Desactivado: los retratos se quedan como los pusiste.",
  "settings.hpMode": "Barra de vida sobre el retrato",
  "settings.hpMode.desc": "En un combate que se sigue en escena: los PG del token en Atlas o, para quien no tiene token, los que escribas en el panel. Cada retrato puede ocultar la suya desde el panel.",
  "settings.hpMode.turn": "Durante su turno",
  "settings.hpMode.always": "Siempre, en combate",
  "settings.hpMode.never": "Nunca",
  "command.rain": "Lluvia en el escenario, o el clima del mapa",
  "command.addSpotlight": "A\xF1adir al foco el retrato {n}",
  "settings.forgetImages": "Vaciar la cach\xE9 de im\xE1genes",
  "settings.forgetImages.desc": "Olvida los originales encontrados o elegidos para los tokens de Atlas y las miniaturas del panel, y los vuelve a buscar. \xDAsalo si un retrato se queda con una imagen equivocada o rota.",
  "settings.tour": "Tutorial",
  "settings.tour.desc": "La peque\xF1a gu\xEDa que aparece la primera vez.",
  "settings.tour.button": "Ver tutorial",
  "command.tour": "Ver el tutorial",
  "tour.label": "Escenario de retratos",
  "tour.progress": "Paso {n} de {total}",
  "tour.skip": "Saltar",
  "tour.back": "Atr\xE1s",
  "tour.next": "Siguiente",
  "tour.gotIt": "Entendido",
  "tour.help": "Ver el tutorial",
  "tour.key.shiftClick": "May\xFAs + clic",
  "tour.key.shiftEnter": "May\xFAs + Intro",
  "tour.1.title": "Personajes ante tus jugadores",
  "tour.1.body": "Retratos de cuerpo entero sobre el mapa, en la ventana de jugadores de Atlas, al estilo novela visual: seis sitios, y hasta doce si hacen falta. Este bot\xF3n de las m\xE1scaras abre el panel del escenario (sin mapa abierto, usa el icono de la barra lateral).",
  "tour.2.title": "Saca a alguien a escena",
  "tour.2.body": "\xABProtagonistas\xBB trae al grupo de una vez. \xABTokens de Atlas\xBB abre el gestor de recursos: pulsa el ojo de la esquina de un token. Tambi\xE9n vale el clic derecho sobre cualquier imagen del vault. El ojo de aqu\xED oculta el escenario sin vaciarlo, y en \u22EF est\xE1 \xABRetirar a todos\xBB.",
  "tour.3.title": "El escenario en peque\xF1o",
  "tour.3.body": "As\xED lo ven tus jugadores. Arrastra un retrato para moverlo, tambi\xE9n arriba y abajo; tira de su esquina o usa la rueda para cambiarle el tama\xF1o. Alt + clic lo deja como estaba.",
  "tour.4.title": "Qui\xE9n habla",
  "tour.4.body": "De izquierda a derecha, como las ven los jugadores; con \u2212 y + quitas o a\xF1ades sitios. Haz clic en un retrato para darle el foco: da un paso al frente y el resto se oscurece. Desmarca \xABEn escena\xBB para dejarlo en blanco y negro, listo para volver.",
  "tour.5.title": "Bajo cada retrato",
  "tour.5.body": "Voltear, m\xE1s peque\xF1o, m\xE1s grande y estados. Los estados son los del sistema del mapa (en 5e, Envenenado, Paralizado\u2026; Agotamiento con su nivel) y se escriben en el token como el men\xFA de Atlas, o se quedan en el retrato si no tiene token en el mapa. Lo dem\xE1s est\xE1 en \u22EF o con clic derecho.",
  "tour.6.title": "Una ficha por personaje",
  "tour.6.body": "Cada retrato se une a la nota del personaje: la del token, o la que se llama como \xE9l. El arte sale del campo \xABretrato\xBB de la nota o, si no lo tiene, de su imagen de cuerpo entero. Suelta otra imagen sobre la tarjeta para cambiar la expresi\xF3n.",
  "tour.7.title": "Foco y efectos",
  "tour.7.body": "Quitar el foco, bandas de cine, desenfocar el mapa, clima, luz, sacudida (mant\xE9n pulsado para que no pare) y destellos. Deja el rat\xF3n encima de un icono para leer qu\xE9 hace.",
  "tour.8.title": "El clima y la luz del mapa",
  "tour.8.body": "El clima que tenga la escena de Atlas pasa tambi\xE9n por delante de los retratos; aqu\xED eliges otro o ninguno. La bombilla hace que les afecte la luz din\xE1mica del mapa, seg\xFAn d\xF3nde est\xE9 su token; cada uno puede librarse desde su \u22EF.",
  "tour.9.title": "Combate",
  "tour.9.body": "Lanza la iniciativa de Atlas con este panel abierto y el combate se sigue en escena: entran quienes combaten, el turno pasa el foco y todos muestran sus PG. \xABSeguir en escena\xBB lo activa o lo quita, para un combate t\xE1ctico que necesita la pantalla; \xABRetrato de turno\xBB deja solo a quien tiene el turno, en grande. Escribe una cantidad y da\xF1a o cura; a quien no tiene token, escr\xEDbele aqu\xED sus PG una vez.",
  "tour.10.title": "\xBFLo quieres repasar?",
  "tour.10.body": "Este \xAB?\xBB vuelve a abrir el tutorial. En los ajustes est\xE1n los sonidos, la barra de vida, el retrato de turno y \xABVaciar la cach\xE9 de im\xE1genes\xBB, por si un retrato se queda con una imagen equivocada.",
  "sound.condition": "Se gana un estado",
  "sound.damage": "Da\xF1o",
  "sound.heal": "Curaci\xF3n",
  "action.conditions": "Estados",
  "conditions.none": "El sistema de juego del mapa no define estados.",
  "conditions.clear": "Quitar todos",
  "conditions.up": "{name}: subir a {n}",
  "conditions.down": "{name}: bajar a {n}",
  "action.note": "Nota del personaje",
  "note.link": "Vincular nota\u2026",
  "note.open": "Abrir nota",
  "note.unlink": "Desvincular nota",
  "note.linked": "Nota: {name}",
  "note.remembered": "Arte guardado en \xAB{field}\xBB de {name}.",
  "suggest.note": "Busca la nota del personaje\u2026",
  "effects.turnPortrait": "Retrato de turno",
  "effects.turnPortrait.desc": "En un combate que se sigue en escena, quien tiene el turno aparece solo y en grande entre las franjas de cine. Apagado: se ve a todos y el foco pasa de uno a otro.",
  "combat.title": "Combate",
  "combat.round": "Ronda {n}",
  "combat.none": "No hay combate: inicia la iniciativa en Atlas.",
  "combat.narrative": "Seguir en escena",
  "combat.narrative.on": "Activado: los retratos siguen la iniciativa. P\xFAlsalo para un combate t\xE1ctico que necesita la pantalla para el mapa.",
  "combat.narrative.off": "Apagado: el escenario no sigue el combate. P\xFAlsalo para sacar a escena a quienes combaten, con el foco en el turno y los PG de todos.",
  "combat.setHp": "PG (47 o 33/47)",
  "combat.setHp.save": "Poner PG",
  "combat.editHp": "Cambiar PG y m\xE1ximo",
  "combat.noRoom": "{n} combatientes no caben en el escenario: quita a alguien.",
  "command.narrative": "Seguir el combate en escena, o dejar de seguirlo",
  "combat.amount": "Cantidad",
  "combat.damage": "Da\xF1ar",
  "combat.heal": "Curar",
  "combat.hidden": "oculto",
  "settings.notes": "Notas de personaje",
  "settings.portraitField": "Campo del retrato",
  "settings.portraitField.desc": "El campo del frontmatter de la nota del personaje que nombra el arte de su retrato. Al vincular un retrato a una nota se escribe si est\xE1 vac\xEDo; el retrato de turno y el ojo del token lo leen primero.",
  "settings.showcaseSide": "Lado del retrato de turno",
  "settings.showcaseSide.desc": "D\xF3nde aparece quien tiene el turno.",
  "settings.side.left": "Izquierda",
  "settings.side.right": "Derecha",
  "settings.showcaseHeight": "Altura del retrato de turno",
  "settings.showcaseHeight.desc": "Porcentaje del marco entre las franjas de cine.",
  "settings.showcaseWho": "Retrato de turno para",
  "settings.showcaseWho.desc": "Todos los que tengan arte, o solo el bando de los jugadores (tokens con visi\xF3n, el bando del grupo o la etiqueta de protagonista).",
  "settings.showcaseWho.all": "Todos",
  "settings.showcaseWho.players": "Solo jugadores",
  "action.assetManager.short": "Tokens de Atlas",
  "action.resetSize": "Volver a su tama\xF1o (ahora {n} %)",
  "action.lit": "Que le afecte la luz del mapa",
  "action.unlit": "Que no le afecte la luz del mapa",
  "view.playerWindow.hidden": "Retratos ocultos a los jugadores",
  "places.title": "Posiciones",
  "places.more": "Dos posiciones m\xE1s (hasta {max})",
  "places.fewer": "Dos posiciones menos",
  "preview.scale": "Arrastra para cambiar su tama\xF1o (Alt+clic: 100 %)",
  "effects.weather": "Clima",
  "effects.light": "Luz del mapa",
  "effects.light.desc": "la luz din\xE1mica de la escena en Atlas cae sobre los retratos, seg\xFAn d\xF3nde est\xE9 su token. Cada uno puede librarse desde su men\xFA \u22EF.",
  "effects.shake.hold": "Sacudida (mant\xE9n pulsado: continua)",
  "weather.scene": "El del mapa, sobre los retratos",
  "weather.none": "Ninguno",
  "weather.rain": "Lluvia",
  "weather.snow": "Nieve",
  "weather.sand": "Tormenta de arena",
  "weather.embers": "Ascuas",
  "weather.mist": "Niebla",
  "weather.clouds": "Sombras de nubes",
  "command.light": "Activar o quitar la luz del mapa en los retratos"
};

// src/i18n.ts
var strings = (0, import_obsidian.getLanguage)().startsWith("es") ? es : en;
function t(key, vars) {
  let text = strings[key];
  if (vars) for (const [name, value] of Object.entries(vars)) text = text.replace(`{${name}}`, String(value));
  return text;
}

// src/stage/effects.ts
var NO_EFFECTS = { cinema: false, blur: false, weather: "scene", light: false, turnPortrait: true };
var FLASH_COLORS = ["white", "red", "gold", "black"];
var FLASH_CSS = {
  white: "rgba(255, 255, 255, .9)",
  red: "rgba(200, 20, 20, .75)",
  gold: "rgba(255, 210, 110, .8)",
  black: "rgba(0, 0, 0, .95)"
};

// src/stage/types.ts
var MIN_PLACES = 6;
var MAX_PLACES = 12;
var NO_LIVE = { tokenId: null, hp: null, health: null, turn: false, conditions: [], light: null };
var DEFAULT_LOOK = {
  layout: "sides",
  heightPct: 82,
  bottomPct: 0,
  edgePct: 10,
  spacingPct: 12,
  dimPct: 45,
  entrance: "slide",
  durationMs: 450,
  benchDropPct: 8,
  spotlightFront: true,
  vignettePct: 40,
  blurPx: 6,
  spotlightCinema: true,
  hpMode: "always",
  showcaseSide: "left",
  showcaseHeightPct: 100,
  showcaseWho: "all"
};
var EMPTY_STAGE = { portraits: [], places: MIN_PLACES, visible: true, effects: NO_EFFECTS, showcase: null };

// src/atlas/AssetManagerEyes.ts
var CELL = "atlas-asset-grid-cell";
var TOKEN_CARD = '.atlas-asset-card[data-type="tokens"][data-asset-id]';
var HOST = "aps-eye-host";
var BUTTON = "aps-eye";
var SWALLOWED = ["pointerdown", "mousedown", "mouseup", "dblclick", "contextmenu", "dragstart"];
var AssetManagerEyes = class {
  constructor(store, resolver, enabled, toPortrait) {
    this.store = store;
    this.resolver = resolver;
    this.enabled = enabled;
    this.toPortrait = toPortrait;
    this.unsubscribe = store.subscribe(() => this.refreshAll());
  }
  store;
  resolver;
  enabled;
  toPortrait;
  observers = /* @__PURE__ */ new Map();
  pending = /* @__PURE__ */ new Set();
  unsubscribe;
  observe(doc) {
    if (this.observers.has(doc)) return;
    const observer = new MutationObserver((mutations) => {
      if (this.pending.has(doc)) return;
      for (const m of mutations) {
        for (let i = 0; i < m.addedNodes.length; i++) {
          const node = m.addedNodes[i];
          if (node && mayHoldCards(node)) {
            this.schedule(doc);
            return;
          }
        }
      }
    });
    observer.observe(doc.body, { childList: true, subtree: true });
    this.observers.set(doc, observer);
    this.schedule(doc);
  }
  forget(doc) {
    this.observers.get(doc)?.disconnect();
    this.observers.delete(doc);
  }
  /** The setting changed, or Atlas's library did: draw every eye again. */
  rescan() {
    for (const doc of this.observers.keys()) this.scan(doc);
  }
  destroy() {
    this.unsubscribe();
    for (const observer of this.observers.values()) observer.disconnect();
    for (const doc of this.observers.keys()) doc.querySelectorAll(`.${HOST}`).forEach((host) => host.remove());
    this.observers.clear();
  }
  schedule(doc) {
    if (this.pending.has(doc)) return;
    this.pending.add(doc);
    (doc.defaultView ?? window).requestAnimationFrame(() => {
      this.pending.delete(doc);
      this.scan(doc);
    });
  }
  scan(doc) {
    const enabled = this.enabled();
    doc.querySelectorAll(`.${CELL}`).forEach((cell) => {
      const card = cell.querySelector(`:scope > ${TOKEN_CARD}`);
      const host = cell.querySelector(`:scope > .${HOST}`);
      if (!enabled || !card) {
        host?.remove();
        return;
      }
      const button2 = host?.querySelector(`.${BUTTON}`) ?? this.addButton(cell);
      const assetId = card.dataset.assetId ?? "";
      if (button2.dataset.assetId !== assetId) {
        button2.dataset.assetId = assetId;
        void this.resolver.resolve(assetId).then(() => this.refresh(button2));
      }
      this.refresh(button2);
    });
  }
  addButton(cell) {
    const button2 = cell.createDiv({ cls: HOST }).createEl("button", { cls: `${BUTTON} clickable-icon`, attr: { type: "button" } });
    for (const type of SWALLOWED) button2.addEventListener(type, (event) => event.stopPropagation());
    button2.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      void this.press(cell, button2);
    });
    return button2;
  }
  async press(cell, button2) {
    const card = cell.querySelector(`:scope > ${TOKEN_CARD}`);
    const assetId = card?.dataset.assetId;
    if (!assetId) return;
    const image = await this.resolver.resolve(assetId);
    if (!image) {
      new import_obsidian2.Notice(t("notice.notFound"));
      return;
    }
    if (this.store.toggle(this.toPortrait(image)) === "full") new import_obsidian2.Notice(t("notice.full", { max: MAX_PLACES }));
    this.refresh(button2);
  }
  refresh(button2) {
    const image = this.resolver.cached(button2.dataset.assetId ?? "");
    const on = image !== void 0 && this.store.isShown(this.toPortrait(image).path);
    if (button2.dataset.on === String(on)) return;
    button2.dataset.on = String(on);
    button2.closest(`.${HOST}`)?.classList.toggle("is-on", on);
    (0, import_obsidian2.setIcon)(button2, on ? "eye-off" : "eye");
    button2.setAttribute("aria-label", on ? t("eye.hide") : t("eye.show"));
  }
  refreshAll() {
    for (const doc of this.observers.keys()) {
      doc.querySelectorAll(`.${HOST} .${BUTTON}`).forEach((button2) => this.refresh(button2));
    }
  }
};
function mayHoldCards(node) {
  if (node.nodeType !== Node.ELEMENT_NODE) return false;
  const el = node;
  return el.classList.contains(CELL) || el.classList.contains("atlas-asset-card") || el.getElementsByClassName(CELL).length > 0;
}

// src/atlas/AtlasToolbar.ts
var import_obsidian10 = require("obsidian");

// src/images.ts
var import_obsidian3 = require("obsidian");
var IMAGE_EXTENSIONS = /* @__PURE__ */ new Set(["png", "webp", "gif", "avif", "jpg", "jpeg", "svg", "bmp"]);
function isImageFile(file) {
  return file instanceof import_obsidian3.TFile && IMAGE_EXTENSIONS.has(file.extension.toLowerCase());
}
function imageUrl(app, path) {
  const file = app.vault.getAbstractFileByPath(path);
  return isImageFile(file) ? app.vault.getResourcePath(file) : null;
}
function imageFromDrop(app, data) {
  if (!data) return null;
  const text = data.getData("text/plain").trim();
  const candidates = [];
  if (text.startsWith("obsidian://")) {
    try {
      const file = new URL(text).searchParams.get("file");
      if (file) candidates.push(file);
    } catch {
    }
  }
  const link = /^!?\[\[([^\]|#]+)/.exec(text)?.[1];
  if (link) candidates.push(link);
  if (candidates.length === 0 && text !== "") candidates.push(text);
  for (const candidate of candidates) {
    const direct = app.vault.getAbstractFileByPath(candidate);
    if (isImageFile(direct)) return direct;
    const linked = app.metadataCache.getFirstLinkpathDest(candidate, "");
    if (isImageFile(linked)) return linked;
  }
  return null;
}

// src/stage/places.ts
function freeSlot(state, layout, side) {
  const taken = new Set(state.portraits.map((p) => p.slot));
  return fillOrder(state.places, layout, side).find((slot) => !taken.has(slot)) ?? null;
}
function fillOrder(places, layout, side) {
  const fromLeft = Array.from({ length: places }, (_, i) => i);
  if (side === "right") return fromLeft.reverse();
  if (side === "left" || layout === "spread") return fromLeft;
  return fromLeft.map((i) => i % 2 === 0 ? i / 2 : places - (i + 1) / 2);
}
function grow(state, layout) {
  if (state.places >= MAX_PLACES) return state;
  const half = state.places / 2;
  const portraits = layout === "spread" ? state.portraits : state.portraits.map((p) => p.slot >= half ? { ...p, slot: p.slot + 2 } : p);
  return { ...state, places: state.places + 2, portraits };
}
var canShrink = (state) => state.places > MIN_PLACES && state.portraits.length <= state.places - 2;
function shrink(state) {
  if (!canShrink(state)) return state;
  const places = state.places - 2;
  const ordered = [...state.portraits].sort((a, b) => a.slot - b.slot);
  let left = ordered.filter((p) => p.slot < state.places / 2);
  let right = ordered.filter((p) => p.slot >= state.places / 2);
  const over = left.length - places / 2;
  if (over > 0) [left, right] = [left.slice(0, -over), [...left.slice(-over), ...right]];
  const overRight = right.length - places / 2;
  if (overRight > 0) [left, right] = [[...left, ...right.slice(0, overRight)], right.slice(overRight)];
  const slots = /* @__PURE__ */ new Map();
  pack(left.map((p) => p.slot), places / 2).forEach((slot, i) => slots.set(left[i].id, slot));
  const mirrored = [...right].reverse();
  pack(mirrored.map((p) => state.places - 1 - p.slot), places / 2).forEach((slot, i) => slots.set(mirrored[i].id, places - 1 - slot));
  return { ...state, places, portraits: state.portraits.map((p) => ({ ...p, slot: slots.get(p.id) ?? p.slot })) };
}
function pack(slots, room) {
  const packed = [];
  let limit = room - 1;
  for (let i = slots.length - 1; i >= 0; i--) {
    const slot = Math.min(slots[i], limit);
    packed.unshift(slot);
    limit = slot - 1;
  }
  return packed;
}
function readPlaces(value, portraits) {
  const stored = typeof value === "number" && Number.isInteger(value) ? value : MIN_PLACES;
  const needed = Math.max(stored, MIN_PLACES, ...portraits.map((p) => p.slot + 1));
  return Math.min(MAX_PLACES, needed + needed % 2);
}
function moveTo(state, id, slot) {
  const moving = state.portraits.find((p) => p.id === id);
  if (!moving || slot < 0 || slot >= state.places || moving.slot === slot) return state;
  return {
    ...state,
    portraits: state.portraits.map((p) => {
      if (p.id === id) return { ...p, slot };
      if (p.slot === slot) return { ...p, slot: moving.slot };
      return p;
    })
  };
}
function shift(state, id, direction) {
  const moving = state.portraits.find((p) => p.id === id);
  return moving ? moveTo(state, id, moving.slot + direction) : state;
}

// src/ui/holdButton.ts
var HOLD_MS = 220;
var Hold = class {
  constructor(start, end, press) {
    this.start = start;
    this.end = end;
    this.press = press;
  }
  start;
  end;
  press;
  letGo = null;
  held = false;
  /** The button as the panel last drew it. */
  button = null;
  attach(button2) {
    this.button = button2;
    button2.toggleClass("is-active", this.held);
    button2.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      this.release();
      const win = button2.ownerDocument.defaultView ?? window;
      const timer = win.setTimeout(() => {
        this.held = true;
        this.button?.addClass("is-active");
        this.start();
      }, HOLD_MS);
      const stop = () => this.release();
      this.letGo = () => {
        win.clearTimeout(timer);
        for (const type of ["pointerup", "pointercancel", "blur"]) win.removeEventListener(type, stop);
        this.button?.removeClass("is-active");
      };
      for (const type of ["pointerup", "pointercancel", "blur"]) win.addEventListener(type, stop);
    });
  }
  /** The click that follows a hold is its end, not another press. */
  click() {
    if (this.held) this.held = false;
    else this.press();
  }
  /** Lets go: the pointer came up, the window lost it, or the panel closed. */
  release() {
    this.letGo?.();
    this.letGo = null;
    if (!this.held) return;
    this.end();
    window.setTimeout(() => {
      this.held = false;
    }, 0);
  }
};

// src/ui/panelParts.ts
var import_obsidian4 = require("obsidian");
var TIP_DELAY_MS = 350;
function withTip(el, text) {
  let tip = null;
  let timer = 0;
  const win = () => el.ownerDocument.defaultView ?? window;
  const hide = () => {
    win().clearTimeout(timer);
    tip?.remove();
    tip = null;
  };
  el.addEventListener("pointerenter", () => {
    hide();
    timer = win().setTimeout(() => {
      if (!el.isConnected) return;
      const box = el.getBoundingClientRect();
      tip = el.ownerDocument.body.createDiv({ cls: "aps-tooltip", text });
      const width = tip.offsetWidth;
      const left = Math.min(Math.max(4, box.left + box.width / 2 - width / 2), win().innerWidth - width - 4);
      const above = box.top - tip.offsetHeight - 6;
      tip.style.left = `${left}px`;
      tip.style.top = `${above > 4 ? above : box.bottom + 6}px`;
    }, TIP_DELAY_MS);
  });
  el.addEventListener("pointerleave", hide);
  el.addEventListener("pointerdown", hide);
}
var healthText = (hp) => hp.temp > 0 ? `${hp.current}/${hp.max} +${hp.temp}` : `${hp.current}/${hp.max}`;
function iconButton(parent, icon, label, onClick, cls = "") {
  const button2 = parent.createEl("button", { cls: `clickable-icon aps-icon ${cls}`.trim(), attr: { "aria-label": label } });
  (0, import_obsidian4.setIcon)(button2, icon);
  withTip(button2, label);
  button2.addEventListener("click", (event) => {
    event.stopPropagation();
    onClick(event);
  });
  return button2;
}
function textButton(parent, icon, label, onClick, cls = "") {
  const button2 = parent.createEl("button", { cls: `aps-text-button ${cls}`.trim() });
  (0, import_obsidian4.setIcon)(button2.createSpan({ cls: "aps-text-button-icon" }), icon);
  button2.createSpan({ text: label });
  button2.addEventListener("click", onClick);
  return button2;
}
function clearTips(doc) {
  doc.body.querySelectorAll(".aps-tooltip").forEach((tip) => tip.remove());
}

// src/ui/combatSection.ts
var import_obsidian5 = require("obsidian");
function drawCombat(el, ctx) {
  const section = el.createDiv({ cls: "aps-combat" });
  const title = section.createDiv({ cls: "aps-section-title" });
  (0, import_obsidian5.setIcon)(title.createSpan({ cls: "aps-section-icon" }), "swords");
  title.createSpan({ text: t("combat.title") });
  const told = ctx.narrativeOn();
  const modes = section.createDiv({ cls: "aps-fight-modes" });
  mode(modes, "drama", t("combat.narrative"), t(told ? "combat.narrative.on" : "combat.narrative.off"), told, () => ctx.setNarrative(!told));
  mode(modes, "square-user", t("effects.turnPortrait"), t("effects.turnPortrait.desc"), ctx.turnPortrait, () => ctx.setTurnPortrait(!ctx.turnPortrait));
  const combatants = ctx.combatants();
  if (combatants.length === 0) {
    section.createDiv({ cls: "aps-muted aps-combat-none", text: t("combat.none") });
    return;
  }
  for (const combatant of combatants) drawRow(section, combatant, ctx);
}
function mode(parent, icon, label, tip, on, onClick) {
  const el = textButton(parent, icon, label, onClick, "aps-mode");
  el.toggleClass("is-active", on);
  el.setAttribute("aria-pressed", String(on));
  withTip(el, tip);
}
function drawRow(section, combatant, ctx) {
  const row = section.createDiv({ cls: "aps-combatant" });
  row.toggleClass("is-turn", combatant.turn);
  row.toggleClass("is-hidden-token", combatant.hidden);
  const head = row.createDiv({ cls: "aps-combatant-head" });
  head.createSpan({ cls: "aps-combatant-name", text: combatant.hidden ? `${combatant.name} (${t("combat.hidden")})` : combatant.name });
  const { hp, key } = combatant;
  if (!hp || combatant.ownHp && ctx.editing.has(key)) {
    drawHealthForm(row, combatant, ctx);
    return;
  }
  const health = head.createSpan({ cls: "aps-combatant-hp", text: healthText(hp) });
  if (combatant.ownHp) {
    iconButton(health, "pencil", t("combat.editHp"), () => {
      ctx.editing.add(key);
      ctx.redraw();
    }, "aps-edit-hp");
  }
  const bar = row.createDiv({ cls: "aps-combatant-bar" });
  const share = hp.max > 0 ? Math.max(0, Math.min(1, hp.current / hp.max)) : 0;
  const fill = bar.createDiv({ cls: "aps-combatant-fill" });
  fill.style.width = `${share * 100}%`;
  fill.style.background = share > 0.5 ? "var(--color-green)" : share > 0.25 ? "var(--color-yellow)" : "var(--color-red)";
  const controls = row.createDiv({ cls: "aps-combatant-controls" });
  const input = controls.createEl("input", {
    cls: "aps-combatant-amount",
    attr: { type: "number", min: "0", step: "1", placeholder: t("combat.amount"), "aria-label": t("combat.amount"), "data-focus-key": `hp-${key}` }
  });
  input.value = ctx.amounts.get(key) ?? "";
  input.addEventListener("input", () => ctx.amounts.set(key, input.value));
  const apply = (sign) => {
    const amount = Math.floor(Math.abs(Number(input.value)));
    if (!Number.isFinite(amount) || amount === 0) {
      input.focus();
      return;
    }
    if (ctx.changeHp(key, sign * amount)) ctx.amounts.delete(key);
    ctx.redraw();
  };
  input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    apply(event.shiftKey ? 1 : -1);
  });
  button(controls, "heart-crack", t("combat.damage"), "is-damage", () => apply(-1));
  button(controls, "heart-pulse", t("combat.heal"), "is-heal", () => apply(1));
}
function drawHealthForm(row, combatant, ctx) {
  const { key, hp } = combatant;
  const typed = `set-${key}`;
  const form = row.createDiv({ cls: "aps-combatant-controls" });
  const input = form.createEl("input", {
    cls: "aps-combatant-set",
    attr: { type: "text", placeholder: t("combat.setHp"), "aria-label": `${combatant.name}: ${t("combat.setHp")}`, "data-focus-key": typed }
  });
  input.value = ctx.amounts.get(typed) ?? (hp ? `${hp.current}/${hp.max}` : "");
  input.addEventListener("input", () => ctx.amounts.set(typed, input.value));
  const save = () => {
    const [, first, second] = /^\s*(\d+)\s*(?:\/\s*(\d+)\s*)?$/.exec(input.value) ?? [];
    if (first === void 0 || !ctx.setHealth(key, Number(first), Number(second ?? first))) {
      input.focus();
      return;
    }
    ctx.amounts.delete(typed);
    ctx.editing.delete(key);
    ctx.redraw();
  };
  input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    save();
  });
  button(form, "heart", t("combat.setHp.save"), "is-set", save);
}
function button(parent, icon, label, cls, onClick) {
  const el = parent.createEl("button", { cls: `aps-combat-button ${cls}` });
  (0, import_obsidian5.setIcon)(el.createSpan({ cls: "aps-text-button-icon" }), icon);
  el.createSpan({ text: label });
  el.addEventListener("click", (event) => {
    event.stopPropagation();
    onClick();
  });
}

// src/ui/modals.ts
var import_obsidian6 = require("obsidian");
var ImagePickerModal = class extends import_obsidian6.FuzzySuggestModal {
  constructor(app, onPick) {
    super(app);
    this.onPick = onPick;
    this.setPlaceholder(t("suggest.placeholder"));
  }
  onPick;
  getItems() {
    return this.app.vault.getFiles().filter((file) => isImageFile(file));
  }
  getItemText(file) {
    return file.path;
  }
  onChooseItem(file) {
    this.onPick(file);
  }
};
var NotePickerModal = class extends import_obsidian6.FuzzySuggestModal {
  constructor(app, onPick) {
    super(app);
    this.onPick = onPick;
    this.setPlaceholder(t("suggest.note"));
  }
  onPick;
  getItems() {
    return this.app.vault.getMarkdownFiles().filter((file) => !file.path.startsWith("atlas-vtt/"));
  }
  getItemText(file) {
    return file.path;
  }
  onChooseItem(file) {
    this.onPick(file);
  }
};
var PortraitPickerModal = class extends import_obsidian6.SuggestModal {
  constructor(app, portraits, onPick) {
    super(app);
    this.portraits = portraits;
    this.onPick = onPick;
  }
  portraits;
  onPick;
  getSuggestions(query) {
    const q = query.toLowerCase();
    return [...this.portraits].sort((a, b) => a.slot - b.slot).filter((p) => p.name.toLowerCase().includes(q));
  }
  renderSuggestion(portrait, el) {
    el.createDiv({ text: `${portrait.slot + 1}. ${portrait.name}` });
    el.createDiv({ text: portrait.path, cls: "aps-muted" });
  }
  onChooseSuggestion(portrait) {
    this.onPick(portrait);
  }
};
var ScenePickerModal = class extends import_obsidian6.FuzzySuggestModal {
  constructor(app, scenes, onPick) {
    super(app);
    this.scenes = scenes;
    this.onPick = onPick;
  }
  scenes;
  onPick;
  getItems() {
    return [...this.scenes];
  }
  getItemText(scene) {
    return scene.name;
  }
  onChooseItem(scene) {
    this.onPick(scene);
  }
};
var TextPromptModal = class extends import_obsidian6.Modal {
  constructor(app, title, initial, onSubmit) {
    super(app);
    this.title = title;
    this.onSubmit = onSubmit;
    this.value = initial;
  }
  title;
  onSubmit;
  value;
  onOpen() {
    this.titleEl.setText(this.title);
    const submit = () => {
      if (this.value.trim() === "") return;
      this.close();
      this.onSubmit(this.value.trim());
    };
    new import_obsidian6.Setting(this.contentEl).addText((text) => {
      text.setValue(this.value).onChange((value) => this.value = value);
      text.inputEl.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          submit();
        }
      });
      window.setTimeout(() => text.inputEl.select(), 0);
    });
    new import_obsidian6.Setting(this.contentEl).addButton((button2) => button2.setButtonText(t("common.cancel")).onClick(() => this.close())).addButton((button2) => button2.setButtonText(t("common.ok")).setCta().onClick(submit));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var ConfirmModal = class extends import_obsidian6.Modal {
  constructor(app, question, onConfirm) {
    super(app);
    this.question = question;
    this.onConfirm = onConfirm;
  }
  question;
  onConfirm;
  onOpen() {
    this.contentEl.createEl("p", { text: this.question });
    new import_obsidian6.Setting(this.contentEl).addButton((button2) => button2.setButtonText(t("common.cancel")).onClick(() => this.close())).addButton(
      (button2) => button2.setButtonText(t("common.ok")).setDestructive().onClick(() => {
        this.close();
        this.onConfirm();
      })
    );
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/ui/scenesSection.ts
function drawScenes(el, ctx) {
  const section = el.createDiv({ cls: "aps-scenes" });
  const header = section.createDiv({ cls: "aps-scenes-header" });
  header.createEl("h4", { text: t("scenes.title") });
  textButton(header, "save", t("scenes.save"), () => ctx.saveScene(), "mod-cta");
  const scenes = ctx.scenes.list();
  if (scenes.length === 0) {
    section.createDiv({ cls: "aps-empty", text: t("scenes.empty") });
    return;
  }
  const list = section.createDiv({ cls: "aps-scene-list" });
  for (const scene of scenes) {
    const row = list.createDiv({ cls: "aps-scene" });
    const load2 = row.createEl("button", { cls: "aps-scene-load", attr: { "aria-label": t("scenes.load") } });
    load2.createSpan({ cls: "aps-scene-name", text: scene.name });
    load2.createSpan({ cls: "aps-muted", text: t("scenes.count", { n: scene.portraits.length }) });
    load2.addEventListener("click", () => ctx.loadScene(scene));
    const tools = row.createDiv({ cls: "aps-scene-tools" });
    iconButton(tools, "save", t("scenes.update"), () => ctx.updateScene(scene));
    iconButton(
      tools,
      "pencil",
      t("scenes.rename"),
      () => new TextPromptModal(ctx.app, t("scenes.rename"), scene.name, (name) => ctx.scenes.rename(scene.id, name)).open()
    );
    iconButton(
      tools,
      "trash-2",
      t("scenes.delete"),
      () => new ConfirmModal(ctx.app, t("scenes.confirmDelete", { name: scene.name }), () => ctx.scenes.delete(scene.id)).open()
    );
  }
}

// src/atlas/originals.ts
var import_obsidian7 = require("obsidian");
var ATLAS_FOLDER = "atlas-vtt/";
function nameWords(name) {
  return name.normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2").replace(/(\p{L})(\p{N})|(\p{N})(\p{L})/gu, "$1$3 $2$4").toLowerCase().split(/[^\p{Letter}\p{Number}]+/u).filter((word) => word.length > 0);
}
var nameKey = (name) => nameWords(name).join("");
var NO_MATCH = 9;
var MIN_PARTIAL = 4;
var startsWithWords = (long, short) => short.every((word, i) => long[i] === word);
var VARIANT_WORD = /^(\d+|full|body|fullbody|cuerpo|entero|token|retrato|portrait|ficha|sheet|arte|art|imagen|image|copia|copy|v\d+)$/;
function matchTier(token, file) {
  if (token.length === 0 || file.length === 0) return NO_MATCH;
  if (token.join("") === file.join("")) return 0;
  const [short, long] = token.length <= file.length ? [token, file] : [file, token];
  if (startsWithWords(long, short)) {
    const kindOnly = short === file && short.length === 1 && !long.slice(1).every((word) => VARIANT_WORD.test(word));
    return kindOnly ? NO_MATCH : 1;
  }
  if (short.join("").length < MIN_PARTIAL) return NO_MATCH;
  for (let i = 1; i + short.length <= long.length; i++) if (startsWithWords(long.slice(i), short)) return 2;
  return NO_MATCH;
}
var ATLAS_ASSETS = "atlas-vtt/assets/";
var COPY_MAX_BYTES = 7e5;
var sizeOf = () => null;
function knowFileSizes(lookup) {
  sizeOf = lookup;
}
function isAtlasCopy(path) {
  if (!path.startsWith(ATLAS_FOLDER)) return false;
  if (path.startsWith(ATLAS_ASSETS)) return true;
  const size = sizeOf(path);
  return size === null || size < COPY_MAX_BYTES;
}
var OriginalFinder = class {
  constructor(app, linked, enabled) {
    this.app = app;
    this.linked = linked;
    this.enabled = enabled;
  }
  app;
  linked;
  enabled;
  index = null;
  /** Answers already found, until the vault changes: the map asks for the same tokens many times. */
  found = /* @__PURE__ */ new Map();
  /** The vault changed: the index is built again when next asked. */
  invalidate() {
    this.index = null;
    this.found.clear();
  }
  /** The image the stage shows for an Atlas token: its original when one is known or found, else Atlas's copy. */
  pathFor(image) {
    const chosen = this.linked()[image.path];
    if (chosen && isImageFile(this.app.vault.getAbstractFileByPath(chosen))) return chosen;
    if (!this.enabled() || !isAtlasCopy(image.path)) return image.path;
    const key = `${image.path}
${image.name}`;
    const known = this.found.get(key);
    if (known !== void 0) return known;
    const path = this.find(image)?.path ?? image.path;
    this.found.set(key, path);
    return path;
  }
  /**
   * The vault image outside Atlas's folder that is most likely the token's original, bigger than Atlas's
   * copy: named exactly like the token or its picture first, then a name that holds the other ("Kaelen"
   * and "Kaelen - cuerpo entero"); among equals, the largest file.
   */
  find(image) {
    const copy = this.app.vault.getAbstractFileByPath(image.path);
    const copySize = copy instanceof import_obsidian7.TFile ? copy.stat.size : 0;
    const wanted = [nameWords(image.name), nameWords(image.path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "")].filter((w) => w.length > 0);
    let best = null;
    for (const { file, words } of this.files()) {
      if (file.stat.size <= copySize) continue;
      const tier = Math.min(...wanted.map((w) => matchTier(w, words)));
      if (tier === NO_MATCH) continue;
      if (!best || tier < best.tier || tier === best.tier && file.stat.size > best.file.stat.size) best = { file, tier };
    }
    return best?.file ?? null;
  }
  files() {
    if (this.index) return this.index;
    this.index = this.app.vault.getFiles().filter((file) => !isAtlasCopy(file.path) && isImageFile(file)).map((file) => ({ file, words: nameWords(file.basename) })).filter((entry) => entry.words.length > 0);
    return this.index;
  }
};

// src/ui/slotMenus.ts
var import_obsidian8 = require("obsidian");

// src/ui/conditionChange.ts
function changeCondition(portrait, conditionId, level, store, host) {
  const { tokenId } = portrait;
  if (!tokenId) {
    store.setOwnCondition(portrait.id, conditionId, level === void 0 ? 1 : level);
    return;
  }
  if (level === null) host.setCondition(tokenId, conditionId, false);
  else if (level === void 0) host.setCondition(tokenId, conditionId, true);
  else host.setConditionValue(tokenId, conditionId, level);
  store.setOwnCondition(portrait.id, conditionId, null);
}

// src/ui/slotMenus.ts
function showConditionsMenu(event, portrait, ctx) {
  const menu = new import_obsidian8.Menu();
  const change = (id, level) => changeCondition(portrait, id, level, ctx.store, ctx);
  const definitions = ctx.mapConditions();
  if (definitions.length === 0) menu.addItem((item) => item.setTitle(t("conditions.none")).setDisabled(true));
  const carried = new Set(portrait.conditions.map((c) => c.id));
  for (const condition of definitions) {
    const on = carried.has(condition.id);
    const value = portrait.conditions.find((c) => c.id === condition.id)?.value;
    menu.addItem((item) => {
      item.setTitle(value !== void 0 ? `${condition.name} ${value}` : condition.name).setChecked(on).onClick(() => change(condition.id, on ? null : void 0));
      const dot = item.dom?.querySelector(".menu-item-icon");
      if (dot?.instanceOf(HTMLElement) && !on) {
        dot.empty();
        dot.createSpan({ cls: "aps-condition-dot" }).style.background = condition.color;
      }
    });
    if (on && condition.valued && value !== void 0) {
      menu.addItem((item) => item.setTitle(t("conditions.up", { name: condition.name, n: value + 1 })).setIcon("chevron-up").onClick(() => change(condition.id, value + 1)));
      menu.addItem((item) => item.setTitle(t("conditions.down", { name: condition.name, n: value - 1 })).setIcon("chevron-down").onClick(() => change(condition.id, value > 1 ? value - 1 : null)));
    }
  }
  if (carried.size > 0) {
    menu.addSeparator();
    menu.addItem(
      (item) => item.setTitle(t("conditions.clear")).setIcon("circle-off").onClick(() => carried.forEach((id) => change(id, null)))
    );
  }
  menu.showAtMouseEvent(event);
}
function showSlotMenu(event, portrait, ctx) {
  const { store } = ctx;
  const menu = new import_obsidian8.Menu();
  const add2 = (icon, title, onClick, disabled = false) => void menu.addItem((item) => item.setIcon(icon).setTitle(title).setDisabled(disabled).onClick(onClick));
  add2(portrait.spotlight ? "sun-dim" : "sun", portrait.spotlight ? t("action.spotlightOff") : t("action.spotlightOn"), () => store.spotlight(portrait.id, true));
  add2(portrait.benched ? "user-check" : "user-minus", portrait.benched ? t("action.toScene") : t("action.outOfScene"), () => store.toggleBench(portrait.id));
  menu.addSeparator();
  add2("chevron-left", t("action.left"), () => store.shift(portrait.id, -1), portrait.slot === 0);
  add2("chevron-right", t("action.right"), () => store.shift(portrait.id, 1), portrait.slot === store.get().places - 1);
  if (portrait.offsetPct !== 0 || portrait.raisePct !== 0) add2("locate-fixed", t("action.resetPosition"), () => store.setOffset(portrait.id, 0, 0));
  if (portrait.scale !== 100) add2("scaling", t("action.resetSize", { n: portrait.scale }), () => store.resize(portrait.id, 100));
  menu.addSeparator();
  const note = portrait.notePath;
  if (note) add2("arrow-up-right", t("note.open"), () => ctx.openNote(note));
  add2("link", t("note.link"), () => ctx.linkNote(portrait));
  if (note) add2("unlink", t("note.unlink"), () => ctx.unlinkNote(portrait));
  menu.addSeparator();
  add2(
    "replace",
    t("action.replace"),
    () => new ImagePickerModal(ctx.app, (file) => store.replaceImage(portrait.id, { path: file.path, name: portrait.name, notePath: portrait.notePath })).open()
  );
  if (isAtlasCopy(portrait.path) || portrait.source) add2("image-up", t("action.original"), () => ctx.chooseOriginal(portrait));
  if (store.get().effects.light) add2(portrait.lit ? "lightbulb-off" : "lightbulb", portrait.lit ? t("action.unlit") : t("action.lit"), () => store.setLit(portrait.id, !portrait.lit));
  if (portrait.health) add2(portrait.showHp ? "heart-off" : "heart", portrait.showHp ? t("action.hideHp") : t("action.showHp"), () => store.setShowHp(portrait.id, !portrait.showHp));
  menu.addSeparator();
  menu.addItem(
    (item) => item.setIcon("x").setTitle(t("action.remove")).setWarning(true).onClick(() => store.remove(portrait.id))
  );
  menu.showAtMouseEvent(event);
}

// src/ui/thumbnails.ts
var THUMB_PX = 320;
var AT_ONCE = 2;
var made = /* @__PURE__ */ new Map();
var queue = [];
var running = 0;
function next() {
  if (running >= AT_ONCE) return;
  const job = queue.shift();
  if (!job) return;
  running++;
  job();
}
function load(url) {
  const image = createEl("img", { attr: { src: url, decoding: "async" } });
  return image.decode().then(() => image);
}
function smallCopy(url) {
  const known = made.get(url);
  if (known) return known;
  const job = new Promise((resolve) => {
    queue.push(() => {
      void load(url).then(async (image) => {
        const height = image.naturalHeight;
        if (height <= THUMB_PX) return { url, height };
        const canvas = createEl("canvas");
        canvas.height = THUMB_PX;
        canvas.width = Math.max(1, Math.round(image.naturalWidth / height * THUMB_PX));
        canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
        const blob = await new Promise((done) => canvas.toBlob(done, "image/webp", 0.86));
        return { url: blob ? URL.createObjectURL(blob) : url, height };
      }).catch(() => null).then(resolve).finally(() => {
        running--;
        next();
      });
    });
    next();
  });
  made.set(url, job);
  return job;
}
function forgetThumbnails() {
  for (const job of made.values()) void job.then((small) => small?.url.startsWith("blob:") && URL.revokeObjectURL(small.url));
  made.clear();
}
function thumbnail(app, path, img) {
  const url = imageUrl(app, path);
  if (!url) return;
  void smallCopy(url).then((small) => {
    img.src = small?.url ?? url;
  });
}
async function naturalHeight(app, path) {
  const url = imageUrl(app, path);
  const known = url ? made.get(url) : void 0;
  return known ? (await known)?.height ?? null : null;
}

// src/ui/slotCard.ts
var SCALE_STEP = 5;
var LOW_RES_PX = 480;
var PORTRAIT_DRAG_TYPE = "application/x-atlas-portrait-stage";
function drawSlot(grid, slot, portrait, ctx) {
  const { store } = ctx;
  const card = grid.createDiv({ cls: "aps-slot" });
  card.createDiv({ cls: "aps-slot-number", text: String(slot + 1) });
  acceptDrops(card, slot, portrait, ctx);
  if (!portrait) {
    card.addClass("is-empty");
    card.createDiv({ cls: "aps-slot-empty", text: t("view.slot.empty") });
    return;
  }
  card.toggleClass("is-spotlight", portrait.spotlight);
  card.toggleClass("is-benched", portrait.benched);
  card.toggleClass("is-turn", portrait.turn);
  card.draggable = true;
  card.addEventListener("dragstart", (event) => event.dataTransfer?.setData(PORTRAIT_DRAG_TYPE, portrait.id));
  card.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    showSlotMenu(event, portrait, ctx);
  });
  const inScene = card.createEl("label", { cls: "aps-in-scene", attr: { "aria-label": t("view.inScene.desc") } });
  const check = inScene.createEl("input", { attr: { type: "checkbox" } });
  check.checked = !portrait.benched;
  check.addEventListener("change", () => store.toggleBench(portrait.id));
  inScene.createSpan({ text: t("view.inScene") });
  const thumb = card.createDiv({ cls: "aps-thumb", attr: { "aria-label": t("action.spotlight"), role: "button", tabindex: "0" } });
  const img = thumb.createEl("img");
  img.draggable = false;
  thumbnail(ctx.app, portrait.path, img);
  img.toggleClass("is-flipped", portrait.flipped);
  thumb.addEventListener("click", (event) => store.spotlight(portrait.id, event.shiftKey));
  thumb.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      store.spotlight(portrait.id, event.shiftKey);
    }
  });
  const lowRes = (height) => {
    if (thumb.querySelector(".aps-lowres")) return;
    const text = height ? `${t("view.lowres")} \xB7 ${height} px` : t("view.lowres");
    const low = thumb.createEl("button", { cls: "aps-lowres", text, attr: { "aria-label": t("view.lowres.desc") } });
    low.addEventListener("click", (event) => {
      event.stopPropagation();
      ctx.chooseOriginal(portrait);
    });
  };
  if (isAtlasCopy(portrait.path)) lowRes(null);
  else void naturalHeight(ctx.app, portrait.path).then((height) => {
    if (height !== null && height < LOW_RES_PX) lowRes(height);
  });
  card.createDiv({ cls: "aps-name", text: portrait.name });
  if (portrait.conditions.length > 0) {
    const dots = card.createDiv({ cls: "aps-slot-conditions" });
    for (const condition of portrait.conditions) {
      const dot = dots.createSpan({ cls: "aps-condition-dot", attr: { "aria-label": condition.name } });
      dot.style.background = condition.color;
      withTip(dot, condition.name);
    }
  }
  if (portrait.health) {
    const hp = card.createEl("button", {
      cls: `aps-hp-chip${portrait.showHp ? "" : " is-off"}`,
      text: `${portrait.turn ? "\u2694 " : ""}${healthText(portrait.health)}`,
      attr: { "aria-label": portrait.showHp ? t("action.hideHp") : t("action.showHp") }
    });
    withTip(hp, portrait.showHp ? t("action.hideHp") : t("action.showHp"));
    hp.addEventListener("click", (event) => {
      event.stopPropagation();
      store.setShowHp(portrait.id, !portrait.showHp);
    });
  }
  const actions = card.createDiv({ cls: "aps-actions" });
  iconButton(actions, "flip-horizontal-2", t("action.flip"), () => store.flip(portrait.id));
  iconButton(actions, "minus", `${t("action.smaller")} (${portrait.scale}%)`, () => store.resize(portrait.id, portrait.scale - SCALE_STEP));
  iconButton(actions, "plus", `${t("action.bigger")} (${portrait.scale}%)`, () => store.resize(portrait.id, portrait.scale + SCALE_STEP));
  const states = iconButton(actions, "activity", t("action.conditions"), (event) => showConditionsMenu(event, portrait, ctx));
  states.toggleClass("is-active", portrait.conditions.length > 0);
  iconButton(actions, "more-horizontal", t("action.more"), (event) => showSlotMenu(event, portrait, ctx));
}
function acceptDrops(card, slot, portrait, ctx) {
  card.addEventListener("dragover", (event) => {
    event.preventDefault();
    card.addClass("is-drop-target");
  });
  card.addEventListener("dragleave", () => card.removeClass("is-drop-target"));
  card.addEventListener("drop", (event) => {
    event.preventDefault();
    card.removeClass("is-drop-target");
    const { store } = ctx;
    const movedId = event.dataTransfer?.getData(PORTRAIT_DRAG_TYPE);
    if (movedId) {
      store.moveTo(movedId, slot);
      return;
    }
    const file = imageFromDrop(ctx.app, event.dataTransfer);
    if (!file) return;
    const already = store.get().portraits.find((p) => p.path === file.path);
    if (already) store.moveTo(already.id, slot);
    else if (portrait) store.replaceImage(portrait.id, { path: file.path, name: portrait.name });
    else ctx.addImage(file.path, slot);
  });
}

// src/stage/layout.ts
var SPOTLIGHT_Z = 40;
var MIDDLE_GAP = 11;
var CROWD_STEP = 0.07;
function spacingOf({ portraits, places }, look) {
  if (look.layout === "spread") return (100 - 2 * look.edgePct) / (portraits.length + 1);
  const steps = places / 2 - 1;
  return places <= MIN_PLACES ? look.spacingPct : Math.min(look.spacingPct, (50 - look.edgePct - MIDDLE_GAP / 2) / steps);
}
function heightOf({ places }, look) {
  return Math.round(look.heightPct * (1 - CROWD_STEP * (places - MIN_PLACES) / 2) * 10) / 10;
}
function placePortraits(state, look) {
  const { portraits, places } = state;
  const spacing = spacingOf(state, look);
  const placements = /* @__PURE__ */ new Map();
  const ordered = [...portraits].sort((a, b) => a.slot - b.slot);
  ordered.forEach((portrait, index) => {
    const { slot } = portrait;
    const home = look.layout === "spread" ? look.edgePct + spacing * (index + 1) : slot < places / 2 ? look.edgePct + slot * spacing : 100 - look.edgePct - (places - 1 - slot) * spacing;
    const z = places - slot;
    placements.set(portrait.id, {
      centerPct: home + portrait.offsetPct,
      z: portrait.spotlight && look.spotlightFront ? SPOTLIGHT_Z + z : z,
      side: home < 50 ? "left" : "right"
    });
  });
  return placements;
}
var anySpotlight = (portraits) => portraits.some((p) => p.spotlight);

// src/stage/limits.ts
var MIN_SCALE = 20;
var MAX_SCALE = 300;
var MAX_OFFSET = 50;
var MAX_RAISE = 100;
var tenths = (value, max) => Math.round(Math.min(max, Math.max(-max, value)) * 10) / 10 || 0;
var clampScale = (scale) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, Math.round(scale)));
var clampOffset = (offset) => tenths(offset, MAX_OFFSET);
var clampRaise = (raise) => tenths(raise, MAX_RAISE);

// src/ui/stagePreview.ts
var NUDGE = 0.5;
var NUDGE_LARGE = 2;
var SCALE_STEP2 = 5;
var DRAG_THRESHOLD_PX = 3;
var LEVEL_PCT = 3;
function drawPreview(parent, state, ctx) {
  const wrap2 = parent.createDiv({ cls: "aps-preview-wrap" });
  const box = wrap2.createDiv({ cls: "aps-preview" });
  box.style.aspectRatio = String(ctx.aspect ?? 16 / 9);
  box.toggleClass("has-spotlight", anySpotlight(state.portraits));
  box.toggleClass("is-hidden", !state.visible);
  box.style.setProperty("--aps-height-num", String(heightOf(state, ctx.look)));
  box.style.setProperty("--aps-bottom-num", String(ctx.look.bottomPct));
  wrap2.createDiv({ cls: "aps-preview-hint", text: t("preview.hint") });
  const placements = placePortraits(state, ctx.look);
  for (const portrait of state.portraits) {
    const place = placements.get(portrait.id);
    if (place) drawItem(box, portrait, place, ctx);
  }
}
function drawItem(box, portrait, place, ctx) {
  const { store } = ctx;
  const { id, offsetPct, raisePct, scale } = portrait;
  const item = box.createDiv({
    cls: "aps-preview-item",
    attr: { tabindex: "0", role: "button", "data-focus-key": `preview:${id}`, "aria-label": `${portrait.name}: ${t("preview.hint")}` }
  });
  item.style.left = `${place.centerPct}%`;
  item.style.zIndex = String(place.z);
  item.style.setProperty("--aps-scale", String(scale / 100));
  item.style.setProperty("--aps-raise", String(raisePct));
  item.toggleClass("is-spotlight", portrait.spotlight);
  item.toggleClass("is-benched", portrait.benched);
  item.toggleClass("is-turn", portrait.turn);
  const img = item.createEl("img");
  img.draggable = false;
  img.toggleClass("is-flipped", portrait.flipped);
  img.addEventListener("load", () => {
    if (img.naturalHeight > 0) item.style.setProperty("--aps-ratio", String(img.naturalWidth / img.naturalHeight));
  });
  thumbnail(ctx.app, portrait.path, img);
  const handle = item.createDiv({ cls: `aps-preview-handle is-${place.side === "left" ? "right" : "left"}`, attr: { "aria-label": t("preview.scale") } });
  const readout = item.createDiv({ cls: "aps-preview-readout" });
  item.addEventListener("keydown", (event) => {
    const step2 = event.shiftKey ? NUDGE_LARGE : NUDGE;
    const act = {
      ArrowLeft: () => store.setOffset(id, offsetPct - step2),
      ArrowRight: () => store.setOffset(id, offsetPct + step2),
      ArrowUp: () => store.setOffset(id, offsetPct, raisePct + step2),
      ArrowDown: () => store.setOffset(id, offsetPct, raisePct - step2),
      "+": () => store.resize(id, scale + SCALE_STEP2),
      "-": () => store.resize(id, scale - SCALE_STEP2),
      "0": () => putBack(store, id),
      Enter: () => store.spotlight(id, event.shiftKey)
    }[event.key];
    if (!act || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    event.stopPropagation();
    act();
  });
  item.addEventListener("wheel", (event) => {
    if (item.ownerDocument.activeElement !== item || event.deltaY === 0) return;
    event.preventDefault();
    event.stopPropagation();
    store.resize(id, scale + (event.deltaY < 0 ? SCALE_STEP2 : -SCALE_STEP2));
  }, { passive: false });
  handle.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.stopPropagation();
    event.preventDefault();
    item.focus();
    if (event.altKey) {
      store.resize(id, 100);
      return;
    }
    const feet = item.getBoundingClientRect().bottom;
    const start = Math.max(1, feet - event.clientY);
    let now = scale;
    track(event, handle, ctx, (e) => {
      now = clampScale(scale * Math.max(1, feet - e.clientY) / start);
      item.style.setProperty("--aps-scale", String(now / 100));
      readout.setText(`${now} %`);
    }, () => store.resize(id, now));
    item.addClass("is-dragging");
  });
  item.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    item.focus();
    if (event.altKey) {
      putBack(store, id);
      return;
    }
    const { width, height } = box.getBoundingClientRect();
    const [startX, startY] = [event.clientX, event.clientY];
    let dragging = false;
    let [offset, raise] = [offsetPct, raisePct];
    track(event, item, ctx, (e) => {
      if (!dragging && Math.hypot(e.clientX - startX, e.clientY - startY) < DRAG_THRESHOLD_PX) return;
      dragging = true;
      item.addClass("is-dragging");
      offset = clampOffset(offsetPct + (e.clientX - startX) / (width || 1) * 100);
      raise = clampRaise(raisePct + (startY - e.clientY) / (height || 1) * 100);
      if (Math.abs(raise - raisePct) < LEVEL_PCT) raise = raisePct;
      else if (Math.abs(raise) < LEVEL_PCT) raise = 0;
      item.style.left = `${place.centerPct - offsetPct + offset}%`;
      item.style.setProperty("--aps-raise", String(raise));
      readout.setText(raise === 0 ? `\u2194 ${offset}` : `\u2194 ${offset}  \u2195 ${raise}`);
    }, () => {
      if (dragging) store.setOffset(id, offset, raise);
      else store.spotlight(id, event.shiftKey);
    });
  });
}
function putBack(store, id) {
  store.setOffset(id, 0, 0);
  store.resize(id, 100);
}
function track(event, el, ctx, move, done) {
  ctx.hold(true);
  el.setPointerCapture(event.pointerId);
  const end = (e) => {
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerup", end);
    el.removeEventListener("pointercancel", end);
    if (e.type === "pointerup") done();
    ctx.hold(false);
  };
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
}

// src/ui/stageToolbar.ts
var import_obsidian9 = require("obsidian");

// src/stage/weather.ts
var WEATHER_KINDS = ["rain", "snow", "sand", "embers", "mist", "clouds"];
var isKind = (value) => WEATHER_KINDS.some((kind) => kind === value);
var isStageWeather = (value) => value === "scene" || value === "none" || isKind(value);
var OWN = {
  rain: { direction: 192, speed: 0.55, density: 0.5 },
  snow: { direction: 165, speed: 0.25, density: 0.6 },
  sand: { direction: 98, speed: 0.7, density: 0.7 },
  embers: { direction: 20, speed: 0.3, density: 0.6 },
  mist: { direction: 90, speed: 0.25, density: 0.6 },
  clouds: { direction: 110, speed: 0.3, density: 0.6 }
};
function readSceneWeather(value) {
  if (typeof value !== "object" || value === null) return null;
  const { kind, direction, speed, density } = value;
  if (!isKind(kind)) return null;
  const share = (n, fallback) => typeof n === "number" && Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : fallback;
  const read = { kind, direction: typeof direction === "number" && Number.isFinite(direction) ? direction : 135, speed: share(speed, 0.3), density: share(density, 0.5) };
  return read.density > 0 ? read : null;
}
function shownWeather(choice, scene) {
  if (choice === "none") return null;
  if (choice === "scene") return scene && { weather: scene, over: "figures" };
  return { weather: { kind: choice, ...OWN[choice] }, over: "stage" };
}

// src/ui/stageToolbar.ts
function drawToolbar(el, state, ctx) {
  const { store } = ctx;
  const { visible, portraits } = state;
  const anyone = portraits.length > 0;
  const bar = el.createDiv({ cls: "aps-toolbar" });
  textButton(bar, "users", t("action.protagonists"), () => void ctx.bringProtagonists(), "mod-cta");
  const assets = iconButton(bar, "image", t("action.assetManager"), () => {
    if (!ctx.assetManager()) new import_obsidian9.Notice(t("notice.noMap"));
  }, "aps-atlas-button");
  assets.createSpan({ text: t("action.assetManager.short") });
  iconButton(bar, "image-plus", t("action.add"), () => new ImagePickerModal(ctx.app, (file) => ctx.addImage(file.path)).open());
  const end = bar.createDiv({ cls: "aps-toolbar-end" });
  iconButton(end, visible ? "eye" : "eye-off", visible ? t("action.hide") : t("action.show"), () => store.setVisible(!visible), "aps-visible").toggleClass("is-warning", !visible);
  iconButton(end, "more-horizontal", t("action.more"), (event) => {
    const allOut = anyone && portraits.every((p) => p.benched);
    const menu = new import_obsidian9.Menu();
    menu.addItem((item) => item.setIcon(allOut ? "user-check" : "user-minus").setTitle(allOut ? t("action.unbenchAll") : t("action.benchAll")).setDisabled(!anyone).onClick(() => store.benchAll(!allOut)));
    menu.addItem((item) => item.setIcon("save").setTitle(t("scenes.save")).onClick(() => ctx.saveScene()));
    menu.addSeparator();
    menu.addItem((item) => item.setIcon("log-out").setTitle(t("action.clearAll")).setWarning(true).setDisabled(!anyone).onClick(() => store.clear()));
    menu.showAtMouseEvent(event);
  });
  const row = el.createDiv({ cls: "aps-icon-row" });
  const { cinema, blur, weather, light } = state.effects;
  const lit = portraits.some((p) => p.spotlight);
  iconButton(row, "sun-dim", t("action.clearSpotlight"), () => store.clearSpotlight()).toggleClass("is-disabled", !lit);
  const effects = row.createDiv({ cls: "aps-effects" });
  const autoCinema = !cinema && ctx.look.spotlightCinema && lit;
  const film = iconButton(effects, "rectangle-horizontal", autoCinema ? t("effects.cinemaAuto") : t("effects.cinema"), () => store.setEffect("cinema", !cinema));
  film.toggleClass("is-active", cinema);
  film.toggleClass("is-auto", autoCinema);
  iconButton(effects, "droplets", t("effects.blur"), () => store.setEffect("blur", !blur)).toggleClass("is-active", blur);
  const sky = iconButton(effects, "cloud-rain", `${t("effects.weather")}: ${t(weatherName(weather))}`, (event) => weatherMenu(event, weather, store));
  sky.toggleClass("is-active", weather !== "scene" && weather !== "none");
  sky.toggleClass("is-auto", weather === "scene" && store.getSceneWeather() !== null);
  iconButton(effects, "lightbulb", `${t("effects.light")}: ${t("effects.light.desc")}`, () => store.setEffect("light", !light)).toggleClass("is-active", light);
  const moments = row.createDiv({ cls: "aps-effects" });
  ctx.shake.attach(iconButton(moments, "vibrate", t("effects.shake.hold"), () => ctx.shake.click()));
  iconButton(moments, "zap", t("effects.flash"), (event) => {
    const menu = new import_obsidian9.Menu();
    for (const color of FLASH_COLORS) menu.addItem((item) => item.setTitle(t(`flash.${color}`)).onClick(() => store.pulse({ kind: "flash", color })));
    menu.showAtMouseEvent(event);
  });
}
var weatherName = (weather) => `weather.${weather}`;
var WEATHER_ICONS = {
  scene: "map",
  none: "ban",
  rain: "cloud-rain",
  snow: "snowflake",
  sand: "wind",
  embers: "flame",
  mist: "cloud-fog",
  clouds: "cloud"
};
function weatherMenu(event, chosen, store) {
  const menu = new import_obsidian9.Menu();
  const add2 = (weather) => void menu.addItem((item) => item.setIcon(WEATHER_ICONS[weather]).setTitle(t(weatherName(weather))).setChecked(weather === chosen).onClick(() => store.setWeather(weather)));
  add2("scene");
  add2("none");
  menu.addSeparator();
  WEATHER_KINDS.forEach(add2);
  menu.showAtMouseEvent(event);
}

// src/ui/StagePanel.ts
var StagePanel = class {
  /**
   * `assetManager` opens Atlas's asset manager of the map the panel stands in; without it, the host's
   * (the map last used).
   */
  constructor(app, host, assetManager) {
    this.app = app;
    this.host = host;
    this.assetManager = assetManager;
    const { store } = host;
    this.shake = new Hold(
      () => store.pulse({ kind: "shake", hold: "start" }),
      () => store.pulse({ kind: "shake", hold: "end" }),
      () => store.pulse({ kind: "shake" })
    );
  }
  app;
  host;
  assetManager;
  el = null;
  stops = [];
  queued = false;
  /** A drag in the small stage goes on: it is drawn anew once it ends. */
  dragging = false;
  shake;
  /** Amounts typed in the fight section, kept while the panel redraws. */
  amounts = /* @__PURE__ */ new Map();
  /** The combatants whose health is being typed anew. */
  editing = /* @__PURE__ */ new Set();
  mount(el) {
    this.el = el;
    el.addClass("aps-panel");
    this.stops.push(
      this.host.store.subscribe(() => this.schedule()),
      this.host.scenes.subscribe(() => this.schedule()),
      this.host.onPlayerWindowChange(() => this.schedule()),
      this.host.onLookChange(() => this.schedule()),
      this.host.onCombatChange(() => this.schedule())
    );
    const over = (event) => event.preventDefault();
    const drop = (event) => {
      if (event.defaultPrevented) return;
      event.preventDefault();
      const file = imageFromDrop(this.app, event.dataTransfer);
      if (file) this.host.addImage(file.path);
    };
    el.addEventListener("dragover", over);
    el.addEventListener("drop", drop);
    this.stops.push(() => {
      el.removeEventListener("dragover", over);
      el.removeEventListener("drop", drop);
    });
    this.draw();
  }
  destroy() {
    this.shake.release();
    this.stops.forEach((stop) => stop());
    this.stops = [];
    if (this.el) clearTips(this.el.ownerDocument);
    this.el?.empty();
    this.el = null;
  }
  /** Several changes in one frame (a turn moves the spotlight and the health together) draw the panel once. */
  schedule() {
    if (this.queued || !this.el) return;
    this.queued = true;
    (this.el.ownerDocument.defaultView ?? window).requestAnimationFrame(() => {
      this.queued = false;
      this.draw();
    });
  }
  draw() {
    const el = this.el;
    if (!el || this.dragging) return;
    clearTips(el.ownerDocument);
    const scroller = el.closest(".aps-scroll") ?? el;
    const scroll = scroller.scrollTop;
    const focusKey = el.ownerDocument.activeElement?.getAttribute("data-focus-key");
    el.empty();
    const state = this.host.store.get();
    const host = this.host;
    drawToolbar(el, state, {
      app: this.app,
      store: host.store,
      look: host.look(),
      shake: this.shake,
      assetManager: () => this.assetManager ? this.assetManager() : host.toggleAssetManager(),
      addImage: (path) => host.addImage(path),
      bringProtagonists: () => host.bringProtagonists(),
      saveScene: () => host.saveScene()
    });
    if (state.portraits.length === 0) el.createDiv({ cls: "aps-empty", text: t("view.empty") });
    else {
      drawPreview(el, state, {
        app: this.app,
        store: host.store,
        look: host.look(),
        aspect: host.playerAspect(),
        hold: (on) => {
          this.dragging = on;
          if (!on) this.schedule();
        }
      });
    }
    const status = el.createDiv({ cls: "aps-status" });
    const showing = host.playerWindowShowing();
    status.toggleClass("is-live", showing && state.visible);
    status.setText(!showing ? t("view.playerWindow.closed") : state.visible ? t("view.playerWindow.open") : t("view.playerWindow.hidden"));
    const fighting = host.combatants().length > 0;
    if (fighting) this.drawFight(el, state);
    this.drawPlaces(el, state);
    const grid = el.createDiv({ cls: "aps-slots" });
    grid.toggleClass("has-spotlight", state.portraits.some((p) => p.spotlight));
    grid.toggleClass("is-hidden", !state.visible);
    const ctx = {
      app: this.app,
      store: host.store,
      addImage: (path, slot) => host.addImage(path, slot),
      chooseOriginal: (portrait) => host.chooseOriginal(portrait),
      mapConditions: () => host.mapConditions(),
      setCondition: (tokenId, conditionId, on) => host.setCondition(tokenId, conditionId, on),
      setConditionValue: (tokenId, conditionId, value) => host.setConditionValue(tokenId, conditionId, value),
      linkNote: (portrait) => host.linkNote(portrait),
      unlinkNote: (portrait) => host.unlinkNote(portrait),
      openNote: (path) => host.openNote(path)
    };
    for (let slot = 0; slot < state.places; slot++) drawSlot(grid, slot, state.portraits.find((p) => p.slot === slot), ctx);
    if (!fighting) this.drawFight(el, state);
    drawScenes(el, {
      app: this.app,
      scenes: host.scenes,
      saveScene: () => host.saveScene(),
      loadScene: (scene) => host.loadScene(scene),
      updateScene: (scene) => host.updateScene(scene)
    });
    scroller.scrollTop = scroll;
    if (focusKey) el.querySelector(`[data-focus-key="${CSS.escape(focusKey)}"]`)?.focus();
  }
  /** The title over the cards, with room for more of them. */
  drawPlaces(el, state) {
    const { store } = this.host;
    const title = el.createDiv({ cls: "aps-section-title aps-places" });
    title.createSpan({ text: t("places.title") });
    title.createSpan({ cls: "aps-muted", text: `${state.portraits.length}/${state.places}` });
    const tools = title.createDiv({ cls: "aps-places-tools" });
    iconButton(tools, "minus", t("places.fewer"), () => store.shrink()).toggleClass("is-disabled", !canShrink(state));
    iconButton(tools, "plus", t("places.more", { max: MAX_PLACES }), () => store.grow()).toggleClass("is-disabled", state.places >= MAX_PLACES);
  }
  drawFight(el, state) {
    const host = this.host;
    drawCombat(el, {
      combatants: () => host.combatants(),
      changeHp: (key, delta) => host.changeHp(key, delta),
      setHealth: (key, current, max) => host.setHealth(key, current, max),
      turnPortrait: state.effects.turnPortrait,
      setTurnPortrait: (on) => {
        host.store.setEffect("turnPortrait", on);
        if (on && !host.narrativeOn() && host.combatants().length > 0) host.setNarrative(true);
      },
      narrativeOn: () => host.narrativeOn(),
      setNarrative: (on) => host.setNarrative(on),
      amounts: this.amounts,
      editing: this.editing,
      redraw: () => this.schedule()
    });
  }
};

// src/atlas/atlasView.ts
var ATLAS_VIEW_TYPE = "atlas-vtt";

// src/atlas/AtlasToolbar.ts
var TOOLBAR_END = ".atlas-main-toolbar > .atlas-toolbar-end";
var ITEM_CLASS = "aps-toolbar-item";
var POLL_MS = 1500;
var GAP = 8;
var AtlasToolbar = class {
  constructor(app, host) {
    this.app = app;
    this.host = host;
  }
  app;
  host;
  watched = /* @__PURE__ */ new Map();
  /** Brings the buttons in line with the map views open now. */
  sync() {
    const views = new Map(this.app.workspace.getLeavesOfType(ATLAS_VIEW_TYPE).map((leaf) => [leaf.view.containerEl, leaf.view]));
    for (const [root, entry] of [...this.watched]) if (!views.has(root) || !root.isConnected) this.release(entry);
    for (const [root, view] of views) {
      if (!root.isConnected) continue;
      const entry = this.watched.get(root) ?? this.watch(root, view);
      this.ensure(entry);
    }
  }
  /** Opens or closes the panel of the map view last used (or the first open one); false when no map is open. */
  toggleActive() {
    this.sync();
    const recent = this.app.workspace.getMostRecentLeaf();
    const leaf = recent?.view.getViewType() === ATLAS_VIEW_TYPE ? recent : this.app.workspace.getLeavesOfType(ATLAS_VIEW_TYPE)[0];
    const entry = leaf ? this.watched.get(leaf.view.containerEl) : void 0;
    if (!entry?.item?.isConnected) return false;
    this.toggle(entry);
    return true;
  }
  stop() {
    for (const entry of [...this.watched.values()]) this.release(entry);
  }
  /** Opens or closes Atlas's asset manager of the map last used (or the first open one); false when there is none. */
  toggleAssetManagerOfActive() {
    this.sync();
    const recent = this.app.workspace.getMostRecentLeaf();
    const leaf = recent?.view.getViewType() === ATLAS_VIEW_TYPE ? recent : this.app.workspace.getLeavesOfType(ATLAS_VIEW_TYPE)[0];
    return leaf ? toggleAssetManager(leaf.view) : false;
  }
  watch(root, view) {
    const win = root.ownerDocument.defaultView ?? window;
    let queued = false;
    const again = () => {
      if (queued) return;
      queued = true;
      queueMicrotask(() => {
        queued = false;
        const entry2 = this.watched.get(root);
        if (entry2 && !entry2.item?.isConnected && root.isConnected) this.ensure(entry2);
      });
    };
    const observer = new win.MutationObserver(again);
    observer.observe(root, { childList: true, subtree: true });
    const entry = { root, view, observer, poll: win.setInterval(again, POLL_MS), item: null, panel: null };
    this.watched.set(root, entry);
    return entry;
  }
  release(entry) {
    entry.observer.disconnect();
    (entry.root.ownerDocument.defaultView ?? window).clearInterval(entry.poll);
    this.close(entry);
    entry.item?.remove();
    this.watched.delete(entry.root);
  }
  ensure(entry) {
    const end = entry.root.querySelector(TOOLBAR_END);
    if (!end || entry.item?.isConnected) return;
    entry.item = this.makeItem(entry, end);
    end.addClass("aps-toolbar-end");
    this.markOpen(entry);
  }
  /** The button, first in the toolbar's end group. */
  makeItem(entry, end) {
    const item = end.createDiv({ cls: `atlas-toolbar-item ${ITEM_CLASS}`, prepend: true });
    const tool = item.createDiv({ cls: "atlas-toolbar-item__content" }).createDiv({ cls: "atlas-tool-button" });
    const button2 = tool.createSpan({ cls: "aps-toolbar-holder" }).createEl("button", {
      cls: "btn btn--toolbar btn--icon",
      attr: { type: "button", "aria-label": t("toolbar.button") }
    });
    (0, import_obsidian10.setIcon)(button2, "drama");
    item.createSpan({ cls: "aps-toolbar-tip", text: t("toolbar.button") });
    button2.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      this.toggle(entry);
    });
    return item;
  }
  toggle(entry) {
    if (entry.panel) this.close(entry);
    else this.open(entry);
  }
  open(entry) {
    const doc = entry.root.ownerDocument;
    if ((doc.defaultView ?? window).getComputedStyle(entry.root).position === "static") entry.root.addClass("aps-relative");
    const el = entry.root.createDiv({ cls: "aps-atlas-panel" });
    for (const type of ["pointerdown", "mousedown", "wheel", "contextmenu", "keydown", "dblclick"]) {
      el.addEventListener(type, (event) => event.stopPropagation());
    }
    const header = el.createDiv({ cls: "aps-atlas-panel-header" });
    header.createSpan({ text: t("view.title") });
    const help = header.createEl("button", { cls: "clickable-icon aps-icon aps-help", attr: { "aria-label": t("tour.help") } });
    (0, import_obsidian10.setIcon)(help, "help-circle");
    help.addEventListener("click", () => this.host.showTutorial());
    const close = header.createEl("button", { cls: "clickable-icon aps-icon", attr: { "aria-label": t("common.close") } });
    (0, import_obsidian10.setIcon)(close, "x");
    close.addEventListener("click", () => this.close(entry));
    el.addEventListener("keydown", (event) => {
      if (event.key === "Escape") this.close(entry);
    });
    const scroll = el.createDiv({ cls: "aps-scroll aps-atlas-panel-body" });
    const stage = new StagePanel(this.app, this.host, () => toggleAssetManager(entry.view));
    stage.mount(scroll.createDiv());
    const resize = new (doc.defaultView ?? window).ResizeObserver(() => this.place(entry));
    resize.observe(entry.root);
    entry.panel = { el, stage, resize };
    this.place(entry);
    this.markOpen(entry);
  }
  close(entry) {
    if (!entry.panel) return;
    entry.panel.resize.disconnect();
    entry.panel.stage.destroy();
    entry.panel.el.remove();
    entry.panel = null;
    this.markOpen(entry);
  }
  markOpen(entry) {
    entry.item?.querySelector("button")?.toggleClass("is-active", entry.panel !== null);
  }
  /** Above the toolbar, its right edge under the button's, inside the view. */
  place(entry) {
    const panel = entry.panel?.el;
    if (!panel) return;
    const view = entry.root.getBoundingClientRect();
    const anchor = (entry.item?.isConnected ? entry.item : entry.root.querySelector(".atlas-main-toolbar"))?.getBoundingClientRect();
    const top = anchor ? anchor.top : view.bottom - 64;
    const right = anchor ? Math.max(GAP, view.right - anchor.right) : GAP;
    panel.style.right = `${right}px`;
    panel.style.bottom = `${Math.max(GAP, view.bottom - top + GAP)}px`;
    panel.style.maxHeight = `${Math.max(160, top - view.top - 2 * GAP)}px`;
    panel.style.width = `${Math.min(440, view.width - 2 * GAP)}px`;
  }
};
function toggleAssetManager(view) {
  const state = view.atlasStore?.getState();
  if (!state?.openAssetManager || !state.closeAssetManager) return false;
  if (state.isAssetManagerOpen) state.closeAssetManager();
  else state.openAssetManager("tokens");
  return true;
}

// src/atlas/atlasAssets.ts
var import_obsidian11 = require("obsidian");
var COLLECTIONS_PREFIX = "atlas-vtt/collections/";
var HIDDEN_INDEX = "atlas-vtt/.atlas-data/assets-metadata.json";
var LEGACY_INDEX = "atlas-vtt/assets-metadata.json";
var TOKEN_RECORD = /^atlas-vtt\/collections\/([^/]+)\/tokens\/.+\.json$/;
function recordOf(json) {
  if (typeof json !== "object" || json === null) return null;
  const record = json.atlasRecord;
  return typeof record === "object" && record !== null ? record : json;
}
function tagMapOf(json) {
  const names = /* @__PURE__ */ new Map();
  const tags = typeof json === "object" && json !== null ? json.tags : null;
  if (typeof tags !== "object" || tags === null) return names;
  for (const tag of Object.values(tags)) {
    const t2 = tag;
    if (typeof t2?.id === "string" && typeof t2.name === "string") names.set(t2.id, t2.name);
  }
  return names;
}
var sameTag = (a, b) => a.trim().replace(/^#/, "").toLowerCase() === b.trim().replace(/^#/, "").toLowerCase();
var AtlasAssetResolver = class {
  constructor(app) {
    this.app = app;
  }
  app;
  cache = /* @__PURE__ */ new Map();
  /** Whether the whole library was read since the last `forget`. */
  scanned = false;
  /** Grows with every `forget`: a reading one overtook does not count as whole. */
  changes = 0;
  /** The library tokens that link each note, as the last whole reading found them. */
  byNote = /* @__PURE__ */ new Map();
  /** A reading of the whole library under way, started by `tokensOfNote`. */
  reading = false;
  readListeners = /* @__PURE__ */ new Set();
  /** The last answer for `assetId`, without reading anything. */
  cached(assetId) {
    return this.cache.get(assetId);
  }
  /** Atlas changed its library: answers read before may be stale. */
  forget() {
    this.cache.clear();
    this.scanned = false;
    this.changes += 1;
  }
  /** The picture of the Atlas token with `assetId` (its card's `data-asset-id`), or null. */
  async resolve(assetId) {
    for (const file of this.recordFiles().filter((f) => f.basename === assetId)) {
      const record = recordOf(await this.readJson(file.path));
      const image = record?.id === assetId ? this.imageOf(record, assetId, await this.tagNamesOf(this.collectionOf(file.path))) : null;
      if (image) {
        this.cache.set(assetId, image);
        return image;
      }
    }
    if (!this.scanned) await this.scan();
    return this.cache.get(assetId) ?? null;
  }
  /** Calls `listener` when a reading of the library `tokensOfNote` started has ended. */
  onRead(listener) {
    this.readListeners.add(listener);
    return () => this.readListeners.delete(listener);
  }
  /**
   * The ids of the library tokens that link the note at `path`, as last read. The first question, and the
   * first after the library changed, reads it in the background; `onRead` tells when to ask again.
   */
  tokensOfNote(path) {
    if (!this.scanned && !this.reading) {
      this.reading = true;
      void this.scan().finally(() => {
        this.reading = false;
        for (const listener of this.readListeners) listener();
      });
    }
    return this.byNote.get(path) ?? [];
  }
  /** Every token whose tags include `tag`, by name, read afresh. */
  async tagged(tag) {
    await this.scan();
    const found = /* @__PURE__ */ new Map();
    for (const image of this.cache.values()) if (image.tags.some((t2) => sameTag(t2, tag))) found.set(image.path, image);
    return [...found.values()].sort((a, b) => a.name.localeCompare(b.name));
  }
  recordFiles() {
    return this.app.vault.getFiles().filter((file) => file.path.startsWith(COLLECTIONS_PREFIX) && TOKEN_RECORD.test(file.path));
  }
  collectionOf(path) {
    return TOKEN_RECORD.exec(path)?.[1] ?? null;
  }
  async scan() {
    const changes = this.changes;
    this.cache.clear();
    const tagNames = /* @__PURE__ */ new Map();
    for (const file of this.recordFiles()) {
      const record = recordOf(await this.readJson(file.path));
      if (typeof record?.id !== "string") continue;
      const collection = this.collectionOf(file.path);
      const image = this.imageOf(record, record.id, await this.tagNamesOf(collection, tagNames));
      if (image) this.cache.set(record.id, image);
    }
    for (const path of [HIDDEN_INDEX, LEGACY_INDEX]) {
      const index = await this.app.vault.adapter.exists(path) ? await this.readJson(path) : null;
      const assets = typeof index === "object" && index !== null ? index.assets : null;
      if (typeof assets !== "object" || assets === null) continue;
      const collections = index.collections ?? {};
      for (const [id, value] of Object.entries(assets)) {
        const record = recordOf(value);
        if (this.cache.has(id) || !record || record.type !== void 0 && record.type !== "token") continue;
        const collection = typeof record.collection === "string" ? record.collection : null;
        const image = this.imageOf(record, id, collection ? tagMapOf(collections[collection]) : /* @__PURE__ */ new Map());
        if (image) this.cache.set(id, image);
      }
    }
    if (changes !== this.changes) return;
    this.scanned = true;
    this.byNote = /* @__PURE__ */ new Map();
    for (const { id, notePath } of this.cache.values()) if (notePath) this.byNote.set(notePath, [...this.byNote.get(notePath) ?? [], id]);
  }
  async tagNamesOf(collection, memo = /* @__PURE__ */ new Map()) {
    if (!collection) return /* @__PURE__ */ new Map();
    let names = memo.get(collection);
    if (!names) {
      names = tagMapOf(await this.readJson(`${COLLECTIONS_PREFIX}${collection}/collection.json`));
      memo.set(collection, names);
    }
    return names;
  }
  imageOf(record, id, tagNames) {
    if (typeof record.imagePath !== "string") return null;
    const file = this.app.vault.getAbstractFileByPath((0, import_obsidian11.normalizePath)(record.imagePath));
    if (!(file instanceof import_obsidian11.TFile) || !isImageFile(file)) return null;
    const tags = Array.isArray(record.tags) ? record.tags.filter((t2) => typeof t2 === "string").map((t2) => tagNames.get(t2) ?? t2) : [];
    const note = [record.notePath, record.statblockPath].find((v) => typeof v === "string" && v.endsWith(".md")) ?? null;
    return { id, path: file.path, name: typeof record.name === "string" && record.name !== "" ? record.name : file.basename, tags, notePath: note };
  }
  async readJson(path) {
    try {
      return JSON.parse(await this.app.vault.adapter.read(path));
    } catch {
      return null;
    }
  }
};

// src/stage/conditionIcons.ts
var CONDITION_ICON_VIEW_BOX = "0 0 512 512";
var CONDITION_ICON_PATHS = {
  "heart": "M480.25 156.355c0 161.24-224.25 324.43-224.25 324.43S31.75 317.595 31.75 156.355c0-91.41 70.63-125.13 107.77-125.13 77.65 0 116.48 65.72 116.48 65.72s38.83-65.73 116.48-65.73c37.14.01 107.77 33.72 107.77 125.14z",
  "heartbeat": "M366.688 30.027c-1.01-.01-2.022-.01-3.034.004h.002c-41.495.563-83.634 22.155-110.844 69.282-41.912-117.77-236.49-76.29-232 64.5.64 20.068 5.132 38.987 12.454 56.917h76.45l21.22-74.126 26.375 90.134 18.46-64.312 17.238 48.303H328.1l21.222-74.126 26.375 90.13 18.46-64.308 17.238 48.303h72.517c7.097-18.183 10.927-37.136 10.307-56.917-2.61-83.04-63.874-133.082-127.533-133.786zM131.125 211.34l-7.842 27.39h-81.58c54.51 103.006 197.737 172.59 216.172 241.395 16.782-62.62 165.07-139.482 217.855-241.396h-77.023l-2.69-7.542-20.154 70.208-26.353-90.054-7.84 27.387H180.32l-2.69-7.54-20.15 70.206-26.355-90.056z",
  "health-potion": "M192 17.65l16 34h96l16-34zm-9 53v51.95h32v22.2c-19.3-9-42.6-8.2-55-8.2-50.5 0-82.1 21.9-99.5 48-17.4 26.1-21.5 55.5-21.5 73 0 52.5 38.6 94.4 83.3 131C167 425.1 219 457.3 249.6 488l6.4 6.3 6.4-6.3c30.6-30.7 82.6-62.9 127.3-99.4 44.7-36.6 83.3-78.5 83.3-131 0-17.5-4.1-46.9-21.5-73s-49-48-99.5-48c-12.4 0-35.7-.8-55 8.2v-22.2h32V70.65zm18 18h110v15.95H201zm32 33.95h46v60.7l15.4-15.3c11.7-11.8 41.6-13.4 57.6-13.4 45.5 0 69.9 18.1 84.5 40 14.6 21.9 18.5 48.5 18.5 63 0 43.5-33.4 81.7-76.7 117-40.7 33.4-89 63.5-122.3 94.7-33.3-31.2-81.6-61.3-122.3-94.7-43.3-35.3-76.7-73.5-76.7-117 0-14.5 3.9-41.1 18.5-63s39-40 84.5-40c16 0 45.9 1.6 57.6 13.4l15.4 15.3zm-41 71c-64 0-80 48-80 80 0 64 80 96 144 144 64-48 144-80 144-144 0-32-16-80-80-80-32 0-48 0-64 48-16-48-32-48-64-48zm125.7 14.6c3.6-.1 5.9.3 5.8.6-16.5 7.3-33.9 24.4-44.6 41.7 0 0-3.2-17.7 9.9-31.9 7.4-8.1 21.1-10.3 28.9-10.4zM192 209.6c-24 21.5-41.3 58.2-47.2 90.4 0 0-19.5-23.7-7.7-53.4 9.8-24.5 50.1-36.5 54.9-37z",
  "skull": "M255.997 16.004c-120 0-239.997 60-239.997 149.998C16 226.002 61 256 61 316c0 45-15 45-15 75 0 14.998 48.01 32.002 89.998 44.998v60h239.997v-60s90.567-27.957 90-45c-.933-27.947-15-30-15-74.998 0-30 45.642-91.42 44.998-149.998 0-90-119.998-149.998-239.996-149.998zm-90 179.997c33.137 0 60 26.864 60 60 0 33.136-26.863 60-60 60C132.863 316 106 289.136 106 256c0-33.136 26.862-60 59.998-60zm179.998 0c33.136 0 60 26.864 60 60 0 33.136-26.864 60-60 60-33.136 0-60-26.864-60-60 0-33.136 26.864-60 60-60zm-89.998 105c15 0 45 60 45 75 0 29.998 0 29.998-15 29.998h-60c-15 0-15 0-15-30 0-15 30-74.998 45-74.998z",
  "terror": "M250.594 20.906c-45.425.318-89.65 20.975-112.78 61.282-22.594 39.374-34.23 82.722-31.314 115.406 1.458 16.34 6.393 29.793 14.72 39.5 8.325 9.706 20.104 16.173 37.53 18.03l11 1.19-3 10.655c-2.337 8.272-3.75 16.256-3.75 24.905 0 27.038 4.292 79.342 18.5 123.563 7.104 22.11 16.715 42.157 28.78 56.093 12.068 13.938 25.855 21.845 43.814 21.845 17.96 0 31.777-7.907 43.844-21.844 12.066-13.935 21.677-33.982 28.78-56.092 14.21-44.22 18.5-96.525 18.5-123.563 0-8.65-1.41-16.635-3.75-24.906l-2.968-10.533 10.875-1.28c17.146-2.04 29.05-8.367 37.47-17.72 8.417-9.352 13.49-22.17 15-38 3.02-31.66-8.958-74.675-34.814-117.03-25.5-41.774-70.927-61.8-116.374-61.5h-.062zM173.406 145.47c24.447 0 44.063 19.58 44.063 44.03 0 24.446-19.617 44.063-44.064 44.063-24.446 0-44.03-19.617-44.03-44.063s19.584-44.03 44.03-44.03zm161.438 0c24.447 0 44.062 19.58 44.062 44.03 0 24.446-19.616 44.063-44.062 44.063-24.447 0-44.03-19.617-44.03-44.063-.002-24.446 19.583-44.03 44.03-44.03zm-162.47 35.093c-6.623 0-11.78 5.188-11.78 11.812s5.157 11.78 11.78 11.78c6.625 0 11.814-5.156 11.814-11.78 0-6.627-5.188-11.813-11.813-11.813zm164.22 0c-6.624 0-11.78 5.188-11.78 11.812-.002 6.624 5.156 11.78 11.78 11.78s11.812-5.156 11.812-11.78c0-6.627-5.187-11.813-11.812-11.813zm-81.406 51.906c38.762 0 68.875 36.01 68.875 78.593 0 19.938-2.457 56.192-11.532 88.687-4.536 16.247-10.655 31.58-19.686 43.563-9.03 11.98-21.96 20.812-37.656 20.812-15.696 0-28.626-8.83-37.657-20.813-9.03-11.98-15.15-27.315-19.686-43.562-9.075-32.495-11.563-68.75-11.563-88.688 0-42.584 30.145-78.593 68.907-78.593zm0 18.686c-17.93 0-34.16 11.453-43.063 29.063h86.094c-8.895-17.61-25.103-29.064-43.033-29.064zm-27.282 173.938c1.45 2.532 2.956 4.878 4.53 6.97 6.78 8.99 13.692 13.373 22.75 13.373 9.06 0 15.943-4.383 22.72-13.375 1.576-2.09 3.08-4.436 4.53-6.968h-54.53z",
  "brain": "M241.063 54.406c-2.31.008-4.61.032-6.907.094-1.805.05-3.61.106-5.406.188-8.814 1.567-12.884 5.426-15.094 9.843-2.435 4.87-2.34 11.423.375 17.25 2.717 5.83 7.7 10.596 14.657 12.376 6.958 1.78 16.536.86 29.125-7.187l10.063 15.75c-15.818 10.11-31.124 12.777-43.813 9.53-12.688-3.247-22.103-12.123-26.968-22.563-4.584-9.836-5.426-21.376-1.03-31.624-42.917 6.94-81.777 23.398-111.626 46.562-9.81 10.688-10.77 23.11-6.47 31.594 4.83 9.526 16.21 16.48 38.97 9.28l5.656 17.813c-28.58 9.04-52.137-.588-61.28-18.625-2.23-4.397-3.592-9.156-4.127-14.063-4.814 5.712-9.16 11.658-13 17.844l.126.06c-8.614 19.616-8.81 33.203-5.376 42.032 3.436 8.83 10.635 14.44 21.72 17.532 22.168 6.18 58.065-1.277 83.343-20.156 10.82-8.08 21.077-27.677 21.97-42.875.445-7.6-1.165-13.604-4.345-17.438-3.18-3.834-8.272-6.703-18.813-6.594l-.187-18.686c14.487-.15 26.25 4.754 33.375 13.344 7.124 8.59 9.26 19.652 8.625 30.468-1.27 21.633-12.595 44.172-29.438 56.75-29.876 22.314-69.336 31.606-99.53 23.188-13.988-3.9-26.37-12.386-32.75-25.53-9.546 45.446 4.323 87.66 30.718 116.874 3.45 3.82 7.122 7.43 10.97 10.78-2.754-7.887-4.016-16.1-3.72-24.093.53-14.325 6.082-28.346 17.22-38.03 9.134-7.946 21.752-12.53 36.843-12.5 1.006 0 2.034.018 3.062.06 2.35.1 4.763.304 7.22.626l-2.44 18.532c-15.588-2.048-25.705 1.522-32.436 7.375-6.73 5.854-10.443 14.614-10.813 24.625-.74 20.024 12.07 43.406 39.69 50.188l-.032.188c27.192 5.19 57.536.372 88-18.22.018-.012.043-.017.062-.03 6.34-4.45 9.755-8.808 11.438-12.563 1.985-4.432 1.943-8.292.53-12.438-2.824-8.29-12.94-16.812-22.218-19.187-15.002-3.84-24.532 1.436-29 7.72-4.468 6.28-4.74 12.45 2.156 17.81l-11.47 14.75c-14.187-11.033-15.092-30.487-5.905-43.405 6.892-9.688 18.985-16.326 33.564-16.75.607-.018 1.228-.036 1.844-.03 4.306.03 8.79.622 13.437 1.81 15.505 3.97 29.84 15.277 35.28 31.25 1.416 4.155 2.09 8.69 1.876 13.314 16.71-8.538 34.332-16.12 52.282-21.814 30.156-13.78 43.23-37.938 42.72-58.28-.515-20.493-13.187-37.74-42.376-40.626l1.844-18.594c36.666 3.626 58.462 29.848 59.188 58.75.422 16.84-5.754 34.363-18.188 49.28 16.072-1.8 32.044-1.495 47.53 1.627-3.152-6.472-4.68-13.478-4.467-20.438.677-22.036 19.42-42.593 48.875-42.906 1.963-.022 3.974.053 6.03.218l-1.5 18.625c-24.927-1.998-34.3 11.086-34.718 24.656-.412 13.42 8.545 28.442 34.22 30.436 28.3.25 48.588-15.098 58.53-37.906 13.31-30.536 6.997-76.317-34.844-118.188-.792-.793-1.578-1.593-2.375-2.375-.444 3.792-1.424 7.443-2.842 10.844-7.25 17.39-24.233 29.128-41.875 32.407-24.335 4.522-44.29-5.347-53.5-20.406-9.21-15.057-6.792-36.35 9.78-47.56l10.47 15.5c-8.913 6.028-9.28 14.19-4.313 22.31 4.967 8.122 16.17 15.156 34.156 11.814 11.306-2.102 23.896-11.33 28.03-21.25 2.07-4.96 2.47-9.862.408-15.47-1.675-4.555-5.187-9.764-11.72-15.25l-.187-.155c-27.316-20.587-56.338-35.393-85.75-45.157.018.032.045.06.063.093 6.684 12.22 7.18 26.082 3.063 38.344-8.233 24.525-34.07 43.848-66.032 42.78-6.948-.23-13.56 3.12-19.186 9.657-5.627 6.537-9.735 16.113-10.688 26.313-1.905 20.4 6.923 42.886 41.344 54L277 258.28c-41.083-13.264-56.83-45.546-54.22-73.5 1.307-13.975 6.706-26.962 15.157-36.78 8.452-9.818 20.475-16.603 33.97-16.156 24.04.802 42.323-14.084 47.687-30.063 2.682-7.988 2.335-15.937-1.75-23.405-3.968-7.252-11.83-14.423-25.906-19.656-17.114-2.967-34.16-4.367-50.875-4.314zM342.28 306.344c-41.915 3.41-87.366 23.4-125.28 46.562-55.98 34.198-114.89 26.733-156.688-4.28 16.444 58.844 74.712 70.788 135.5 55.905 6.083-2.285 12.06-6.538 17.157-12.03 7.057-7.607 12.17-17.47 13.78-25.625l18.344 3.625c-2.445 12.383-9.078 24.666-18.406 34.72-8.95 9.645-20.61 17.35-34.094 19.374-6.766 15.07-12.334 29.68-14.594 39.906-3.55 16.06 14.206 22.225 22.156 6.03 19.022-38.743 45.87-73.23 79.406-102.967 26.064-17.153 48.406-38.303 62.72-61.22z",
  "strength": "M165.906 18.688C15.593 59.28-42.187 198.55 92.72 245.375h-1.095c.635.086 1.274.186 1.906.28 8.985 3.077 18.83 5.733 29.532 7.94C173.36 273.35 209.74 321.22 212.69 368c-33.514 23.096-59.47 62.844-59.47 62.844L179.5 469.53 138.28 493h81.97c-40.425-40.435-11.76-85.906 36.125-85.906 48.54 0 73.945 48.112 36.156 85.906h81.126l-40.375-23.47 26.283-38.686s-26.376-40.4-60.282-63.406c3.204-46.602 39.5-94.167 89.595-113.844 10.706-2.207 20.546-4.86 29.53-7.938.633-.095 1.273-.195 1.908-.28h-1.125c134.927-46.82 77.163-186.094-73.157-226.69-40.722 39.37 6.54 101.683 43.626 56.877 36.9 69.08 8.603 127.587-72.28 83.406-11.88 24.492-34.213 41.374-60.688 41.374-26.703 0-49.168-17.167-60.97-42-81.774 45.38-110.512-13.372-73.437-82.78 37.09 44.805 84.35-17.508 43.626-56.876zm90.79 35.92c-27.388 0-51.33 27.556-51.33 63.61 0 36.056 23.942 62.995 51.33 62.995 27.387 0 51.327-26.94 51.327-62.994 0-36.058-23.94-63.61-51.328-63.61z",
  "crossed-swords": "M19.75 14.438c59.538 112.29 142.51 202.35 232.28 292.718l3.626 3.75.063-.062c21.827 21.93 44.04 43.923 66.405 66.25-18.856 14.813-38.974 28.2-59.938 40.312l28.532 28.53 68.717-68.717c42.337 27.636 76.286 63.646 104.094 105.81l28.064-28.06c-42.47-27.493-79.74-60.206-106.03-103.876l68.936-68.938-28.53-28.53c-11.115 21.853-24.413 42.015-39.47 60.593-43.852-43.8-86.462-85.842-130.125-125.47-.224-.203-.432-.422-.656-.625C183.624 122.75 108.515 63.91 19.75 14.437zm471.875 0c-83.038 46.28-154.122 100.78-221.97 161.156l22.814 21.562 56.81-56.812 13.22 13.187-56.438 56.44 24.594 23.186c61.802-66.92 117.6-136.92 160.97-218.72zm-329.53 125.906l200.56 200.53c-4.36 4.443-8.84 8.793-13.405 13.032L148.875 153.53l13.22-13.186zm-76.69 113.28l-28.5 28.532 68.907 68.906c-26.29 43.673-63.53 76.414-106 103.907l28.063 28.06c27.807-42.164 61.758-78.174 104.094-105.81l68.718 68.717 28.53-28.53c-20.962-12.113-41.08-25.5-59.937-40.313 17.865-17.83 35.61-35.433 53.157-52.97l-24.843-25.655-55.47 55.467c-4.565-4.238-9.014-8.62-13.374-13.062l55.844-55.844-24.53-25.374c-18.28 17.856-36.602 36.06-55.158 54.594-15.068-18.587-28.38-38.758-39.5-60.625z",
  "sword": "M491.844 22.533l-83.42 14.865L196.572 249.25c3.262 4.815 5.37 10.72 5.37 16.932 0 5.863-1.71 11.35-4.643 15.996-5.065-1.606-10.448-2.477-16.027-2.477-15.724 0-29.904 6.89-39.69 17.796l-9.112-9.113 17.237-17.237c-4.515-5.772-8.907-11.645-13.19-17.6l-19.443 19.44-13.215-13.215 21.828-21.827c-4.403-6.59-8.67-13.278-12.792-20.068l-40.802 40.803 58.314 58.314c-1.613 5.075-2.49 10.47-2.49 16.063 0 7.666 1.65 14.96 4.592 21.564l-72.14 72.14-14.56-14.56L21.013 437l14.558 14.56-8.607 8.608 27.246 27.246 8.606-8.61 14.56 14.56 24.798-24.8-14.557-14.556 72.158-72.16c6.586 2.922 13.858 4.562 21.498 4.562 5.593 0 10.988-.877 16.063-2.49l58.363 58.363L296.5 401.48c-6.797-4.127-13.486-8.395-20.068-12.793l-21.83 21.83L241.39 397.3l19.442-19.44c-5.962-4.29-11.835-8.683-17.603-13.194l-17.238 17.238-9.16-9.16c10.905-9.785 17.795-23.965 17.795-39.69 0-5.346-.806-10.51-2.285-15.39 4.703-3.04 10.288-4.817 16.265-4.816 6.21 0 11.776 1.77 16.52 4.955L476.98 105.95l14.864-83.417zm-66.227 53.012l13.215 13.215-191.684 191.68-13.214-13.213L425.617 75.545zM181.273 298.39c19.257 0 34.665 15.41 34.665 34.665 0 19.256-15.408 34.666-34.665 34.666-19.256 0-34.666-15.41-34.666-34.665s15.41-34.666 34.666-34.666z",
  "shield": "M256 16c25 24 100 72 150 72v96c0 96-75 240-150 312-75-72-150-216-150-312V88c50 0 125-48 150-72z",
  "guard": "M48.906 19.656v10.782c0 103.173 10.53 206.07 41.313 289.53 30.78 83.463 82.763 148.094 164.53 170.563l2.188.626 2.25-.5c89.686-19.12 142.322-84.028 171.187-168.344 28.865-84.315 35.406-188.656 35.406-291.875v-10.78l-10.655 1.53C323.26 39.954 191.452 40 59.595 21.188l-10.69-1.53zM67.75 41.03c63.242 8.536 126.495 12.792 189.75 12.782v184.532h174.78c-4.905 27.572-11.31 53.747-19.592 77.937-27.348 79.884-73.757 137.33-155.157 155.564-.008-.003-.02.003-.03 0v-233.5H86.53c-12.87-60.99-18.277-128.81-18.78-197.313z",
  "magic": "M247.79 18.734C137.967 17.596 19.874 96.94 19.73 244.53l21.403-51.395c-9.485 72.28-7.75 147.236 38.79 202.502L38.2 377.355c39.24 69.774 126.333 90.976 200.855 92.51C124.11 429.9 67.87 342.277 63.912 246.492c-6.722-211.78 260.658-217.694 340.78-75.77-3.417-19.492-8.623-38.426-15.618-56.11 77.406 89.155 59.293 214.875-21.29 253.036-24.25 3.95-48.93 12.06-60.954 19-58.548 33.802-6.27 126.536 53.225 92.188 9.44-5.45 23.404-17.303 36.494-31.352 64.36-59.52 98.1-118.24 93.108-188.94-6.52 29.1-19.175 57.904-35.623 84.683 63.158-146.822 7.956-263.89-144.838-301.354 12.097 5.835 23.503 13.63 33.873 23.36-57.415-23.752-131.123-22.62-186.884 3.505 28.066-26.2 64.776-43.73 102.2-49.642-3.52-.205-7.054-.325-10.597-.362zm-19.74 160.202l-19.843 100.566c-2.958 3.81-5.64 6.852-9.033 9.94l-25.688-49.096-22.705 11.93 31.37 60.945c4.48 11.474 10.02 20.68 15.162 28.524 28.063 42.803 64.547 35.252 95.303 9.555l87.28-48.452-12.71-22.498-66.136 36.94c-1.517-3.154-3.266-6.552-5.056-9.51l67.818-64.96-17.54-18.695-66.47 63.762c-2.356-2.318-4.238-4.527-6.765-6.54l45.084-78.085-22.733-13.127-45.864 78.297c-3.79-1.31-7.72-2.2-11.595-2.745l15.656-81.896-25.533-4.854z",
  "spellbook": "M319.61 20.654c13.145 33.114 13.144 33.115-5.46 63.5 33.114-13.145 33.116-13.146 63.5 5.457-13.145-33.114-13.146-33.113 5.457-63.498-33.114 13.146-33.113 13.145-63.498-5.459zM113.024 38.021c-11.808 21.04-11.808 21.04-35.724 24.217 21.04 11.809 21.04 11.808 24.217 35.725 11.808-21.04 11.808-21.04 35.724-24.217-21.04-11.808-21.04-11.808-24.217-35.725zm76.55 56.184c-.952 50.588-.95 50.588-41.991 80.18 50.587.95 50.588.95 80.18 41.99.95-50.588.95-50.588 41.99-80.18-50.588-.95-50.588-.95-80.18-41.99zm191.177 55.885c-.046 24.127-.048 24.125-19.377 38.564 24.127.047 24.127.046 38.566 19.375.047-24.126.046-24.125 19.375-38.564-24.126-.047-24.125-.046-38.564-19.375zm-184.086 83.88c-1.191.024-2.36.07-3.492.134-18.591 1.064-41.868 8.416-77.445 22.556L76.012 433.582c78.487-20.734 132.97-21.909 170.99-4.615V247.71c-18.076-8.813-31.79-13.399-46.707-13.737a91.166 91.166 0 0 0-3.629-.002zm122.686 11.42c-2.916-.026-5.81.011-8.514.098-12.81.417-27.638 2.215-45.84 4.522V427.145c43.565-7.825 106.85-4.2 171.244 7.566l-39.78-177.197c-35.904-8.37-56.589-11.91-77.11-12.123zm2.289 16.95c18.889.204 36.852 2.768 53.707 5.02l4.437 16.523c-23.78-3.75-65.966-4.906-92.467-.98l-.636-17.805c11.959-2.154 23.625-2.88 34.959-2.758zm-250.483 4.658l-10.617 46.004h24.094l10.326-46.004H71.158zm345.881 0l39.742 177.031 2.239 9.973 22.591-.152-40.855-186.852h-23.717zm-78.857 57.82c16.993.026 33.67.791 49.146 2.223l3.524 17.174c-32.645-3.08-72.58-2.889-102.995 0l-.709-17.174c16.733-1.533 34.04-2.248 51.034-2.223zm-281.793 6.18l-6.924 30.004h24.394l6.735-30.004H56.389zm274.418 27.244c4.656.021 9.487.085 14.716.203l2.555 17.498c-19.97-.471-47.115.56-59.728 1.05l-.7-17.985c16.803-.493 29.189-.828 43.157-.766zm41.476.447c8.268.042 16.697.334 24.121.069l2.58 17.74c-8.653-.312-24.87-.83-32.064-.502l-2.807-17.234a257.25 257.25 0 0 1 8.17-.073zm-326.97 20.309l-17.985 77.928 25.035-.17 17.455-77.758H45.313zm303.164 11.848c19.608-.01 38.66.774 56.449 2.572l2.996 20.787c-34.305-4.244-85.755-7.697-119.1-3.244l-.14-17.922c20.02-1.379 40.186-2.183 59.795-2.193zm-166.606 44.05c-30.112.09-67.916 6.25-115.408 19.76l-7.22 2.053 187.759-1.27v-6.347c-16.236-9.206-37.42-14.278-65.13-14.196zm134.41 6.174c-19.63.067-37.112 1.439-51.283 4.182v10.064l177.594-1.203c-44.322-8.634-89.137-13.17-126.31-13.043zM26 475v18h460v-18H26z",
  "lightning": "M29.805 29.777L242.14 209.55H118.712l112.54 86.784H95.995l225.656 174.012-81.537-116.05 66.487.143 179.185 138.175-171.96-244.746h84.568L248.082 29.776H29.805z",
  "flame": "M245.05 15.514c34.29 48.815-23.535 320.54-90.302 136.72C106.796 325.11 38.956 332.518 38.876 252.55c-71.6 79.31 43.824 220.767 87.376 243.935h52.127c-45.92-40.016-76.784-78-82.176-135.968 47.312 9.423 71.855 20.96 81.263-62.048 60.736 86.59 100.944-49.376 137.184-107.12-1.647 40.32-3.343 93.456 22.848 129.888 8.736 12.143 33.232 16.11 54.736 15.807-9.92 16.08-44.848 69.376-17.008 89.2 27.84 19.824 33.072-.384 25.856 16.176-13.264 20.88-22.992 39.375-59.072 54.063h56.064c59.44-18.72 111.807-91.663 94.607-135.535-22.015 18.657-43.774 30.897-61.294 29.537 49.12-72.08 37.84-145.903 14.752-221.342-20.224 72.383-33.488 82.495-54.576 99.52 29.104-68.657-85.44-214.448-146.51-253.15z",
  "snowflake": "M316.28 19.063L211.19 47.25l36.625 67.78-61.25 16.44L184 54.53 80.437 82.313 52.47 186.72l77 2.186L113 250.344l-67.875-36.22L17.22 318.19l75.843 75.843 40.593-65.56 45.25 45.25-65.562 40.624 76.53 76.53 103.782-27.812-36.5-68.03 61.53-16.47 2.377 77.157 104.687-28.064 27.97-104.437-77.158-2.376L393 259.47l68.03 36.5 27.908-104.22-77-77.03-40.47 65.718-44.624-44.657 65.406-40.75-75.97-75.968zM253.19 125l11.53 21.344-22.874 69.72-54.094-49.095-.813-24.19 66.25-17.78zm64.062 16.75l48.28 48.313-13 21.125-71.81 15.062 15.467-71.375 21.063-13.125zm-176.438 47.47l23.75.686 48.938 54.656-69.563 22.282L123 255.656l17.813-66.437zm221.094 53.56l21.125 11.345-17.78 66.375-23.97-.75-48.5-53.938 69.126-23.03zm-139.25 41.5l-14.625 71.376-19.53 12.094-48.875-48.906 12.094-19.5 70.936-15.063zm40.438 11.064l54.5 48.344.72 23.53-66.533 17.844-11.124-20.75 22.438-68.968z",
  "drop": "M263.844 40.344C234.1 213.202 145.594 248.03 145.594 369.22c0 60.804 60.106 105.5 118.25 105.5 59.45 0 115.937-41.803 115.937-99.533 0-116.332-85.2-162.312-115.936-334.843zm-58.28 217.094c-27.963 75.53-5.105 154.567 54.25 179.375 15.185 6.348 31.724 7.714 47.905 6.28-116.134 49.787-185.836-79.816-102.158-185.656z",
  "potion": "M94.055 21.9L18.998 96.96l42.727 23.6-26.98 26.952L142.35 212.39c-40.443 70.148-30.72 161.07 29.2 220.958 71.605 71.606 187.737 71.587 259.356 0 71.62-71.587 71.642-187.654.037-259.22-59.915-59.878-150.896-69.57-221.084-29.177L144.95 37.415l-8.44 8.432-18.588 18.57L94.055 21.9zm47.224 45.598l62.337 103.275 8.098-5.248c44.21-28.663 99.014-34.044 147.166-16.078-1.16-.026-2.328-.04-3.503-.04-38.988 0-70.594 14.807-70.594 33.073 0 18.27 31.606 33.075 70.594 33.075 31.53 0 58.225-9.684 67.287-23.05 15.942 17.34 27.492 37.224 34.65 58.253-7.76-3.387-18.28-6.706-30.902-9.563-31.383-7.1-75.547-11.615-124.305-11.615-48.757 0-92.92 4.514-124.304 11.615-13.71 3.102-24.997 6.75-32.893 10.438 4.34-12.997 10.343-25.568 18.018-37.383l5.263-8.104-103.33-62.3 13.894-13.88 46.937 25.923 27.914-27.915-26.18-46.635 13.855-13.842zm-1.087 201.287c.482.28.982.56 1.506.84 7.89 4.22 20.41 8.487 36.103 12.037 31.383 7.1 75.547 11.615 124.304 11.615 48.758 0 92.922-4.514 124.305-11.615 15.687-3.55 28.203-7.813 36.094-12.033 1.236 5.837 2.153 11.727 2.746 17.643-9.432 4.277-21.204 7.893-35.074 11.032-33.205 7.513-78.27 12.037-128.07 12.037-49.802 0-94.866-4.524-128.07-12.037-14.67-3.32-27-7.17-36.69-11.776.625-5.952 1.57-11.876 2.845-17.745z",
  "poison": "M181.78 33v51.53h149.407V33H181.78zm14.19 70.22c-.66 2.9-1.554 5.263-2.75 6.936-2.684 3.75-7.033 6.594-19.5 6.594-21.54 0-40.804 5.862-55.157 16.094-14.353 10.232-23.907 25.398-23.907 42.5V426.75c0 32.34 26.255 58.625 58.594 58.625h213.47c32.338 0 58.592-26.286 58.592-58.625V175.344c0-17.102-9.527-32.2-23.593-42.438-14.067-10.237-32.83-16.156-53.44-16.156-16.69 0-23.62-3.488-26.874-7.188-1.41-1.604-2.43-3.698-3.156-6.343h-19.125c1.073 6.658 3.37 13.137 8.25 18.686 8.11 9.223 21.523 13.53 40.906 13.53 16.978 0 32.056 5.008 42.44 12.564 10.38 7.556 15.905 17.1 15.905 27.344V426.75c0 22.355-17.55 39.938-39.906 39.938H153.25c-22.355 0-39.906-17.583-39.906-39.938V175.344c0-10.245 5.455-19.72 16.062-27.28 10.607-7.563 26.22-12.626 44.313-12.626 15.962 0 28.056-5.142 34.686-14.407 3.904-5.455 5.733-11.545 6.625-17.81h-19.06zm66.093 45.405c-30.545 0-50.062 12.865-63.282 32.313-12.295 18.09-18.387 42.315-19.186 66.062 25.033 12.795 39.555 27.632 43.844 44.97.734 2.967 1.173 5.942 1.312 8.905 9.01 5.134 23.22 8.44 37.813 8.438 12.935-.002 26.08-2.538 36.093-6.875.152-3.325.617-6.662 1.47-10 4.486-17.583 19.028-33.2 44.405-45.563-.838-22.46-6.793-46.595-19-64.938-13.2-19.84-32.745-33.312-63.467-33.312zM232.188 223.5c9.157 0 16.593 7.405 16.593 16.563 0 9.157-7.435 16.593-16.593 16.593-9.157 0-16.562-7.436-16.562-16.594 0-9.157 7.405-16.562 16.563-16.562zm55.437 0c9.158 0 16.594 7.405 16.594 16.563 0 9.157-7.438 16.593-16.595 16.593-9.158 0-16.563-7.436-16.563-16.594 0-9.157 7.405-16.562 16.563-16.562zm-28.844 33.594c6.275 13.248 11.25 26.503 13.72 39.75-9.148-3.022-18.29-3.426-27.438 0 3.34-13.25 7.352-26.504 13.72-39.75zm-37.03 63.47c-2.136 6.42-5.285 12.778-9.188 19.03 11.93 7.99 31.58 12.81 50.875 12.594 18.97-.214 36.878-5.57 46.22-12.407-3.55-5.764-6.412-11.8-8.344-18-11.947 4.416-25.424 6.375-38.75 6.376-14.447.002-28.77-2.222-40.813-7.594zm-70.656 17.06c-8.9 11.268-12.694 22.493-10.03 36.313 68.925 5.54 164.194 31.92 226.686 60.75 9.16-11.166 12.518-22.67 9.97-36.78-67.77-6.867-164.135-28.736-226.626-60.282zm216.594 0c-20.79 10.496-45.326 19.907-71.313 28.063 20.298 4.434 40.253 8.04 58.72 10.688 7.782-1.026 15.357-1.853 22.624-2.438 2.66-13.82-1.133-25.045-10.033-36.312zm-203.75 57.532c-7.904 1.084-15.56 2.01-22.875 2.75-2.55 14.11.81 25.615 9.968 36.78 21.375-9.86 46.575-19.447 73.25-27.998-20.87-4.912-41.385-8.868-60.343-11.532z",
  "star": "M256 38.013c-22.458 0-66.472 110.3-84.64 123.502-18.17 13.2-136.674 20.975-143.614 42.334-6.94 21.358 84.362 97.303 91.302 118.662 6.94 21.36-22.286 136.465-4.116 149.665 18.17 13.2 118.61-50.164 141.068-50.164 22.458 0 122.9 63.365 141.068 50.164 18.17-13.2-11.056-128.306-4.116-149.665 6.94-21.36 98.242-97.304 91.302-118.663-6.94-21.36-125.444-29.134-143.613-42.335-18.168-13.2-62.182-123.502-84.64-123.502z",
  "clover": "M105.186 26.426c-38.314.06-62.13 26.334-31.37 72.994C6.192 97.785-9.36 188.75 62.29 218.39c54.838 22.684 82.008-6.012 142.985 15.008-64.015-7.88-119.143 21.696-153.814 66.6-38.507 49.87-24.104 120.148 40.41 100.332-9.024 67.12 62.385 100.137 103.907 47.166 35.793-45.66 15.51-103.756 41.842-182.885 7.1 61.706-5.617 108.762 11.573 166.478 21.393 71.83 103.075 75.605 118.537 6.34 55.84 51.31 95.82-9.41 75.754-76.643-17.993-60.285-90.76-98.2-167.65-118.703 72.808-3.032 108.846 44.51 167.78 30.084 72.446-17.734 64.365-108.426-10.823-128.922 45.767-54.918-19.446-110.047-87.18-93.117-57.113 14.275-90.85 71.977-101.928 143.33-5.55-65.618-28.823-120.138-81.03-150.316-19.64-11.353-40.05-16.74-57.466-16.714z",
  "crown": "M408.256 119.46l-37.7 52.165 19.57 44.426 34.8-37.214-16.67-59.375zm86.074 12.513L384.44 249.498 334.01 135.02l-75.162 132.947-86.948-131.78-33.334 114.122L17.922 132.83l39.3 127.6c1.945-.348 3.94-.54 5.98-.54 18.812 0 34.26 15.452 34.26 34.262 0 13.823-8.346 25.822-20.235 31.22l5.337 17.33c12.425 25.466 71.863 45.152 176.582 47.206 110.805 2.174 178.12-17.54 189.854-47.207h-.002l4.357-20.26c-16.836-2.114-30.02-16.612-30.02-33.986 0-18.81 15.45-34.262 34.263-34.262 3.513 0 6.91.54 10.11 1.54l26.622-123.762zm-391.77 2.04l1.22 56.337 25.56 24.89 9.592-32.842-36.37-48.386zm150.585 2.91l-24.483 51.36 28.955 43.885 24.922-44.08-29.395-51.166zm204.453 135.962c-8.712 0-15.575 6.862-15.575 15.572 0 8.71 6.863 15.574 15.575 15.574s15.572-6.863 15.572-15.573-6.86-15.572-15.572-15.572zM63.2 278.58c-8.71 0-15.573 6.864-15.573 15.574s6.862 15.573 15.574 15.573c8.713 0 15.573-6.862 15.573-15.573 0-8.71-6.86-15.574-15.572-15.574zm130.33 17.842c18.812 0 34.26 15.45 34.26 34.262 0 18.81-15.448 34.26-34.26 34.26-18.813 0-34.262-15.45-34.262-34.26s15.45-34.262 34.26-34.262zm131.234 0c18.812 0 34.26 15.45 34.26 34.262 0 18.81-15.448 34.26-34.26 34.26-18.813 0-34.262-15.45-34.262-34.26s15.45-34.262 34.262-34.262zm-131.235 18.69c-8.713 0-15.573 6.86-15.573 15.572 0 8.71 6.86 15.574 15.572 15.574 8.71 0 15.572-6.864 15.572-15.574s-6.86-15.573-15.573-15.573zm131.234 0c-8.712 0-15.573 6.86-15.573 15.572 0 8.71 6.862 15.574 15.574 15.574s15.574-6.864 15.574-15.574-6.862-15.573-15.574-15.573z",
  "prayer": "M261.78 18.063c-52.004 0-94.686 45.7-94.686 103.156 0 57.455 42.682 103.155 94.687 103.155 52.007 0 94.72-45.7 94.72-103.156 0-57.457-42.713-103.157-94.72-103.157zM203 159.655c13.276 3.67 26.394 6.046 39.375 7.22v18.75c-14.674-1.21-29.464-3.85-44.375-7.97l5-18zm117.375 0l4.906 18.03c-14.452 3.938-29.08 6.583-43.874 7.845v-18.718c13.085-1.223 26.055-3.638 38.97-7.156zM160.22 175.344c-75.308 50.797-110.604 125.208-116.282 220h.218c-.367 1.705-.562 3.466-.562 5.28 0 13.808 11.19 25 25 25 .22 0 .436-.025.656-.03v.22l179.438-.002V302.406c-25.58 4.82-45.22 28.49-45.22 62.594v9.344H103.096v-18.688h12.718c3.664-35.178 26.522-77.998 45.343-101.344l14.53 11.72c-15.618 19.373-36.603 61.664-40.905 89.624h50.47c4.04-42.08 35.168-72.875 73.22-72.875 34.98 0 68.653 28.958 73.905 72.876h55.75c-5.412-28.305-26.53-70.32-42.094-89.625l14.564-11.717c18.885 23.424 41.643 66.485 46.562 101.343h10.563v18.688H314.593l-.25-9.094c-1.02-35.656-23.57-58.234-46.97-62.875v123.438h180.657v-.22c.22.006.436.032.658.032 13.81 0 25-11.193 25-25 0-2.092-.266-4.12-.75-6.063-5.566-92.605-39.022-165.662-111.032-216.218-19.026 38.355-56.592 64.72-100.125 64.72-44.662 0-83.047-27.74-101.56-67.72zM140.374 444.5l9.188 47.5h220.562l8.47-47.5h-238.22z",
  "wings": "M92.438 28.97C75.263 47.722 60.826 69.69 49.593 94L167.5 204.656l-12.78 13.625L41.905 112.407c-9.19 24.257-15.377 50.455-18.156 77.844l116.156 58.72-8.437 16.686L22.312 210.47c-.963 24.45.777 49.666 5.437 75.155l100.53 8.313-1.53 18.625-94.97-7.844c.743 3.09 1.515 6.185 2.345 9.28 4.43 16.51 9.94 32.34 16.375 47.438 8.757-1.615 17.808-3.274 27.813-5.157 26.754-5.033 53.093-10.06 53.093-10.06l3.5 18.342s-26.368 5.054-53.156 10.094c-8.012 1.508-15.797 2.97-23.188 4.344 8.65 17.507 18.62 33.887 29.657 49l60.843-34.28L158.22 410l-58.407 32.938c12.202 14.79 25.482 28.186 39.624 40l17.157-20.344c1.38-20.537 4.963-37.725 14.375-51.72 6.338-9.425 15.44-16.826 27.155-21.937C189.86 376.115 183.3 361.62 179 345.594c-14.526-54.15.58-108.49 36.406-138.094L92.436 28.97zm330.843 0L300.314 207.5c35.826 29.604 50.964 83.943 36.437 138.094-4.26 15.877-10.768 30.237-18.938 42.97 12.345 5.384 21.554 13.502 27.5 23.655 7.81 13.333 10.495 29.117 11.407 47.467l19.592 23.25c14.14-11.813 27.423-25.208 39.625-40L357.5 410l9.188-16.28L427.53 428c11.04-15.117 21.006-31.49 29.658-49-7.4-1.374-15.207-2.836-23.22-4.344-26.787-5.04-53.156-10.094-53.156-10.094l3.5-18.343s26.372 5.027 53.125 10.06c9.794 1.844 19.196 3.598 27.813 5.19 6.44-15.105 11.944-30.954 16.375-47.47.83-3.095 1.602-6.19 2.344-9.28L389 312.56l-1.53-18.625L488 285.625c4.66-25.49 6.37-50.705 5.406-75.156L384.25 265.655l-8.438-16.687L492 190.25c-2.783-27.4-8.956-53.61-18.156-77.875L361.03 218.28l-12.81-13.624L466.124 94c-11.236-24.31-25.668-46.277-42.844-65.03zM256.095 290.03c-10.452 0-20.172 5.342-27.78 15.126-7.61 9.784-12.658 23.895-12.658 39.688 0 15.793 5.047 29.903 12.656 39.687 7.61 9.785 17.33 15.158 27.782 15.158 10.452 0 20.14-5.373 27.75-15.157 7.61-9.783 12.656-23.893 12.656-39.686s-5.047-29.904-12.656-39.688c-7.61-9.784-17.298-15.125-27.75-15.125zm39.625 111.19c-10.36 11.14-24.236 18.342-39.626 18.342-14.957 0-28.49-6.798-38.75-17.406-2.662.66-5.147 1.384-7.438 2.188-11.464 4.02-18.388 9.46-23.437 16.97-9.19 13.66-11.542 37.05-11.907 69.248h163.812c-.135-31.55-1.154-55.19-9.188-68.906-4.42-7.55-10.596-12.946-21.562-17.062-3.467-1.302-7.433-2.437-11.906-3.375z",
  "eye": "M18 18v15.797L179.434 215.41l9.484-16.424L28.04 18H18zm77.705 0l96.95 174.512 10.493-18.176L116.295 18h-20.59zm91.154 0c4.326 19.018 15.27 67.152 28.36 125.326.557 2.482 1.074 4.807 1.63 7.278l13.275-22.993C219.105 78.687 209.9 38.14 205.32 18h-18.46zM247 18v80.383l9-15.588 7.795 13.5L265 98.383V18h-18zm59.78 0l-24.51 110.297 13.314 23.058L325.22 18h-18.44zm88.925 0l-86.853 156.336 10.494 18.176L416.296 18h-20.59zm88.254 0L323.083 198.986l9.482 16.424L494 33.797V18h-10.04zM18 98.25v22.5l150.79 113.094 9.067-15.7L18 98.25zm476 0L334.145 218.143l9.064 15.7L494 120.75v-22.5zm-238 20.547l-74.656 129.308c20.297-9.102 46.254-14.35 74.656-14.35 28.402 0 54.36 5.248 74.656 14.35L256 118.797zm-238 70.34v19.226l136.05 51.018 9.122-15.804L18 189.136zm476 0l-145.172 54.44 9.123 15.804L494 208.364v-19.226zM18 249.18v18.14l122.615 15.326 9.77-16.92L18 249.18zm476 0l-132.383 16.547 9.768 16.92L494 267.32v-18.14zm-238 2.576c-14.737 0-26.49 11.75-26.49 26.488 0 8.536 3.948 16.065 10.13 20.895a28.09 28.09 0 0 1-1.384-8.603 28.09 28.09 0 0 1 28.09-28.09 28.09 28.09 0 0 1 13.02 3.223c-4.446-8.315-13.194-13.914-23.366-13.914zm-38.18 3.736c-12.656 2.568-23.93 6.328-33.082 10.904-17.63 8.815-26.21 19.758-26.21 29.594 0 9.837 8.58 20.777 26.21 29.592 17.63 8.815 43.077 14.643 71.262 14.643 28.185 0 53.632-5.828 71.262-14.643 17.63-8.815 26.21-19.755 26.21-29.592 0-9.836-8.58-20.78-26.21-29.594-9.153-4.576-20.426-8.336-33.082-10.904 4 6.67 6.31 14.453 6.31 22.752 0 24.465-20.025 44.49-44.49 44.49-24.465 0-44.49-20.025-44.49-44.49 0-8.3 2.31-16.083 6.31-22.752zm-83.867 38.694L18 308.68v18.14l104.666-13.082 11.287-19.552zm244.094 0l11.287 19.552L494 326.82v-18.14l-115.953-14.494zm-233.758 18.1l-57.112 98.92h337.644l-57.11-98.92c-5.763 12.078-17.677 22.035-32.4 29.398-20.907 10.452-48.695 16.54-79.312 16.54-30.617 0-58.405-6.088-79.31-16.54-14.725-7.363-26.64-17.32-32.4-29.4zm255.84 20.15l14.167 24.537L494 386.863v-19.226l-93.87-35.2zm-288.26.002L18 367.637v19.225l79.703-29.888 14.166-24.538zm-31.645 54.808L18 426.136v21.227l43.05-26.906 19.175-33.21zm351.55 0l19.174 33.21L494 447.364v-21.226l-62.225-38.89zm-350.82 41.96L18 484.29V494h16.238l74.05-64.795H80.956zm42.158 0L67.573 494h23.71l55.537-64.795h-23.707zm41.832 0L127.92 494h20.732l37.026-64.795h-20.733zm42.752 0c-8.665 28.96-15.66 51.885-19.61 64.794h18.82c4.678-15.314 11.433-37.537 19.573-64.795h-18.783zm39.303 0V494h18v-64.795h-18zm39.984 0L305.496 494h18.723l-18.515-64.795h-18.72zm39.338 0L363.348 494h20.732l-37.025-64.795h-20.733zm38.856 0L420.718 494h23.708l-55.54-64.795H365.18zm38.533 0L477.763 494H494v-9.71l-62.955-55.085H403.71z",
  "coins": "M264.4 95.01c-35.6-.06-80.2 11.19-124.2 34.09C96.27 152 61.45 182 41.01 211.3c-20.45 29.2-25.98 56.4-15.92 75.8 10.07 19.3 35.53 30.4 71.22 30.4 35.69.1 80.29-11.2 124.19-34 44-22.9 78.8-53 99.2-82.2 20.5-29.2 25.9-56.4 15.9-75.8-10.1-19.3-35.5-30.49-71.2-30.49zm91.9 70.29c-3.5 15.3-11.1 31-21.8 46.3-22.6 32.3-59.5 63.8-105.7 87.8-46.2 24.1-93.1 36.2-132.5 36.2-18.6 0-35.84-2.8-50.37-8.7l10.59 20.4c10.08 19.4 35.47 30.5 71.18 30.5 35.7 0 80.3-11.2 124.2-34.1 44-22.8 78.8-52.9 99.2-82.2 20.4-29.2 26-56.4 15.9-75.7zm28.8 16.8c11.2 26.7 2.2 59.2-19.2 89.7-18.9 27.1-47.8 53.4-83.6 75.4 11.1 1.2 22.7 1.8 34.5 1.8 49.5 0 94.3-10.6 125.9-27.1 31.7-16.5 49.1-38.1 49.1-59.9 0-21.8-17.4-43.4-49.1-59.9-16.1-8.4-35.7-15.3-57.6-20zm106.7 124.8c-10.2 11.9-24.2 22.4-40.7 31-35 18.2-82.2 29.1-134.3 29.1-21.2 0-41.6-1.8-60.7-5.2-23.2 11.7-46.5 20.4-68.9 26.1 1.2.7 2.4 1.3 3.7 2 31.6 16.5 76.4 27.1 125.9 27.1s94.3-10.6 125.9-27.1c31.7-16.5 49.1-38.1 49.1-59.9z",
  "gem": "M92.906 94.813l60.438 79.75 78.125-79.75H92.905zm189.25 0L359.25 173.5l58.688-78.688H282.155zm-25.344.843l-84.718 86.47H341.53l-84.717-86.47zm177.907 7.906l-58.626 78.563H494.53l-59.81-78.563zm-358.064.75l-57.78 77.813h116.78l-59-77.813zm-58.5 96.5L226.562 429.22 143.344 200.81H18.156zm145.063 0l93.593 256.844 93.593-256.844H163.22zm207.06 0L287.064 429.22 495.469 200.81H370.28z",
  "key": "M133.28 18.22c-21.24.154-43.79 7.987-63.56 23.03-2.745-1.017-5.597-1.656-8.47-1.906-10.406-.905-21.097 3.164-28.125 11.812-8.964 11.03-9.41 26.375-2.22 37.844-19.66 41.305-13.464 86.867 16.157 110.938 22.238 18.072 52.514 20.727 82.376 9.187l5.03-1.938 4.22 3.407 46.562 37.812L201.844 228l-43.875-35.656 11.78-14.5 43.875 35.625 15.344-18.876-43.876-35.656 11.78-14.5 43.876 35.656 16.563-20.375-46.532-37.814-4.218-3.437.875-5.345c5.19-31.587-3.573-60.646-25.812-78.72-13.53-10.994-30.48-16.316-48.344-16.186zm-2.25 25.468l43.845 13.874L139.562 101l-24.25-7.656 15.72-49.656zM57.876 57.78c.548-.016 1.107.013 1.656.064 2.637.243 5.25 1.265 7.5 3.093 6 4.876 6.876 13.408 2 19.407-4.874 5.998-13.406 6.907-19.405 2.03-6-4.875-6.876-13.406-2-19.405 2.666-3.282 6.41-5.068 10.25-5.19zm56.906 59.75l55.376 11.564-32.72 40.25-22.655-51.813zM91.22 123l12.468 22.156-35.313 43.438-22.53-40.063L91.218 123zm155.03 80l-21.97 27.03 125.157 101.69-24.593 30.25 17.562 14.28 19.875-24.47 14.5 11.783-19.874 24.468 13.25 10.783-16.687 20.53-38.126 44.47 14.187 12.156 32.595-38 19.25 8.03 22.906-28.188 14.5 11.782-41.092 50.562 18.187 14.78 61.406-75.56 15.44 12.562 21.967-27.032L246.25 203z",
  "hourglass": "M92.656 19.188v41.5h331.72v-41.5H92.655zM119.5 79.374V433.53h22.28V79.376H119.5zm46.594 0c3.212 43.324 13.312 82.022 27.78 110.906 17.685 35.304 40.845 54.75 64.064 54.75 23.218 0 46.346-19.446 64.03-54.75 14.47-28.883 24.57-67.58 27.782-110.905H166.094zm209.156 0V433.53h22.28V79.376h-22.28zm-117.313 185.22c-23.218 0-46.378 19.415-64.062 54.717-14.835 29.614-25.098 69.562-28.03 114.22H350c-2.933-44.658-13.197-84.606-28.03-114.22-17.686-35.302-40.814-54.718-64.033-54.718zM92.657 452.218v41.467h331.718V452.22H92.655z",
  "stopwatch": "M179.594 20.688v41.406h143.25V20.687h-143.25zM256.03 82C143.04 82 51.25 173.727 51.25 286.656c0 112.93 91.788 204.656 204.78 204.656 112.994 0 204.75-91.728 204.75-204.656C460.78 173.73 369.025 82 256.03 82zm0 35.625c93.42 0 169.126 75.665 169.126 169.03 0 93.368-75.706 169.564-169.125 169.564-93.417 0-169.155-76.197-169.155-169.564 0-93.366 75.736-169.03 169.156-169.03zm76.19 20.28l-72.47 107.5c10.67 1.036 20.516 6.045 27.625 13.814l44.844-121.314zm-85.533 1.064v45.31c3.077-.275 6.196-.405 9.344-.405 3.155 0 6.263.13 9.345.406v-45.31h-18.688zm-88.53 36.655l-13.22 13.22L177 220.874c3.992-4.784 8.432-9.198 13.22-13.188l-32.064-32.062zm195.75 0l-32.063 32.063c4.786 3.99 9.196 8.403 13.187 13.187l32.064-32.03-13.188-13.22zm-98.344 81.22c-2.08.01-4.195.243-6.313.686-16.948 3.544-27.7 20.005-24.156 36.94 3.544 16.932 20.02 27.698 36.97 24.155 16.946-3.543 27.7-20.004 24.155-36.938-3.102-14.816-16.104-24.925-30.658-24.843zM108.28 277.31V296h45.314c-.278-3.08-.406-6.192-.406-9.344 0-3.146.13-6.27.406-9.344H108.28zm250.157 0c.277 3.075.438 6.197.438 9.344 0 3.153-.16 6.264-.438 9.344h45.344v-18.688H358.44zm-60.062 6.72c.993 10.522-1.968 20.742-7.813 28.937l124 19.092-116.187-48.03zM176.97 352.405l-32.032 32.03 13.218 13.22 32.063-32.03c-4.798-4-9.253-8.424-13.25-13.22zm158.093 0c-4 4.796-8.423 9.22-13.22 13.22l32.063 32.03 13.188-13.22-32.03-32.03zM246.688 389v45.313h18.687V389c-3.082.278-6.19.438-9.344.438-3.147 0-6.266-.16-9.342-.438z",
  "campfire": "M281.53 23.438c48.44 71.504-18.447 145.556-63.655 58.968 27.295 144.502-65.22 166.347-74.75 74.75-73.554 65.057-59.358 147.17-20.438 210.75l45.844-26.344c-12.004-18.318-17.995-42.502-15.31-66.218 25.688 39.43 106.855 10.088 97.124-59.938 10.695 32.074 37.802 28.97 65.78-20.5C278.07 297.622 337.95 364.248 378.032 333.5c1.47 11.97-2.95 25.657-10.592 38.063l46.968 12.53c55.122-47.503 79.71-135.97-3.812-175.53 39.08 60.478-13.1 105.064-60.72 41.468-38.546-72.133 82.366-113.394-68.343-226.593zM173.876 48.124c-64.128 32.333-14.642 60.51-14.03 92.344 44.122-38.935-3.722-53.508 14.03-92.345zm74.47 269.094L75 416.874c2.71 18.39 8.98 34.417 18.813 48.5l92-44.063-78.688 59.875c3.39 3.38 7.033 6.62 10.938 9.75L192.78 448c-.023-.738-.06-1.475-.06-2.22 0-37.22 30.495-67.56 67.81-67.56 10.53 0 20.527 2.413 29.44 6.717-2.323-13.414-7.28-27.104-14.72-39.28l-94.938 40.124 82.47-56.467c-4.34-4.55-9.166-8.64-14.438-12.094zm58.874 57.624c1.61 7.148 2.6 14.315 2.967 21.312l.22 3.938c11.13 12.042 17.937 28.09 17.937 45.687 0 7.795-1.356 15.276-3.813 22.25l91.345 24.376c4.642-6.327 8.588-12.768 11.844-19.375l-63.158-24.686 70.125 6.844c.866-2.948 1.61-5.923 2.22-8.938l-97.063-34.22L439 427.5c.156-5.772-.103-11.67-.813-17.72L307.22 374.845zm-46.69 22.062c-27.26 0-49.124 21.8-49.124 48.875 0 27.078 21.864 48.876 49.125 48.876 27.263 0 49.126-21.798 49.126-48.875 0-27.075-21.863-48.874-49.125-48.874zm-4.936 11.78c43.778.002 58.435 71.595 0 71.595 26.622-23.113 29.81-46.888 0-71.592zm.187 9.845c-21.616 17.916-19.304 35.177 0 51.94-42.375 0-31.745-51.94 0-51.94z",
  "torch": "M476.72 51.375c-5.28 30.185-124.992 107.9-82.47 16.875-80.216 45.38-107.557 23.42-78.53-5.656-54.825 2.8-62.753 88.173-55.345 112.406l17.438 19.125c-2.14-31.218.404-48.445 19.5-71.47 13.764 20.614 18.495 33.702 52.062 6.97-9.393 53.52 54.61 18.747 88.75 10.938-15.248 14.048-35.153 32.723-38.875 55.468-1.24 7.587 6.208 17.925 14.125 25.626-9.443 2.236-41.474 8.91-38.563 26.22 2.912 17.31 12.14 11.885 3.5 15.28-12.403 2.766-21.156 5.58-39.593-2.187l18.874 20.717c28.39 14.79 73.904 7.306 83.594-14.875-14.778-1.22-27.125-4.674-33-11.53 44.022-8.34 66.764-39.243 85.78-75.032-33.638 18.95-42.158 17.784-56 16.313 35.514-14.365 46.876-108.943 38.75-145.188zM246.874 186.063l-56.78 70.125 79.186 86.906 75.095-50-97.5-107.03zm-62.344 90.125L21.657 467.625l21.438 23.53 205.75-144.374-64.313-70.592z",
  "rations": "M440.156 98.063c-4.05-.11-8.044 1.117-11.656 4-1.542 1.23-3.1 2.884-4.47 4.75-22.9 31.22-48.278 57.33-75.186 81-8.76 14.692 10.695 44.406 25.594 44.406 34.144-12.928 69.617-22.516 106.75-26.314 42.628-4.358 17.688-68.134-26.25-45.47 30.3-22.666 7.094-61.79-14.782-62.374zM310.47 108.156c-6.167-.108-12.215 1.172-17.595 4.28-1.576.912-3.042 1.948-4.406 3.095-.038-.056-.09-.13-.126-.186-79.912 66.402-116.334 73.468-158.22 86.844-6.886 2.2-12.27 7.18-16.5 15.5s-6.892 19.843-7.343 33.125c-.9 26.563 6.935 59.927 23.72 89.03 16.72 28.99 43.37 53.946 67.656 67.126 12.143 6.59 23.682 10.167 32.375 10.436 8.694.27 13.915-1.95 17.782-7.375 30.986-43.45 89.343-69.052 156.157-92.25-.005-.006.003-.023 0-.03 2.012-.663 3.967-1.51 5.842-2.594 8.2-4.738 13.535-12.897 16.282-22.125 2.747-9.227 3.22-19.75 2.03-31.25-.953-9.233-3.033-19.127-6.155-29.374-5.916 1.366-11.628 3.157-17.908 5.47 2.835 9.25 4.69 17.978 5.5 25.81 1.007 9.74.403 18.06-1.375 24.033-1.777 5.972-4.412 9.338-7.718 11.25-3.308 1.91-7.543 2.505-13.595 1.06-6.052-1.443-13.55-5.07-21.47-10.81-15.838-11.482-33.334-31.223-47.624-56-14.29-24.78-22.61-49.838-24.624-69.314-1.006-9.738-.403-18.027 1.375-24 1.78-5.973 4.414-9.37 7.72-11.28 1.653-.957 3.52-1.58 5.75-1.782.557-.05 1.147-.067 1.75-.063 1.81.014 3.824.272 6.094.814 6.05 1.444 13.518 5.04 21.437 10.78 8.218 5.957 16.884 14.166 25.314 24.126 5.07-4.055 9.34-8.25 13.406-13.188-8.97-10.46-18.366-19.26-27.75-26.062-9.354-6.78-18.733-11.61-28.094-13.844-2.34-.558-4.674-.935-7.03-1.125-.885-.07-1.776-.108-2.657-.124zm7.967 34.188c-.438.024-.86.063-1.28.125-17.327 2.54-14.97 36.035 5.03 74.56 20 38.528 50.52 67.576 67.844 65.032 5.995-.88 9.263-5.687 10.658-12.875-1.67 2.187-3.847 3.484-6.72 3.907-15.316 2.248-42.316-23.093-60-57.156-17.682-34.064-19.254-63.91-3.937-66.157 3.638-.53 7.69.417 12.345 2.782-8.68-6.8-17.353-10.583-23.938-10.218zM102 325.124c-16.555 1.844-35.304 3.26-57.063 4.376-49.128 2.523-25.555 71.576 30.094 52.22-49.365 29.9 3.86 86.927 26.97 46.75 10.362-18.016 21.88-33.79 34.375-47.814-8.42-9.644-16.078-20.224-22.563-31.47-4.52-7.835-8.462-15.898-11.812-24.06z",
  "footprints": "M111.512 21.176c-6.65.088-13.7 1.088-21.162 3.088-87.625 23.48-77.956 222.752-9.297 310.984l.002-.002 99.513-26.664c-3.273-35.578.003-76.04 19.313-113.947 2.605-89.97-24.095-174.31-88.368-173.46zm294.38 0c-64.273-.852-90.972 83.488-88.37 173.46 19.31 37.905 22.587 78.368 19.314 113.946l99.514 26.664.002.002c68.658-88.232 78.327-287.505-9.297-310.984-7.463-2-14.513-3-21.162-3.088zM188.878 350.06l-101.26 27.13c5.495 191.896 200.51 104.13 101.26-27.13zm139.65 0c-99.25 131.26 95.767 219.026 101.262 27.13l-101.263-27.13z",
  "moon": "M253.125 18.563c-131.53 0-238.375 106.813-238.375 238.343 0 131.53 106.846 238.344 238.375 238.344 131.53 0 238.344-106.815 238.344-238.344 0-131.528-106.816-238.344-238.345-238.344zm-23.938 52.093c40.517 0 77.988 12.904 108.532 34.813-5.597-.624-11.302-.97-17.064-.97-84.157 0-152.375 68.25-152.375 152.406 0 84.157 68.22 152.375 152.376 152.375 5.762 0 11.467-.313 17.063-.936-30.545 21.91-68.016 34.812-108.533 34.812-102.98 0-186.28-83.272-186.28-186.25 0-102.977 83.3-186.25 186.28-186.25z",
  "sun": "M320.063 19.72c-72.258 14.575-19.248 71.693-74.344 108.81 4.846-.49 9.746-.702 14.655-.624 16.288.26 32.785 3.72 48.594 10.72 4.96 2.196 9.723 4.667 14.25 7.405 12.107-47.476-37.103-96.38-3.158-126.31zM136.75 44.47c-40.76 61.357 36.984 64.33 24.406 129.405 17.407-21.255 41.17-35.9 67.156-42.313-25.006-42.138-94.4-41.924-91.562-87.093zm297.313 75.405c-32.547.872-45.475 46.314-96.594 36.22 21.35 17.42 36.034 41.25 42.467 67.31 42.306-24.92 42.053-94.466 87.282-91.624-13.43-8.92-24.06-12.15-33.158-11.905zm-177.97 26.656c-23.656.46-46.53 8.82-64.906 23.626l18.657 36.156L170 193.156c-3.576 5.264-6.737 10.908-9.406 16.938-8.726 19.708-11.002 40.59-7.78 60.344l44.78 2.125-34 30.312c10.798 20.622 28.414 37.852 51.406 48.03 3.077 1.364 6.186 2.574 9.313 3.626l24.53-38.25 9.095 43.814c27.3.075 53.737-10.387 73.593-29.188l-19.186-37.125 38.406 12.658c1.822-3.188 3.512-6.506 5.03-9.938 9.746-22.01 11.457-45.498 6.44-67.22l-37.626-1.75 27.687-24.718c-10.83-20.194-28.236-37.07-50.874-47.093-1.37-.607-2.745-1.176-4.125-1.72l-25.874 40.313-9.906-47.75c-.5-.016-1-.023-1.5-.032-1.3-.02-2.61-.024-3.906 0zM133.407 186.5c-41.652.725-82.483 34.847-108.72 5.094 14.573 72.234 71.664 19.3 108.783 74.312-2.154-20.972.934-42.758 10.06-63.375 2.178-4.915 4.637-9.604 7.345-14.093-5.822-1.47-11.642-2.038-17.47-1.937zm249.5 53.97c2.204 21.047-.867 42.926-10.03 63.624l-.188.375c-2.143 4.796-4.57 9.393-7.22 13.78 47.524 12.244 96.507-37.137 126.47-3.156-14.603-72.388-71.92-19.04-109.032-74.625zM136.53 283.405c-42.123 25.014-41.928 94.37-87.093 91.53 61.422 40.803 64.322-37.123 129.594-24.342-21.344-17.385-36.03-41.167-42.5-67.188zm219.064 48.906c-17.406 21.46-41.236 36.24-67.344 42.72 24.944 42.263 94.497 42.004 91.656 87.218 40.867-61.52-37.402-64.358-24.312-129.938zM193.406 360.72c-12.047 47.456 37.087 96.33 3.156 126.25 72.305-14.587 19.195-71.79 74.47-108.908-21.04 2.204-42.898-.9-63.594-10.062-4.884-2.162-9.57-4.594-14.032-7.28z",
  "dragon": "M200.947 18.686c-6.98.087-14.64.774-22.85 1.9 27.57 20.468 51.098 45.25 67.594 70.527 1.66 0 3.312.012 4.958.047 18.066.39 35.487 2.906 53.217 7.2-15.695-28.457-29.935-50.19-47.45-63.22-13.817-10.278-30.063-16.168-52.52-16.454-.967-.013-1.95-.013-2.948 0zm-91.66 22.96c-.73-.002-1.46.006-2.195.022-14.045.31-29.36 3.92-46.86 11.13 56.18 18.807 106.985 50.468 133.907 83.585 18.377-5.13 29.44-14.72 36.454-28.817C195.84 78.18 168.118 56.19 140.65 46.96c-10.168-3.418-20.433-5.306-31.363-5.315zm-.203 52.786c-39.42 6.758-74.73 31.854-87.822 74.19v322.345h212.73C100.352 442.58 61.19 206.49 187.115 230.104c5.838-14.164 9.92-28.027 11.018-41.465l18.627 1.522c-1.684 20.592-8.828 40.49-18.033 59.943-.732 2.035-1.472 4.12-2.186 6.063 32.842 85.24 113.77 160.69 169.495 168.197.915.033 1.905-.002 2.953-.09 17.016 1.035 35.86-4.222 52.21-22.304l7.984-8.83-10.473-5.658c-6.507-3.515-14.29-7.094-18.167-10.925-1.938-1.916-2.793-3.47-3.074-5.194-.282-1.725-.13-4.227 2.23-8.578l10.673-19.656-21.484 6.222c-6.304 1.825-17.305-3.032-23.224-10.71-2.96-3.84-4.408-7.907-4.387-10.843.02-2.938.72-5.125 4.747-8.05l19.453-14.125-23.884-2.72c-9.974-1.137-16.37-6.658-19.17-12.294-2.802-5.634-2.312-10.084 1.375-13.31l12.204-10.677-15.358-5.205c-6.717-2.276-10.296-7.555-10.357-10.633-.028-1.373.238-2.666 1.843-4.476 10.93-2.39 21.258-.45 28.088 6.374 6.154 6.146 8.35 15.128 6.977 24.832 8.55-2.254 16.985-1.616 24.112 2.494 9.34 5.387 14.647 15.692 15.67 27.965 15.212-10.132 32.152-12.725 45.262-5.164 15.467 8.92 21.36 29.513 16.805 51.75 23.992-33.355 34.588-75.717 5.617-120.43-46.726-4.442-81.693-30.676-93.293-67.64-5.026-16.016-21.284-28.67-42-37.904l-.08.217c-29.74-10.823-55.575-17.35-82.604-18.733l.08.155c-2.294-.093-4.56-.16-6.762-.172-9.537 22.874-28.662 39.9-57.436 46.054l-5.906 1.262-3.576-4.864c-14.216-19.33-41.23-40.452-74.002-58.074zm156.215 65.26c27.927-.073 44.874 11.617 42.09 44.45-35.844 3.39-51.933-16.683-63.074-42.632 7.507-1.155 14.538-1.8 20.983-1.817zm48.407 66.363c3.708.07 7.14.994 10.014 2.812-1.51 1.102-2.898 2.28-4.16 3.543-5.246 5.24-8.087 12.122-7.956 18.742.183 9.322 5.27 17.184 12.68 22.56-3.14 8.103-2.452 17.455 1.407 25.22 3.813 7.668 10.54 14.273 19.302 18.398-1.445 3.366-2.375 6.862-2.4 10.33-.062 8.407 3.38 16.042 8.273 22.39 6.792 8.81 16.862 15.936 28.026 17.91-.183 2.18-.204 4.333.133 6.407 1.05 6.444 4.515 11.66 8.38 15.48 3.41 3.37 7.19 5.892 10.798 7.993-6.345 4.792-12.414 7.056-18.618 7.79-6.515-7.937-9.71-19.084-9.41-31.454-11.767 6.177-24.21 7.156-34.12 1.44-14.668-8.46-19.393-29.036-13.187-50.33-11.336 2.77-22.13.92-29.187-6.132-8.875-8.865-9.535-23.626-3.094-37.95-3.676-.615-6.963-2.166-9.525-4.725-8.808-8.798-5.773-26.09 6.776-38.626 7.843-7.835 17.546-11.957 25.87-11.8z",
  "wolf": "M179.3 38.94C154.7 77.7 142.7 139.7 168.4 185.9l-16.3 9.2c-6.7-11.9-11.2-24.4-13.9-37.2-34.5-6.3-69.42-7.5-104.98-2.1 34.07 10.1 52.77 23.7 76.68 46.7-26.82 9.7-60.25 30.2-92.93 70.2 35.47-8.8 64.83-11.5 89.43-6.3-36.94 22.5-64.06 56.1-88.34 114.1 35.9-17.2 64.89-18.8 102.94-18.8-23.07 32.7-35.27 77.2-36.31 112.8 24.51-26 57.61-60.2 87.21-79 3 29.9 15 58.3 35.9 85.3-.2-43.9 10.3-88.3 31.6-133.4-18.8 9-32.4 18.1-49.9 29.3 6.2-27.9 12.4-55.8 18.7-83.7-23.3 2.4-39 10-60.5 18.5 16.3-33.1 32.7-66.1 49.1-99.2l16.8 8.3-28.4 57.4c18.4-4.4 28.7-4.1 45.7-1.3-4.5 20.4-9 40.7-13.6 61 65.3-36.2 148.3-45.9 226.7-50 7.6-12.9 13.8-24.2 18.8-34.8l-6.3-24.4-24.4 30.8-7.8-27.5-22.5 29.2-7.5-26.1-23.9 31.5-7.7-28.2-23.8 31.4 1.2-41.1 22.6-42.7 7.6 28.3 23.9-31.5 7.6 28.2 23.5-30 6.5 26.9 24.5-30.8 7.8 27.5 24.6-32c2.3-10.8 4.6-22.4 7.4-35.7-55.5-3.7-106.3 4.8-154 9.8-38-20.8-80.8-26.8-121.9-18.5-13.6-29.69-27.2-59.38-40.9-89.06zM325.5 158.3c-4.5 14.2-13 18.3-24.7 20.6-16.1-4.4-28.3-15.5-34.4-30.2 20.4-3.8 42.4 3.4 59.1 9.6z",
  "ghost": "M373.688 22.063c-1.245-.014-2.498 0-3.75.03-31.364.748-65.528 15.414-96.938 47.313-88.264 89.642-154.092 171.18-242.938 174.03 23.65 18.21 54.87 31.21 85.25 36.783-24.375 29.26-50.877 47.65-93.437 64.842 37.915 9.124 74.452 6.5 109.813-2.343-27.29 34.35-62.118 65.85-107.47 95.78 60.376-.392 136.226-12.138 181.626-47.906-4.842 30.69-16.186 65.125-43.22 100.47 70.74-18.73 117.115-42.386 146.595-83.533 2.905 27.513-.94 45.098-11.095 80.595 78.006-66.3 150.857-164.775 182.78-270.97C513.44 108.94 452.066 22.89 373.69 22.063zM371.03 96.47c5.76 0 11.1 1.732 15.564 4.686-7.706.283-13.875 6.6-13.875 14.375 0 7.956 6.45 14.407 14.405 14.407 5.118 0 9.6-2.665 12.156-6.687.028.503.033 1.022.033 1.53 0 15.633-12.648 28.314-28.282 28.314-15.632 0-28.31-12.68-28.31-28.313 0-15.63 12.678-28.31 28.31-28.31zm67.376 34.874c4.462 0 8.683 1.035 12.438 2.875-5.734 1.9-9.875 7.284-9.875 13.655 0 7.955 6.45 14.406 14.405 14.406 4.54 0 8.547-2.093 11.188-5.374.086.902.156 1.826.156 2.75 0 15.632-12.68 28.313-28.314 28.313-15.633 0-28.312-12.682-28.312-28.314s12.68-28.312 28.312-28.312zm-111.5 32.47l4.906 45.155 29.782-25.032 4.625 42.53 31.31-26.343 4.314 39.75 30.312-25.47 5.97 55.032-43.938 36.938-4.313-39.75-30.313 25.47-4.625-42.533-31.312 26.344-4.906-45.156-29.783 25.03-5.968-55.03 43.936-36.938z",
  "d20": "M248 20.3L72.33 132.6 248 128.8zm16 0v108.5l175.7 3.8zm51.4 58.9c6.1 3.5 8.2 7.2 15.1 4.2 10.7.8 22.3 5.8 27.6 15.7 4.7 4.5 1.5 12.6-5.2 12.6-9.7.1-19.7-6.1-14.6-8.3 4.7-2 14.7.9 10-5.5-3.6-4.5-11-7.8-16.3-5.9-1.6 6.8-9.4 4-12-.7-2.3-5.8-9.1-8.2-15-7.9-6.1 2.7 1.6 8.8 5.3 9.9 7.9 2.2.2 7.5-4.1 5.1-4.2-2.4-15-9.6-13.5-18.3 5.8-7.39 15.8-4.62 22.7-.9zm-108.5-3.5c5.5.5 12.3 3 10.2 9.9-4.3 7-9.8 13.1-18.1 14.8-6.5 3.4-14.9 4.4-21.6 1.9-3.7-2.3-13.5-9.3-14.9-3.4-2.1 14.8.7 13.1-11.1 17.8V92.3c9.9-3.9 21.1-4.5 30.3 1.3 8 4.2 19.4 1.5 24.2-5.7 1.4-6.5-8.1-4.6-12.2-3.4-2.7-8.2 7.9-7.5 13.2-8.8zm35 69.2L55.39 149l71.21 192.9zm28.2 0l115.3 197L456.6 149zm-14.1 7.5L138.9 352.6h234.2zm133.3 21.1c13.9 8.3 21.5 26.2 22.1 43-1.3 13.6-.7 19.8-15.2 21.4-14.5 1.6-23.9-19.2-29.7-32.6-3.4-9.9-5.8-24 1.7-31.3 6.1-4.8 15-4.1 21.1-.5zm-223.7 16.1c2.1 4-.5 11.4-4.8 12.1-4.9.7-3.8-9.3-9.4-11.6-6.9-2.3-13.6 5.6-15 11.6 10.4-4 20.3 7.1 20.3 17-.4 11.7-7.9 24.8-19.7 28.1h-5.6c-12.7-.7-18.3-15.8-14.2-26.6 4.4-15.8 10.8-33.9 27.2-40.6 8.5-3.9 19 3.2 21.2 10zm213.9-8.4c-7.1-.1-4.4 10-3.3 14.5 3.5 11.5 7.3 26.6 18.9 30 6.8-1.2 4.4-12.8 3.7-16.5-4.7-10.9-7.1-23.3-19.3-28zM52 186v173.2l61.9-5.7zm408 0l-61.9 167.5 61.9 5.7zm-117.9.7l28.5 63.5-10 4.4-20-43.3c-6.1 3-13 8.9-14.6-1.4-1.3-3.9 8.5-5.1 8.1-11.9-.3-6.9 2.2-12.2 8-11.3zm-212 27.4c-2.4 5.1-4.1 10.3-2.7 15.9 1.7 8.8 13.5 6.4 15.6-.8 2.7-5 3.9-11.7-.5-15.7-4.1-3.4-8.9-2.8-12.4.6zm328.4 41.6c-.1 18.6 1.1 39.2-9.7 55.3-.9 1.2-2.2 1.9-3.7 2.5-5.8-4.1-3-11.3 1.2-15.5 1 7.3 5.5-2.9 6.6-5.6 1.3-3.2 3.6-17.7-1-10.2.7 4-6.8 13.1-9.3 8.1-5-14.4 0-30.5 7-43.5 5.7-6.2 9.9 4.4 8.9 8.9zM59.93 245.5c.59.1 1.34 1 2.48 3.6v61.1c-7.3-7-4.47-18-4.45-26.4 0-8.4 1.65-16.3-1.28-23.2-4.62-1.7-5.79-17-3.17-12.7 4.41 4.8 4.66-2.7 6.42-2.4zm178.77 7.6c8.1 4.5 13.8 14.4 10.8 23.6-2.1 15.2-27 21.1-30.4 29.7-1.2 3 25.4 1.6 30.2 1.6.5 4 1.5 10.7-3.8 11.7-14.5-1.2-29.9-.6-45.1-.6.4-11.2 7.4-21.3 17-26.8 6.9-4.9 15.4-9.3 18.1-17.9 1.8-4.5-.6-9.3-4.6-11.5-4.2-2.9-11-2.3-13.2 2.7-2 3.8-4.4 9.1-8.7 9.6-2.9.4-9 .5-7.2-4.9 1.4-5.6 3.4-11.5 8.2-15.2 8.8-6.3 19.9-6.7 28.7-2zm53.3-1.4c6.8 2.2 12 7.9 14.3 14.6 6.1 14.7 5.5 33.1-4.4 45.9-4.5 4.8-10.2 9.1-17 9.1-12.5-.1-22.4-11.1-24.8-22.8-3.1-13.4-1.8-28.7 6.9-39.8 6.8-7.6 16-10.3 25-7zm156.1 8.1c-1.6 5.9-3.3 13.4-.7 19.3 5.1-2 5.4-9.6 6.6-14.5.9-6.1-3.5-12.6-5.9-4.8zm-176.2 21.1c.6 10.5 1.7 22.8 9.7 28.2 4.9 1.8 9.7-2.2 11.1-6.7 1.9-6.3 2.3-12.9 2.4-19.4-.2-7.1-1.5-15-6.7-20.1-12.2-4.4-15.3 10.9-16.5 18zM434 266.8V328l-4.4 6.7v-42.3c-4.6 7.5-9.1 9.1-6.1-.9 6.1-7.1 4.8-17.4 10.5-24.7zM83.85 279c.8 3.6 5.12 17.8 2.04 14.8-1.97-1.3-3.62-4.9-3.41-6.1-1.55-3-2.96-6.1-4.21-9.2-2.95 4-3.96 8.3-3.14 13.4.2-1.6 1.18-2.3 3.39-.7 7.84 12.6 12.17 29.1 7.29 43.5l-2.22 1.1c-10.36-5.8-11.4-19.4-13.43-30-1.55-12.3-.79-24.7 2.3-36.7 5.2-3.8 9.16 5.4 11.39 9.9zm-7.05 20.2c-4.06 4.7-2.26 12.8-.38 18.4 1.11 5.5 6.92 10.2 6.06 1.6.69-11.1-2.33-12.7-5.68-20zm66.4 69.4L256 491.7l112.8-123.1zm-21.4.3l-53.84 4.9 64.24 41.1c-2.6-2.7-4.9-5.7-7.1-8.8-5.2-6.9-10.5-13.6-18.9-16.6-8.75-6.5-4.2-5.3 2.9-2.6-1-1.8-.7-2.6.1-2.6 2.2-.2 8.4 4.2 9.8 6.3l24.7 31.6 65.1 41.7zm268.4 0l-42.4 46.3c6.4-3.1 11.3-8.5 17-12.4 2.4-1.4 3.7-1.9 4.3-1.9 2.1 0-5.4 7.1-7.7 10.3-9.4 9.8-16 23-28.6 29.1l18.9-24.5c-2.3 1.3-6 3.2-8.2 4.1l-40.3 44 74.5-47.6c5.4-6.7 1.9-5.6-5.7-.9l-11.4 6c11.4-13.7 30.8-28.3 40-35.6 9.2-7.3 15.9-9.8 8.2-1.5l-12.6 16c10-7.6.9 3.9-4.5 5.5-.7 1-1.4 2-2.2 2.9l54.5-34.9zM236 385.8v43.4h-13.4v-30c-5-1.4-10.4 1.7-15.3-.3-3.8-2.9 1-6.8 4.5-5.9 3.3-.1 7.6.2 9.3-3.2 4.4-4.5 9.6-4.4 14.9-4zm29 .5c12.1 1.2 24.2.6 36.6.6 1.5 3 .8 7.8-3.3 7.9-7.7.3-21-1.6-25.9.6-8.2 10.5 5.7 3.8 11.4 5.2 7 1.1 15 2.9 19.1 9.2 2.1 3.1 2.7 7.3.7 10.7-5.8 6.8-17 11.5-25.3 10.9-7.3-.6-15.6-1.1-20.6-7.1-6.4-10.6 10.5-6.7 12.2-3.2 6 5.3 20.3 1.9 20.7-4.7.6-4.2-2.1-6.3-6.9-7.8-4.8-1.5-12.6 1-17.3 1.8-4.7.8-9.6.5-9-4.4.8-4.2 2.7-8.1 2.7-12.5.1-3 1.7-7 4.9-7.2zm133.5 5c-.2-.2-7 5.8-9.9 8.1l-15.8 13.1c10.6-6.5 19.3-12 25.7-21.2zm-247 14.2c2.4 0 7.5 4.6 9.4 7l26.1 31.1c-7.7-2.1-13.3-7.1-17.6-13.7-6.5-7.3-11.3-16.6-21.2-19.6-9-5-5.2-6.4 2.1-2.2-.3-1.9.2-2.6 1.2-2.6z",
  "d6": "M255.76 44.764c-6.176 0-12.353 1.384-17.137 4.152L85.87 137.276c-9.57 5.536-9.57 14.29 0 19.826l152.753 88.36c9.57 5.536 24.703 5.536 34.272 0l152.753-88.36c9.57-5.535 9.57-14.29 0-19.825l-152.753-88.36c-4.785-2.77-10.96-4.153-17.135-4.153zm-.824 53.11c9.013.097 17.117 2.162 24.31 6.192 4.92 2.758 8.143 5.903 9.666 9.438 1.473 3.507 1.56 8.13.26 13.865l-1.6 5.706c-1.06 4.083-1.28 7.02-.66 8.81.57 1.764 1.983 3.278 4.242 4.544l3.39 1.898-33.235 18.62-3.693-2.067c-4.118-2.306-6.744-4.912-7.883-7.82-1.188-2.935-.99-7.603.594-14.005l1.524-5.748c.887-3.423.973-6.23.26-8.418-.653-2.224-2.134-3.983-4.444-5.277-3.515-1.97-7.726-2.676-12.63-2.123-4.956.526-10.072 2.268-15.35 5.225-4.972 2.785-9.487 6.272-13.55 10.46-4.112 4.162-7.64 8.924-10.587 14.288L171.9 138.21c5.318-5.34 10.543-10.01 15.676-14.013 5.134-4 10.554-7.6 16.262-10.8 14.976-8.39 28.903-13.38 41.78-14.967 3.208-.404 6.315-.59 9.32-.557zm50.757 56.7l26.815 15.024-33.235 18.62-26.816-15.023 33.236-18.62zM75.67 173.84c-5.753-.155-9.664 4.336-9.664 12.28v157.696c0 11.052 7.57 24.163 17.14 29.69l146.93 84.848c9.57 5.526 17.14 1.156 17.14-9.895V290.76c0-11.052-7.57-24.16-17.14-29.688l-146.93-84.847c-2.69-1.555-5.225-2.327-7.476-2.387zm360.773.002c-2.25.06-4.783.83-7.474 2.385l-146.935 84.847c-9.57 5.527-17.14 18.638-17.14 29.69v157.7c0 11.05 7.57 15.418 17.14 9.89L428.97 373.51c9.57-5.527 17.137-18.636 17.137-29.688v-157.7c0-7.942-3.91-12.432-9.664-12.278zm-321.545 63.752c6.553 1.366 12.538 3.038 17.954 5.013 5.415 1.976 10.643 4.417 15.68 7.325 13.213 7.63 23.286 16.324 30.218 26.082 6.932 9.7 10.398 20.046 10.398 31.04 0 5.64-1.055 10.094-3.168 13.364-2.112 3.212-5.714 5.91-10.804 8.094l-5.2 1.92c-3.682 1.442-6.093 2.928-7.23 4.46-1.137 1.472-1.705 3.502-1.705 6.092v3.885l-29.325-16.933v-4.23c0-4.72.892-8.376 2.68-10.97 1.787-2.652 5.552-5.14 11.292-7.467l5.2-2.006c3.087-1.21 5.334-2.732 6.742-4.567 1.46-1.803 2.192-4.028 2.192-6.676 0-4.027-1.3-7.915-3.9-11.66-2.6-3.804-6.227-7.05-10.885-9.74-4.387-2.532-9.126-4.29-14.217-5.272-5.09-1.04-10.398-1.254-15.922-.645v-27.11zm269.54 8.607c1.522 0 2.932.165 4.232.493 6.932 1.696 10.398 8.04 10.398 19.034 0 5.64-1.056 11.314-3.168 17.023-2.112 5.65-5.714 12.507-10.804 20.568l-5.2 7.924c-3.682 5.695-6.093 9.963-7.23 12.807-1.137 2.785-1.705 5.473-1.705 8.063v3.885l-29.325 16.932v-4.23c0-4.72.894-9.41 2.68-14.067 1.79-4.715 5.552-11.55 11.292-20.504l5.2-8.01c3.087-4.776 5.334-8.894 6.742-12.354 1.46-3.492 2.192-6.562 2.192-9.21 0-4.028-1.3-6.414-3.898-7.158-2.6-.8-6.23.142-10.887 2.83-4.387 2.533-9.124 6.25-14.215 11.145-5.09 4.84-10.398 10.752-15.922 17.74v-27.11c6.553-6.2 12.536-11.44 17.95-15.718 5.417-4.278 10.645-7.87 15.68-10.777 10.738-6.2 19.4-9.302 25.99-9.307zm-252.723 94.515l29.326 16.93v30.736l-29.325-16.93v-30.735zm239.246 8.06v30.735l-29.325 16.93v-30.733l29.326-16.932z",
  "scroll": "M103.432 17.844c-1.118.005-2.234.032-3.348.08-2.547.11-5.083.334-7.604.678-20.167 2.747-39.158 13.667-52.324 33.67-24.613 37.4 2.194 98.025 56.625 98.025.536 0 1.058-.012 1.583-.022v.704h60.565c-10.758 31.994-30.298 66.596-52.448 101.43-2.162 3.4-4.254 6.878-6.29 10.406l34.878 35.733-56.263 9.423c-32.728 85.966-27.42 182.074 48.277 182.074v-.002l9.31.066c23.83-.57 46.732-4.298 61.325-12.887 4.174-2.458 7.63-5.237 10.467-8.42h-32.446c-20.33 5.95-40.8-6.94-47.396-25.922-8.956-25.77 7.52-52.36 31.867-60.452 5.803-1.93 11.723-2.834 17.565-2.834v-.406h178.33c-.57-44.403 16.35-90.125 49.184-126 23.955-26.176 42.03-60.624 51.3-94.846l-41.225-24.932 38.272-6.906-43.37-25.807h-.005l.002-.002.002.002 52.127-8.85c-5.232-39.134-28.84-68.113-77.37-68.113C341.14 32.26 222.11 35.29 149.34 28.496c-14.888-6.763-30.547-10.723-45.908-10.652zm.464 18.703c13.137.043 27.407 3.804 41.247 10.63l.033-.07c4.667 4.735 8.542 9.737 11.68 14.985H82.92l10.574 14.78c10.608 14.83 19.803 31.99 21.09 42.024.643 5.017-.11 7.167-1.814 8.836-1.705 1.67-6.228 3.875-15.99 3.875-40.587 0-56.878-44.952-41.012-69.06C66.238 46.64 79.582 39.22 95.002 37.12c2.89-.395 5.863-.583 8.894-.573zM118.5 80.78h46.28c4.275 15.734 3.656 33.07-.544 51.51H131.52c1.9-5.027 2.268-10.574 1.6-15.77-1.527-11.913-7.405-24.065-14.62-35.74zm101.553 317.095c6.44 6.84 11.192 15.31 13.37 24.914 3.797 16.736 3.092 31.208-1.767 43.204-4.526 11.175-12.576 19.79-22.29 26h237.19c14.448 0 24.887-5.678 32.2-14.318 7.312-8.64 11.2-20.514 10.705-32.352-.186-4.473-.978-8.913-2.407-13.18l-69.91-8.205 42.017-20.528c-8.32-3.442-18.64-5.537-31.375-5.537H220.053zm-42.668.506c-1.152-.003-2.306.048-3.457.153-2.633.242-5.256.775-7.824 1.63-15.11 5.02-25.338 21.54-20.11 36.583 3.673 10.57 15.347 17.71 25.654 13.938l1.555-.57h43.354c.946-6.36.754-13.882-1.358-23.192-3.71-16.358-20.543-28.483-37.815-28.54z",
  // Conditions
  "blindfold": "M295.568 31.755c-88.873 1.013-164.237 83.15-146.14 154.222 3.112 1.68 6.114 3.713 8.976 6.012 94.364-20.635 186.207-37.25 274.717-69.38-4.396-11.362-8.926-26.62-15.104-32.857-38.564-42.043-81.91-58.46-122.448-57.998zm162.787 100.527c-92.984 36.365-188.555 54.132-285.513 75.08 3 4.306 5.436 8.95 6.91 13.865 16.698.56 33.29.95 49.81 1.188 2.315-11.524 9.915-22.267 22.616-27.496l.338-.14.347-.11c4.037-1.292 8.075-1.804 11.944-1.66 3.87.14 7.57.94 10.93 2.268 6.725 2.66 12.12 7.126 16.605 12.01 4.4 4.79 8.038 10.1 11.054 15.06 56.644-.994 112.656-4.228 168.79-10.304-.018-3.805-.042-7.543-.096-11.22-16.977-1.565-36.94-.35-64.217 7.667 22.82-11.948 39.826-19.518 60.78-19.31 1.03.01 2.07.038 3.122.086-.45-10.747-1.432-20.984-3.654-30.824-33.557 19.84-62.436 23.53-105.98 26.362 50.238-10.525 79.007-24.07 102.546-38.356-1.695-4.802-3.77-9.52-6.33-14.166zM132.56 199.17c-.682-.004-1.15.09-1.45.194-4.756 2.414-9.748 9.214-12.018 17.453-2.215 8.037-1.57 16.664.984 21.662 4.615 4.572 14.302 6.43 24.166 4.493 9.68-1.9 17.22-7.725 18.862-10.728.035-5.966-4.99-16.103-12.74-23.406-4.08-3.848-8.656-6.877-12.417-8.417-1.88-.77-3.444-1.11-4.63-1.217-.277-.025-.53-.036-.756-.037zm131.753 11.76c-1.675-.076-3.475.16-5.56.786-8.19 3.47-11.016 8.43-11.85 16.082-.843 7.75 1.63 18.15 6.663 27.836 5.034 9.685 12.528 18.6 20.133 23.953 7.604 5.353 14.49 6.963 20.238 5.017l5.77 17.05c-12.697 4.3-25.788.1-36.37-7.348-10.582-7.45-19.485-18.33-25.744-30.372-3.893-7.49-6.8-15.45-8.108-23.474-16.447-.24-32.96-.625-49.57-1.178-2.164 5.224-5.78 9.34-10.246 12.565 5.82 11.84 12.81 22.992 21.11 33.396l2.597 3.252-.795 4.084c-6.046 31.008-13.87 62.623-36.97 82.58 31.778 52.62 70.812 94.726 150.777 102.636 7.516-26.908 14.15-57.853 60.483-89.71l2.422-1.663 2.937.084c40.79 1.18 61.765-5.75 71.61-18.506 4.322-5.6 7.014-13.152 8.17-22.847l-39.04-.797.366-17.996 39.19.8c-.368-8.815-1.513-18.807-3.42-30.08l-1.745-10.327 36.203-.586c-1.14-6.856-3.99-16.375-8.29-25.238-6.218-12.83-15.555-24.903-19.124-27.382l-2.123-1.477c-50.237 4.848-100.406 7.483-151.02 8.347-7.65 3.924-5.706 2.888-7.813 4.068-4.162-7.43-9.574-17.904-16.11-25.02-3.27-3.56-6.693-6.154-9.968-7.45-1.584-.625-3.133-1.01-4.807-1.086zm-157.125 40.21c-6.954 14.03-14.456 30.194-22.5 46.296-9.06 18.146-18.786 36.2-29.49 51.268-8.14 11.457-16.796 21.348-26.764 27.975 9.864 13.877 17.987 25.48 24.654 35.674 4.344-12.038 9.388-24.587 14.734-37.382 11.19-26.778 23.637-54.487 33.354-79.553 5.43-14.012 9.954-27.268 12.98-38.853-2.502-1.455-4.845-3.25-6.97-5.428zm38.093 9.92c-4.485.71-9.156.97-13.766.61-3.28 12.524-8.04 26.025-13.555 40.255-9.972 25.724-22.472 53.52-33.53 79.986-11.06 26.467-20.645 51.69-24.836 71.397-2.096 9.855-2.788 18.303-2.033 24.456.114.927.3 1.68.463 2.492 3.097-2.28 6.465-4.24 10.29-5.897 10.15-4.394 22.763-7.508 35.332-9.756 12.568-2.247 24.964-3.555 34.462-3.857.97-.03 1.77-.006 2.674-.018-10.392-58.63-2.174-142.745 4.5-199.666z",
  "hearing-disabled": "M453.395 34.029l24.582 24.582L58.605 477.983 34.023 453.4zM212.917 243.597c-10.164-11.756-24.058-17.25-37.995-15.305q-.268 14.407-.642 28.451-.416 17.101-.748 32.951l42.335-42.335a46.754 46.754 0 0 0-2.929-3.762zM189.735 415.31c7.236 3.773 19.591-3.42 28.686-10.11l10.132 13.765c-13.167 9.694-24.507 14.514-34.276 14.514a26.517 26.517 0 0 1-12.44-3.003c-9.62-5.034-15.882-15.647-19.773-31.786l-48.33 48.299c25.864 71.523 159.463 42.816 159.463-70.647 0-65.581 98.82-69.343 122.365-155.06 6.296-22.915 8.423-43.906 6.958-63.059L176.59 384.154c3.41 21.418 8.753 28.878 13.146 31.155zM157.18 256.337c.609-25.116 1.24-51.088 1.304-77.872.064-26.207 5.43-47.903 15.946-64.48a74.58 74.58 0 0 1 39.641-31.24c40.005-13.777 91.393 3.302 110.61 27.788l-13.446 10.56c-15.038-19.153-59.243-33.304-91.595-22.167-20.991 7.214-34.768 23.887-40.71 48.8a101.16 101.16 0 0 1 21.525-15.294c22.07-11.393 44.056-10.549 63.593 2.448l-9.47 14.236c-12.387-8.24-25.843-9.694-39.983-4.275-22.22 8.454-37.408 29.563-39.01 34.415q0 16.117-.321 31.797c18.789-1.785 37.15 5.824 50.607 21.375.77.898 1.518 1.807 2.234 2.726L376.078 87.169c-14.011-18.79-32.95-34.607-55.577-47.668-54.465-31.55-211.043-12.665-211.043 108.856V353.79l46.77-46.813c.15-15.444.514-32.33.952-50.639z",
  "grab": "M243.512 23.29c-27.105 18.337-53.533 32.92-82.274 45.337-2.843 17.364-3.948 34.497-4.05 51.584 28.913 15.41 56.096 32.85 83.33 49.634l7.045 4.344-3.432 7.482c-12.12 26.572-24.33 47.087-46.245 70.3l-5.184 5.512-6.46-3.904c-32.974-19.974-74.472-38.724-113.373-53.95l6.826-17.374c36.79 14.4 75.11 32.32 108.153 51.504 15.396-17.198 25.326-33.354 34.713-52.89-43.44-26.91-86.13-53.51-134.69-70.632-23.012 20.357-37.705 45.243-51.942 70.74 8.324 25.495 6.596 53.376-6.596 77.46 48.58-.593 97.994 2.23 150.666 10.26l5.658.837 1.787 5.44c8.85 26.46 11.79 54.41 8.325 83.588l-.987 8.432-8.466-.187c-40.508-.864-80.175-2.138-118.17.234 1.634 15.94-2.31 30.972-7.724 45.025 13.427 28.54 27.38 55.8 48.29 79.39 41.27-19.05 73.564-31.288 115.93-42.85-3.407-13.72-6.918-26.36-11.097-33.62-5.122-8.9-10.207-13.057-17.85-15.256-15.284-4.4-44.533 2.293-92.894 19.454l-6.243-17.594c48.907-17.354 79.702-26.894 104.283-19.82 9.133 2.628 16.884 8.004 23.066 15.46 14.487-7.627 28.415-16.79 42.053-26.996 12.34-45.92 37.29-81.42 66.626-112.107-7.226-13.52-13.208-27.204-20.563-40.613l-3.394-6.168 5-4.965c23.275-23.13 47.34-40.157 71.87-52.487l8.395 16.716c-20.952 10.53-41.503 25.913-61.795 45.152 12.41 23.91 22.263 45.5 39.457 64.826 37.488-27.124 74.943-51.39 116.84-74.938-13.96-30.473-31.345-58.357-56.286-79.462-32.2 13.38-62.527 17.39-92.61 12.29-14.223 13.25-30.094 22.23-48.756 23.337-29.017 1.722-60.74-15.74-99.174-57.672l6.858-6.295.017-.028.006.006 6.88-6.314c36.702 40.043 63.74 52.87 84.32 51.65 18.514-1.1 35.03-14.95 51.684-35.406-28.827-31.81-64.174-59.94-97.822-84.465zM39.324 277.884c-6.06.022-12.104.098-18.142.223 1.673 26.288 5.512 51.288 14.052 73.732 45.88-5.82 93.308-4.96 141.15-3.87 1.518-21.27-.253-41.69-6.058-61.212-45.528-6.565-88.59-9.03-131.002-8.873z",
  "knockout": "M358.5 283.23c-22.89 3.1-52 5.23-88.72 6.48-23.3.79-49.43 1.19-77.68 1.19-35.57 0-67.27-.63-86.89-1.09a208.69 208.69 0 0 0 8.9 58.51c22.42 74.88 81.29 125.55 139.88 125.55a99 99 0 0 0 28.48-4.16c65-19.46 98.09-101.96 76.03-186.48zm-162.38 87.28l-13.58-8.25-6 10.53-15.74-9 6.27-10.93-14-8.5 9.42-15.5 13.58 8.25 6-10.53 15.74 9-6.27 10.93 14 8.5zm98.3-25.82l-13.58-8.25-6 10.53-15.74-9 6.24-10.97-14-8.49 9.45-15.51 13.58 8.25 6-10.53 15.74 9-6.27 10.93 14 8.5zm121.79-227.27l22 18.33 24.32-15.08-10.64 26.57 21.86 18.47-28.55-1.91-10.84 26.5-7-27.75-28.54-2.1 24.17-15.23zm-.22-78.84l2.08 17.88 17.62 3.67-16.36 7.5 2 17.89-12.21-13.24-16.41 7.39L401.53 64l-12.1-13.33 17.65 3.55zm-353.07-.45L81.35 60l26.59-10.58-15.13 24.32 18.28 22-27.78-6.87-15.32 24.19-2-28.54-27.74-7.07 26.52-10.76zm353.07 205.31c-4.56 12.66-25.56 26.15-146.72 30.27-25.88.88-52.47 1.18-77.14 1.18-41.91 0-121.2-1.21-121.2-1.21v-16s79.47 1.21 121.21 1.21c24.14 0 50.12-.29 75.43-1.14 38.77-1.29 69.93-3.69 92.62-7.11 34.07-5.15 39.81-11.23 40.63-12.44-.24-.57-1.22-2.35-4.86-5.23-10.14-8-28.53-16-53.3-23.44a202.41 202.41 0 0 0-16.56-21.22c2 .51 4 1 5.88 1.53 35.17 9.36 60 19.64 73.88 30.56 6.51 5.18 13.58 13.36 10.13 23.04zm-304.81-1.51c1.5-7.33 8.84-26.5 12.41-31.92 56.35 3.86 150.85-15.72 176.38-25.16 15.21 13.25 32.71 35.84 40.61 52.19-57.31 6.52-159.43 6.65-229.43 4.9zm19.4-72.09c-10.08-.6-33.73-2.07-42.65 2 11.87 11.21 75 12.46 128.23 4.92 57.06-8.08 110-21.46 141.07-42.63 12.94-8.82 19.78-21.71 18.54-27.43-6.3-29.16-174.12-39.46-174.12-39.46s178.29 3.69 179.61 39.45c1.42 38.36-82.14 67.8-162.44 80.33-76.27 11.9-149.39 12.73-145.6-18.73 2.2-18.28 51.33-14.87 72.59-12.45-4.22 2.91-11.95 10.56-15.26 14.01zm75.88-19.13a106.28 106.28 0 0 1 42.58 4.6c-12.73 3.12-58.29 9.31-85.16 10 21.21-12.93 38.79-14.14 42.55-14.59z",
  "knocked-out-stars": "M116.2 175l5.6 22.8-15.6 17.6 23.4 1.6 11.9 20.3 9-21.8 22.8-5.1-17.9-15.1 2.1-23.4-19.9 12.4zm255.4-91.73l7.6 15.22-7.9 15.01 16.7-2.8 11.6 12.5 2.9-16.8 15.2-7.37-15.1-7.74-2.2-16.88-12 11.95zm-59.4 48.13l-6.9 18.8-18.9 5.1 15.7 12.1-.4 7.9a67.17 246.4 64.14 0 0-68.4 29.6 67.17 246.4 64.14 0 0-.3.1 67.17 246.4 64.14 0 0-148.86 94.5l-12.28-7.2L70 268.5l-17.92 15.9-23.3-5.5 9.75 22-12.61 20.4 23.9-2.5 7.05 8.3a67.17 246.4 64.14 0 0-15.94 45.6 67.17 246.4 64.14 0 0 82.27 12L119 396l-21.49 5.8 17.69 13.5-1.2 22.3 18.4-12.5 20.9 8-6.4-21.4 14.1-17.4-22.3-.7-7-10.7a67.17 246.4 64.14 0 0 72.3-20.4l6.9 18.6 14.6-22.9 27.2-.8-8.3-10.2a67.17 246.4 64.14 0 0 47.5-21.5 67.17 246.4 64.14 0 0 120.4-71.5l8.5 18-13.9 23.5 27.1-3.5 17.9 20.5 5.3-26.7 25-10.8-24-13.2-2.4-27.1-20 18.6-17.4-3.9a67.17 246.4 64.14 0 0 65.7-91.7 67.17 246.4 64.14 0 0-153.7 7l-.2-.9 12.4-15.4-19.8-.5zm-75.4 82.7a51.33 188.2 64.14 0 1 .7-.5 51.33 188.2 64.14 0 1 63.6-26.7v.2l.6-.4a51.33 188.2 64.14 0 1 23.3-7.9l10.9 4.2-2.1-6.7a51.33 188.2 64.14 0 1 95.4 1.5 51.33 188.2 64.14 0 1-58.4 76.2l-2-10.9 10-10.3-14.4-1.6-6.5-12.9-6.1 13.1-14.4 2.4 10.7 9.8-2.1 14.2 12.5-6.8 9.9 4.8a51.33 188.2 64.14 0 1-86.1 50.3 51.33 188.2 64.14 0 1-43.6 19.2l4.3-15-25.3 9.7-22.5-15.1 1.6 27-17 13.3a51.33 188.2 64.14 0 1-89.19-3.3A51.33 188.2 64.14 0 1 236.8 214.1z",
  "invisible": "M260.7 31.1c5.2.51 9.9 2.45 14.5 4.9l9.1-16.3c-6.4-3.81-13.9-6.07-20.7-7.3-.9 6.24-1.9 12.47-2.9 18.7zm-9.1-18.4c-7.6.51-14.1 2.52-21.1 6l8.3 16.7c5.1-1.88 9.6-3.72 14.6-4l-1.8-18.7zm-38.5 18.7c-5 5.17-9.8 11.69-12.7 17l16.3 9.1c3.1-4.71 5.9-9.09 9.6-12.8-4.3-4.46-9-8.78-13.2-13.3zm88.1 1.9l-14 12.4c3.8 3.98 6.6 8.63 9.3 13.4l16.7-8.5c-3.5-6.29-7.8-12.54-12-17.3zM192.4 67.4c-2.1 6.71-3.3 14.19-3.8 20.2l18.6 1.8c.6-6.22 1.4-10.74 3-16.5zm128.2 2.2c-6 1.86-12 3.42-18.1 4.9 1.1 5.58 2.2 11.79 2.7 16.6l18.7-1c-.8-7.04-1.8-14.28-3.3-20.5zm-113.2 36.6l-18.5 1.9c.4 7 2.6 14.3 4.3 20.1l17.8-5.7c-1.7-5.8-2.9-11-3.6-16.3zm97.2 1.7c-.8 5.7-2.4 11.2-4 16.2l17.5 6.6c2.3-6.7 4.1-14 5-20zm-86.7 29.4s-11.5 5.4-16.1 6.7c0 0 4.8 9.6 6.9 17.1 7.6-2.2 15.5-3.2 23.3-4.5-4.7-6.9-10.5-13.4-14.1-19.3zm75.3 1.7c-4.2 6.3-9.2 12-13.9 17.9 7.8 2.1 16 2.7 23.6 5.5 0 0 4.4-12.9 6.1-17.7-5.7-1.9-15.8-5.7-15.8-5.7zm-108.9 12.7c-6.6 4.4-11.1 8.1-16.1 13.4l13.5 12.9c4.6-4.5 7.8-7.5 12.6-10.5zm143.6 2.8l-10.8 15.2c4.6 3.1 8.7 6.9 12.3 11.1l13.9-12.5c-5.4-5.6-9.4-9.8-15.4-13.8zm-172.1 27.4c-3.5 5.7-6.3 11.8-8.7 18l17.4 6.9c2-5.4 4.5-10.7 7.5-15.6zm199.5 3.2l-16.2 9.2c2.8 5.1 5.4 10.4 7.6 15.8L364 203c-2.4-6.2-5.5-12.1-8.7-17.9zm-214.2 33.8c-1.6 6.2-3 12.7-3.8 19.2l18.4 2.8c.8-5.9 2.2-11.7 3.5-17.5zm229.1 3l-18.1 4.8c1.8 5.7 2.6 11.5 3.8 17.4l18.4-3.1c-1.1-6.4-2.3-12.8-4.1-19.1zm-235.1 35.5c-.5 6.8-.6 12.6-.6 19.3h18.7c.1-6.3.2-12.9.6-18zm241.6 2.9l-18.7 1.5c.5 5.8.8 12 .8 18l18.7-.1c-.1-7-.4-13.2-.8-19.4zm-223 34.6l-18.7 1c.4 6.4 1 12.7 1.7 19.1l18.6-2c-.8-6-1.2-12.1-1.6-18.1zm204.5 2.9c-.2 6-1 12-1.7 18l18.5 2.4c1-6.3 1.4-12.7 1.9-19.1zM139 329.6c.5 6.3 2 12.9 2.9 18.3h20.3v-18.7c-7.7-.2-15.4.1-23.2.4zm41.9-.4c-.1 6.4 0 12.3 0 18.7l19.2-.5c-.5-6.1-.9-12.1-1.2-18.2zm130 0c-.5 6.3-1 12.7-1.5 19l18.7 1.4-.2-20.4zm35.7 0v18.7h23.2c1.3-6.4 2.3-11.6 3.4-18-8.8-.9-17.7-.7-26.6-.7zm-145.3 36.9l-18.6 1.2 1.2 18.7 18.6-1.3zm106.7.7l-1.3 18.6 18.6 1.4 1.4-18.6zm-60.2 11.9v18.7h18.6v-18.7zm-44 24.7l-18.7 1.2 1.3 18.7L205 422zm101.5.7l-1.4 18.6 18.6 1.4 1.4-18.6zm-57.5 12v18.7h18.6v-18.7zm-41.6 24.6l-18.6 1.2 1.2 18.7 18.7-1.3zm96.3.6l-1.4 18.7 18.6 1.4 1.4-18.7zm-54.7 12.2v18.7h18.6v-18.7zM208.7 478l-18.7 1.2c.5 6.8.9 13.6 1.4 20.4h15.7zm91 .6l.8 21h16.4c.4-6.5 1-13.1 1.5-19.6zm-73.9 2.3v18.7h18.6v-18.7zm37.3 0v18.7h18.7v-18.7z",
  "frozen-body": "M380.7 29.4l-244.9.66c-18.2.63-25.1 16.17-25 40.81l-3.2 195.53-25.05 3.6 12.02-30.1-16.72-6.6-12 30.1-20.11-25.5-14.14 11.2 20.03 25.4-32.02 4.6 2.56 17.8 32.16-4.6-12.06 30.2 16.72 6.6 12-30.1 20.1 25.5 14.11-11.2-20.08-25.5 22.18-3.2-2.7 168c1.7 23.9 6 33.4 18 34.7l253.6 3.6c21.8 2.7 28.8-12.5 29.5-35.1l3.8-385.47c.3-19.47 1.2-39.36-28.8-40.93zm-24.4 20.77c26.3 1.35 31.9 39.46 31.6 57.13-5.6 104.2-3.9 209.5-5 314.3-.6 20.4-19.5 44.3-38.7 44.7-61.8 1.3-125.4 2.8-189.9-.8-10.7-.6-30.7-11.6-30.4-33.2l5.4-344.72c-.1-22.23 23.6-34.1 39.5-33.68 67.6 1.77 131.8 1.54 187.5-3.73zm98.4 7.4l-17 5.89 5.4 15.5-16.1-3.1-3.4 17.69 16.1 3.09L429 109l13.6 11.9 10.7-12.4 5.4 15.5 17-5.9-5.4-15.5 16.1 3.1 3.4-17.74-16.1-3.1 10.7-12.4-13.6-11.79-10.7 12.39-5.4-15.49zm-254 10.81c-15.8.12-41.6 10.71-48.8 30.02-16.2 43.3 5.1 132.8 18.6 144.5 4 3.5-3.1-100.9 39.7-159.47 7.5-10.3 1.3-15.13-9.5-15.05zm55.5 84.32c-17.2 0-32.5 18.4-32.5 42.5 0 12.4 4.1 23.4 10.3 31l6.2 7.8-9.9 1.5c-9.4 1.5-15.8 6-21.1 13.1-5.3 7.1-9.2 16.9-11.6 28.4-4.7 20.9-4.8 46.6-4.8 69h25.9l6.3 98h59.7l7.2-98h27.3c-.1-22.1-1.2-47.5-6.3-68.3-2.8-11.3-6.7-21.2-12-28.4-5.1-7.1-11.4-11.6-19.9-13.2l-9.7-1.8 6.4-7.5c6.4-7.8 10.8-18.9 10.8-31.6 0-22.7-13.7-40.4-29.1-42.5h-3.2zm104.3 189.2c-1.8.9-24.5 78.7-35.2 96.4-6.9 11.4 26 3.8 34.7-6.3 11.4-13.5 6.4-82.3.6-90.1h-.1zm95.6 32.2l-17.8 3 2.5 15.2-13.5-9.1-10 15 19.1 12.9-12.8 7.8 9.4 15.4 13.4-8.2 3.8 22.7 17.8-3-2.5-15.2 13.5 9.1 10-15-19.1-12.9 12.8-7.8-9.4-15.4-13.4 8.2-3.8-22.7z",
  "stoned-skull": "M246.008 18.742C134.098 18.74 55.435 57.028 41.34 99.412h.002c-25.93 77.97 72.846 117.983 216.416 92.307 78.262-14 182.29 16.69 123.08 80.35 151.465-68.768 22.753-120.352-128.742-102.648-88.326 10.322-160.02 11.012-170.92-37.805-7.92-35.467 76.538-71.817 167.17-77.25 89.626-5.373 183.32 37.95 170.533 64.828-17.172 36.097-126.9 7.75-120.308-25.113 2.21-11.017 19.864-15.988 42.05-14.6-30.58-10.615-72.8-11.888-79.427 12.846-4.788 17.872 27.71 42.46 72.418 53.73 54.674 13.782 115.05 5.32 115.05-46.136 0-44.9-92.297-81.18-202.655-81.18zM234.928 214.9c-53.913.166-99.455 27.145-110.98 70.15-7.384 27.56 1.155 56.586 19.86 81.18 2.062 2.712-.42 8.23-3.505 11.094-51.883 48.172-12.11 89.938 25.113 51.393-16.988 47.312 24.365 66.46 46.72 24.53-2.453 47.795 41.422 54.253 51.977 8.76 12.305 50.245 66.506 34.658 47.305-33.29-1.426-5.044.676-9.273 4.672-10.506 33.486-10.338 58.973-33.09 67.164-63.66 5.56-20.75 2.315-42.26-7.766-62.013l-56.636 13.39 38.91-38.91c-18.736-20.818-45.76-37.6-77.88-46.206-13.436-3.6-26.748-5.462-39.712-5.837v-.004c-1.756-.052-3.503-.075-5.242-.07zm-37.04 65.096c3.502.035 7.058.51 10.598 1.457 22.658 6.07 36.103 29.36 30.032 52.018-6.07 22.658-29.36 36.103-52.018 30.032-22.657-6.07-36.102-29.36-30.03-52.018 5.12-19.117 22.5-31.676 41.417-31.488zm2.782 40.19c-7.255 0-13.137 5.883-13.137 13.136 0 7.253 5.882 13.133 13.137 13.133 7.255 0 13.137-5.88 13.137-13.133 0-7.255-5.882-13.136-13.137-13.136zm96.088 17.546c2.542.026 5.124.37 7.693 1.057 16.445 4.405 26.202 21.307 21.796 37.75-4.406 16.445-21.308 26.204-37.752 21.798-16.443-4.406-26.2-21.308-21.795-37.752 3.717-13.874 16.33-22.99 30.058-22.854zm-51.955 24.47c8.905 23.324 15.9 66.205-16.97 56.83-31.33-8.898-.897-41.16 16.97-56.83z",
  "foot-trip": "M18.184 20.438V85.28c59.784 30.143 127.947 55.057 210.533 74.077-31.71-36.525-60.99-68.18-89.227-96.8 6.367 12.655 11.006 27.283 14.395 44.904-53.547-19.78-84.892-48.78-116.98-87.022h-18.72zm267.673.246c-22.315 31.524-48.202 61.03-75.712 89.248 16.454 18.16 33.494 37.59 51.363 58.64l17.558 20.682-26.57-5.484c-33.474-6.91-64.738-14.737-94.137-23.436-26.238 24.524-52.843 48.348-78.362 71.99l.34-.045c2.687 19.993 14 43.568 30.77 62.896 16.767 19.328 38.787 34.328 62.01 39.037l5.933 1.203 1.327 5.908c8.72 38.83 40.225 72.713 81.742 93.37 38.61 19.21 85.43 26.714 128.683 16.986-2.273-10.32-7.216-20.79-14.424-29.133-31.11-33.678-56.284-72.403-74.218-113.858-28.463-2.496-46.867 8.613-71.127 25.195l-10.545-15.43c22.512-15.387 44.72-28.565 74.05-28.744-2.307-6.2-4.458-12.45-6.44-18.745-26.75-9.675-47.364-3.717-75.018 5.998l-6.195-17.63c18.554-6.52 36.657-11.973 55.955-11.724 7.425.095 15.028 1.043 22.9 3.09 2.322-3.465 4.734-6.903 7.23-10.31-18.026-14.307-38.087-17.633-58.665-18.124l.445-18.682c22.394.535 47.575 4.742 69.678 22.074 8.265-10.045 17.24-19.77 26.74-29.13-15.804-17.233-31.818-36.77-48.746-59.553l-14.615-19.67 24 4.945c37.017 7.626 69.67 15.866 99.21 24.832 33.186-23.086 68.577-41.592 101.955-53.67V20.684H285.857zm27.303 125.37c10.444 13.26 20.557 25.25 30.55 36.257l-.224-.128 93.29 121.527-12.57-50.4c20.554 14.263 42.67 27.353 67.788 41.01v-43.08c-40.85-13.435-65.915-26.845-98.795-65.527 22.163-.41 41.016.42 57.75 2.324-38.986-15.8-83.21-29.64-137.79-41.984zM64.22 247.043c-8.06 7.607-15.976 15.208-23.695 22.82 8.767 29.856 31.006 68.292 66.934 88.683l32.05-16.92c-16.164-8.44-30.58-20.443-42.518-34.203-15.8-18.212-27.433-39.442-32.77-60.38zm75.462 94.675l3.107 10.934c16.594 58.413 65.493 102.965 124.8 125.227 33.94 12.74 71.068 18.028 107.03 14.583 10.16-2.584 15.664-11.107 17.17-21.865-47.083 9.794-96.675 1.386-137.995-19.172-43.536-21.66-78.302-57.094-90.18-100.385-8.315-2.186-16.317-5.36-23.933-9.32z",
  "imprisoned": "M81 17.656v15.22c-11.175 4.177-18.906 15.608-18.906 28.343 0 12.734 7.73 24.165 18.906 28.343v23.374c-11.175 4.178-18.906 15.61-18.906 28.344 0 12.736 7.73 24.167 18.906 28.345v24.47c-11.175 4.177-18.906 15.607-18.906 28.343 0 12.735 7.73 24.165 18.906 28.343v20.407l-15.875-4.03-43.063 120.906c-.01.034-.022.06-.03.093-2.42 9.276-.887 15.685 2.374 20.656 3.274 4.99 8.77 8.62 15.063 10.188 6.292 1.567 13.143.948 18.686-1.844 5.544-2.79 10.056-7.47 12.438-15.906l.125-.438.155-.406 26.28-67.75 3.064-7.875 8.155 2.25 54.875 15.19 5.656 1.56 1.063 5.72 26.624 143.625h15.5v.063h89.594v-.063h15.406L343.72 349.5l1.06-5.72 5.658-1.56 54.875-15.19 8.156-2.25 3.06 7.876 26.283 67.75.156.406.124.438c2.382 8.437 6.862 13.115 12.406 15.906 5.544 2.792 12.425 3.41 18.72 1.844 6.292-1.567 11.787-5.198 15.06-10.188 3.263-4.97 4.797-11.38 2.376-20.656l-.03-.094-43.063-120.906-14.563 3.72V250.78c11.184-4.177 18.938-15.607 18.938-28.343 0-12.735-7.754-24.165-18.938-28.343v-24.47c11.184-4.177 18.938-15.608 18.938-28.343 0-12.734-7.754-24.165-18.938-28.343V89.564c11.184-4.178 18.938-15.61 18.938-28.344 0-12.736-7.754-24.167-18.938-28.345v-15.22h-18.688v15.22c-11.175 4.178-18.906 15.61-18.906 28.344 0 12.734 7.73 24.165 18.906 28.343v23.374c-11.175 4.178-18.906 15.61-18.906 28.344 0 12.736 7.73 24.167 18.906 28.345v24.47c-11.175 4.177-18.906 15.607-18.906 28.343 0 12.735 7.73 24.165 18.906 28.343v24.845l-84.093 21.438c.79 4.353 1.217 8.83 1.217 13.406 0 41.343-33.718 75.06-75.062 75.06-41.344 0-75.063-33.717-75.063-75.06 0-4.49.426-8.88 1.188-13.158l-84.406-21.5h.594v-25.03c11.183-4.18 18.937-15.61 18.937-28.345s-7.754-24.165-18.938-28.343v-24.47c11.184-4.177 18.938-15.608 18.938-28.343 0-12.734-7.754-24.165-18.938-28.343V89.564c11.184-4.178 18.938-15.61 18.938-28.344 0-12.736-7.754-24.167-18.938-28.345v-15.22H81zm9.344 32.22c4.922 0 9.594 4.528 9.594 11.343 0 6.813-4.673 11.343-9.594 11.343-4.92 0-9.563-4.53-9.563-11.344 0-6.816 4.642-11.345 9.564-11.345zm334.312 0c4.922 0 9.594 4.528 9.594 11.343 0 6.813-4.673 11.343-9.594 11.343-4.92 0-9.562-4.53-9.562-11.344 0-6.816 4.64-11.345 9.562-11.345zm-334.312 80.06c4.922 0 9.594 4.53 9.594 11.345 0 6.816-4.673 11.345-9.594 11.345-4.92 0-9.563-4.53-9.563-11.344 0-6.813 4.642-11.343 9.564-11.343zm334.312 0c4.922 0 9.594 4.53 9.594 11.345 0 6.816-4.673 11.345-9.594 11.345-4.92 0-9.562-4.53-9.562-11.344 0-6.813 4.64-11.343 9.562-11.343zM90.344 211.096c4.922 0 9.594 4.53 9.594 11.344 0 6.814-4.673 11.343-9.594 11.343-4.92 0-9.563-4.528-9.563-11.343 0-6.814 4.642-11.343 9.564-11.343zm334.312 0c4.922 0 9.594 4.53 9.594 11.344 0 6.814-4.673 11.343-9.594 11.343-4.92 0-9.562-4.528-9.562-11.343 0-6.814 4.64-11.343 9.562-11.343zm-167.28 43c-31.245 0-56.376 25.13-56.376 56.375 0 19.348 9.646 36.356 24.406 46.5v-19.626h18.688v27.906c4.257 1.02 8.702 1.594 13.28 1.594 4.782 0 9.418-.61 13.845-1.72v-27.78h18.686v19.22c14.44-10.188 23.844-26.995 23.844-46.095 0-31.245-25.13-56.376-56.375-56.376z",
  "sleepy": "M249.094 18.25c-42.675 0-81.852 25.486-110.938 68.438C109.07 129.637 90.72 189.74 90.72 256.28c0 66.543 18.35 126.643 47.436 169.595s68.263 68.47 110.938 68.47 81.883-25.518 110.97-68.47c29.084-42.952 47.436-103.052 47.436-169.594 0-66.54-18.352-126.64-47.438-169.592C330.978 43.736 291.77 18.25 249.094 18.25zm-128.97 241.313c18.356 18.096 37.528 26.765 55.72 27.562 18.19.797 35.927-6.096 52.125-21.5l12.874 13.53c-19.214 18.274-42.25 27.658-65.813 26.626-23.56-1.03-47.1-12.3-68-32.905l13.095-13.313zm264.782 0l13.125 13.312C377.135 293.48 353.564 304.75 330 305.78c-23.563 1.033-46.598-8.35-65.813-26.624l12.875-13.53c16.2 15.403 33.934 22.296 52.125 21.5 18.192-.798 37.365-9.467 55.72-27.563zM251.562 371.656c36.423-.156 72.996 19.144 77.438 58.406-51.33 13.296-102.67 12.767-154 0 3.858-38.638 40.14-58.25 76.563-58.406z",
  "tired-eye": "M255.7 136.9c-87.5 0-147.7 38.5-207.05 106.3 67.05-19.8 134.05-31.6 200.55-32.7 2.4 0 4.8-.1 7.2-.1 62.2-.3 124 8.7 185.3 29.3-18.3-18.2-34.6-37.8-53.6-54.8-30.6-27-67.4-48-132.4-48zm34.1 93.1a37.23 37.23 0 0 1 3.1 15 37.23 37.23 0 0 1-1.7 10.9 18.61 18.61 0 0 0-16.9-10.9 18.61 18.61 0 0 0-18.6 18.7 18.61 18.61 0 0 0 10.9 16.9 37.23 37.23 0 0 1-10.9 1.6 37.23 37.23 0 0 1-37.3-37.2 37.23 37.23 0 0 1 3-14.6c-9.9.6-19.8 1.5-29.6 2.5-.8 4-1.2 8-1.2 12.1 0 36.1 29 65 65.1 65 36.1 0 65-28.9 65-65 0-4.3-.4-8.6-1.3-12.7-9.8-1.1-19.8-1.8-29.6-2.3zm49.2 4.7c.4 3.4.6 6.8.6 10.3 0 46.2-37.7 83.9-83.9 83.9s-83.8-37.7-83.8-83.9c0-3.3.2-6.5.6-9.7-42 5.8-84.03 15.5-126.42 28.3 65.52 32.2 137.42 72.7 209.62 72.7 61.2 0 121.5-14 204-70-40.1-15.5-80.3-25.9-120.7-31.6zm126.9 50.2c-15.2 10.1-29.9 18.9-44 26.6-64 74.6-160.7 104.3-267.4 108.7l.9 18.9c110.3-4.6 214-36.4 282.2-117.1-19.2 52.3-61.3 92.6-104.6 134.4l13.2 13.6c53.4-51.6 110-104.8 119.7-185.1z",
  "hidden": "M16.375 17.22v94.28l20.47 14.25 6.374-32.063 50.468 33.22L71.844 37.03l29.53 14.032L91.22 17.22H16.374zm119.72 0l19.843 42.03-42.032 46.72H155l4.656 39.718L180.686 120l10.408 61.938 38.75-56.72 25.22 32.657 24.186-91.156 33.78 21.124.595-50.78 47.656 24.436-3.03 67.5 28.438-41.813 12.78 22.126 60.157-64.25 1.188 44.187 33.875-42.625V17.22H136.094zM85.468 186.03c-16.63.038-34.107 1.616-52.345 4.376l-7.906 1.188-.064 7.97c-.35 40.24 4.84 67.31 16.125 85.936 11.287 18.627 29.17 27.313 48.626 29.938 6.937.935 14.17 1.266 21.656 1.218v-92.47c-18.67 4.285-32.593 20.996-32.593 40.97 0 12.76 5.68 24.195 14.655 31.906-.407-.048-.817-.102-1.22-.156-16.03-2.162-26.822-7.34-35.155-21.094-7.72-12.74-12.852-34.287-13.313-67.968 14.533-1.918 28.44-3.073 41.47-3.094 25.72-.042 48.403 3.894 67.593 12.78 27.768 12.86 49.145 36.087 63.406 75.626-23.567-1.313-45.838.293-65.906 1.97 7.748-7.628 12.563-18.238 12.563-29.97 0-20.04-14.044-36.785-32.813-41v91.75c29.98-2.004 63.35-7.024 98.438-3.187l13.968 1.53-4-13.47c-15.143-51.256-42.066-83.663-77.812-100.217-22.342-10.347-47.66-14.594-75.375-14.532zm347.624 0c-27.716-.06-53.034 4.186-75.375 14.532-35.748 16.555-62.67 48.962-77.814 100.22l-3.97 13.468 13.94-1.53c35.57-3.89 69.386 1.335 99.687 3.28v-92.125c-19.397 3.735-34.063 20.795-34.063 41.28 0 11.726 4.822 22.344 12.563 29.97-20.063-1.682-42.327-3.31-65.875-2 14.26-39.522 35.645-62.737 63.406-75.594 19.19-8.886 41.87-12.822 67.594-12.78 13.038.022 26.924 1.173 41.468 3.094-.46 33.68-5.624 55.228-13.344 67.97-8.333 13.753-19.093 18.93-35.125 21.092-.41.056-.832.107-1.25.156 8.984-7.71 14.688-19.137 14.688-31.906 0-19.525-13.332-35.927-31.375-40.656v92.156c7.04.004 13.86-.335 20.406-1.22 19.458-2.623 37.37-11.31 48.656-29.936 11.287-18.627 16.443-45.695 16.094-85.938l-.062-7.968-7.875-1.188c-18.24-2.76-35.747-4.338-52.376-4.375zm37.937 139.19l-2.717 35.124-80.407-4.063 78.375 66.25-39.874 9.44 68.28 27.03.002-105.406-23.657-28.375zm-131.124 12.03L274.5 422.53l-12.28-42.06-29.19 96.936-50.218-67.72-14.593 85.845h257.53l-6.406-34.467-53.156 19.875-9.344-53.157-16.938 13.44V337.25zm-300.78 15.188l-22.75 19.843v123.25h130.06l-16.186-76.5-13.875 16.72-24.688-54.125-33.28 54.344-19.282-83.533z",
  "cracked-shield": "M53.156 25.78c30.55 26.034 52.813 95.137 52.813 176.47 0 44.36-6.922 84.657-17.814 116.688 31.134 71.43 85.946 122.39 179.906 175.28 91.558-48.747 144.024-96.565 173.75-167.593-12.5-33.06-20.28-76.47-20.28-124.375 0-81.333 22.262-150.436 52.812-176.47-41.924 9.324-83.858 16.318-125.78 20.595L277.904 181.72l46.47 20.655L209.312 391.72l41.468-169.595-22.53-10.25-71.375 19.938 59.406-50.22L259.938 51.22c-68.92.347-137.86-7.508-206.78-25.44z",
  "surprised": "M119.75 21.125l46.313 85.97L19.53 77.904l110.595 88.22-95.53 21.906 118.81 32.532-54.218 49.032 89.876-7.22c-1.908-9.424-2.938-19.26-2.938-29.405 0-33.145 10.464-63.34 27.875-85.595 17.41-22.254 42.197-36.688 69.813-36.688.447 0 .898.024 1.343.032L258.25 26.312 234.78 93.72 119.75 21.124zm164.063 108.25c-21.154 0-40.524 10.877-55.094 29.5-14.572 18.623-23.907 44.906-23.907 74.094 0 30.247 10.36 57.38 25.937 76.155l10.125 12.22-15.594 2.936c-44.37 8.354-65.334 25.41-77.5 54.033-11.426 26.885-13.802 65.837-14.06 115.625h46.186v-50.75h18.688v50.75h167.53v-50.75h18.72v50.75h50.53c-.03-50.187-.558-90.043-10.937-117.282-11.042-28.982-31.384-46.105-79.75-53.72l-15.875-2.498 10.032-12.532c14.82-18.577 23.97-45.282 23.97-74.937-.002-29.19-9.337-55.472-23.908-74.095-14.57-18.623-33.94-29.5-55.094-29.5zM251.905 193.5c12.803 0 23.188 17.03 23.188 38.063 0 21.035-10.385 38.093-23.188 38.093-12.802 0-23.187-17.058-23.187-38.094 0-21.035 10.384-38.062 23.186-38.062zm64.406 0c12.803 0 23.188 17.03 23.188 38.063 0 21.035-10.385 38.093-23.188 38.093-12.802 0-23.187-17.058-23.187-38.094 0-21.035 10.385-38.062 23.188-38.062z",
  "meditation": "M263.375 19.375c-11.768 0-22.676 6.137-31.156 17.22-7.267 9.494-12.397 22.54-13.72 37.25 11.14-4.926 22.473-7.91 33.813-9V83.25c-10.965 1.377-22.008 5.008-33.157 11.03 1.968 12.487 6.703 23.502 13.063 31.814 8.48 11.082 19.387 17.22 31.155 17.22s22.707-6.138 31.188-17.22c6.167-8.06 10.783-18.667 12.843-30.688-12.07-6.832-24.194-10.997-36.406-12.344V64.75c12.676 1.087 25.22 4.516 37.344 10.188-1.155-15.158-6.336-28.614-13.78-38.344-8.482-11.082-19.42-17.22-31.19-17.22zm-46.594 117.25c-10.442 4.8-18.39 11.182-22.593 18.47l-.375-.095-41.625 64.438-50.656-21.97c-29.375-16.118-61.574 24-30.624 41.688l94.47 44.063 38.03-50.064c18.7 33.703 16.77 67.43-10.97 101.156-8.344-.642-16.37-.958-23.967-.906-40.312.278-68.942 10.254-73.907 28.78l.03.002c-4.44 16.58 10.992 36.67 39.126 55.28 55.675 29.297 95.38 38.468 156.968 42.344h1.562l.438.125c.424.026.823.07 1.25.094l-.032.314 92.063 28.72-22.19-53.72L183.595 375.5l5.875-17.72 71.81 23.845 71.845-23.844L339 375.5l-48.094 15.97 94.438 31.374c33.494-20.046 52.528-42.468 47.656-60.656-5.95-22.21-45.925-32.107-99.25-27.782-26.392-33.215-26.196-66.41-9.53-99.625L361 283.22l94.47-44.064c30.95-17.687-1.25-57.806-30.626-41.687l-50.688 21.968L332.562 155h-.062c-4.217-7.246-12.135-13.596-22.53-18.375-.2.27-.392.547-.595.813-11.268 14.725-27.633 24.562-46 24.562s-34.732-9.837-46-24.563c-.203-.265-.394-.543-.594-.812zm-63.686 311l-16.72 40.5 69.876-21.78c-17.624-4.574-34.93-10.634-53.156-18.72z",
  "spider-web": "M20.45 18.484L77.59 90.588C74.865 139.18 53.842 176.38 25.2 210.62l-6.716-1.76v19.32l2.557.672c15.35 45.065 9.088 90.827 1.82 138.294l-4.376 2.047v20.63l9.18-4.294c6.516 10.707 13.658 27.047 19.06 41.33 4.283 11.33 7.474 20.984 9.253 26.535l-37.493 37.69v2.43h23.942l28.55-28.7c9.27-.363 41.77-1.473 82.7-.75 46.744.825 102.612 4.3 139.05 13.667l5.08 15.784h19.632l-7.43-23.088c35.94-41.51 71.912-80.525 131.734-102.34l51.774 20.486v-20.097l-42.983-17.008c-6.374-39.21 12.755-76.665 30.62-116.68l12.363-2.585v-19.092l-6.323 1.323-5.45-2.803C425.656 182.8 405.41 133.64 388.444 78.93l44.184-60.446h-23.15l-38.6 52.81c-58.273 1.254-112.475-2.463-154.446-37.79l-2.274-15.02h-18.9l2.838 18.75C170.96 66.224 140.532 85.188 93.512 80.59l-49.22-62.106H20.448zm199.917 41.004c40.608 26.304 88.498 30.894 136.754 30.63l-33.14 45.34c-36.588.396-69.856-3.034-95.845-24.638l-7.768-51.332zm-18.834.44l8.29 54.775c-17.815 18.616-37.294 30.18-67.995 26.854L108.752 99.82c38.593-.74 68.358-17.144 92.78-39.892zM374.857 97.52c15.536 46.967 37.05 92.69 84.55 122.722l-51.768 10.82-.816-.417c-37.27-19.145-50.445-51.64-61.935-88.83l-.716-2.315 30.683-41.98zm-280.74 13.918l34.393 43.398c-2.523 29.583-15.404 52.66-33.14 74.207L44.966 215.81c23.714-29.774 42.64-63.393 49.152-104.373zm137.848 24.69c23.936 13.694 51.05 17.4 78.404 17.948l-32.91 45.028c-15.058-6.364-26.137-17.753-38.57-30.325l-2.343-2.37-4.582-30.28zm-18.778.81l5.592 36.955c-11.176 7.5-24.436 12.15-39.046 15.492l-22.902-28.897c22.71-1.395 41.095-10.68 56.356-23.55zm117.38 21.173c9.746 29.155 23.146 58.017 50.58 78.49l-55.928 11.69c-12.997-11.182-19.977-24.734-27.156-39.89l-1.67-3.53 34.174-46.76zm-186.432 16.443l19.142 24.154-.078.71c-1.93 17.365-8.877 29.63-16.65 43.063l-31.536-8.28c13.212-17.356 23.94-36.828 29.12-59.647zm77.674 19.353l6.012 39.742c-3.617.69-7.056 1.875-10.25 3.48l-25.177-31.767c10.19-2.75 20.13-6.345 29.414-11.454zm19.36 3.043c7.355 6.578 15.52 12.722 25.152 17.39l-15.834 21.662c-1.176-.493-2.377-.94-3.607-1.318l-5.71-37.735zm-62.75 20.864l24.91 31.43c-1.593 2.197-2.96 4.566-4.08 7.07l-33.914-8.902c4.955-8.757 9.83-18.253 13.084-29.598zm105.525 4.082c5.12 10.415 11.104 21.095 19.653 30.913l-31.143 6.508c-1.58-4.496-3.943-8.624-6.937-12.21l18.427-25.212zM42.172 234.4l48.873 12.83c9.227 28.215 5.795 57.08 1.2 87.448L43.173 357.64c5.95-40.147 10.29-81.414-1-123.24zm416.142 5.162c-14.933 32.635-30.114 66.733-27.433 104.13l-43.74-17.307c-3.6-25.016 8.776-49.445 20.725-76.278l50.45-10.544zm-346.576 13.1l27.614 7.248.562 1.4c6.1 15.133 5.383 31.772 2.9 49.708l-30.318 14.185c3.214-23.512 4.976-47.812-.758-72.54zm273.295 2.217c-9.043 19.817-17.797 40.803-17.252 63.847l-36.587-14.477c-.004-13.148 1.395-22.84 9.12-33.92l4.98-7.144 39.74-8.307zm-224.36 10.628l35.237 9.252c.22 3.636.94 7.135 2.078 10.44l-35.27 16.503c1.05-11.9.927-24.048-2.044-36.195zm159.16 3c-4.625 9.433-6.38 18.89-6.948 28.498l-39.278-15.54c.266-1.125.47-2.273.64-3.43l45.585-9.528zm-54.796 29.662l36.504 14.443c-8.91 4.58-17.316 10.536-24.677 16.16-3.907 2.986-7.107 5.602-9.886 7.942l-10.102-31.397c3.04-2 5.786-4.408 8.162-7.148zm-58.12 3.484L169.26 339.51c-2.558-6.2-6.018-11.147-9.588-15.235l.088-.556 47.154-22.066zm17.73 8.672c3.377.94 6.93 1.455 10.607 1.455 1.35 0 2.686-.067 4.002-.2l10.473 32.54c-13.314-.16-37.613.076-61.693 3.01l36.61-36.804zm103.486 12.81l25.363 10.034c-29.4 14.92-50.376 35.896-69.252 57.2L273.2 356.05c3.554-3.174 8.73-7.63 15.01-12.427 11.42-8.727 26.208-17.7 35.685-19.627l4.238-.86zM141.635 332.2l1.517 1.525c5.848 5.875 9.973 10.303 11.223 20.75l-31.143 31.308c-.35-2.27-.738-4.63-1.2-7.142-2.01-10.95-4.448-22.942-9.325-32.904l28.928-13.535zm235.928 10.493l39.218 15.518c-49.423 22.5-82.915 56.684-113.45 91.47l-12.435-38.647c24.103-27.838 47.673-53.616 86.668-68.34zM95.577 353.75c3.002 6.837 6.222 18.17 8.076 28.266 1.582 8.61 2.5 16.08 2.98 20.45l-35.882 36.075c-1.68-4.98-3.777-10.96-6.55-18.29-5.374-14.216-11.993-30.012-19.61-42.64l50.986-23.86zm150.863 9.148c3.968-.006 6.814.03 9.35.065l10.396 32.3c-26.257-4.15-58.633-4.19-87.057-3.185-15.575.55-28.004 1.327-37.857 2.065l24.108-24.237.95-.23c23.746-5.79 59.86-6.746 80.11-6.778zm-42.192 47.39c24.924-.053 50.366 1.266 68.416 5.103l13.428 41.727c-38.708-8.23-88.984-10.977-132.086-11.738-27.222-.482-49.237-.188-63.87.173l30.8-30.963c7.765-.757 30.71-2.842 58.853-3.836 7.9-.28 16.15-.45 24.458-.467z",
  "run": "M372.97 24.938c-8.67.168-17.816 3.644-26.69 10.28-12.618 9.44-24.074 25.203-30.5 44.844-6.424 19.642-6.48 39.12-1.874 54.157 4.608 15.036 13.375 25.225 24.97 29 11.593 3.772 24.724.72 37.343-8.72 12.618-9.44 24.074-25.234 30.5-44.875 6.424-19.642 6.512-39.12 1.905-54.156-4.607-15.038-13.404-25.196-25-28.97-2.9-.944-5.88-1.465-8.938-1.563-.573-.018-1.14-.01-1.718 0zm-155.69 69.78c-21.696.024-43.394 2.203-65.093 7.094-24.91 29.824-43.848 60.255-52.875 98.47l37.376 17.812c8.273-30.735 21.485-53.817 43.375-77 22.706-7.844 45.418-6.237 68.125 1.5-74.24 65.137-51.17 120.676-80.344 226.47-42.653 17.867-85.098 20.53-123.25-.002L23 415.625c59.418 27.09 125.736 29.818 190.844 0 20.368-43.443 27.214-88.603 25-132.906C295.31 354.663 323.11 398.2 338.78 498.56h57.94c-3.12-14.706-6.21-28.394-9.345-41.218-22.522-92.133-47.263-139.63-100.22-198.406 9.695-36.13 22.143-59.665 52.44-74.282 11.167 19.767 29.982 36.682 51.092 48.906l97.375 1.563.47-41.03L402 191.968c-8.05-5.556-14.925-11.73-20.75-18.314-14.886 9.08-32.024 12.563-48.156 7.313-18.422-5.997-31.143-21.962-37.063-41.282-3.482-11.37-4.742-24.05-3.686-37.25-25.017-4.884-50.047-7.746-75.063-7.72z",
  "falling": "M221.313 16a23.682 23.695 0 0 0-23.688 23.688v106.406a23.682 23.695 0 0 0 2.156 9.72 23.682 23.695 0 0 0 3.157 13.81l41.75 71.626-79 55.438 6.094-48.625a23.682 23.695 0 0 0-8.186-20.97l-66.28-81.937a23.682 23.695 0 0 0-33.314-3.5l-9.188 7.438a23.682 23.695 0 0 0-3.53 33.344l59.78 73.906-11.25 89.937a23.682 23.695 0 0 0 12.47 23.876l37.468 53.47a23.695 23.682 1.57 0 0 2.344 2.812 23.682 23.695 0 0 0 13.594 20.062L262 491.53a23.682 23.695 0 0 0 9.97 2.22 23.682 23.695 0 0 0 23.53-2.063l87.156-60.937a23.682 23.695 0 0 0 5.844-33l-6.78-9.688a23.682 23.695 0 0 0-32.97-5.875l-72.406 50.657-59.063-27.625 120.595-84.626a23.695 23.682 1.57 0 0 5.53-5.5 23.682 23.695 0 0 0 14.626-13.594l37.22-91.53 87.813-44.845a23.694 23.682 1.18 0 0 10.312-31.875L488 122.687a23.694 23.682 1.18 0 0-31.875-10.343l-94.688 48.375a23.694 23.682 1.18 0 0-9.843 9.436 23.682 23.695 0 0 0-8.344 10.47l-27.375 67.31-5.22-7.436a23.682 23.695 0 0 0-3-8.844l-50.81-87.094V39.688A23.682 23.695 0 0 0 233.154 16h-11.843zM77.75 376A59.994 60 0 0 0 16 436a59.994 60 0 1 0 120 0 59.994 60 0 0 0-58.25-60z",
  "fog": "M175.8 27.6c-54.4 0-160.07 32-160.07 32s24.03 7.26 54.98 14.86C52.11 76.55 22.26 91.2 22.26 91.2s34.61 17 52.52 17c17.98 0 52.72-17 52.72-17s-8.3-4.05-18.8-8.19c24.2 4.88 48.6 8.59 67.1 8.59 43.6 0 119.2-20.32 147.9-28.48 13.8 4.98 34.8 11.68 48 11.68 21.2 0 62-17 62-17s-40.8-17-62-17c-15.2 0-40.5 8.8-53.5 13.72C285.8 45.5 216.5 27.6 175.8 27.6zm145.1 57.1c-34.2 0-100.4 17-100.4 17s66.2 17 100.4 17c34.1 0 100.4-17 100.4-17s-66.3-17-100.4-17zm-167.7 57.1c-34.2 0-100.46 17-100.46 17s66.26 17 100.46 17c19.4 0 49.3-5.5 71.5-10.3-15.4 7.4-26.5 13.6-26.5 13.6s9.1 5.1 22.2 11.5c-35.1 3.9-80.9 15.7-80.9 15.7s66.2 17 100.4 17c15.1 0 36.6-3.4 55.9-7.1.9.1 1.9.1 2.8.1 23.9 0 63.4-18.2 85.1-29.1 4.2.3 8.1.5 11.7.5 34.1 0 100.4-17 100.4-17s-66.3-17-100.4-17c-11 0-25.4 1.8-39.7 4.2-19.6-8.4-41.6-16.1-57.1-16.1-14.7 0-35.4 6.9-54.1 14.8-19.1-4.6-64.8-14.8-91.3-14.8zm195.5 81.8c-46.2 0-136.1 32-136.1 32s31.7 11.3 67.2 20.5c-4-.2-7.8-.3-11.4-.3-60.1 0-176.95 25.3-176.95 25.3s116.85 25.4 176.95 25.4c21.1 0 49.2-3.1 76.8-7.2-27.5 9.1-53.1 21.1-53.1 21.1s66.2 31 100.4 31c34.1 0 100.4-31 100.4-31s-56.1-26.3-91.7-30.5c25.8-4.8 44.2-8.8 44.2-8.8s-36.1-7.8-78.5-14.8c48.2-5.9 118-30.7 118-30.7s-89.9-32-136.2-32zm-253.37 3.2c-21.1 0-61.88 25.7-61.88 25.7s40.78 25.6 61.88 25.6c21.17 0 62.07-25.6 62.07-25.6s-40.9-25.7-62.07-25.7zm81.77 119.6c-21.1 0-61.9 25.7-61.9 25.7s15 9.4 31.4 16.8c-4.8-.5-9.3-.7-13.3-.7-34.2 0-100.43 17-100.43 17s37.91 9.7 71.23 14.5c-17.97 4.4-39.56 15-39.56 15s34.61 17 52.56 17c18 0 52.7-17 52.7-17s-15.5-7.6-31.2-12.6c35.2-1.5 95.1-16.9 95.1-16.9s-19.9-5.1-43.6-9.7c21.6-6.2 49-23.4 49-23.4s-40.9-25.7-62-25.7zm238.3 75.4c-21.1 0-61.9 17-61.9 17s16.6 6.9 34 11.9c-35.6 2.2-92 16.7-92 16.7s66.2 17 100.4 17c34.1 0 100.4-17 100.4-17s-33.7-8.6-65.4-13.6c21.1-4.5 46.5-15 46.5-15s-40.9-17-62-17z",
  "spiral-bloom": "M261.826 23.342c-2.1.014-4.186.044-6.262.09-116.232 2.562-195.636 54.744-216.322 111.95-11.82 32.69-6.027 67.12 23.305 99.196 19.405 21.22 49.525 41.114 91.818 57.072-12.872-43.693-18.494-87.863-11.482-132.302l.3.047c1.81-10.37 6.832-20.448 14.112-29.23 29.632-35.742 94.642-59.715 158.1-48.42 77.656 13.824 128.62 37.135 158.263 65.618-2.933-26.51-18.825-51.028-43.174-71.595-31.773-26.84-77.54-45.766-122.914-50.266-15.788-1.566-31.05-2.257-45.744-2.16zm23.666 74.465c-47.91-.14-94.163 20.588-113.81 44.287-5.785 6.978-9.38 13.613-10.584 20.13l.246.038c-.25 1.582-.48 3.165-.696 4.748-.01 4.96 1.412 9.884 4.372 14.87 7.767 13.083 29.18 27.893 70.695 38.186 13.2 3.273 25.47 5.01 36.783 5.705l12.764-82.262 9.785 2.246c29.88 6.86 49.564 16.87 60.648 29.853 5.542 6.492 8.828 14.005 9.086 21.674.05 1.447-.01 2.882-.173 4.302 2.764 38.157 1.664 75.476-5.703 111.287 59.32-12.15 102.336-40.655 118.74-71.587 13.41-25.282 11.35-51.275-13.218-77.035-24.568-25.76-73.307-50.04-152.307-64.102-8.828-1.57-17.756-2.313-26.628-2.34zm15.12 68.66l-9.23 59.488c5.397-.3 10.47-.875 15.16-1.705 18.506-3.274 31.014-10.577 36.177-17.23 1.707-2.2 2.666-4.21 3.1-6.157-.028-.372-.05-.742-.078-1.115l.274-.02c.073-.61.108-1.214.088-1.818-.098-2.892-1.232-6.198-4.622-10.168-5.937-6.955-19.125-15.1-40.87-21.275zm-142.034 37.21c.62 31.614 7.182 63.427 17.713 95.532 16.043 5.048 33.555 9.58 52.636 13.472 39.913 7.48 77.113 7.98 110.115 3.54 6.515-28.052 8.834-57.48 8.147-87.95-9.52 6.876-22.23 11.698-37.39 14.38-21.557 3.814-48.29 3.063-78.578-4.447-34.638-8.588-58.302-20.168-72.642-34.527zm-129.83 15.538C37.45 404.402 137.104 495.61 258.788 495.61c123.68 0 224.628-104.89 230.415-237.204-37.837 57.903-139.786 95.892-263.777 72.637l-.072-.014-.073-.014c-22.46-4.58-42.96-10.024-61.608-16.205l-1.62.57c-.147-.418-.29-.837-.435-1.255-51.585-17.38-88.692-40.5-112.863-66.934-8.195-8.96-14.842-18.344-20.006-27.975z",
  "puppet": "M257.406 17.188c-25.61 0-46.22 20.72-46.22 46.593 0 25.875 20.61 46.595 46.22 46.595s46.25-20.72 46.25-46.594c0-25.872-20.64-46.593-46.25-46.593zm122.78 37.937l-78.31 58.625c2.665 5.776 4.776 12.026 6.25 18.656l69-51.656 3.062-25.625zm-255.342 1.28l8.875 27.407 64.186 39.376c2.513-5.943 5.514-11.462 8.938-16.47l-82-50.312zM398.47 59.47l-3.095 26.28 41.438 52.625c4.674-4.206 10.216-7.468 16.312-9.47L398.47 59.47zm-291.94 1l-51.718 80c6.345 1.322 12.192 3.976 17.282 7.655l41.844-64.72-7.407-22.936zm111.94 55.5c-7.12 10.803-12.285 24.91-13.907 40.686-2 19.438 1.785 37.464 9.062 50.563 7.277 13.098 17.574 20.998 29.28 22.218 11.708 1.22 23.405-4.372 33.19-15.688 9.783-11.316 17.156-28.218 19.155-47.656 1.74-16.923-.89-32.787-6.406-45.25-9.327 5.225-20.04 8.22-31.438 8.22-14.59 0-28.083-4.874-38.937-13.095zm248.75 29.374c-14.947 0-26.876 11.93-26.876 26.875s11.93 26.874 26.875 26.874 26.842-11.93 26.842-26.875c0-14.947-11.897-26.876-26.843-26.876zM45.56 158.22c-14.946 0-26.874 11.896-26.874 26.843 0 14.946 11.928 26.875 26.875 26.875 14.946 0 26.843-11.93 26.843-26.875 0-14.947-11.897-26.844-26.844-26.844zM212.5 230.03c-10.02 7.32-16.327 17.48-16.53 27.532-.185 9.06 3.95 16.745 11.655 22.625 7.705 5.88 19.014 9.51 32.03 8.75 26.036-1.52 46.228-20.007 46.595-38.125.148-7.302-2.523-13.71-7.594-19-10.786 8.85-23.713 13.758-37.28 12.344-11.08-1.154-20.883-6.343-28.876-14.125zm69.906 62.5c-9.156 6.97-20.466 11.91-32.72 14.033l47.783 81.125 15.874-13.625-30.938-81.532zm-81.687 5.564l-9.595 91.78 18.53 13.345 24.532-95.5c-12.492-.33-24.01-3.736-33.468-9.626zm125.124 89.844l-15.72 13.5 65.22 51.03c2.495-9.733 8.156-18.518 16.156-24.78l-65.656-39.75zm-142.47 19.375l-55.905 29.75c4.933 6.162 8.355 13.66 9.53 22 .09.648.156 1.29.22 1.937l64.56-40.406-18.405-13.28zm235.907 29.437c-.773.01-1.562.048-2.342.125-1.784.176-3.558.514-5.344 1.063-14.29 4.384-22.197 19.273-17.813 33.562 4.385 14.29 19.275 22.197 33.564 17.813 14.29-4.385 22.196-19.274 17.812-33.563-3.596-11.72-14.268-19.132-25.875-19zm-327 1.78c-1.355-.013-2.736.087-4.124.283-14.8 2.084-24.928 15.543-22.844 30.343 2.085 14.8 15.544 24.928 30.344 22.844 14.8-2.084 24.928-15.544 22.844-30.344-1.824-12.95-12.355-22.316-24.875-23.062-.447-.027-.892-.058-1.344-.063z",
  "grim-reaper": "M246.53 21.03c-62.334.34-123.514 15.678-165 39.44l-6.155 2.06c19.528 58.267 48.163 98.687 80.938 132.376l-1.72 67.47 64.5 30.437c-19 58.985-34.515 128.892-50.405 197.656h191.125c-10.308-47.13-20.516-94.494-32.157-138.72 23.774 28.113 46.51 61.63 67.063 104.313l16.842-8.094c-22.568-46.87-47.938-83.34-74.312-113.626l31.125-24.28-47.47-104.377 48.22-33.75c-18.963-35.457-37.446-71.306-72.28-92.656-32.51 19.993-52 56.712-72.22 92.5l-29.22 34.69c-28.89-25.67-54.975-53.34-76.093-90.532C192.195 60.42 315.858 47.172 419.656 72.56 373.43 35.602 309.392 20.69 246.53 21.032z",
  "life-tap": "M345.688 65.844c-35.618.5-72.53 18.186-98.813 55.594 10.073 20.198 14.32 42.84 11.063 66.156L239.405 185c6.576-47.067-22.98-91.607-72.97-112.28-69.356-23.26-149.8 17.77-146.842 110.5 4.334 135.738 198.593 214.873 219.5 292.905 7.42-27.684 42.628-58.402 82.687-93.188-2.85.51-5.782.782-8.78.782-33.258 0-58.156-32.542-58.156-70.19 0-37.646 24.9-70.155 58.156-70.155 15.437 0 29.067 7.034 39.25 18.313H380.312v-19.063H353.72v-18.688h71.905v18.688H399.03v19.063h34.439v3.843c15.718-25.613 25.388-52.978 24.467-82.31-2.326-74.106-53.54-116.433-108.812-117.376-1.146-.02-2.29-.016-3.438 0zM313 262.064c-20.678-.002-39.47 21.928-39.47 51.467 0 29.54 18.792 51.5 39.47 51.5 11.58 0 22.595-6.877 30.03-18.124h-16.217c-11.09 0-20.496-4.162-26.344-10.906-5.85-6.744-8.05-15.39-7.533-23.594.518-8.202 3.65-16.23 9.407-22.562 5.756-6.332 14.48-10.75 24.47-10.75h15.467c-7.414-10.596-18.078-17.03-29.28-17.03zm51.563 18.31v62.907h50.218v-62.905h-50.217zm-37.75 17.407c-4.823 0-8.008 1.747-10.625 4.626-2.618 2.88-4.337 7.11-4.594 11.188-.257 4.077.86 7.72 3 10.187 2.138 2.467 5.4 4.44 12.22 4.44h19.06v-30.44h-19.062zm106.656.158V328.5c10.466 1.267 15.374 7.182 15.374 18.75v34.25h30.437v-34.25c0-27.41-13.77-47.27-45.81-49.313zm29.967 103.218c-5.23 43.36-24.52 37.683-24.906 65-.167 12.38 11.43 22.625 25.814 22.625 14.382 0 26.25-10.24 26.25-22.624 0-27.455-21.384-21.81-27.156-65z",
  "weight": "M256 46c-45.074 0-82 36.926-82 82 0 25.812 12.123 48.936 30.938 64H128L32 480h448l-96-288h-76.938C325.877 176.936 338 153.812 338 128c0-45.074-36.926-82-82-82zm0 36c25.618 0 46 20.382 46 46s-20.382 46-46 46-46-20.382-46-46 20.382-46 46-46zm-82.215 202.95h23.5v33.263l33.873-33.264h27.283l-43.883 43.15 48.4 47.974H233.54l-36.255-35.888v35.888h-23.5V284.95zm119.934 21.24c4.76 0 8.952.934 12.573 2.806 3.62 1.872 6.938 4.82 9.95 8.85v-10.13h21.972v61.462c0 10.986-3.48 19.368-10.438 25.146-6.917 5.82-16.968 8.727-30.152 8.727-4.272 0-8.4-.325-12.39-.976-3.986-.65-7.996-1.647-12.024-2.99v-17.03c3.826 2.198 7.57 3.826 11.23 4.884 3.664 1.098 7.347 1.648 11.05 1.648 7.162 0 12.41-1.566 15.746-4.7 3.337-3.132 5.006-8.035 5.006-14.708v-4.7c-3.01 3.986-6.328 6.916-9.95 8.788-3.62 1.87-7.813 2.808-12.573 2.808-8.343 0-15.238-3.275-20.69-9.826-5.453-6.592-8.18-14.974-8.18-25.146 0-10.214 2.727-18.576 8.18-25.086 5.452-6.55 12.347-9.827 20.69-9.827zm8.118 15.746c-4.517 0-8.038 1.67-10.56 5.005-2.523 3.338-3.784 8.058-3.784 14.162 0 6.266 1.22 11.026 3.662 14.28 2.442 3.215 6.003 4.823 10.682 4.823 4.557 0 8.096-1.67 10.62-5.006 2.522-3.337 3.784-8.036 3.784-14.098 0-6.104-1.262-10.824-3.785-14.16-2.523-3.337-6.062-5.006-10.62-5.006z",
  "arm-sling": "M256.3 21.84c-14.9 0-28.8 8.28-39.5 23.08-10.7 14.8-17.6 35.93-17.6 59.48 0 23.5 6.9 44.6 17.6 59.4 10.7 14.9 24.6 23.1 39.5 23.1 14.9 0 28.8-8.2 39.5-23.1 10.7-14.8 17.6-35.9 17.6-59.4 0-23.55-6.9-44.68-17.6-59.48-10.7-14.8-24.6-23.08-39.5-23.08zm51.3 156.06c-13 16.4-31.1 27-51.3 27-20.2 0-38.2-10.6-51.3-26.9-4.4.8-8.7 1.6-13.1 2.6 24 67.4 41.1 115.7 75.7 164.8 10.7-1.4 23.4-2.9 40.3-5l3.8-40.4c.8-8.7 5.6-15.7 12-20.6l-6.4-28.6 17.6-4 5.6 25.1c6.3-1.5 12.9-1.9 19.6-1.7 10.7.4 21.4 2.6 30.8 6.7-1.9-23.5-6.7-48.7-10.7-76.2-3.3-2.3-9.6-5.6-17.7-8.5-10.1-3.7-22.7-7.3-35.9-10.3-6.3-1.4-12.7-2.8-19-4zm-133.1 6.8c-5.5 1.5-10.8 3-15.8 4.6 12.6 45.5 50.4 172.7 101.8 245.6 20.5-.1 40.4-1.1 60-2.8-87.6-83.4-110-146.3-146-247.4zm-32.6 10.8c-4.5 2.1-8 4.1-10 5.6-24.1 80.3-31.2 194-16.7 289.1h49.1c-6.4-65.2-12.5-139.1 9.3-194.2-15.1-41.8-25.8-79.2-31.7-100.5zm214.4 92.6c-7.4.1-14.2 1.4-18.8 3.7-5.3 2.6-7.5 5.2-8 10l-5.2 54.6-7.1.9c-15.5 1.9-27.3 3.4-37.3 4.6 16.9 21.5 37.6 43.5 64.2 67.8 5-.6 10-1.2 15-1.9 10.2-1.3 16.8-5.5 22.4-11.7 5.7-6.1 9.9-14.5 13.5-23.2 14-34.2 8.7-74.5 2-89-1.4-3.2-6-7.4-13-10.4-6.9-3.1-15.9-5.1-24.5-5.4zm-172.5 35c-4 16.2-6 34.1-6.8 52.9 5.9-5.5 13.5-10.5 22.7-14.7-5.6-12.6-11-25.5-15.9-38.2zm23.5 54.5c-20.5 9.2-28.2 21.7-28.6 31-.6 11.7 8.6 23 30 24.6 10.2.7 20.2 1.2 30 1.5-11.3-17.4-21.8-36.9-31.4-57.1zm-29.1 63.5c1 16.5 2.5 33 4.1 49.1h162.3c4-15.1 8.4-29.6 12.8-44.1-47.5 6.1-96.4 8.9-150.1 4.9-11.4-.9-21.3-4.5-29.1-9.9z",
  "vomiting": "M256.25 20.313c-108.64 0-196.78 90.592-196.78 202.937 0 84.615 49.994 156.904 121.093 187.438v-16.375c0-25.638-6.2-40.132-13.875-48.47-7.675-8.336-17.567-11.4-27.72-11.937-18.252-.97-32.4-12.266-40.905-27-6.47-11.205-5.975-24.767-.532-36.97 5.444-12.2 15.49-23.71 29.19-33.905 27.394-20.39 69.79-35.56 122.436-35.56 52.702 0 98.475 15.648 129.344 36.218 15.435 10.284 27.24 21.746 34.22 33.968 6.976 12.222 8.93 26.41 2.186 38.094-4.19 7.257-11.026 11.988-18.687 15.938-7.663 3.95-16.085 6.78-24.595 6.78-11.865 0-20.63 2.214-27.438 10.157s-12.437 23.63-12.437 52.688v16.437c71.195-30.488 121.28-102.814 121.28-187.5 0-112.347-88.14-202.938-196.78-202.938zm-76.656 86.718c1.53.02 3.05.078 4.562.157 14.525.766 28.29 4.3 41.063 9.97l17.31 7.687-16.624 9.062-84.062 45.875-8.938-16.405 65.156-35.563c-24.195-5.513-50.92-1.877-82.062 17.532l-9.875-15.844c25.778-16.066 50.528-22.75 73.47-22.47zm150.312 0c22.944-.28 47.722 6.404 73.5 22.47l-9.875 15.844c-31.14-19.41-57.865-23.045-82.06-17.53l65.155 35.56-8.938 16.407-84.062-45.874L267 124.844l17.313-7.688c12.772-5.67 26.506-9.203 41.03-9.97 1.514-.078 3.034-.136 4.563-.155zm-73.594 170.282c-68.947 0-113.104 15.367-116.843 37.907l.5.03c13.487.714 28.843 5.31 40.468 17.938 11.624 12.627 18.812 32.418 18.812 61.125v100.312h113.813V394.312c0-31.4 5.766-51.81 16.937-64.843 11.17-13.034 27.003-16.69 41.625-16.69.352 0 .76-.03 1.156-.06-6.417-22.614-49.872-35.408-116.467-35.408z",
  "snail": "M425.5 74.313c-8.895 0-16.35 6.21-18.25 14.53-8.593 3.7-15.195 10.617-19.03 18.813-5.254 11.223-6.848 24.648-7.158 39.313-.525 24.904 2.99 53.73 4.532 79.03-1.782 14.666-4.867 28.518-9.063 41.406 2.84 17.934 3.39 36.487.94 55.188-5.017 38.286-36.52 61.134-70.22 67.937-31.048 6.27-65.312.42-87.656-19.405-34.752 22.61-76.646 28.578-112.406 16.594-42.048 16.248-74.53 38.826-87.626 61.436H341.25c103.105 0 137.952-107.888 111.406-225.53-.018.023-.044.038-.062.06-5.71-40.853.98-70.45 14.906-88.905 1.956.695 4.056 1.095 6.25 1.095 10.333 0 18.688-8.386 18.688-18.72 0-10.332-8.355-18.718-18.688-18.718-10.333 0-18.72 8.386-18.72 18.72 0 1.017.095 1.994.25 2.968-21.242 25.165-28.854 65.708-19.25 117.906-10.296 4.836-21.152 2.878-31.436-6.75-1.286-28.002-5.364-59.27-4.844-83.905.283-13.405 2.07-24.72 5.375-31.78 2.1-4.49 4.222-7.344 7.47-9.032 3.355 3.196 7.904 5.187 12.905 5.187 10.333 0 18.688-8.386 18.688-18.72 0-10.332-8.355-18.718-18.688-18.718zM193.344 106.25c-2.196-.01-4.398.036-6.594.125-35.143 1.42-70.142 15.475-99.063 41.25-56.73 50.558-59.43 144.59-9.187 201.125 38.648 38.3 106.856 34.79 151.5-9.844 37.712-37.61 40.61-94.977 8.78-127-22.1-22.23-60.996-24.817-85.843 1.188-5.534 5.79-8.98 16.02-8.906 26.906.076 10.887 3.653 22.003 9.532 29.063 3.593 4.313 10.625 8.476 18.5 10.468 4.687 1.187 9.596 1.58 14.094 1.25 13.195-.228 26.156-9.01 26.156-26.624 0-15.72-10.332-24.428-21.937-26.28 7.773-.697 14.783.618 20.594 3.81 8.51 4.678 13.69 12.944 15.468 21.533 3.52 16.995-5.478 37.125-25.407 43.343l.032.062c-.162.06-.337.067-.5.125-.046.014-.078.05-.125.063-10.572 3.753-22.202 3.567-32.968.843-10.977-2.776-21.238-8.167-28.282-16.625-9.418-11.306-13.744-26.222-13.844-40.874-.1-14.652 4.01-29.453 14.062-39.97 32.03-33.52 83.263-31 112.625-1.467 39.98 40.22 35.282 109.352-8.843 153.374v.03c-2.627 2.627-5.384 5.056-8.156 7.438 17.017 12.7 44.022 17.605 68.532 12.657 28.256-5.706 51.524-22.667 55.375-52.064 9.492-72.455-34.215-147.342-72.25-179.25-27.663-23.21-60.402-34.506-93.343-34.656z",
  "brain-freeze": "M253.97 17.375c-103.018 0-188.532 105.858-188.532 238.813 0 55.877 15.12 106.972 40.28 147.437 42.148 18.042 95.884 27.67 149.75 27.72 51.97.047 103.873-8.805 145.438-25.658 25.932-40.785 41.563-92.667 41.563-149.5 0-132.954-85.484-238.812-188.5-238.812zm1.75 18.75c80.747 0 146.03 65.252 146.03 146s-65.283 146.03-146.03 146.03c-80.75 0-146-65.282-146-146.03s65.25-146 146-146zm-.345 19.563l-4.72 2.718-41.936 24.282 21.968 37.78c-5.85 2.394-11.28 5.59-16.157 9.47l-22-37.875-41.218 23.843-4.687 2.72.03 5.405.157 48.782h43.22c-.424 3.037-.657 6.13-.657 9.282 0 3.196.222 6.33.656 9.406h-43.155l.156 48.156v5.375l4.626 2.69 41.188 24 21.75-37.44c4.876 3.87 10.31 7.053 16.156 9.44L209 281.124l42.375 24.72 4.688 2.75 4.687-2.72 41.97-24.28-22-37.845c5.846-2.382 11.277-5.572 16.155-9.438l22.03 37.907 41.22-23.845 4.656-2.72v-5.405l-.155-48.75h-43.188c.435-3.076.688-6.21.688-9.406 0-3.152-.233-6.246-.656-9.28h43.092l-.156-48.22v-5.344l-4.625-2.688-41.155-24-21.72 37.344c-4.87-3.866-10.285-7.05-16.124-9.437l21.69-37.345-42.408-24.72-4.687-2.718zm-86.22 278.75c18.365 0 33.157 14.84 33.157 33.5s-14.792 33.53-33.156 33.53c-18.364 0-33.125-14.87-33.125-33.53 0-18.66 14.762-33.5 33.126-33.5zm165.532 0c18.365 0 33.125 14.84 33.125 33.5s-14.76 33.53-33.125 33.53c-18.364 0-33.156-14.87-33.156-33.53 0-18.66 14.793-33.5 33.158-33.5zm-208.687 97c11.517 13.484 24.36 25.147 38.22 34.687l-7.095-26.375c-10.68-2.355-21.077-5.124-31.125-8.313zm254.594 1.53c-8.895 2.675-18.044 5.03-27.406 7.063L346.75 464c12.174-8.752 23.526-19.176 33.844-31.03zm-203.03 10.75l9.592 35.782c11.34 5.465 23.184 9.572 35.406 12.188l-5.062-43.125c-13.51-1.048-26.87-2.656-39.938-4.844zm155.217.22c-10.152 1.668-20.503 2.99-30.936 3.968l-4.813 40.813c9.134-2.722 18.008-6.313 26.595-10.658l9.156-34.125zm-49.905 5.343c-9.106.492-18.26.76-27.406.75-6.36-.005-12.72-.128-19.064-.374l5.313 44.844c4.052.333 8.135.53 12.25.53 8.026 0 15.935-.656 23.718-1.905l5.187-43.844z",
  "hood": "M257.375 32.03C139.957 87.197 42.343 247.886 17.5 367.75c71.742 0 124.22 22.845 162.094 63.03l10.47-11.436c-28.06-28.873-64.935-52.446-113.564-75.906 26.142-65.033 66.028-163.458 116.72-169.188 19.835-2.243 41.05 9.735 64.155 43.438 72.33-120.27 141.014 38.54 180.875 125.75-47.687 25.854-84.5 49.463-112.97 78.718l9.25 10.406c37.335-39.758 89.657-64.812 162.72-64.812C467.784 249.384 377.24 90.37 257.375 32.03zm-79.72 243.314c-15.3-.083-26.405 6.436-26.405 16.656 0 12.58 16.834 26.038 37.594 30.063 20.76 4.024 37.594-2.92 37.594-15.5s-16.835-26.038-37.594-30.063c-3.893-.755-7.657-1.137-11.188-1.156zm156.345 0c-3.53.02-7.295.4-11.188 1.156-20.76 4.025-37.593 17.483-37.593 30.063 0 12.58 16.833 19.524 37.592 15.5 20.76-4.025 37.594-17.484 37.594-30.063 0-10.22-11.105-16.74-26.406-16.656z",
  "bleeding-wound": "M26.996 47.947c11.726 44.806 56.176 129.96 67.496 242.934-6.597 76.494-22.66 98.81-22.66 152.74 0 27.602 11.33 38.038 23.254 38.038 11.662 0 23.72-11.823 23.72-40.896 0-56.606-16.937-73.84-23.283-151.65 6.472-83.65 59.715-45.933 59.715 2.765 0-112.652 101.99-85.16 116.024-34.77-5.164 35.11-15.028 45.947-15.028 75.368 0 16.633 8.51 28.86 16.74 28.86 8.416 0 16.41-11.433 16.41-27.226 0-27.953-9.303-41.066-14.515-75.825 15.447-37.68 115.544-34.583 115.845-1.754-3.41 26.414-12.764 32.13-12.764 51.16 0 9.714 6.58 16.855 12.943 16.855 6.506 0 12.685-6.677 12.685-15.9 0-18.435-9.164-25.838-12.596-52.854 14.138-49.16 86.57-19.867 92.008-73.298-51.22 45.91-357.175 26.76-455.994-134.545zm128.85 266.22c-4.676 31.802-17.635 40.28-17.635 61.724 0 10.642 8.592 18.346 17.636 18.346 8.844 0 17.988-8.24 17.988-19.45 0-22.338-13.464-28.757-17.988-60.62z",
  "broken-bone": "M301.486 20.37l-33.19 134.755 15.306 49.895 43.55-103.81-25.666-80.84zM161.324 43.46l2.03 110.69 90.68 36.516-92.71-147.207zm180.358 126.73l-29.532 40.572 85.268-39.008-55.736-1.563zm-99.346 39.134c-59.628 41.982-124.36 74.982-199.207 81.297-13.185 1.113-21.704 8.3-26.302 15.185-13.788 20.652 8.285 51.02 54.332 33.37-55.518 33.324-8.274 81.184 25.113 43.495 34.24-38.648 74.95-74.53 117.74-91.58l12.696-28.235-32.81 6.272 48.436-59.803zm59.62 21.973l120.356 61.736-8.443-53.13-111.913-8.606zm-19.214 25.398l5.78 34.688-40.055-13.627c70.405 49.457 118.18 111.73 161.883 190.79 22.65 40.976 71.903 6.46 34.275-34.278 41.4 33.974 78.094-24.99 40.883-40.883-63.653-27.187-118.033-62.682-150.73-109.434h-.003l-52.033-27.255zm-53.697 46.844v.003l.002-.004h-.002zm0 .003l-60.248 79.27 46.773-10.303 13.475-68.967zm18.963.934l18.996 118.392 36.414-19.62-55.41-98.773z",
  "bleeding-eye": "M246.344 28.938c-89.18-.037-174.996 44.27-222.656 133 21.242 38.834 45.078 64.08 54.374 100v49.968C73.3 322.043 66 329.11 66 340.312c0 9.09 11.63 18.094 21.03 18.094 9.198 0 21.597-9.677 21.595-19.25 0-11.367-7.31-17.81-11.875-27.03v-32.282c16.002-32.16 81.357-9.403 105.844 45.625v80.592c-6.364 10.477-13.625 16.953-13.625 28.875 0 17.885 11.763 24.5 23.936 24.5 11.907 0 21.594-5.66 21.594-24.5 0-9.298-7.442-16.634-13.22-31.062V325.72c15.678-36.473 54.92-20.136 71.657 31.25v74.842c-5.41 10.498-11.718 19.456-11.718 32.313 0 12.927 10.045 22.188 21.03 22.188 10.744 0 22.188-9.728 22.188-23.344 0-14.448-7.098-23.414-12.813-34.564v-84.562h-.22c15.34-65.977 52.293-101.43 68.75-52.594v59.78c-4.457 8.957-9.56 17.375-9.56 29.595 0 13.944 9.553 23.938 18.686 23.938 9.338 0 18.095-9.543 18.095-22.782 0-10.83-4.347-19.014-8.53-27.56V284.31c19.988-69.842 66.447-87.325 90.31-122.375-61.083-88.583-153.632-132.963-242.81-133zm.437 22c81.74-.606 166.08 37.776 216.126 115.906-149.813 108.407-280.244 108.6-412.969-4.938 40.834-73.15 117.62-110.38 196.844-110.97zm4.69 16.03c-44.972 0-81.407 36.468-81.407 81.438s36.435 81.406 81.406 81.406c44.97 0 81.436-36.434 81.436-81.406 0-44.97-36.467-81.437-81.437-81.437zm-.532 49.063c16.13 0 29.187 13.06 29.187 29.19 0 16.13-13.057 29.218-29.188 29.218-16.13 0-29.218-13.09-29.218-29.22s13.087-29.187 29.218-29.187z",
  "brain-tentacle": "M209.5 18.66c-7.4-.02-14.8 1.93-19.2 6.96-3.1 3.59-4.8 8.46 0 19.19 5.2 8.08 9.3 19.06 12.9 33.12l-17.9 4.66c-6.1-23.73-13.8-33-18.5-35.1-2.4-1.04-4.7-1.14-8.3 0-3.7 1.11-8.4 3.68-13.5 7.47-7.9 5.8-12.6 13.22-12.4 19.25 3.7 12.42 13.1 18.6 25 24.19l-8 16.8c-4.6-2.1-8.7-4.4-12.4-6.8-13.3-7.3-23.1-10.38-28-9.97-2.6.22-4.1.85-6 2.77-2 2-4.4 5.7-6.5 11.6-3.5 9.9-4 17.7-1.5 21.8 2 3.2 7.2 6.9 20.1 8.2 3.3.1 6.7.2 10.4.4v.1h1.1l.2 18.7c-3.8 0-7.3-.1-10.6-.4-11.1-.1-17.7.8-20.2 2.1-1.6.8-2.1 1.3-2.9 3-.9 1.8-1.8 5.1-2.4 10-.6 4.5-.2 7.6.7 9.8.9 2.1 2.1 3.6 5.3 5.3 6.5 3.5 21.7 5.8 47.3 3.7l1.5 18.6c-17.2 1.5-30.7 1.5-41.5-.5 4.7 15.1 14.5 21.9 25.7 21.9h94c10.6 0 19.8-7.7 23.4-22.1l8.1-32.1 9.9 31.6c4.7 14.8 14.2 22.6 23.5 22.6H383c11.2 0 21.1-6.9 25.7-22-10.9 2.1-24.6 2.1-42.4.6l1.6-18.6c25.6 2.1 40.7-.2 47.2-3.7 3.2-1.7 4.4-3.2 5.3-5.3 1.4-6.3 2.1-19.3-4.5-22.8-2.5-1.2-9.1-2.2-20.2-2.1-3.3.3-6.8.4-10.6.4l.2-18.7h1v-.1c3.8-.2 7.2-.3 10.4-.4 12.9-1.3 18.2-5 20.2-8.2 2.5-4.1 2-11.9-1.6-21.8-2.3-6.2-6-13.77-12.4-14.37-17.1 2.07-29.1 9.67-40.4 16.77l-8-16.8c4.4-1.98 7.7-4.22 11.7-6.56 10.2-6.88 13-13.02 13.3-17.63.2-6.03-4.6-13.45-12.4-19.25-5.2-3.79-9.8-6.35-13.5-7.47-3.6-1.11-6-1.01-8.3 0-1.7.72-3.7 2.34-5.8 5.09-5.7 9.01-10.4 21.31-12.7 30l-18.1-4.66c4.1-15.76 8.8-27.65 15-35.93 3.3-8.79 1.7-13.12-1.1-16.38-9.4-7.73-28.3-9.73-38.7-1.99-4.5 3.34-8.1 8.5-10.9 15-5.5 12.97-7.1 30.87-7.1 43.99v.1l-.2 30.79v.1h-18.6v-.1l-.2-30.83v-.1c0-13.12-1.6-31.02-7.2-44.03-2.7-6.5-6.3-11.66-10.8-15-4.5-2.86-12-4.86-19.4-4.88zm47.2 217.94c-7.9 10.7-19.4 17.6-32.8 17.6h-42.8c2 4.3 5.4 8.2 10 11.8 11.8 9 32.1 15 53.6 16.4l-.6.6c-7.9 8.5-33.2 6.5-48 .9-35-12.8-67.9-21.9-101.28-11.1-43.77 17.3-74.86 66.9-65.53 113.1 10.36 51.3 66.85 124.2 121.11 99.8 61.3-27.6 11.4-114.5-25.3-132.1 8.5 23.2 39.8 79.9 11.4 91.9-34.2 14.4-81.56-43.6-69.48-86.9 20.71-57.4 66.08-49.5 99.38-37.5 60.3 21.7 31.2 169.9 95.2 167.1 38.9-1.7 85.4-60.7 48.7-106.3 3.9 28.6-20.4 75.5-42.9 63.4-33.8-18.1 12.2-84.5 43.7-106.6 24.4-17.1 70.6-28.1 89.5-3.7 29.8 38.6-53.2 74.2-27.7 118.3 22.5 39 75.7 47.4 117.6-10.8-29.1 17.4-68.6 25.8-79.6 1.6-14.1-31.1 62.7-35.3 69.1-76 5.8-36.7-18.3-73.9-49.6-93.9-39.9-25.6-109.3 30.9-160.3 7.7 19.7-2.1 37.9-8.1 48.6-16.7 4.2-3.4 7.3-7 9.3-11h-39.2c-12.9 0-24.2-7-32.1-17.6z",
  "psychic-waves": "M65.125 18.344C47.11 49.844 36.72 86.262 36.72 125.124c0 80.293 43.973 150.497 109.124 187.75.403-6.904.92-13.833 1.625-20.75-55.33-34.965-92.064-96.676-92.064-167 0-39.426 11.63-75.964 31.563-106.78H65.124zm69.03 0c-25.61 28.273-41.374 65.635-41.374 106.78 0 51.08 24.052 96.656 61.44 125.97l.06-.25c1.612-6.61 3.473-13.008 5.69-19.125-29.73-25.896-48.5-64.026-48.5-106.595 0-42.848 19.254-80.837 49.436-106.78h-26.75zm210.532 0c30.125 25.95 49.438 64.003 49.438 106.78 0 41.152-17.546 78.157-45.563 103.97 2.26 6.282 4.116 12.876 5.657 19.687 35.748-29.366 58.592-73.883 58.592-123.655 0-41.123-15.81-78.5-41.406-106.78h-26.72zm73.407 0c20.06 30.867 32.094 67.387 32.094 106.78 0 69.457-35.82 130.505-90 165.69.545 7.037.933 14.107 1.187 21.123 64.267-37.483 107.53-107.18 107.53-186.812 0-38.925-10.745-75.328-28.874-106.78h-21.936zm-165.313 2.28c-57.625 0-104.53 46.906-104.53 104.532 0 28.606 11.56 54.573 30.25 73.47 4.13-4.712 8.84-8.817 14.094-12.19-15.844-15.56-25.656-37.237-25.656-61.28 0-47.527 38.316-85.844 85.843-85.844 47.528 0 85.845 38.317 85.845 85.844 0 23.16-9.108 44.114-23.938 59.53 5.488 3.14 10.394 7.033 14.688 11.533 17.327-18.666 27.938-43.657 27.938-71.064 0-57.626-46.905-104.53-104.532-104.53zm-4.186 55.564c-21.622 2.8-40.97 27.91-40.97 60.28 0 17.846 6.173 33.653 15.282 44.595l10.188 12.218-15.656 2.94c-11.884 2.226-20.62 8.512-28.032 18.655-7.41 10.143-13.023 24.216-16.97 40.406-7.188 29.5-8.736 65.498-8.967 97.126h38.999l.655 8.656 9.906 132.5h83.69l8.75-132.437.592-8.72h37.125c-.02-32-.39-68.49-6.906-98.217-3.57-16.297-8.992-30.34-16.5-40.375-7.505-10.035-16.654-16.288-29.967-18.344L273.875 193l10.094-12.625c8.713-10.89 14.592-26.495 14.592-43.906 0-34.515-21.658-60.22-45.468-60.22-2.672 0-4.275-.092-4.5-.063z",
  "screaming": "M16.406 17.53v14.595l140.75 132.563L105.75 17.53H16.406zm123.22 0l68.343 124.407-2.907-124.406h-65.438zm100.468 0l22.78 118.564L298.5 17.53h-58.406zm93.437 0L317.19 147.75l90.53-130.22h-74.187zm106.283 0l-74.157 158.282L495.876 76.5V17.53h-56.063zM16.406 71.25v84.094l99.28 46.72L16.407 71.25zm479.47 46.156l-93.438 99.28 93.437-32.717v-66.564zm-312.188 59.47c-10.92.086-25.162 10.363-36.125 27.374-6.48 10.054-10.708 20.766-12.5 30.406-49.04 22.678-113.907 63.906-113.907 63.906l148.438 126 15 67.782h144.28l11.313-64.656.094.093 152.25-129.217s-66.033-41.99-115.217-64.532c-1.858-9.475-6.037-19.945-12.375-29.78-10.964-17.01-25.237-27.288-36.157-27.375-3.64-.03-6.906 1.073-9.56 3.438-2.42 2.154-4.117 5.17-5.126 8.812 1.253 1.576 2.484 3.176 3.656 4.844 11.65 16.57 19.578 37.626 22.47 61 8.607 7.78 17.563 11.763 24.717 10.78l54.594 35.938L314.94 359.5c-4.07 5.263-8.572 10.022-13.438 14.156-5.576-4.344-11.033-7.95-16.438-10.812 6.327-4.49 12.208-10.48 17.407-17.875 12.3-17.496 20.28-42.414 20.28-70.126 0-27.712-7.98-52.63-20.28-70.125-12.3-17.496-28.3-27.314-45.44-27.314-17.138 0-33.136 9.818-45.436 27.313-12.3 17.493-20.28 42.412-20.28 70.124 0 27.712 7.98 52.63 20.28 70.125 4.54 6.456 9.58 11.866 15 16.124-5.51 2.618-11.07 6.023-16.688 10.22-3.745-3.456-7.26-7.29-10.5-11.44l-105.25-58.187 54.438-35.843c7.49.513 16.76-4.09 25.5-12.594 3.06-22.683 10.856-43.12 22.22-59.28.79-1.128 1.607-2.23 2.436-3.314-.934-4.326-2.752-7.896-5.5-10.344-2.655-2.364-5.923-3.466-9.563-3.437zm61.093 58.468c-.653 3.818-1.03 7.97-1.03 12.312 0 2.244.067 4.41.25 6.53-11.27.942-22.108 3.384-32.063 7.345l-6.906-17.342c12.538-4.99 25.953-7.912 39.75-8.844zm28.22.78c11.567 1.376 23.15 4.035 34.47 7.907l-6.033 17.657c-9.206-3.15-18.574-5.347-27.906-6.625.237-2.393.345-4.85.345-7.406 0-4.045-.303-7.93-.875-11.53zm-16.5 41.314c20.266 0 36.72 16.404 36.72 36.656 0 20.255-16.454 36.687-36.72 36.687s-36.688-16.434-36.688-36.686 16.422-36.656 36.688-36.656z"
};
var isConditionIcon = (value) => typeof value === "string" && value in CONDITION_ICON_PATHS;

// src/stage/conditions.ts
var VFX_KINDS = [
  "stone",
  "frozen",
  "paralyzed",
  "invisible",
  "dying",
  "sleep",
  "stun",
  "daze",
  "fear",
  "confused",
  "restrain",
  "grapple",
  "prone",
  "poison",
  "burn",
  "bleed",
  "charm",
  "blind",
  "deaf",
  "exhaust",
  "slow",
  "haste",
  "vulnerable",
  "arcane",
  "aura"
];
var BY_ICON = {
  "stoned-skull": "stone",
  "frozen-body": "paralyzed",
  invisible: "invisible",
  hidden: "invisible",
  hood: "invisible",
  ghost: "invisible",
  fog: "invisible",
  skull: "dying",
  heartbeat: "dying",
  "grim-reaper": "dying",
  sleepy: "sleep",
  "foot-trip": "prone",
  falling: "prone",
  "knocked-out-stars": "stun",
  knockout: "daze",
  surprised: "stun",
  terror: "fear",
  run: "fear",
  "spiral-bloom": "confused",
  "brain-freeze": "confused",
  "brain-tentacle": "confused",
  "psychic-waves": "confused",
  screaming: "confused",
  puppet: "confused",
  imprisoned: "restrain",
  "spider-web": "restrain",
  grab: "grapple",
  poison: "poison",
  vomiting: "poison",
  flame: "burn",
  "bleeding-wound": "bleed",
  "broken-bone": "bleed",
  "life-tap": "bleed",
  heart: "charm",
  eye: "charm",
  blindfold: "blind",
  "bleeding-eye": "blind",
  sun: "blind",
  "hearing-disabled": "deaf",
  "tired-eye": "exhaust",
  weight: "exhaust",
  rations: "exhaust",
  "arm-sling": "exhaust",
  snail: "slow",
  lightning: "haste",
  "cracked-shield": "vulnerable",
  spellbook: "arcane",
  meditation: "arcane"
};
var BY_NAME = [
  [/petrif|stone|piedra/, "stone"],
  [/paraly|paralis|paraliz/, "paralyzed"],
  [/frozen|congel|helad/, "frozen"],
  [/invisib|hidden|ocult|escondid|undetect|unnotic|conceal/, "invisible"],
  [/dying|dead|moribund|muert|doom|agoniz/, "dying"],
  [/unconscious|asleep|sleep|inconscien|dormid|sueñ/, "sleep"],
  [/prone|derribad|tumbad|caid/, "prone"],
  [/incapacit|daze/, "daze"],
  [/stun|aturdid|surpris|sorprend/, "stun"],
  [/fright|fear|scared|asustad|aterroriz|miedo|flee|huyend/, "fear"],
  [/confus|insan|madness|locura|delir|stupef|control/, "confused"],
  [/grappl|grabb|agarrad|apresad/, "grapple"],
  [/restrain|inmoviliz|immobil|entangl|enred/, "restrain"],
  [/poison|sicken|envenen|nause/, "poison"],
  [/fire|burn|ardiend|quemad|llamas/, "burn"],
  [/bleed|wound|sangr|herid|injur|lesion/, "bleed"],
  [/charm|hechiz|encant|fascin|taunt|provoc/, "charm"],
  [/blind|ciego|ceguer|cegad|dazzl|deslumbr/, "blind"],
  [/deaf|sordo|ensorde/, "deaf"],
  [/exhaust|fatig|tired|agotad|cansad|enfeebl|weak|debilit|encumb|deprived/, "exhaust"],
  [/slow|ralentiz|lent/, "slow"],
  [/haste|quick|rapid|acelerad/, "haste"],
  [/vulnerab|off-guard|expuest|desprevenid/, "vulnerable"],
  [/spell|concentr|conjur|hechizo|magia|focus|meditat|bendec|bless/, "arcane"]
];
function vfxOf(definition) {
  const name = definition.name.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  const byName = BY_NAME.find(([words]) => words.test(name))?.[1];
  const byIcon = isConditionIcon(definition.icon) ? BY_ICON[definition.icon] : void 0;
  if (byIcon === "paralyzed" && byName === "frozen") return byName;
  return byIcon ?? byName ?? "aura";
}
var byWeight = (conditions) => [...conditions].sort((a, b) => VFX_KINDS.indexOf(a.vfx) - VFX_KINDS.indexOf(b.vfx));
var FALLEN = /* @__PURE__ */ new Set(["prone"]);
var SLUMPED = /* @__PURE__ */ new Set(["sleep", "dying"]);
function postureOf(conditions) {
  if (conditions.some((c) => SLUMPED.has(c.vfx))) return "slumped";
  return conditions.some((c) => FALLEN.has(c.vfx)) ? "fallen" : null;
}
function shownConditions(token, own, definitions) {
  const carried = token?.conditions ?? [];
  const added = Object.keys(own ?? {}).filter((id) => !carried.includes(id));
  return liveConditions([...carried, ...added], { ...own, ...token?.conditionValues }, definitions);
}
function liveConditions(ids, values, definitions) {
  return (ids ?? []).flatMap((id) => {
    const definition = definitions.get(id);
    if (!definition) return [];
    const value = definition.valued ? values?.[id] ?? 1 : void 0;
    return [{
      id,
      name: value !== void 0 ? `${definition.name} ${value}` : definition.name,
      color: /^#[0-9a-f]{6}$/i.test(definition.color) ? definition.color : "#808080",
      icon: isConditionIcon(definition.icon) ? definition.icon : null,
      ...value !== void 0 && { value },
      vfx: vfxOf(definition)
    }];
  });
}

// src/atlas/health.ts
var HP_FIELD = /^(hp|hit_?points|health)$/i;
var HP_NAME = /^(hp|hit points|health)$/i;
var HP_KEYS = ["hp", "health", "hitpoints"];
var TEMP_KEY = /^(?:temp|thp|temp[-_ ]?hp|temporary[-_ ]?(?:hit[-_ ]?points|hp))(?:-\d+)?$/i;
function hpResourceOf(resources, definitions) {
  const defined = definitions.find(
    (d) => typeof d.key === "string" && resources[d.key] !== void 0 && (typeof d.field === "string" && HP_FIELD.test(d.field) || typeof d.name === "string" && HP_NAME.test(d.name.trim()))
  );
  if (defined) return { key: defined.key, fills: defined.direction === "fills" };
  const key = HP_KEYS.find((k) => resources[k] !== void 0);
  return key ? { key, fills: false } : null;
}
var tempKeyOf = (resources) => Object.keys(resources).find((k) => TEMP_KEY.test(k));
var numberOf = (value) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : NaN;
};
function vitalsOf(token, definitions = []) {
  const resources = token.resources ?? {};
  const hp = hpResourceOf(resources, definitions);
  const value = hp ? resources[hp.key] : void 0;
  const current = numberOf(value?.current);
  const max = numberOf(value?.max);
  if (!hp || !Number.isFinite(current) || !Number.isFinite(max) || max <= 0) return null;
  const tempKey = hp.fills ? void 0 : tempKeyOf(resources);
  const temp = tempKey ? Math.max(0, numberOf(resources[tempKey]?.current) || 0) : 0;
  return { current: hp.fills ? Math.max(0, max - current) : current, max, temp };
}
function partyResources(values, characterId) {
  const resources = {};
  for (const [key, value] of Object.entries(values ?? {})) {
    let parts;
    try {
      parts = JSON.parse(key);
    } catch {
      continue;
    }
    if (!Array.isArray(parts) || parts[1] !== characterId || typeof parts[2] !== "string") continue;
    const { current, max } = value ?? {};
    if (typeof current === "number" && typeof max === "number") resources[parts[2]] = { current, max };
  }
  return Object.keys(resources).length > 0 ? resources : null;
}
function partyVitals(values, characterIds, definitions) {
  for (const id of characterIds) {
    const resources = partyResources(values, id);
    const vitals = resources ? vitalsOf({ resources }, definitions) : null;
    if (vitals) return vitals;
  }
  return null;
}
function healthChange(token, definitions, delta) {
  const resources = { ...token.resources ?? {} };
  const hp = hpResourceOf(resources, definitions);
  const value = hp ? resources[hp.key] : void 0;
  const current = numberOf(value?.current);
  const max = numberOf(value?.max);
  if (!hp || !value || !Number.isFinite(current) || !(max > 0) || delta === 0) return null;
  let left = delta;
  const tempKey = hp.fills ? void 0 : tempKeyOf(resources);
  const temp = tempKey ? resources[tempKey] : void 0;
  const tempNow = numberOf(temp?.current) || 0;
  if (tempKey && temp && left < 0 && tempNow > 0) {
    const absorbed = Math.min(tempNow, -left);
    resources[tempKey] = { ...temp, current: tempNow - absorbed };
    left += absorbed;
  }
  const next2 = hp.fills ? current - left : current + left;
  resources[hp.key] = { ...value, current: Math.max(0, Math.min(max, next2)), max };
  return resources;
}

// src/atlas/atlasMap.ts
var tokenName = (token) => token.name || token.statblockName || "";
var partsOf = (map) => [map.objects?.tokens, map.initiative, map.mapPath, map.mapLoaded, map.partyValues, map.weather, map.lighting, map.objects?.lights, map.objects?.lightZones, map.grid];
var fightOn = (map) => map?.initiative?.isActive === true;
var holdsTurn = (entry) => entry.isActive === true && !entry.delayed && !entry.sitsOut;
function turnKey(map) {
  if (!fightOn(map)) return "";
  const holders = (map?.initiative?.entries ?? []).filter(holdsTurn).map((e) => e.id ?? e.tokenId ?? e.name ?? "");
  return `${map?.initiative?.round ?? 0}|${holders.sort().join(",")}`;
}
var onPlayersSide = (token) => token.side ? token.side === "players" : token.vision?.enabled === true;

// src/atlas/HealthBook.ts
var FIGHT_KEY = "entry:";
var fightHealthKey = (entryId) => `${FIGHT_KEY}${entryId}`;
var HealthBook = class {
  constructor(pages, persist) {
    this.pages = pages;
    this.persist = persist;
  }
  pages;
  persist;
  get(key) {
    return this.pages[key] ?? null;
  }
  set(key, current, max) {
    if (!Number.isInteger(max) || !Number.isInteger(current) || max <= 0) return false;
    this.pages[key] = { current: Math.max(0, Math.min(max, current)), max, temp: 0 };
    this.persist();
    return true;
  }
  /** Damage (negative) or healing, kept between 0 and the maximum. False when none is known or nothing changes. */
  change(key, delta) {
    const now = this.pages[key];
    const next2 = now ? healthChange({ resources: { hp: now } }, [], delta) : null;
    return now && next2 ? this.set(key, Number(next2.hp.current), now.max) : false;
  }
  /** A character's note was renamed or moved: its health follows it. */
  rename(oldKey, newKey) {
    const page = this.pages[oldKey];
    if (!page) return;
    delete this.pages[oldKey];
    this.pages[newKey] = page;
    this.persist();
  }
  /** The fight ended: the health of enemies added by name goes with them. */
  endFight() {
    const gone = Object.keys(this.pages).filter((key) => key.startsWith(FIGHT_KEY));
    for (const key of gone) delete this.pages[key];
    if (gone.length > 0) this.persist();
  }
};
function readHealth(value) {
  const pages = {};
  if (typeof value !== "object" || value === null) return pages;
  for (const [key, raw] of Object.entries(value)) {
    const { current, max } = raw ?? {};
    if (typeof current === "number" && typeof max === "number" && Number.isInteger(current) && Number.isInteger(max) && max > 0) {
      pages[key] = { current: Math.max(0, Math.min(max, current)), max, temp: 0 };
    }
  }
  return pages;
}

// src/atlas/fighters.ts
var LOOSEST_NAME = 2;
var PortraitMatcher = class {
  constructor(options) {
    this.options = options;
  }
  options;
  /** Notes found by name: looked for in the whole vault, so remembered until notes or pictures change. */
  notes = /* @__PURE__ */ new Map();
  /** Notes or pictures changed: names are looked up again. */
  forget() {
    this.notes.clear();
  }
  /** The library tokens a portrait may be: the one it came from, else those that link its character's note. */
  characterIds({ assetId, notePath }) {
    return assetId ? [assetId] : notePath ? this.options.tokensOfNote(notePath) : [];
  }
  /** Where the health of a character is kept while Atlas keeps none: by its note, else its name. */
  healthKey({ notePath, name }) {
    return notePath ?? this.noteOf(name) ?? `name:${nameKey(name)}`;
  }
  /** The token a portrait shows: by the character's note, the library token, the picture, then the name. */
  tokenOf(portrait, tokens) {
    const visible = tokens.filter((t2) => !t2.isHidden);
    const note = portrait.notePath;
    return (note ? visible.find((t2) => t2.notePath === note || t2.statblockPath === note) : void 0) ?? (portrait.assetId ? visible.find((t2) => t2.assetId === portrait.assetId) : void 0) ?? visible.find((t2) => t2.imagePath !== void 0 && (t2.imagePath === portrait.source || t2.imagePath === portrait.path)) ?? visible.find((t2) => t2.imagePath !== void 0 && this.options.showsPicture(portrait.path, t2.imagePath, tokenName(t2))) ?? visible.find((t2) => nameKey(tokenName(t2)) !== "" && nameKey(tokenName(t2)) === nameKey(portrait.name));
  }
  /** The running fight's combatants in the tracker's order, each with its portrait; none outside a fight. */
  fighters(map, portraits) {
    if (!fightOn(map)) return [];
    const tokens = map?.objects?.tokens ?? {};
    const entries = map?.initiative?.entries ?? [];
    const own = /* @__PURE__ */ new Map();
    const taken = /* @__PURE__ */ new Set();
    const listed = /* @__PURE__ */ new Set();
    for (const entry of entries) {
      const token = entry.tokenId ? tokens[entry.tokenId] : void 0;
      if (!token) continue;
      listed.add(token.id);
      const portrait = portraits.find((p) => this.tokenOf(p, [token]));
      own.set(entry, portrait);
      if (portrait) taken.add(portrait.id);
    }
    const beside = Object.values(tokens).filter((t2) => !listed.has(t2.id));
    return entries.flatMap((entry) => {
      const token = entry.tokenId ? tokens[entry.tokenId] : void 0;
      const turn = holdsTurn(entry);
      const hiddenEntry = entry.hiddenFromPlayers === true;
      if (token) {
        const portrait2 = own.get(entry);
        const name = tokenName(token);
        const healthKey = onPlayersSide(token) ? this.healthKey(portrait2 ?? { notePath: token.notePath ?? null, name }) : fightHealthKey(token.id);
        return [{ key: token.id, name, entry, token, portrait: portrait2, turn, hidden: token.isHidden === true || hiddenEntry, players: onPlayersSide(token), healthKey }];
      }
      if (entry.tokenId || !entry.name) return entry.name ? [this.offMap(entry, entry.name, void 0, [], turn, hiddenEntry)] : [];
      const portrait = this.portraitOfEntry(entry, entry.name, portraits.filter((p) => !taken.has(p.id)));
      if (portrait) taken.add(portrait.id);
      return [this.offMap(entry, entry.name, portrait, beside, turn, hiddenEntry)];
    });
  }
  offMap(entry, name, portrait, tokens, turn, hidden) {
    const id = entry.id ?? name;
    const players = entry.partyMemberId !== void 0;
    return {
      key: `entry:${id}`,
      name,
      entry,
      token: portrait ? this.tokenOf(portrait, tokens) : void 0,
      portrait,
      turn,
      hidden,
      players,
      healthKey: players ? this.healthKey(portrait ?? { notePath: null, name }) : fightHealthKey(id)
    };
  }
  /** The portrait of a combatant with no token: by its character's note, its picture, then its name ("Umbra" finds "Tabaxi_Umbra_fullbody"). */
  portraitOfEntry(entry, name, portraits) {
    const note = this.noteOf(name);
    const picture = entry.imagePath;
    return (note ? portraits.find((p) => p.notePath === note) : void 0) ?? (picture ? portraits.find((p) => p.source === picture || p.path === picture) : void 0) ?? (picture ? portraits.find((p) => this.options.showsPicture(p.path, picture, name)) : void 0) ?? closestName(name, portraits);
  }
  noteOf(name) {
    let note = this.notes.get(name);
    if (note === void 0) this.notes.set(name, note = this.options.noteOfName(name));
    return note;
  }
};
function closestName(name, portraits) {
  const wanted = nameWords(name);
  const tiers = portraits.map((portrait) => ({ portrait, tier: matchTier(wanted, nameWords(portrait.name)) })).filter(({ tier }) => tier <= LOOSEST_NAME);
  const best = Math.min(...tiers.map(({ tier }) => tier));
  const closest = tiers.filter(({ tier }) => tier === best);
  return closest.length === 1 ? closest[0]?.portrait : void 0;
}
var asToken = (fighter) => fighter.token ?? { id: fighter.key, name: fighter.name, imagePath: fighter.entry.imagePath };

// src/atlas/HitWatcher.ts
var totalOf = (health) => health.current + health.temp;
var HitWatcher = class {
  constructor(stage) {
    this.stage = stage;
  }
  stage;
  tokens = /* @__PURE__ */ new Map();
  /** The health of portraits with no token on the map, by portrait. */
  offMap = /* @__PURE__ */ new Map();
  /** Another map: its tokens are read for the first time. */
  forgetTokens() {
    this.tokens = /* @__PURE__ */ new Map();
  }
  /** The tokens the stage shows, of all on the map. */
  watchTokens(tokens, shown, resources) {
    const seen = /* @__PURE__ */ new Map();
    for (const token of tokens) {
      const hp = vitalsOf(token, resources);
      if (!hp) continue;
      const health = totalOf(hp);
      seen.set(token.id, health);
      const before = this.tokens.get(token.id);
      if (before !== void 0 && before !== health && shown.has(token.id)) this.stage.pulse({ kind: "hit", tokenId: token.id, amount: health - before });
    }
    this.tokens = seen;
  }
  /** The portraits whose health no token holds; another maximum is a correction, not a blow. */
  watchOffMap(live) {
    const seen = /* @__PURE__ */ new Map();
    for (const [id, { tokenId, health }] of live) {
      if (tokenId !== null || !health) continue;
      seen.set(id, health);
      const before = this.offMap.get(id);
      const amount = before?.max === health.max ? totalOf(health) - totalOf(before) : 0;
      if (amount !== 0) this.stage.pulse({ kind: "hit", tokenId: id, amount });
    }
    this.offMap = seen;
  }
};

// src/atlas/mapLight.ts
var CELL_PX = 70;
var DEFAULT_UNIT_DISTANCE = 5;
var FLOOR = 0.24;
var WHITE = [1, 1, 1];
function rgb(hex2) {
  const n = /^#[0-9a-f]{6}$/i.test(hex2 ?? "") ? Number.parseInt(hex2.slice(1), 16) : null;
  return n === null ? WHITE : [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
}
var add = (a, b, times) => [a[0] + b[0] * times, a[1] + b[1] * times, a[2] + b[2] * times];
function within(polygon, { x, y }) {
  let inside = false;
  polygon.forEach((a, i) => {
    const b = polygon[(i + polygon.length - 1) % polygon.length];
    if (a.y > y !== b.y > y && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) inside = !inside;
  });
  return inside;
}
function reach(light, at, pixels) {
  const { bright = 0, dim = 0, angle } = light.emission;
  const [near, far] = [bright * pixels, Math.max(bright, dim) * pixels];
  const distance = Math.hypot(at.x - light.x, at.y - light.y);
  if (distance >= far && distance > 0) return 0;
  if (angle && angle < 360 && distance > pixels) {
    const towards = Math.atan2(at.x - light.x, light.y - at.y) * 180 / Math.PI;
    const off = Math.abs(((towards - (light.rotation ?? 0)) % 360 + 540) % 360 - 180);
    if (off > angle / 2) return 0;
  }
  if (distance <= near) return 1;
  return 0.55 * (1 - (distance - near) / Math.max(1, far - near)) ** 0.7;
}
function lightAt(map, token, unitDistance = DEFAULT_UNIT_DISTANCE) {
  const scene = map?.lighting;
  if (!scene?.enabled) return null;
  let ambient = scene.ambient ?? 0;
  let tint = scene.ambientColor;
  let sum = null;
  if (token && typeof token.x === "number" && typeof token.y === "number") {
    const at = { x: token.x, y: token.y };
    for (const zone of Object.values(map?.objects?.lightZones ?? {})) {
      if (!within(zone.polygon ?? [], at)) continue;
      ambient = zone.ambient ?? ambient;
      tint = zone.ambientColor ?? scene.ambientColor;
    }
    const pixels = (map?.grid?.size || CELL_PX) / (map?.grid?.unitDistanceOverride || unitDistance);
    const placed = Object.values(map?.objects?.lights ?? {}).filter((l) => !l.hidden && (l.activeBelowAmbient ?? 1) >= (scene.ambient ?? 0));
    const carried = Object.values(map?.objects?.tokens ?? {}).flatMap((t2) => t2.light && typeof t2.x === "number" && typeof t2.y === "number" ? [{ x: t2.x, y: t2.y, rotation: t2.rotation, emission: t2.light }] : []);
    const lights = [...placed, ...carried];
    const dark = lights.some((l) => l.emission.darkness && Math.hypot(at.x - l.x, at.y - l.y) <= (l.emission.dim ?? 0) * pixels);
    if (dark) return hex([0, 0, 0]);
    sum = add([0, 0, 0], rgb(tint), ambient);
    for (const light of lights) if (!light.emission.darkness) sum = add(sum, rgb(light.emission.color), reach(light, at, pixels) * (light.emission.intensity ?? 1));
  }
  return hex(sum ?? add([0, 0, 0], rgb(tint), ambient));
}
function hex(light) {
  const peak = Math.max(1, ...light);
  return `#${light.map((c) => Math.round((FLOOR + (1 - FLOOR) * (c / peak)) * 255).toString(16).padStart(2, "0")).join("")}`;
}

// src/atlas/NarrativeFight.ts
var NarrativeFight = class {
  constructor(stage, options) {
    this.stage = stage;
    this.options = options;
  }
  stage;
  options;
  /** The map as last read, to tell a fight that starts from one a map was opened with. */
  last = null;
  /** Switched on for this map, its fight running or yet to start. */
  armed(map) {
    return map?.mapPath != null && this.options.mode()?.map === map.mapPath;
  }
  /** Whether the stage follows the map's fight now. */
  on(map) {
    return fightOn(map) && this.armed(map);
  }
  switch(map, on) {
    if (!map?.mapPath) return false;
    if (!on) this.finish();
    else if (!this.armed(map)) this.begin(map.mapPath);
    return true;
  }
  /** The map changed: a fight may have started or ended on it. */
  follow(map) {
    const now = map?.mapPath && map.mapLoaded !== false ? { map: map.mapPath, on: fightOn(map) } : null;
    const before = this.last;
    this.last = now;
    if (!now || before?.map !== now.map || before.on === now.on) return;
    if (!now.on) {
      if (this.armed(map)) this.finish();
      this.options.ended();
    } else if (!this.armed(map) && this.options.panelOpen() && this.stage.get().visible) {
      this.begin(now.map);
    }
  }
  /** Puts who fights on stage, players' side on the left, and takes who does not out of the scene; later, who joins. */
  arrange(fighters) {
    const mode2 = this.options.mode();
    if (!mode2) return;
    const known = new Set(mode2.cast ?? []);
    const joined = fighters.filter((f) => !f.hidden && !known.has(f.key));
    if (mode2.cast !== null && joined.length === 0) return;
    const fighting = new Set(fighters.flatMap((f) => f.portrait && !f.hidden ? [f.portrait.id] : []));
    const idle = mode2.cast === null && this.options.arranges() ? this.stage.get().portraits.filter((p) => !p.benched && !fighting.has(p.id)).map((p) => p.id) : [];
    this.options.setMode({ ...mode2, cast: [...known, ...joined.map((f) => f.key)], benched: [...mode2.benched, ...idle] });
    if (!this.options.arranges()) return;
    this.stage.bench(idle, true);
    this.stage.bench(joined.flatMap((f) => f.portrait ? [f.portrait.id] : []), false);
    const missing = joined.filter((f) => !f.portrait).map((f) => ({ ...this.options.portraitOf(f), side: f.players ? "left" : "right" }));
    const { left } = this.stage.bringIn(missing.filter((image) => image.path !== ""));
    if (left > 0) this.options.noRoom(left);
  }
  begin(map) {
    this.finish();
    this.options.setMode({ map, cast: null, benched: [] });
  }
  finish() {
    const mode2 = this.options.mode();
    if (!mode2) return;
    this.options.setMode(null);
    this.stage.bench(mode2.benched, false);
    if (mode2.cast !== null) this.stage.turnSpotlight(/* @__PURE__ */ new Set());
  }
};
function readFightMode(value) {
  const { map, cast, benched } = value ?? {};
  const strings2 = (list) => Array.isArray(list) ? list.filter((item) => typeof item === "string") : [];
  return typeof map === "string" ? { map, cast: Array.isArray(cast) ? strings2(cast) : null, benched: strings2(benched) } : null;
}

// src/atlas/tokenWrites.ts
function writeHp(state, tokenId, delta, definitions) {
  const token = state?.objects?.tokens?.[tokenId];
  const resources = token ? healthChange(token, definitions, delta) : null;
  if (!state?.updateTokens || !resources) return false;
  state.updateTokens([{ id: tokenId, changes: { resources } }]);
  return true;
}
function writePartyHp(store, characterIds, delta, definitions) {
  const values = store?.getState().partyValues;
  if (!store?.setState || !values) return false;
  for (const id of characterIds) {
    const before = partyResources(values, id);
    if (!before || !vitalsOf({ resources: before }, definitions)) continue;
    const after = healthChange({ resources: before }, definitions, delta);
    if (!after) return false;
    const next2 = { ...values };
    for (const [key, value] of Object.entries(values)) {
      const [, character, resource] = readKey(key);
      if (character === id && resource && after[resource]) next2[key] = { ...value, ...after[resource] };
    }
    store.setState({ partyValues: next2 });
    return true;
  }
  return false;
}
function readKey(key) {
  try {
    const parts = JSON.parse(key);
    return Array.isArray(parts) ? parts.map(String) : [];
  } catch {
    return [];
  }
}
function writeCondition(state, tokenId, conditionId, on) {
  if (!state?.setTokensCondition || !state.objects?.tokens?.[tokenId]) return false;
  state.setTokensCondition([tokenId], conditionId, on);
  return true;
}
function writeConditionValue(state, tokenId, conditionId, value) {
  if (!state?.setTokensConditionValue || !state.objects?.tokens?.[tokenId]) return false;
  state.setTokensConditionValue([tokenId], conditionId, value);
  return true;
}

// src/atlas/turnPortrait.ts
function turnPortrait(fighters, ctx) {
  const figures = [];
  for (const fighter of fighters) {
    if (!fighter.turn || fighter.hidden) continue;
    if (ctx.playersOnly && !fighter.players && !ctx.isProtagonist(asToken(fighter))) continue;
    const { portrait, token } = fighter;
    const path = portrait?.path ?? ctx.artOf(asToken(fighter));
    if (!path) continue;
    figures.push({
      tokenId: token?.id ?? portrait?.id ?? fighter.key,
      path,
      name: portrait?.name ?? fighter.name,
      flipped: portrait?.flipped ?? false,
      hp: ctx.healthOf(fighter),
      showHp: portrait?.showHp ?? true,
      conditions: shownConditions(token, portrait?.ownConditions, ctx.definitions),
      light: portrait?.lit === false ? null : ctx.lightOf(token)
    });
  }
  return figures.length > 0 ? { key: ctx.key, figures } : null;
}

// src/atlas/AtlasMapLink.ts
var AtlasMapLink = class {
  constructor(app, stage, catalog, health, options) {
    this.app = app;
    this.stage = stage;
    this.catalog = catalog;
    this.health = health;
    this.options = options;
    this.hits = new HitWatcher(stage);
    this.matcher = new PortraitMatcher(options);
    this.narrative = new NarrativeFight(stage, {
      panelOpen: () => options.panelOpen(),
      arranges: () => options.arranges(),
      mode: () => options.fightMode(),
      setMode: (mode2) => options.setFightMode(mode2),
      portraitOf: (fighter) => options.portraitOf(asToken(fighter)),
      noRoom: (n) => options.noRoom(n),
      ended: () => health.endFight()
    });
    this.stops = [
      // Portraits added or tied to a note find their tokens at once; the turn portrait follows its switch.
      stage.subscribe(() => {
        const key = this.stageKey();
        if (key === this.lastStageKey) return;
        this.lastStageKey = key;
        this.read(false);
      }),
      catalog.onChange(() => this.read(false)),
      this.atlasPlugin()?.presentedScene?.onChange(() => this.sync()) ?? (() => void 0)
    ];
  }
  app;
  stage;
  catalog;
  health;
  options;
  watched = null;
  lastTurn = "";
  fighters = [];
  summary = "";
  lastStageKey = "";
  /** What of the map was read last. */
  seen = [];
  /** A read in progress: a read its own writes cause runs once it ends, never inside it. */
  reading = false;
  again = null;
  listeners = /* @__PURE__ */ new Set();
  stops;
  matcher;
  narrative;
  hits;
  /** Calls `listener` when the fight's combatants, their health or the turn changed (for the panel). */
  onChange(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  /** Watches the map players are shown (or the map last used), again after views opened or closed. */
  sync() {
    const store = this.mapStore();
    if (store === this.watched?.store) return;
    this.watched?.stop();
    this.watched = store ? { store, stop: store.subscribe((state) => this.onMap(state)) } : null;
    this.seen = [];
    this.lastTurn = "";
    this.hits.forgetTokens();
    this.read(true);
  }
  onMap(state) {
    const seen = partsOf(state);
    if (seen.length === this.seen.length && seen.every((part, i) => part === this.seen[i])) return;
    this.seen = seen;
    this.read(true);
  }
  stageKey() {
    const state = this.stage.get();
    return JSON.stringify([state.effects.turnPortrait, state.portraits.map((p) => [p.id, p.path, p.notePath, p.assetId, p.source, p.name, p.showHp, p.flipped, p.ownConditions])]);
  }
  /** The token resources of the watched map: which one is health. */
  resources() {
    return this.catalog.resourcesForMap(this.watched?.store.getState().mapPath);
  }
  /** Notes or pictures changed, and with them who a portrait is and its art: reads the map again. */
  refresh() {
    this.matcher.forget();
    this.read(false);
  }
  destroy() {
    this.watched?.stop();
    this.stops.forEach((stop) => stop());
  }
  /** The running fight's combatants, for the panel. */
  combatants() {
    return this.fighters.map((f) => ({ key: f.key, name: f.name, hp: this.healthOf(f), ownHp: !this.atlasHealth(f.token, f.portrait), turn: f.turn, hidden: f.hidden }));
  }
  /** Whether the stage follows this map's fight, or will once it starts. */
  narrativeOn() {
    return this.narrative.armed(this.watched?.store.getState());
  }
  /** Tells this map's fight on the stage, or leaves the stage alone. False without a map. */
  setNarrative(on) {
    if (!this.narrative.switch(this.watched?.store.getState(), on)) return false;
    if (on) this.stage.setVisible(true);
    this.lastTurn = "";
    this.read(true);
    return true;
  }
  /** The conditions tokens on the watched map may carry. */
  mapConditions() {
    return this.catalog.forMap(this.watched?.store.getState().mapPath);
  }
  /** Damage (negative) or healing on a combatant's health: its token's, else its campaign's, else the stage's own. False for none. */
  changeHp(key, delta) {
    const fighter = this.fighters.find((f) => f.key === key);
    if (!fighter) return false;
    const { token, portrait } = fighter;
    const store = this.watched?.store;
    if (token && writeHp(store?.getState(), token.id, delta, this.resources())) return true;
    if (this.atlasHealth(token, portrait)) return !token && !!portrait && writePartyHp(store, this.matcher.characterIds(portrait), delta, this.resources());
    const changed = this.health.change(fighter.healthKey, delta);
    this.read(false);
    return changed;
  }
  /** The health of a combatant Atlas keeps none for, as the GM types it. */
  setHealth(key, current, max) {
    const fighter = this.fighters.find((f) => f.key === key);
    const set = fighter !== void 0 && this.health.set(fighter.healthKey, current, max);
    this.read(false);
    return set;
  }
  setConditionValue(tokenId, conditionId, value) {
    return writeConditionValue(this.watched?.store.getState(), tokenId, conditionId, value);
  }
  setCondition(tokenId, conditionId, on) {
    return writeCondition(this.watched?.store.getState(), tokenId, conditionId, on);
  }
  atlasPlugin() {
    const plugins = this.app.plugins?.plugins;
    return plugins?.["atlas-vtt"] ?? null;
  }
  mapStore() {
    const leaves = this.app.workspace.getLeavesOfType(ATLAS_VIEW_TYPE);
    const storeOf = (leaf) => leaf?.view?.atlasStore ?? null;
    const presented = this.atlasPlugin()?.presentedScene?.get()?.filePath;
    const shown = presented ? leaves.find((leaf) => storeOf(leaf)?.getState().mapPath === presented) : void 0;
    const recent = this.app.workspace.getMostRecentLeaf();
    return storeOf(shown) ?? (recent?.view.getViewType() === ATLAS_VIEW_TYPE ? storeOf(recent) : null) ?? storeOf(leaves[0]);
  }
  read(mapChanged) {
    if (this.reading) {
      this.again = (this.again ?? false) || mapChanged;
      return;
    }
    this.reading = true;
    try {
      this.readOnce(mapChanged);
    } finally {
      this.reading = false;
    }
    const again = this.again;
    this.again = null;
    if (again !== null) this.read(again);
  }
  /** The health Atlas keeps: the token's, or off the map what the campaign keeps for the character. */
  atlasHealth(token, portrait) {
    const resources = this.resources();
    if (token) return vitalsOf(token, resources);
    return portrait ? partyVitals(this.watched?.store.getState().partyValues, this.matcher.characterIds(portrait), resources) : null;
  }
  healthOf(fighter) {
    return this.atlasHealth(fighter.token, fighter.portrait) ?? this.health.get(fighter.healthKey);
  }
  readOnce(mapChanged) {
    const map = this.watched?.store.getState();
    const tokens = Object.values(map?.objects?.tokens ?? {});
    this.stage.setSceneWeather(readSceneWeather(map?.weather));
    const lightOf = (token) => lightAt(map, token, this.catalog.unitDistanceForMap(map?.mapPath));
    this.narrative.follow(map);
    const told = this.narrative.on(map);
    if (told) this.narrative.arrange(this.matcher.fighters(map, this.stage.get().portraits));
    const portraits = this.stage.get().portraits;
    this.fighters = this.matcher.fighters(map, portraits);
    const definitions = this.catalog.byId();
    const live = /* @__PURE__ */ new Map();
    const shownTokens = /* @__PURE__ */ new Set();
    for (const portrait of portraits) {
      const own = this.fighters.filter((f) => f.portrait?.id === portrait.id && !f.hidden);
      const fighter = own.find((f) => f.turn) ?? own[0];
      const token = fighter?.token ?? this.matcher.tokenOf(portrait, tokens);
      if (token) shownTokens.add(token.id);
      const health = this.atlasHealth(token, portrait) ?? this.health.get(fighter?.healthKey ?? this.matcher.healthKey(portrait));
      live.set(portrait.id, {
        tokenId: token?.id ?? null,
        hp: told ? health : null,
        health,
        turn: told && fighter?.turn === true,
        conditions: shownConditions(token, portrait.ownConditions, definitions),
        light: lightOf(token)
      });
    }
    this.stage.setLive(live);
    const tag = this.options.protagonistTag();
    this.stage.setShowcase(
      told && this.stage.get().effects.turnPortrait ? turnPortrait(this.fighters, {
        key: turnKey(map),
        playersOnly: this.options.showcaseWho() === "players",
        isProtagonist: (token) => (token.tags ?? []).some((t2) => sameTag(t2, tag)),
        artOf: (token) => this.options.artOf(token),
        healthOf: (fighter) => this.healthOf(fighter),
        lightOf,
        definitions
      }) : null
    );
    for (const figure of this.stage.get().showcase?.figures ?? []) shownTokens.add(figure.tokenId);
    this.hits.watchTokens(tokens, shownTokens, this.resources());
    this.hits.watchOffMap(live);
    this.tell();
    if (mapChanged) this.followTurn(told ? turnKey(map) : "", live);
  }
  tell() {
    const summary = JSON.stringify([this.combatants(), this.mapConditions().length, this.narrativeOn()]);
    if (summary === this.summary) return;
    this.summary = summary;
    for (const listener of this.listeners) listener();
  }
  /** Whoever holds the turn takes the spotlight; a turn of someone not on stage leaves nobody in it. */
  followTurn(key, live) {
    if (key === this.lastTurn) return;
    this.lastTurn = key;
    if (key && this.options.turnSpotlight()) this.stage.turnSpotlight(new Set([...live].flatMap(([id, { turn }]) => turn ? [id] : [])));
  }
};

// src/atlas/conditionCatalog.ts
var COLLECTIONS = "atlas-vtt/collections/";
var CAMPAIGNS = "atlas-vtt/campaigns/";
var TABLE_CAMPAIGN_KEY = "atlas-vtt:table-campaign";
var MAX_DEPTH = 4;
function isDefinition(value) {
  if (typeof value !== "object" || value === null) return false;
  const v = value;
  return typeof v.id === "string" && typeof v.name === "string" && typeof v.color === "string";
}
function findSettings(value, depth = 0) {
  if (typeof value !== "object" || value === null || depth > MAX_DEPTH) return null;
  const record = value;
  const list = record.conditions;
  if (Array.isArray(list) && list.every(isDefinition)) return record;
  for (const child of Object.values(record)) {
    if (typeof child !== "object" || child === null || Array.isArray(child)) continue;
    const found = findSettings(child, depth + 1);
    if (found) return found;
  }
  return null;
}
var ConditionCatalog = class {
  constructor(app) {
    this.app = app;
  }
  app;
  sources = null;
  reading = null;
  listeners = /* @__PURE__ */ new Set();
  /** Calls `listener` when the definitions were read anew. */
  onChange(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  /** Atlas's settings changed: read them again. */
  invalidate() {
    this.sources = null;
    void this.load();
  }
  /** Every definition by id, whichever collection or campaign defines it; empty until read. */
  byId() {
    if (!this.sources) void this.load();
    const map = /* @__PURE__ */ new Map();
    for (const source of this.sources ?? []) for (const condition of source.conditions) if (!map.has(condition.id)) map.set(condition.id, condition);
    return map;
  }
  /** The conditions tokens on the map at `mapPath` may carry, in their collection's order. */
  forMap(mapPath) {
    return this.sourceOf(mapPath)?.conditions ?? [];
  }
  /** The token resources of the map at `mapPath`: which one is health, and how it counts. */
  resourcesForMap(mapPath) {
    return this.sourceOf(mapPath)?.resources ?? [];
  }
  /** How far a cell of the map at `mapPath` spans, in the units its lights are measured in. */
  unitDistanceForMap(mapPath) {
    return this.sourceOf(mapPath)?.unitDistance;
  }
  /** The rules a map plays by: its table's campaign, else its scene's collection. */
  sourceOf(mapPath) {
    if (!this.sources) void this.load();
    const sources = this.sources ?? [];
    const played = this.app.loadLocalStorage(TABLE_CAMPAIGN_KEY);
    const campaign = typeof played === "string" ? sources.find((s) => s.campaignId === played) : void 0;
    if (campaign) return campaign;
    const folder = mapPath?.startsWith(COLLECTIONS) ? mapPath.slice(COLLECTIONS.length).split("/")[0] : void 0;
    return sources.find((s) => s.campaignId === null && folder !== void 0 && s.path === `${COLLECTIONS}${folder}/collection.json`);
  }
  load() {
    this.reading ??= this.read().finally(() => {
      this.reading = null;
    });
    return this.reading;
  }
  async read() {
    const files = this.app.vault.getFiles().filter((f) => f.path.startsWith(COLLECTIONS) && f.name === "collection.json" || f.path.startsWith(CAMPAIGNS) && f.name === "campaign.json");
    const sources = [];
    for (const file of files) {
      try {
        const json = JSON.parse(await this.app.vault.cachedRead(file));
        const settings = findSettings(json);
        if (!settings) continue;
        const id = file.name === "campaign.json" ? json.id : null;
        const resources = Array.isArray(settings.resources) ? settings.resources : [];
        sources.push({ path: file.path, campaignId: typeof id === "string" ? id : null, conditions: settings.conditions, resources, ...typeof settings.unitDistance === "number" && settings.unitDistance > 0 && { unitDistance: settings.unitDistance } });
      } catch {
      }
    }
    this.sources = sources;
    for (const listener of this.listeners) listener();
  }
};

// src/stage/fxShapes.ts
var SHAPES = {
  heart: { d: "M12 21C5 15.5 2 12 2 8 2 5 4.2 3 6.8 3 9 3 11 4.3 12 6.3 13 4.3 15 3 17.2 3 19.8 3 22 5 22 8 22 12 19 15.5 12 21Z" },
  star: { d: "M12 1.5l3 6.7 7.3.8-5.4 4.9 1.5 7.2L12 17.5l-6.4 3.6 1.5-7.2L1.7 9l7.3-.8Z" },
  drop: { d: "M12 1.5C15 8 19 11.6 19 15.6A7 7 0 0 1 5 15.6C5 11.6 9 8 12 1.5Z" },
  bubble: { d: "M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm0 1.8a7.7 7.7 0 1 1 0 15.4 7.7 7.7 0 0 1 0-15.4ZM8 11.5C7.6 8.8 9.6 6.8 12 6.6c-1.6 1.2-2.8 2.7-4 4.9Z" },
  flame: { d: "M12.5 1C13 6.5 19.5 9 19.5 15.6A7.4 7.4 0 0 1 4.5 15.6C4.5 12 6.8 10.6 7.8 7.6c1 1.4 1.9 2.4 2.9 2.8C11.2 7.2 11 3.6 12.5 1Z" },
  flake: { d: "M12 1v22M2.5 6.5l19 11M21.5 6.5l-19 11M12 5l-3-2.4M12 5l3-2.4M12 19l-3 2.4M12 19l3 2.4M5.8 8.4 2.4 9.6M5.8 8.4 5 5M18.2 15.6l3.4-1.2M18.2 15.6 19 19M18.2 8.4 19 5M18.2 8.4l3.4 1.2M5.8 15.6 5 19M5.8 15.6l-3.4-1.2", line: 1.3 },
  bolt: { d: "M14 .5 8.5 7.5l5 1.4-7 6.6 4.6 1.2L6.5 23.5", line: 1.5 },
  sleep: { d: "M4.5 3.5h15v3.4L9.8 17.2h9.7v3.3h-15v-3.4L14.2 6.8H4.5Z" },
  spiral: { d: "M12 12.4c.2-1.7 2.7-1.4 2.8.6.1 2.6-3.4 3.7-5.4 1.9C6.7 12.5 8.3 8.2 12 7.7c4.7-.6 7.8 3.8 6.5 8-1.6 5-8.4 6.4-12.4 2.7C1.3 13.9 3.3 6 9.5 3.6", line: 1.9 },
  sound: { d: "M5 7.5c2.8 2.6 2.8 6.4 0 9M9.5 4.5c4.7 4.3 4.7 10.7 0 15M14 1.8c6.6 6 6.6 14.4 0 20.4", line: 1.7 },
  ask: { d: "M7 7.800C7 4.6 9.2 2.5 12.2 2.500s5.3 2 5.3 4.900c0 4.3-4.9 4.3-4.9 8.300M12.5 20.300v1", line: 2.9 },
  shield: { d: "M12 1.5 21 5v6.500c0 5.3-3.7 9.2-9 11-5.3-1.8-9-5.7-9-11V5ZM13.5 4.5 9.8 11l3.6 1.6-2.8 6.2", line: 1.5 },
  /* Without a drawing: a soft round glow, drawn by the styles. */
  puff: { d: "" }
};
function drawShape(parent, name) {
  const shape = SHAPES[name];
  if (!shape.d) return;
  drawPaths(parent, "0 0 24 24", [{ d: shape.d, width: shape.line }]);
}
function drawPaths(parent, viewBox, strokes, cls = "") {
  const svg = parent.createSvg("svg", { cls, attr: { viewBox, preserveAspectRatio: "none" } });
  for (const { d, width, color = "currentColor" } of strokes) {
    const paint = width ? { fill: "none", stroke: color, "stroke-width": width, "stroke-linecap": "round", "stroke-linejoin": "round" } : { fill: color, "fill-rule": "evenodd" };
    svg.createSvg("path", { attr: { d, ...paint } });
  }
  return svg;
}
function chain(x1, y1, x2, y2, link) {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / length, (y2 - y1) / length];
  let d = "";
  for (let at = 0, i = 0; at < length; at += link * 0.78, i++) {
    const half = i % 2 === 0 ? link * 0.3 : link * 0.09;
    const [ax, ay] = [x1 + ux * at, y1 + uy * at];
    const [bx, by] = [ax + ux * link, ay + uy * link];
    const [nx, ny] = [-uy * half, ux * half];
    const p = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;
    d += `M${p(ax + nx, ay + ny)}L${p(bx + nx, by + ny)}Q${p(bx + ux * half + nx, by + uy * half + ny)} ${p(bx + ux * half, by + uy * half)}Q${p(bx + ux * half - nx, by + uy * half - ny)} ${p(bx - nx, by - ny)}L${p(ax - nx, ay - ny)}Q${p(ax - ux * half - nx, ay - uy * half - ny)} ${p(ax - ux * half, ay - uy * half)}Q${p(ax - ux * half + nx, ay - uy * half + ny)} ${p(ax + nx, ay + ny)}Z`;
  }
  return d;
}
var outlined = (d, width, dark, mid, light) => [
  { d, width: width * 1.9, color: dark },
  { d, width, color: mid },
  { d, width: width * 0.35, color: light }
];
var WRAPS = {
  chains: [
    ...[chain(-4, 26, 104, 47, 9), chain(104, 28, -4, 52, 9), chain(-4, 63, 104, 70, 9)].flatMap((d) => outlined(d, 1.5, "rgba(8, 10, 16, .75)", "#9aa3b2", "#eef2f8"))
  ],
  arms: ["M-6 44C20 34 44 56 70 46S98 40 108 50", "M108 60C82 52 60 72 34 62S6 58-6 68", "M-6 82C24 72 50 92 108 78"].flatMap((d) => outlined(d, 5, "rgba(10, 4, 18, .8)", "#4b2f66", "rgba(196, 160, 235, .55)")),
  cracks: [
    ...["M42 6l5 7-6 6 9 8-4 9 8 7-7 10", "M61 30l-7 5 6 9-9 7 7 11-8 9 5 12", "M33 48l7 6-5 8 8 9-6 10 5 9", "M50 27l12-4 5 5M46 53l-10 1M52 62l12 4 3 8M43 71l-9 4"].flatMap((d) => [
      { d, width: 1.3, color: "rgba(14, 13, 12, .8)" },
      { d: d.replace("M", "M.6 .5m"), width: 0.4, color: "rgba(240, 236, 226, .5)" }
    ])
  ],
  veins: ["M50 100C47 88 55 80 49 70S56 55 50 46 45 34 52 26", "M38 100c-2-10 6-15 3-25s5-14 2-22", "M63 100c3-9-5-16-1-26s-4-13-1-20", "M49 70c-7-3-9-8-14-9M52 57c6-2 8-7 13-8M50 46c-5-2-7-6-11-7"].map((d) => ({ d, width: 0.9, color: "rgba(96, 255, 60, .75)" }))
};
var RUNES = [
  { d: "M50 3a47 47 0 1 0 0 94 47 47 0 0 0 0-94", width: 1.4 },
  { d: "M50 11a39 39 0 1 0 0 78 39 39 0 0 0 0-78", width: 0.7 },
  { d: "M50 12 83 69H17ZM50 88 17 31h66Z", width: 0.9 },
  { d: "M50 32a18 18 0 1 0 0 36 18 18 0 0 0 0-36", width: 0.8 },
  { d: "M48 5v5l4-3v5M91 38l3 5-5 1 3 4M88 72l-5 1 2 4-5 0M52 95v-5l-4 3v-5M9 62l-3-5 5-1-3-4M12 28l5-1-2-4 5 0", width: 1.1 }
];

// src/stage/conditionFx.ts
var FX = {
  stone: { skin: 1, wrap: "cracks", flocks: [{ shape: "puff", color: "rgba(170, 160, 145, .5)", way: "fall", count: 5, life: 3.4, size: [0.8, 2], from: [20, 70] }] },
  frozen: { skin: 1, flocks: [{ shape: "flake", color: "#dff5ff", way: "spark", count: 7, life: 3, size: [2, 4.5] }, { shape: "puff", color: "rgba(210, 240, 255, .4)", way: "rise", count: 3, life: 4, size: [6, 11], from: [80, 95] }] },
  paralyzed: { skin: 1, flocks: [{ shape: "bolt", color: "#fff6a8", way: "spark", count: 7, life: 1.3, size: [6, 12] }] },
  invisible: { skin: 1 },
  dying: { back: 1, skin: 1, flocks: [{ shape: "puff", color: "rgba(60, 0, 8, .55)", way: "rise", count: 5, life: 4, size: [7, 14], from: [60, 95] }] },
  sleep: { skin: 1, flocks: [{ shape: "sleep", color: "#dbe8ff", way: "rise", count: 3, life: 4.2, size: [3, 5.5], from: [4, 12] }] },
  prone: { flocks: [{ shape: "puff", color: "rgba(190, 170, 140, .45)", way: "rise", count: 4, life: 3.4, size: [6, 11], from: [84, 96] }] },
  stun: { flocks: [{ shape: "star", color: "#ffd93b", way: "orbit", count: 5, life: 2.6, size: [3.2, 4.2] }] },
  daze: { flocks: [{ shape: "spiral", color: "#f1f1ff", way: "orbit", count: 3, life: 4.4, size: [3.6, 4.6] }] },
  fear: { back: 1, skin: 1, flocks: [{ shape: "drop", color: "#bfe6ff", way: "fall", count: 4, life: 1.9, size: [1.4, 2.4], from: [5, 14] }] },
  confused: { flocks: [{ shape: "spiral", color: "#ffd9f5", way: "orbit", count: 2, life: 3.6, size: [4, 5] }, { shape: "ask", color: "#fff1b5", way: "rise", count: 3, life: 3, size: [3, 5], from: [2, 10] }] },
  restrain: { wrap: "chains" },
  grapple: { wrap: "arms" },
  poison: { back: 1, skin: 1, wrap: "veins", flocks: [{ shape: "bubble", color: "#a6f06a", way: "rise", count: 8, life: 3.2, size: [1.2, 3.2], from: [30, 85] }, { shape: "puff", color: "rgba(96, 190, 50, .38)", way: "rise", count: 5, life: 5, size: [9, 17], from: [55, 95] }] },
  burn: { back: 1, skin: 1, flocks: [{ shape: "flame", color: "#ff7a1a", way: "rise", count: 9, life: 1.5, size: [6, 12], from: [70, 98] }, { shape: "flame", color: "#ffd25a", way: "rise", count: 6, life: 1.1, size: [3, 7], from: [78, 98] }, { shape: "puff", color: "#ffb347", way: "rise", count: 7, life: 2.2, size: [0.6, 1.2], from: [30, 90] }] },
  bleed: { skin: 1, flocks: [{ shape: "drop", color: "#b80d18", way: "fall", count: 6, life: 1.7, size: [1.4, 2.8], from: [30, 65] }] },
  charm: { back: 1, skin: 1, flocks: [{ shape: "heart", color: "#ff5fa2", way: "rise", count: 6, life: 3.6, size: [2.4, 5], from: [15, 65] }, { shape: "heart", color: "#ffb3d4", way: "orbit", count: 3, life: 4, size: [2.4, 3.2] }] },
  blind: { skin: 1, flocks: [{ shape: "puff", color: "rgba(6, 6, 14, .7)", way: "spark", count: 6, life: 3.4, size: [8, 13], from: [1, 12] }] },
  deaf: { flocks: [{ shape: "sound", color: "#8fe3f5", way: "ear", count: 4, life: 2.4, size: [6, 7] }] },
  exhaust: { skin: 1, flocks: [{ shape: "drop", color: "#cfe9f7", way: "fall", count: 3, life: 2.6, size: [1.4, 2.2], from: [5, 12] }, { shape: "puff", color: "rgba(235, 235, 240, .35)", way: "rise", count: 2, life: 3.4, size: [4, 7], from: [8, 13] }] },
  slow: { back: 2, skin: 1 },
  haste: { back: 2, flocks: [{ shape: "puff", color: "#ffe680", way: "spark", count: 6, life: 0.9, size: [0.6, 1.2] }] },
  vulnerable: { skin: 1, flocks: [{ shape: "shield", color: "#ff8a7a", way: "spark", count: 2, life: 2.6, size: [6, 8], from: [22, 42] }] },
  arcane: { runes: true, flocks: [{ shape: "puff", color: "#cda6ff", way: "rise", count: 9, life: 3.4, size: [0.7, 1.5], from: [40, 96] }] },
  aura: { back: 1 }
};
var MAX_AT_ONCE = 3;
function seeded(i, salt) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}
var between = ([low, high], share) => low + (high - low) * share;
var HEAL = { shape: "puff", color: "#7dffa8", way: "rise", count: 12, life: 1.5, size: [0.8, 1.8], from: [40, 95] };
var ConditionFx = class {
  constructor(back, front) {
    this.back = back;
    this.front = front;
  }
  back;
  front;
  /** `kinds` with the most telling first. */
  show(conditions) {
    this.back.empty();
    this.front.empty();
    [...new Set(conditions.map((c) => c.vfx))].slice(0, MAX_AT_ONCE).forEach((kind, salt) => this.add(kind, FX[kind], salt));
  }
  heal() {
    for (let i = 0; i < HEAL.count; i++) {
      const mote = particle(this.front, HEAL, i, 9);
      mote.classList.add("is-once");
      mote.addEventListener("animationend", () => mote.remove(), { once: true });
    }
  }
  add(kind, fx, salt) {
    for (let i = 0; i < (fx.back ?? 0); i++) this.back.createDiv({ cls: `fx-back fx-${kind} is-${i}` }).createDiv({ cls: "aps-over" });
    if (fx.runes) drawPaths(this.back.createDiv({ cls: "fx-runes" }), "0 0 100 100", RUNES);
    for (let i = 0; i < (fx.skin ?? 0); i++) this.front.createDiv({ cls: `aps-over fx-skin fx-${kind}` });
    if (fx.wrap) drawPaths(this.front.createDiv({ cls: `aps-over fx-wrap fx-${kind}` }), "0 0 100 100", WRAPS[fx.wrap]);
    (fx.flocks ?? []).forEach((flock, n) => {
      for (let i = 0; i < flock.count; i++) particle(this.front, flock, i, salt * 5 + n);
    });
  }
};
function particle(parent, flock, i, salt) {
  const el = parent.createDiv({ cls: `aps-particle is-${flock.way}${flock.shape === "puff" ? " is-puff" : ""}` });
  drawShape(el, flock.shape);
  const random = (n) => seeded(i + 1, salt * 13 + n);
  const s = el.style;
  s.setProperty("--fx-color", flock.color);
  s.setProperty("--fx-life", `${(flock.life * (flock.way === "orbit" ? 1 : 0.85 + random(1) * 0.3)).toFixed(2)}s`);
  s.setProperty("--fx-delay", `${flock === HEAL ? (random(2) * 0.3).toFixed(2) : (-flock.life * i / flock.count).toFixed(2)}s`);
  s.setProperty("--fx-x", `${(22 + (i + random(3)) / flock.count * 56).toFixed(1)}%`);
  s.setProperty("--fx-y", `${between(flock.from ?? [15, 85], random(4)).toFixed(1)}%`);
  s.setProperty("--fx-drift", (random(5) * 2 - 1).toFixed(2));
  s.setProperty("--fx-turn", `${Math.round(random(6) * 70 - 35)}deg`);
  s.setProperty("--fx-size", (between(flock.size, random(7)) / 100).toFixed(4));
  if (flock.way === "ear") el.classList.toggle("is-left", i % 2 === 0);
  return el;
}

// src/stage/FigureView.ts
var PREVIEW_AFTER_MS = 180;
var wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
function isLight(hex2) {
  const n = Number.parseInt(hex2.slice(1), 16);
  const [r, g, b] = [n >> 16 & 255, n >> 8 & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 186;
}
function glowOf(hex2) {
  const n = Number.parseInt(hex2.slice(1), 16);
  return `rgba(${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}, .65)`;
}
var FigureView = class {
  /**
   * `preview` is a small picture of the same figure (Atlas's 400 px copy of its token): shown while a large
   * original takes long to load, from a network drive say, so the figure enters at once and sharpens after.
   */
  constructor(parent, className, path, resolveUrl, duration, preview = null) {
    this.resolveUrl = resolveUrl;
    this.duration = duration;
    this.preview = preview;
    this.root = parent.createDiv({ cls: `${className} aps-pending` });
    this.light = this.root.createDiv({ cls: "aps-light" });
    this.motion = this.light.createDiv({ cls: "aps-motion" });
    const back = this.motion.createDiv({ cls: "aps-fx" });
    this.figure = this.motion.createDiv({ cls: "aps-figure" });
    this.path = path;
    this.image = this.makeImage(path);
    this.lamp = this.motion.createDiv({ cls: "aps-over aps-lamp" });
    this.fx = new ConditionFx(back, this.motion.createDiv({ cls: "aps-fx" }));
    this.hit = this.motion.createDiv({ cls: "aps-over aps-hit" });
    this.badges = this.root.createDiv({ cls: "aps-badges" });
    const hp = this.root.createDiv({ cls: "aps-hp" });
    this.hpFill = hp.createDiv({ cls: "aps-hp-fill" });
    this.hpText = hp.createDiv({ cls: "aps-hp-text" });
    this.setMask(path);
  }
  resolveUrl;
  duration;
  preview;
  root;
  light;
  motion;
  figure;
  hit;
  lamp;
  fx;
  /** What falls over it, drawn here by the stage's weather; null while none does. */
  weather = null;
  badges;
  hpFill;
  hpText;
  image;
  path;
  conditionsKey = "";
  /** Resolves once the picture can paint, with its proportions on the box. */
  async ready() {
    const full = this.image;
    const loaded = full.decode().then(
      () => true,
      () => false
    );
    const previewUrl = this.preview && this.preview !== this.path ? this.resolveUrl(this.preview) : null;
    const quick = previewUrl ? await Promise.race([loaded, wait(PREVIEW_AFTER_MS).then(() => null)]) : await loaded;
    if (this.image !== full) return;
    if (quick !== null || !previewUrl) {
      this.setRatio(full);
      return;
    }
    full.classList.add("aps-pending");
    const small = this.makeImage(this.preview);
    this.image = small;
    await small.decode().catch(() => void 0);
    if (this.image !== small) return;
    this.setRatio(small);
    void loaded.then((ok) => {
      if (!ok || this.image !== small) return;
      this.image = full;
      this.setRatio(full);
      full.classList.remove("aps-pending");
      this.fadeIn(full);
    });
  }
  get side() {
    return this.root.dataset.side === "left" ? "left" : "right";
  }
  setFlipped(flipped) {
    this.motion.classList.toggle("is-flipped", flipped);
  }
  /** The colour of the light it stands in, null to show it as it is. */
  setLight(color) {
    this.lamp.classList.toggle("is-lit", color !== null);
    if (color) this.lamp.style.backgroundColor = color;
  }
  /**
   * The canvas the weather over it is drawn on, made while there is any. Under the blows and the conditions,
   * within its silhouette.
   */
  weatherCanvas(on) {
    if (on && !this.weather) {
      this.weather = this.motion.createEl("canvas", { cls: "aps-over aps-weather-over" });
      this.lamp.before(this.weather);
    } else if (!on && this.weather) {
      this.weather.remove();
      this.weather = null;
    }
    return this.weather;
  }
  /** Where it stands on the stage, in pixels. */
  box() {
    const { offsetLeft, offsetTop, offsetWidth: width, offsetHeight: height } = this.root;
    return { left: this.root.classList.contains("aps-portrait") ? offsetLeft - width / 2 : offsetLeft, top: offsetTop, width, height };
  }
  get flipped() {
    return this.motion.classList.contains("is-flipped");
  }
  /** Another picture of the same figure (an expression): the new one fades in over the old. */
  setImage(path) {
    if (path === this.path) return;
    this.path = path;
    this.figure.querySelectorAll("img.aps-pending").forEach((img) => img.remove());
    const incoming = this.makeImage(path);
    incoming.classList.add("aps-pending");
    this.image = incoming;
    void incoming.decode().catch(() => void 0).then(() => {
      if (this.image !== incoming) {
        incoming.remove();
        return;
      }
      this.setRatio(incoming);
      this.setMask(path);
      incoming.classList.remove("aps-pending");
      this.fadeIn(incoming);
    });
  }
  /** Shows `image` over the pictures before it, then removes them all: none may stay behind a transparent figure. */
  fadeIn(image) {
    const clear = () => this.figure.querySelectorAll("img").forEach((img) => {
      if (img !== image) img.remove();
    });
    const fade = image.animate([{ opacity: 0 }, { opacity: 1 }], { duration: this.duration(), easing: "ease" });
    fade.onfinish = clear;
    fade.oncancel = clear;
  }
  /** Atlas's badges over the figure, and the effect of its conditions on it. */
  setConditions(conditions) {
    const key = conditions.map((c) => `${c.id}:${c.value ?? ""}:${c.color}:${c.icon ?? ""}`).join("|");
    if (key === this.conditionsKey) return;
    this.conditionsKey = key;
    const weighed = byWeight(conditions);
    const first = weighed[0];
    for (const kind of VFX_KINDS) this.root.classList.toggle(`vfx-${kind}`, first?.vfx === kind);
    const posture = postureOf(conditions);
    this.root.classList.toggle("is-fallen", posture === "fallen");
    this.root.classList.toggle("is-slumped", posture === "slumped");
    if (first) this.root.style.setProperty("--aps-cond-glow", glowOf(first.color));
    this.root.style.setProperty("--aps-level", String(Math.min(6, Math.max(1, ...conditions.map((c) => c.value ?? 1)))));
    this.badges.empty();
    for (const condition of conditions) this.badge(condition);
    this.fx.show(weighed);
  }
  /** The health bar under the figure, while `visible`. */
  setHealth(hp, visible) {
    const shown = visible && hp !== null && hp.max > 0;
    this.root.classList.toggle("has-hp", shown);
    if (!hp || hp.max <= 0) return;
    const share = Math.max(0, Math.min(1, hp.current / hp.max));
    this.hpFill.style.width = `${share * 100}%`;
    this.hpFill.style.setProperty("--aps-hp-color", share > 0.5 ? "#22c55e" : share > 0.25 ? "#eab308" : "#ef4444");
    this.hpText.textContent = hp.temp > 0 ? `${hp.current}/${hp.max} +${hp.temp}` : `${hp.current}/${hp.max}`;
    this.root.classList.toggle("has-temp-hp", hp.temp > 0);
  }
  /** A blow (negative) or healing: the silhouette flashes red or green, the figure jolts or glows, the number rises. */
  hitBy(amount, reducedMotion) {
    if (amount === 0 || !this.root.isConnected) return;
    const damage = amount < 0;
    this.hit.style.background = damage ? "rgba(255, 30, 30, .9)" : "rgba(80, 255, 140, .8)";
    this.hit.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 0 }], { duration: damage ? 600 : 1100, easing: "ease-out" });
    if (damage && !reducedMotion) {
      const jolt = [0, -2.4, 2, -1.4, 0.8, 0].map((x) => ({ transform: `translateX(${x}%)` }));
      this.light.animate(jolt, { duration: 420, easing: "ease-out", composite: "add" });
    }
    if (!damage) this.fx.heal();
    const number = this.root.createDiv({ cls: `aps-float ${damage ? "is-damage" : "is-heal"}`, text: damage ? `${amount}` : `+${amount}` });
    number.addEventListener("animationend", () => number.remove(), { once: true });
  }
  badge(condition) {
    const badge = this.badges.createDiv({ cls: "aps-badge" });
    badge.classList.toggle("is-light", isLight(condition.color));
    badge.style.setProperty("--aps-badge-color", condition.color);
    badge.setAttribute("aria-label", condition.name);
    if (condition.icon) {
      badge.createSvg("svg", { attr: { viewBox: CONDITION_ICON_VIEW_BOX, fill: "currentColor" } }).createSvg("path", { attr: { d: CONDITION_ICON_PATHS[condition.icon] } });
    } else {
      badge.textContent = condition.name.charAt(0).toUpperCase();
    }
    if (condition.value !== void 0) badge.createDiv({ cls: "aps-badge-value", text: String(condition.value) });
  }
  /** A picture of the figure, in its place under the others. */
  makeImage(path) {
    return this.figure.createEl("img", { cls: "aps-image", attr: { alt: "", draggable: "false", decoding: "async", src: this.resolveUrl(path) ?? "" } });
  }
  /** The box takes the picture's proportions. */
  setRatio(image) {
    if (image.naturalWidth > 0 && image.naturalHeight > 0) this.root.style.setProperty("--aps-ratio", String(image.naturalWidth / image.naturalHeight));
  }
  /** What lies over the picture, and behind it, takes its silhouette. */
  setMask(path) {
    const url = this.resolveUrl(path);
    if (url) this.motion.style.setProperty("--aps-mask", `url("${url.replace(/"/g, "%22")}")`);
  }
};

// src/stage/ScreenShake.ts
var SHAKE_MS = 520;
var LOOP_MS = 1600;
var SETTLE_MS = 350;
var STEP_MS = 50;
var ScreenShake = class {
  /** `size` is the window's shorter side, which the shake is measured by. */
  constructor(target, size) {
    this.target = target;
    this.size = size;
  }
  target;
  size;
  held = null;
  play(hold) {
    if (hold === "start") {
      if (this.held) return;
      const steps = LOOP_MS / STEP_MS;
      const frames = this.frames(steps, () => 0.8);
      frames[steps] = { ...frames[0] };
      this.held = this.target.animate(frames, { duration: LOOP_MS, iterations: Infinity, easing: "linear", composite: "add" });
      return;
    }
    if (hold === "end") {
      if (!this.held) return;
      this.stop();
      this.once(SETTLE_MS);
      return;
    }
    this.once(SHAKE_MS);
  }
  stop() {
    this.held?.cancel();
    this.held = null;
  }
  once(duration) {
    const steps = Math.round(duration / STEP_MS);
    this.target.animate(this.frames(steps, (i) => 1 - i / steps), { duration, easing: "linear", composite: "add" });
  }
  frames(steps, strength) {
    const reach2 = Math.max(4, this.size() * 0.012);
    const off = () => (Math.random() * 2 - 1) * reach2;
    return Array.from({ length: steps + 1 }, (_, i) => ({ transform: `translate(${(off() * strength(i)).toFixed(1)}px, ${(off() * strength(i) * 0.6).toFixed(1)}px)` }));
  }
};

// src/stage/ShowcaseView.ts
var EASE_OUT = "cubic-bezier(.2, .8, .2, 1)";
var EASE_IN = "cubic-bezier(.4, 0, .9, .4)";
var SHARED_STEP = 14;
var EDGE = 2;
var ShowcaseView = class {
  constructor(parent, resolveUrl, duration, reducedMotion) {
    this.resolveUrl = resolveUrl;
    this.duration = duration;
    this.reducedMotion = reducedMotion;
    this.layer = parent.createDiv({ cls: "aps-showcase" });
    this.shade = this.layer.createDiv({ cls: "aps-showcase-shade" });
  }
  resolveUrl;
  duration;
  reducedMotion;
  layer;
  shade;
  figures = /* @__PURE__ */ new Map();
  key = "";
  /** The figure showing a token, for the blows it takes. */
  figureOf(tokenId) {
    return this.figures.get(tokenId);
  }
  all() {
    return this.figures.values();
  }
  render(showcase, look, light) {
    const side = look.showcaseSide;
    this.layer.style.setProperty("--aps-showcase-height", String(look.showcaseHeightPct / 100));
    this.shade.style.setProperty("--aps-showcase-away", side === "left" ? "right" : "left");
    const key = showcase?.key ?? "";
    if (key !== this.key) {
      for (const figure of this.figures.values()) this.leave(figure, side);
      this.figures = /* @__PURE__ */ new Map();
      this.key = key;
    }
    (showcase?.figures ?? []).forEach((data, index) => {
      let figure = this.figures.get(data.tokenId);
      if (!figure) {
        figure = new FigureView(this.layer, "aps-turn", data.path, this.resolveUrl, this.duration);
        figure.root.dataset.side = side;
        this.figures.set(data.tokenId, figure);
        this.enter(figure, side);
      }
      figure.setImage(data.path);
      figure.setFlipped(side === "right" ? !data.flipped : data.flipped);
      figure.root.style.left = side === "left" ? `${EDGE + index * SHARED_STEP}%` : "";
      figure.root.style.right = side === "right" ? `${EDGE + index * SHARED_STEP}%` : "";
      figure.root.style.zIndex = String(10 - index);
      figure.setLight(light ? data.light : null);
      figure.setConditions(data.conditions);
      figure.setHealth(data.hp, data.showHp && look.hpMode !== "never");
    });
    for (const [tokenId, figure] of this.figures) {
      if (showcase?.figures.some((f) => f.tokenId === tokenId)) continue;
      this.figures.delete(tokenId);
      this.leave(figure, side);
    }
  }
  clear() {
    this.figures.clear();
    this.layer.remove();
  }
  frames(side) {
    if (this.reducedMotion()) return [{ opacity: 0 }, { opacity: 1 }];
    const from = side === "left" ? "-30vw" : "30vw";
    return [{ opacity: 0, transform: `translateX(${from})` }, { opacity: 1, transform: "none" }];
  }
  enter(figure, side) {
    void figure.ready().then(() => {
      if (!figure.root.isConnected) return;
      figure.root.classList.remove("aps-pending");
      figure.root.animate(this.frames(side), { duration: this.duration() * 1.3, easing: EASE_OUT });
    });
  }
  leave(figure, side) {
    const exit = figure.root.animate(this.frames(side).reverse(), { duration: this.duration() * 0.8, easing: EASE_IN, fill: "forwards" });
    exit.onfinish = () => figure.root.remove();
  }
};

// src/stage/WeatherPainter.ts
var NONE = [];
var LOOKS = {
  rain: {
    depths: [{ cell: 34, size: 0.5, alpha: 0.24 }, { cell: 60, size: 0.75, alpha: 0.36 }, { cell: 112, size: 1, alpha: 0.5 }],
    pace: [650, 1900],
    streak: [22, 74],
    color: "205, 219, 242",
    sway: 0,
    veil: { color: "8, 12, 18", alpha: 0.14 }
  },
  snow: {
    depths: [{ cell: 30, size: 0.5, alpha: 0.75 }, { cell: 52, size: 0.85, alpha: 0.85 }, { cell: 100, size: 1.5, alpha: 0.75 }],
    pace: [38, 420],
    color: "242, 247, 255",
    sway: 16,
    veil: { color: "230, 238, 250", alpha: 0.1 }
  },
  sand: {
    depths: [{ cell: 30, size: 0.5, alpha: 0.32 }, { cell: 58, size: 0.8, alpha: 0.4 }],
    pace: [300, 1900],
    streak: [14, 60],
    color: "238, 210, 160",
    sway: 0,
    banks: { count: 9, color: "205, 168, 108", alpha: 0.42 },
    veil: { color: "196, 156, 96", alpha: 0.2 }
  },
  embers: { depths: [{ cell: 88, size: 0.6, alpha: 0.8 }, { cell: 150, size: 1, alpha: 1 }], pace: [40, 460], color: "255, 150, 50", sway: 26 },
  mist: { depths: NONE, pace: [10, 130], color: "", sway: 0, banks: { count: 11, color: "226, 231, 238", alpha: 0.4 } },
  clouds: { depths: NONE, pace: [14, 190], color: "", sway: 0, banks: { count: 6, color: "0, 3, 10", alpha: 0.4 } }
};
var MARGIN = 80;
var MOTES_MAX = 2600;
var SPRITE = 128;
var WeatherPainter = class {
  constructor(weather, width, height) {
    this.weather = weather;
    this.width = width;
    this.height = height;
    this.look = LOOKS[weather.kind];
    const angle = weather.direction * Math.PI / 180;
    this.wind = { x: Math.sin(angle), y: -Math.cos(angle) };
    this.pace = this.look.pace[0] + (this.look.pace[1] - this.look.pace[0]) * weather.speed;
    const area = this.spanX * this.spanY;
    this.look.depths.forEach(({ cell }, depth) => {
      const count = Math.min(MOTES_MAX, Math.round(area / (cell * cell) * (0.12 + 0.8 * weather.density)));
      for (let i = 0; i < count; i++) this.motes.push(this.mote(depth, 0.6 + Math.random() ** 3));
    });
    const banks = this.look.banks;
    for (let i = 0; i < (banks?.count ?? 0); i++) this.banks.push(this.mote(0, 0.55 + Math.random() * 0.6));
    this.sprite = banks ? softSprite(banks.color) : weather.kind === "embers" ? softSprite(this.look.color) : null;
  }
  weather;
  width;
  height;
  look;
  motes = [];
  banks = [];
  wind;
  pace;
  sprite;
  time = 0;
  get spanX() {
    return this.width + MARGIN * 2;
  }
  get spanY() {
    return this.height + MARGIN * 2;
  }
  mote(depth, size) {
    return { x: Math.random() * this.spanX, y: Math.random() * this.spanY, depth, size, pace: 0.8 + Math.random() * 0.4, phase: Math.random() * Math.PI * 2 };
  }
  /** `seconds` later, over a cleared canvas of `width` × `height`. */
  draw(ctx, seconds) {
    this.time += seconds;
    ctx.clearRect(0, 0, this.width, this.height);
    const { veil, streak, depths } = this.look;
    if (veil) {
      ctx.fillStyle = `rgba(${veil.color}, ${veil.alpha * (0.4 + 0.6 * this.weather.density)})`;
      ctx.fillRect(0, 0, this.width, this.height);
    }
    this.drawBanks(ctx, seconds);
    for (const mote of this.motes) {
      const depth = depths[mote.depth];
      const step2 = this.pace * depth.size * mote.pace * seconds;
      mote.x = wrap(mote.x + this.wind.x * step2, this.spanX);
      mote.y = wrap(mote.y + this.wind.y * step2, this.spanY);
    }
    depths.forEach((depth, i) => {
      if (streak) this.drawStreaks(ctx, depth, i, streak);
      else if (this.weather.kind === "embers") this.drawSparks(ctx, depth, i);
      else this.drawFlakes(ctx, depth, i);
    });
  }
  drawStreaks(ctx, depth, index, [short, long]) {
    const length = (short + (long - short) * this.weather.speed) * depth.size;
    ctx.beginPath();
    for (const mote of this.motes) {
      if (mote.depth !== index) continue;
      const [x, y, reach2] = [mote.x - MARGIN, mote.y - MARGIN, length * mote.pace];
      ctx.moveTo(x, y);
      ctx.lineTo(x + this.wind.x * reach2, y + this.wind.y * reach2);
    }
    ctx.lineCap = "round";
    ctx.lineWidth = 0.7 + depth.size;
    ctx.strokeStyle = `rgba(${this.look.color}, ${depth.alpha})`;
    ctx.stroke();
  }
  drawFlakes(ctx, depth, index) {
    ctx.fillStyle = `rgba(${this.look.color}, ${depth.alpha})`;
    ctx.beginPath();
    for (const mote of this.motes) {
      if (mote.depth !== index) continue;
      const [x, y] = this.swayed(mote, depth);
      const r = 2.3 * depth.size * mote.size;
      ctx.moveTo(x + r, y);
      ctx.ellipse(x, y, r, r * 0.86, mote.phase, 0, Math.PI * 2);
    }
    ctx.fill();
  }
  drawSparks(ctx, depth, index) {
    ctx.globalCompositeOperation = "lighter";
    for (const mote of this.motes) {
      if (mote.depth !== index || !this.sprite) continue;
      const [x, y] = this.swayed(mote, depth);
      const r = 1.7 * depth.size * mote.size;
      const glow = depth.alpha * (0.55 + 0.45 * Math.sin(this.time * 5 * mote.pace + mote.phase));
      ctx.globalAlpha = glow * 0.55;
      ctx.drawImage(this.sprite, x - r * 5, y - r * 5, r * 10, r * 10);
      ctx.globalAlpha = glow;
      ctx.fillStyle = "#ffd9a0";
      ctx.fillRect(x - r * 0.6, y - r * 0.6, r * 1.2, r * 1.2);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }
  drawBanks(ctx, seconds) {
    const banks = this.look.banks;
    if (!banks || !this.sprite) return;
    const kindPace = this.weather.kind === "sand" ? 0.16 : 1;
    ctx.globalAlpha = banks.alpha * (0.25 + 0.75 * this.weather.density);
    for (const bank of this.banks) {
      const [w, h] = [this.width * bank.size, this.height * bank.size * 0.8];
      const [spanX, spanY] = [this.width + w, this.height + h];
      const step2 = this.pace * kindPace * bank.pace * seconds;
      bank.x = wrap(bank.x + this.wind.x * step2, spanX);
      bank.y = wrap(bank.y + this.wind.y * step2 + Math.sin(this.time * 0.2 + bank.phase) * 0.15, spanY);
      ctx.drawImage(this.sprite, bank.x - w, bank.y - h, w, h);
    }
    ctx.globalAlpha = 1;
  }
  swayed(mote, depth) {
    const sway = Math.sin(this.time * 1.3 * mote.pace + mote.phase) * this.look.sway * depth.size;
    return [mote.x - MARGIN - this.wind.y * sway, mote.y - MARGIN + this.wind.x * sway];
  }
};
var wrap = (value, span) => (value % span + span) % span;
function softSprite(color) {
  const canvas = createEl("canvas", { attr: { width: String(SPRITE), height: String(SPRITE) } });
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const half = SPRITE / 2;
  const fade = ctx.createRadialGradient(half, half, 0, half, half, half);
  for (const [at, alpha] of [[0, 1], [0.3, 0.72], [0.6, 0.28], [0.85, 0.05], [1, 0]]) fade.addColorStop(at, `rgba(${color}, ${alpha})`);
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, SPRITE, SPRITE);
  return canvas;
}

// src/stage/WeatherLayer.ts
var FRAME_MS = 1e3 / 30;
var LONGEST_STEP = 0.1;
var MAX_WIDTH = 1600;
var WeatherLayer = class {
  constructor(stage, figures, still) {
    this.stage = stage;
    this.figures = figures;
    this.still = still;
    this.win = stage.ownerDocument.defaultView ?? window;
    this.sheet = stage.createEl("canvas", { cls: "aps-weather" });
  }
  stage;
  figures;
  still;
  win;
  sheet;
  painter = null;
  over = "figures";
  frame = 0;
  last = 0;
  render(choice, scene, visible) {
    const shown = shownWeather(choice, scene);
    const wanted = shown !== null && (shown.over === "stage" || visible);
    this.over = shown?.over ?? "figures";
    this.sheet.classList.toggle("is-off", !wanted || this.over === "figures");
    for (const figure of this.figures()) figure.weatherCanvas(wanted && this.over === "figures");
    if (!wanted || !shown) {
      this.stop();
      return;
    }
    const scale = Math.min(1, MAX_WIDTH / Math.max(1, this.stage.clientWidth));
    const width = Math.max(1, Math.round(this.stage.clientWidth * scale));
    const height = Math.max(1, Math.round(this.stage.clientHeight * scale));
    const now = this.painter;
    if (!now || now.width !== width || now.height !== height || JSON.stringify(now.weather) !== JSON.stringify(shown.weather)) {
      this.painter = new WeatherPainter(shown.weather, width, height);
      this.sheet.width = width;
      this.sheet.height = height;
    }
    if (this.frame === 0) this.frame = this.win.requestAnimationFrame(this.tick);
  }
  destroy() {
    this.stop();
    this.sheet.remove();
  }
  stop() {
    this.win.cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.painter = null;
  }
  tick = (time) => {
    this.frame = 0;
    const painter = this.painter;
    if (!painter || !this.stage.isConnected) return;
    if (!this.still()) this.frame = this.win.requestAnimationFrame(this.tick);
    if (this.frame !== 0 && time - this.last < FRAME_MS - 2) return;
    const ctx = this.sheet.getContext("2d");
    if (!ctx) return;
    painter.draw(ctx, Math.min(LONGEST_STEP, Math.max(0, (time - this.last) / 1e3)));
    this.last = time;
    if (this.over === "figures") this.share(painter);
  };
  /** Each figure takes the part of the sheet it stands in front of. */
  share(painter) {
    const scale = painter.width / Math.max(1, this.stage.clientWidth);
    for (const figure of this.figures()) {
      const canvas = figure.weatherCanvas(true);
      const { left, top, width, height } = figure.box();
      const [w, h] = [Math.round(width * scale), Math.round(height * scale)];
      if (!canvas || w < 1 || h < 1) continue;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) continue;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (figure.flipped) ctx.setTransform(-1, 0, 0, 1, w, 0);
      ctx.drawImage(this.sheet, -Math.round(left * scale), -Math.round(top * scale));
    }
  }
};

// src/stage/StageRenderer.ts
var EASE_OUT2 = "cubic-bezier(.2, .8, .2, 1)";
var EASE_IN2 = "cubic-bezier(.4, 0, .9, .4)";
var FLASH_MS = 650;
function entranceFrames(style, side) {
  if (style === "fade") return [{ opacity: 0 }, { opacity: 1 }];
  if (style === "rise") return [{ opacity: 0, transform: "translateY(18%)" }, { opacity: 1, transform: "none" }];
  const from = side === "left" ? "-45vw" : "45vw";
  return [{ opacity: 0, transform: `translateX(${from})` }, { opacity: 1, transform: "none" }];
}
var StageRenderer = class {
  constructor(host, look, resolveUrl) {
    this.host = host;
    this.resolveUrl = resolveUrl;
    this.doc = host.ownerDocument;
    this.stage = host.createDiv({ cls: "aps-stage", prepend: true });
    this.stage.createDiv({ cls: "aps-backdrop" });
    this.stage.createDiv({ cls: "aps-vignette" });
    this.cast = this.stage.createDiv({ cls: "aps-cast" });
    this.showcase = new ShowcaseView(this.stage, resolveUrl, () => this.duration(), () => this.reducedMotion());
    this.weather = new WeatherLayer(this.stage, () => this.figures(), () => this.reducedMotion());
    this.shake = new ScreenShake(host.parentElement ?? host, () => Math.min(this.stage.clientWidth, this.stage.clientHeight));
    this.stage.createDiv({ cls: "aps-bar is-top" });
    this.stage.createDiv({ cls: "aps-bar is-bottom" });
    this.look = look;
    this.applyLook();
  }
  host;
  resolveUrl;
  doc;
  stage;
  cast;
  showcase;
  shown = /* @__PURE__ */ new Map();
  look;
  state = null;
  sceneWeather = null;
  weather;
  shake;
  /** Whether the stage still stands in its host (the host may have emptied itself). */
  get attached() {
    return this.stage.isConnected && this.stage.parentElement === this.host;
  }
  /** The stage's size in the window now. */
  size() {
    return { width: this.stage.clientWidth, height: this.stage.clientHeight };
  }
  setLook(look) {
    this.look = look;
    this.applyLook();
    if (this.state) this.render(this.state, this.sceneWeather);
  }
  render(state, sceneWeather = null) {
    this.state = state;
    this.sceneWeather = sceneWeather;
    const showcase = state.visible ? state.showcase : null;
    const s = this.stage.classList;
    s.toggle("is-hidden", !state.visible);
    s.toggle("has-spotlight", anySpotlight(state.portraits));
    s.toggle("has-showcase", showcase !== null);
    s.toggle("has-cast", state.visible && (state.portraits.length > 0 || showcase !== null) && this.look.vignettePct > 0);
    s.toggle("is-cinema", state.effects.cinema || showcase !== null || this.look.spotlightCinema && anySpotlight(state.portraits));
    s.toggle("is-blur", state.effects.blur);
    this.stage.style.setProperty("--aps-height-num", String(heightOf(state, this.look)));
    this.stage.style.setProperty("--aps-spacing", String(spacingOf(state, this.look)));
    this.showcase.render(showcase, this.look, state.effects.light);
    const placements = placePortraits(state, this.look);
    const ids = new Set(state.portraits.map((p) => p.id));
    for (const [id, shown] of this.shown) {
      if (ids.has(id)) continue;
      this.shown.delete(id);
      this.leave(shown.view);
    }
    for (const portrait of state.portraits) {
      const placement = placements.get(portrait.id);
      if (!placement) continue;
      const existing = this.shown.get(portrait.id);
      if (existing) this.place(existing, portrait, placement);
      else this.enter(portrait, placement);
    }
    this.weather.render(state.effects.weather, sceneWeather, state.visible);
  }
  *figures() {
    if (this.state?.showcase) yield* this.showcase.all();
    else for (const { view } of this.shown.values()) yield view;
  }
  /** A one-shot effect: the window shakes or flashes a colour, or a token's portraits take a blow or healing. */
  pulse(pulse) {
    if (!this.attached) return;
    if (pulse.kind === "hit") {
      const reduced = this.reducedMotion();
      this.showcase.figureOf(pulse.tokenId)?.hitBy(pulse.amount, reduced);
      for (const [id, shown] of this.shown) if (shown.tokenId === pulse.tokenId || id === pulse.tokenId) shown.view.hitBy(pulse.amount, reduced);
      return;
    }
    if (pulse.kind === "flash") {
      const flash = this.stage.createDiv({ cls: "aps-flash" });
      flash.style.background = FLASH_CSS[pulse.color];
      const fade = flash.animate([{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 0 }], { duration: FLASH_MS, easing: "ease-out" });
      fade.onfinish = () => flash.remove();
      return;
    }
    if (!this.reducedMotion()) this.shake.play(pulse.hold);
  }
  destroy() {
    this.shown.clear();
    this.weather.destroy();
    this.shake.stop();
    this.showcase.clear();
    this.stage.remove();
  }
  applyLook() {
    const s = this.stage.style;
    s.setProperty("--aps-bottom-num", String(this.look.bottomPct));
    s.setProperty("--aps-dim", String(this.look.dimPct / 100));
    s.setProperty("--aps-duration", `${this.duration()}ms`);
    s.setProperty("--aps-bench-drop", `${this.look.benchDropPct}%`);
    s.setProperty("--aps-vignette", String(this.look.vignettePct / 100));
    s.setProperty("--aps-blur", `${this.look.blurPx}px`);
  }
  reducedMotion() {
    return this.doc.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  }
  duration() {
    return this.reducedMotion() ? Math.min(this.look.durationMs, 200) : this.look.durationMs;
  }
  enter(portrait, placement) {
    const preview = portrait.source && isAtlasCopy(portrait.source) ? portrait.source : null;
    const view = new FigureView(this.cast, "aps-portrait", portrait.path, this.resolveUrl, () => this.duration(), preview);
    view.root.dataset.id = portrait.id;
    const shown = { view, tokenId: portrait.tokenId };
    this.shown.set(portrait.id, shown);
    this.place(shown, portrait, placement);
    const style = this.reducedMotion() ? "fade" : this.look.entrance;
    void view.ready().then(() => {
      if (!view.root.isConnected) return;
      view.root.classList.remove("aps-pending");
      view.root.animate(entranceFrames(style, placement.side), { duration: this.duration(), easing: EASE_OUT2 });
    });
  }
  place(shown, portrait, placement) {
    const { view } = shown;
    const root = view.root;
    shown.tokenId = portrait.tokenId;
    root.style.left = `${placement.centerPct}%`;
    root.style.zIndex = String(placement.z);
    root.style.setProperty("--aps-scale", String(portrait.scale / 100));
    root.style.setProperty("--aps-raise", String(portrait.raisePct));
    root.classList.toggle("is-spotlight", portrait.spotlight);
    root.classList.toggle("is-benched", portrait.benched);
    root.dataset.side = placement.side;
    view.setFlipped(portrait.flipped);
    view.setImage(portrait.path);
    view.setLight(this.state?.effects.light && portrait.lit ? portrait.light : null);
    view.setConditions(portrait.conditions);
    const mode2 = this.look.hpMode;
    view.setHealth(portrait.hp, portrait.showHp && !portrait.benched && (mode2 === "always" || mode2 === "turn" && portrait.turn));
  }
  leave(view) {
    const style = this.reducedMotion() ? "fade" : this.look.entrance;
    const exit = view.root.animate(entranceFrames(style, view.side).reverse(), { duration: this.duration() * 0.8, easing: EASE_IN2, fill: "forwards" });
    exit.onfinish = () => view.root.remove();
  }
};

// src/atlas/PlayerWindowBridge.ts
var ATLAS_PLAYER_VIEW_TYPE = "atlas-vtt-local-player";
var PLAYER_WINDOW_CLASS = "atlas-player-window";
var OVERLAYS_SELECTOR = ".atlas-player-overlays";
var PlayerWindowBridge = class {
  constructor(app, store, look, resolveUrl) {
    this.app = app;
    this.store = store;
    this.resolveUrl = resolveUrl;
    this.look = look;
    this.unsubscribe = store.subscribe((state) => {
      for (const w of this.watched.values()) w.renderer?.render(state, store.getSceneWeather());
    });
    this.unsubscribePulse = store.onPulse((pulse) => {
      for (const w of this.watched.values()) w.renderer?.pulse(pulse);
    });
  }
  app;
  store;
  resolveUrl;
  watched = /* @__PURE__ */ new Map();
  listeners = /* @__PURE__ */ new Set();
  look;
  unsubscribe;
  unsubscribePulse;
  /** Whether a player window shows the stage now. */
  get showing() {
    return [...this.watched.values()].some((w) => w.renderer?.attached === true);
  }
  /** Width over height of the stage in the player window, while one shows it. */
  aspect() {
    for (const w of this.watched.values()) {
      const size = w.renderer?.attached ? w.renderer.size() : null;
      if (size && size.height > 0) return size.width / size.height;
    }
    return null;
  }
  /** Calls `listener` whenever a player window starts or stops showing the stage. */
  onShowingChange(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  setLook(look) {
    this.look = look;
    for (const w of this.watched.values()) w.renderer?.setLook(look);
  }
  /** Looks for player windows again: on load, and when a window opens or the layout changes. */
  scan() {
    const windows = /* @__PURE__ */ new Set();
    for (const leaf of this.app.workspace.getLeavesOfType(ATLAS_PLAYER_VIEW_TYPE)) {
      const win = leaf.view.containerEl.ownerDocument.defaultView;
      if (win) windows.add(win);
    }
    for (const win of windows) this.watch(win);
    for (const [win] of this.watched) if (win.closed) this.unwatch(win);
  }
  /** A window opened: Atlas fills it after opening, so it is watched until it turns out to be a player window. */
  watch(win) {
    if (win === window || this.watched.has(win) || win.closed) return;
    const watched = {
      win,
      renderer: null,
      pending: false,
      deep: false,
      observer: new MutationObserver(() => this.schedule(watched))
    };
    this.watched.set(win, watched);
    watched.observer.observe(win.document.body, { attributes: true, attributeFilter: ["class"] });
    win.addEventListener("beforeunload", () => this.unwatch(win), { once: true });
    this.attach(watched);
  }
  unwatch(win) {
    const watched = this.watched.get(win);
    if (!watched) return;
    watched.observer.disconnect();
    watched.renderer?.destroy();
    this.watched.delete(win);
    this.notify();
  }
  destroy() {
    this.unsubscribe();
    this.unsubscribePulse();
    for (const win of [...this.watched.keys()]) this.unwatch(win);
  }
  /** Atlas changes the player window often (dice, widgets): look once per frame at most, and only when the stage is gone. */
  schedule(watched) {
    if (watched.pending || watched.renderer?.attached) return;
    watched.pending = true;
    watched.win.requestAnimationFrame(() => {
      watched.pending = false;
      this.attach(watched);
    });
  }
  attach(watched) {
    if (watched.renderer?.attached) return;
    const doc = watched.win.document;
    const isPlayerWindow = doc.body.classList.contains(PLAYER_WINDOW_CLASS);
    if (isPlayerWindow && !watched.deep) {
      watched.deep = true;
      watched.observer.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    }
    const overlays = isPlayerWindow ? doc.querySelector(OVERLAYS_SELECTOR) : null;
    const hadRenderer = watched.renderer !== null;
    watched.renderer?.destroy();
    watched.renderer = null;
    if (overlays) {
      watched.renderer = new StageRenderer(overlays, this.look, this.resolveUrl);
      watched.renderer.render(this.store.get(), this.store.getSceneWeather());
    }
    if (hadRenderer !== (watched.renderer !== null)) this.notify();
  }
  notify() {
    for (const listener of this.listeners) listener();
  }
};

// src/commands.ts
var import_obsidian12 = require("obsidian");
function registerCommands(host) {
  const { store } = host;
  const command = (id, name, callback) => void host.addCommand({ id, name, callback });
  command("open-panel", t("command.open"), () => void host.openPanel());
  command("open-sidebar", t("command.openSidebar"), () => void host.openSidebar());
  command("tutorial", t("command.tour"), () => host.showTutorial());
  command("clear", t("command.clear"), () => store.clear());
  command("cinema", t("command.cinema"), () => store.setEffect("cinema", !store.get().effects.cinema));
  command("blur", t("command.blur"), () => store.setEffect("blur", !store.get().effects.blur));
  command("rain", t("command.rain"), () => store.setWeather(store.get().effects.weather === "rain" ? "scene" : "rain"));
  command("light", t("command.light"), () => store.setEffect("light", !store.get().effects.light));
  command("turn-portrait", t("effects.turnPortrait"), () => store.setEffect("turnPortrait", !store.get().effects.turnPortrait));
  command("narrative-fight", t("command.narrative"), () => host.setNarrative(!host.narrativeOn()));
  command("shake", t("command.shake"), () => store.pulse({ kind: "shake" }));
  command("flash", t("command.flash"), () => store.pulse({ kind: "flash", color: "white" }));
  command("flash-red", t("command.flashRed"), () => store.pulse({ kind: "flash", color: "red" }));
  command("protagonists", t("command.protagonists"), () => void host.bringProtagonists());
  command("bench-all", t("command.benchAll"), () => store.benchAll(!store.get().portraits.every((p) => p.benched)));
  command("save-scene", t("command.saveScene"), () => host.saveScene());
  command("load-scene", t("command.loadScene"), () => new ScenePickerModal(host.app, host.scenes.list(), (scene) => host.loadScene(scene)).open());
  command("toggle", t("command.toggle"), () => store.setVisible(!store.get().visible));
  command("forget-images", t("command.forgetImages"), () => host.forgetImages());
  command("clear-spotlight", t("command.clearSpotlight"), () => store.clearSpotlight());
  for (const additive of [false, true]) {
    for (let slot = 0; slot < MAX_PLACES; slot++) {
      host.addCommand({
        id: `${additive ? "add-" : ""}spotlight-${slot + 1}`,
        name: t(additive ? "command.addSpotlight" : "command.spotlight", { n: slot + 1 }),
        checkCallback: (checking) => {
          const portrait = store.get().portraits.find((p) => p.slot === slot);
          if (!portrait) return false;
          if (!checking) store.spotlight(portrait.id, additive);
          return true;
        }
      });
    }
  }
  host.registerEvent(host.app.workspace.on("file-menu", (menu, file) => addFileItems(host.app, store, menu, file)));
}
function addFileItems(app, store, menu, file) {
  if (!isImageFile(file)) return;
  const shown = store.isShown(file.path);
  menu.addItem(
    (item) => item.setSection("atlas-portrait-stage").setTitle(shown ? t("menu.hide") : t("menu.show")).setIcon(shown ? "eye-off" : "eye").onClick(() => {
      if (store.toggle({ path: file.path, name: file.basename }) === "full") new import_obsidian12.Notice(t("notice.full", { max: MAX_PLACES }));
    })
  );
  const portraits = store.get().portraits;
  if (shown || portraits.length === 0) return;
  menu.addItem(
    (item) => item.setSection("atlas-portrait-stage").setTitle(t("action.replace")).setIcon("replace").onClick(() => new PortraitPickerModal(app, portraits, (p) => store.replaceImage(p.id, { path: file.path, name: p.name })).open())
  );
}

// src/data.ts
var import_obsidian13 = require("obsidian");

// src/stage/storedStage.ts
function readLevels(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter((e) => typeof e[1] === "number" && Number.isInteger(e[1]) && e[1] > 0));
}
function readStage(value) {
  if (typeof value !== "object" || value === null) return null;
  const raw = value;
  if (!Array.isArray(raw.portraits)) return null;
  const seenSlots = /* @__PURE__ */ new Set();
  const portraits = [];
  for (const item of raw.portraits) {
    if (typeof item !== "object" || item === null) continue;
    const p = item;
    const slot = p.slot;
    if (typeof p.id !== "string" || typeof p.path !== "string" || typeof slot !== "number") continue;
    if (!Number.isInteger(slot) || slot < 0 || slot >= MAX_PLACES || seenSlots.has(slot)) continue;
    seenSlots.add(slot);
    portraits.push({
      id: p.id,
      path: p.path,
      name: typeof p.name === "string" ? p.name : p.path,
      slot,
      flipped: p.flipped === true,
      scale: clampScale(typeof p.scale === "number" ? p.scale : 100),
      spotlight: p.spotlight === true && p.benched !== true,
      benched: p.benched === true,
      offsetPct: clampOffset(typeof p.offsetPct === "number" && Number.isFinite(p.offsetPct) ? p.offsetPct : 0),
      raisePct: clampRaise(typeof p.raisePct === "number" && Number.isFinite(p.raisePct) ? p.raisePct : 0),
      lit: p.lit !== false,
      assetId: typeof p.assetId === "string" ? p.assetId : null,
      source: typeof p.source === "string" ? p.source : null,
      notePath: typeof p.notePath === "string" ? p.notePath : null,
      showHp: p.showHp !== false,
      ownConditions: readLevels(p.ownConditions),
      ...NO_LIVE
    });
  }
  const effects = typeof raw.effects === "object" && raw.effects !== null ? raw.effects : {};
  const weather = isStageWeather(effects.weather) ? effects.weather : effects.rain === true ? "rain" : NO_EFFECTS.weather;
  return {
    portraits,
    places: readPlaces(raw.places, portraits),
    visible: raw.visible !== false,
    effects: { cinema: effects.cinema === true, blur: effects.blur === true, weather, light: effects.light === true, turnPortrait: effects.turnPortrait !== false },
    showcase: null
  };
}
function sceneOf(state) {
  return [...state.portraits].sort((a, b) => a.slot - b.slot).map(({ id: _id, tokenId: _token, hp: _hp, health: _health, turn: _turn, conditions: _conditions, light: _light, ownConditions: _own, ...rest }) => rest);
}
function applyScene(state, scene, makeId, places = MIN_PLACES) {
  const current = new Map(state.portraits.map((p) => [p.path, p]));
  const portraits = scene.map((p) => {
    const kept = current.get(p.path);
    return { ...p, id: kept?.id ?? makeId(), tokenId: kept?.tokenId ?? null, hp: kept?.hp ?? null, health: kept?.health ?? null, turn: kept?.turn ?? false, conditions: kept?.conditions ?? [], light: kept?.light ?? null, ownConditions: kept?.ownConditions ?? {} };
  });
  return { ...state, portraits, places: readPlaces(places, portraits), visible: true };
}
function readScenes(value) {
  if (!Array.isArray(value)) return [];
  const scenes = [];
  for (const item of value) {
    if (typeof item !== "object" || item === null) continue;
    const raw = item;
    if (typeof raw.id !== "string" || typeof raw.name !== "string") continue;
    const portraits = Array.isArray(raw.portraits) ? raw.portraits.map((p, i) => ({ id: `s${i}`, ...p })) : null;
    const stage = readStage({ portraits, places: raw.places });
    if (stage) scenes.push({ id: raw.id, name: raw.name, portraits: sceneOf(stage), ...stage.places > MIN_PLACES && { places: stage.places } });
  }
  return scenes;
}

// src/stage/stageState.ts
function portraitOfPath(state, path) {
  return state.portraits.find((p) => p.path === path);
}
function addPortrait(state, image, prefs, layout, makeId) {
  if (portraitOfPath(state, image.path)) return { state, result: "already" };
  const side = image.side ?? (image.leftFirst ? "left" : void 0);
  const roomy = freeSlot(state, layout, side) === null ? grow(state, layout) : state;
  const slot = freeSlot(roomy, layout, side);
  if (slot === null) return { state, result: "full" };
  const portrait = {
    id: makeId(),
    path: image.path,
    name: image.name,
    slot,
    flipped: prefs?.flipped ?? false,
    scale: clampScale(prefs?.scale ?? 100),
    spotlight: false,
    benched: false,
    offsetPct: 0,
    raisePct: 0,
    lit: true,
    assetId: image.assetId ?? null,
    source: image.source ?? null,
    notePath: image.notePath ?? null,
    showHp: true,
    ownConditions: {},
    ...NO_LIVE
  };
  return { state: { ...roomy, portraits: [...roomy.portraits, portrait] }, result: "added" };
}
function removePortrait(state, id) {
  return { ...state, portraits: state.portraits.filter((p) => p.id !== id) };
}
function update(state, id, change) {
  return { ...state, portraits: state.portraits.map((p) => p.id === id ? change(p) : p) };
}
function toggleSpotlight(state, id, additive) {
  const target = state.portraits.find((p) => p.id === id);
  if (!target) return state;
  const on = target.benched || !target.spotlight;
  return {
    ...state,
    portraits: state.portraits.map((p) => {
      if (p.id === id) return { ...p, spotlight: on, benched: false };
      return additive ? p : { ...p, spotlight: false };
    })
  };
}
function clearSpotlight(state) {
  return { ...state, portraits: state.portraits.map((p) => p.spotlight ? { ...p, spotlight: false } : p) };
}
function setBenched(state, ids, benched) {
  if (!state.portraits.some((p) => ids.includes(p.id) && p.benched !== benched)) return state;
  return { ...state, portraits: state.portraits.map((p) => ids.includes(p.id) && p.benched !== benched ? { ...p, benched, spotlight: false } : p) };
}
var benchAll = (state, benched) => setBenched(state, state.portraits.map((p) => p.id), benched);
var toggleBench = (state, id) => setBenched(state, [id], !state.portraits.find((p) => p.id === id)?.benched);
var toggleFlip = (state, id) => update(state, id, (p) => ({ ...p, flipped: !p.flipped }));
var setScale = (state, id, scale) => update(state, id, (p) => ({ ...p, scale: clampScale(scale) }));
var setOffset = (state, id, offset, raise) => update(state, id, (p) => ({ ...p, offsetPct: clampOffset(offset), raisePct: raise === void 0 ? p.raisePct : clampRaise(raise) }));
var setLit = (state, id, lit) => update(state, id, (p) => ({ ...p, lit }));
var setEffect = (state, effect, on) => ({ ...state, effects: { ...state.effects, [effect]: on } });
var setWeather = (state, weather) => ({ ...state, effects: { ...state.effects, weather } });
var replaceImage = (state, id, image) => update(state, id, (p) => ({
  ...p,
  path: image.path,
  name: image.name,
  source: image.source ?? p.source,
  assetId: image.assetId ?? p.assetId,
  notePath: image.notePath ?? p.notePath
}));
var setNote = (state, id, notePath) => update(state, id, (p) => ({ ...p, notePath }));
var setShowHp = (state, id, showHp) => update(state, id, (p) => ({ ...p, showHp }));
function setOwnCondition(state, id, conditionId, level) {
  const own = state.portraits.find((p) => p.id === id)?.ownConditions;
  if (!own || (own[conditionId] ?? null) === level) return state;
  const { [conditionId]: _before, ...others } = own;
  return update(state, id, (p) => ({ ...p, ownConditions: level === null ? others : { ...own, [conditionId]: level } }));
}
var sameVitals = (a, b) => a === b || a !== null && b !== null && a.current === b.current && a.max === b.max && a.temp === b.temp;
var sameConditions = (a, b) => a.length === b.length && a.every((c, i) => c.id === b[i]?.id && c.value === b[i]?.value && c.color === b[i]?.color && c.icon === b[i]?.icon);
var sameLive = (p, live) => p.tokenId === live.tokenId && p.turn === live.turn && sameVitals(p.hp, live.hp) && sameVitals(p.health, live.health) && p.light === live.light && sameConditions(p.conditions, live.conditions);
function setLive(state, live) {
  let changed = false;
  const portraits = state.portraits.map((p) => {
    const now = live.get(p.id) ?? NO_LIVE;
    if (sameLive(p, now)) return p;
    changed = true;
    return { ...p, tokenId: now.tokenId, hp: now.hp, health: now.health, turn: now.turn, conditions: now.conditions, light: now.light };
  });
  return changed ? { ...state, portraits } : state;
}
var sameShowcase = (a, b) => a === b || a !== null && b !== null && a.key === b.key && a.figures.length === b.figures.length && a.figures.every((f, i) => {
  const g = b.figures[i];
  return g !== void 0 && f.tokenId === g.tokenId && f.path === g.path && f.name === g.name && f.flipped === g.flipped && f.showHp === g.showHp && f.light === g.light && sameVitals(f.hp, g.hp) && sameConditions(f.conditions, g.conditions);
});
var setShowcase = (state, showcase) => sameShowcase(state.showcase, showcase) ? state : { ...state, showcase };
function turnSpotlight(state, ids) {
  return {
    ...state,
    portraits: state.portraits.map((p) => ids.has(p.id) ? { ...p, spotlight: true, benched: false } : p.spotlight ? { ...p, spotlight: false } : p)
  };
}
var setVisible = (state, visible) => ({ ...state, visible });
var clearStage = (state) => ({ ...state, portraits: [], places: MIN_PLACES });

// src/data.ts
var SOUND_EVENTS = ["enter", "exit", "spotlight", "condition", "damage", "heal", "shake", "flash"];
var DEFAULT_PROTAGONIST_TAG = (0, import_obsidian13.getLanguage)().startsWith("es") ? "Protagonista" : "Protagonist";
var DEFAULT_PORTRAIT_FIELD = "retrato";
var isNumber = (value) => typeof value === "number" && Number.isFinite(value);
function readData(raw) {
  const data = typeof raw === "object" && raw !== null ? raw : {};
  const look = typeof data.look === "object" && data.look !== null ? data.look : {};
  const merged = { ...DEFAULT_LOOK };
  for (const key of ["heightPct", "bottomPct", "edgePct", "spacingPct", "dimPct", "durationMs", "benchDropPct", "vignettePct", "blurPx"]) {
    const value = look[key];
    if (isNumber(value)) merged[key] = value;
  }
  if (look.layout === "sides" || look.layout === "spread") merged.layout = look.layout;
  if (typeof look.spotlightFront === "boolean") merged.spotlightFront = look.spotlightFront;
  if (typeof look.spotlightCinema === "boolean") merged.spotlightCinema = look.spotlightCinema;
  if (look.hpMode === "turn" || look.hpMode === "always" || look.hpMode === "never") merged.hpMode = look.hpMode;
  if (data.fightArranges === void 0 && look.hpMode === "turn") merged.hpMode = "always";
  if (look.showcaseSide === "left" || look.showcaseSide === "right") merged.showcaseSide = look.showcaseSide;
  if (isNumber(look.showcaseHeightPct)) merged.showcaseHeightPct = Math.min(100, Math.max(40, look.showcaseHeightPct));
  if (look.showcaseWho === "all" || look.showcaseWho === "players") merged.showcaseWho = look.showcaseWho;
  if (look.entrance === "slide" || look.entrance === "fade" || look.entrance === "rise") merged.entrance = look.entrance;
  const prefs = {};
  if (typeof data.imagePrefs === "object" && data.imagePrefs !== null) {
    for (const [path, value] of Object.entries(data.imagePrefs)) {
      const p = value;
      if (p && isNumber(p.scale)) prefs[path] = { scale: p.scale, flipped: p.flipped === true };
    }
  }
  return {
    look: merged,
    eyeButton: data.eyeButton !== false,
    stage: data.stage ?? null,
    imagePrefs: prefs,
    // 0.5 and before only knew whether the tour was seen.
    tutorialVersion: typeof data.tutorialVersion === "string" ? data.tutorialVersion : data.tutorialSeen === true ? "0.5.0" : "",
    protagonistTag: typeof data.protagonistTag === "string" && data.protagonistTag.trim() !== "" ? data.protagonistTag : DEFAULT_PROTAGONIST_TAG,
    scenes: readScenes(data.scenes),
    findOriginals: data.findOriginals !== false,
    originals: readStringMap(data.originals),
    sounds: readSounds(data.sounds),
    initiativeLink: data.initiativeLink !== false,
    fightArranges: data.fightArranges !== false,
    fightMode: readFightMode(data.fightMode),
    health: readHealth(data.health),
    portraitField: typeof data.portraitField === "string" && data.portraitField.trim() !== "" ? data.portraitField.trim() : DEFAULT_PORTRAIT_FIELD
  };
}
function readStringMap(value) {
  const map = {};
  if (typeof value !== "object" || value === null) return map;
  for (const [key, path] of Object.entries(value)) if (typeof path === "string") map[key] = path;
  return map;
}
function readSounds(value) {
  const raw = typeof value === "object" && value !== null ? value : {};
  const sounds = { enter: "", exit: "", spotlight: "", condition: "", damage: "", heal: "", shake: "", flash: "", volume: 70 };
  if (typeof raw.emotion === "string") sounds.condition = raw.emotion;
  for (const event of SOUND_EVENTS) {
    const path = raw[event];
    if (typeof path === "string") sounds[event] = path;
  }
  if (isNumber(raw.volume)) sounds.volume = Math.min(100, Math.max(0, raw.volume));
  return sounds;
}

// src/mapLinkOptions.ts
var import_obsidian14 = require("obsidian");
function mapLinkOptions({ data, characters, notes, resolver, originals, panelOpen, save }) {
  return {
    turnSpotlight: () => data.initiativeLink,
    arranges: () => data.fightArranges,
    panelOpen,
    fightMode: () => data.fightMode,
    setFightMode: (mode2) => {
      data.fightMode = mode2;
      save();
    },
    noRoom: (n) => void new import_obsidian14.Notice(t("combat.noRoom", { n })),
    showcaseWho: () => data.look.showcaseWho,
    protagonistTag: () => data.protagonistTag,
    portraitOf: (token) => characters.tokenPortrait(token),
    artOf: (token) => characters.artOf(token),
    tokensOfNote: (path) => resolver.tokensOfNote(path),
    noteOfName: (name) => notes.noteByName(name)?.path ?? null,
    showsPicture: (portraitPath, picture, name) => originals.pathFor({ path: picture, name }) === portraitPath
  };
}

// src/notes/artUpkeep.ts
function upgradeCopies(store, scenes, characters) {
  for (const portrait of store.get().portraits) {
    const note = characters.noteFor(portrait);
    if (note) store.setNote(portrait.id, note);
  }
  for (const portrait of store.get().portraits) {
    const path = characters.betterPicture(portrait);
    if (path !== portrait.path) store.replaceImage(portrait.id, { path, name: portrait.name, source: portrait.source ?? portrait.path, notePath: portrait.notePath });
  }
  scenes.mapPaths((p) => characters.betterPicture(p));
}
function refreshPictures(store, characters) {
  for (const portrait of store.get().portraits) {
    const path = characters.freshPicture(portrait);
    if (path !== portrait.path) store.replaceImage(portrait.id, { path, name: portrait.name, source: portrait.source, notePath: portrait.notePath });
  }
}

// src/notes/CharacterLinks.ts
var import_obsidian15 = require("obsidian");
var CharacterLinks = class {
  constructor(app, store, notes, originals, options) {
    this.app = app;
    this.store = store;
    this.notes = notes;
    this.originals = originals;
    this.options = options;
  }
  app;
  store;
  notes;
  originals;
  options;
  portraitField() {
    return this.options.portraitField();
  }
  protagonistTag() {
    return this.options.protagonistTag();
  }
  /** What the stage shows for a library token (its eye, the protagonists): its note's art, else its original. */
  portraitOf(image) {
    const note = this.notes.note(image.notePath) ?? this.notes.noteByName(image.name);
    return {
      path: (note ? this.notes.artOf(note) : null) ?? this.originals.pathFor(image),
      name: image.name,
      leftFirst: image.tags.some((tag) => sameTag(tag, this.protagonistTag())),
      assetId: image.id,
      source: image.path,
      notePath: note?.path ?? null
    };
  }
  /** What the stage shows for a token on the map, brought in by its turn. */
  tokenPortrait(token) {
    const name = tokenName(token);
    const note = this.notes.noteOfToken(token) ?? this.notes.noteByName(name);
    const picture = token.imagePath ?? "";
    return {
      path: (note ? this.notes.artOf(note) : null) ?? this.originals.pathFor({ path: picture, name }),
      name,
      leftFirst: (token.tags ?? []).some((tag) => sameTag(tag, this.protagonistTag())),
      assetId: token.assetId ?? null,
      source: picture || null,
      notePath: note?.path ?? null
    };
  }
  /** The full-size art of a map token for the turn portrait; null when it has only Atlas's small copy. */
  artOf(token) {
    const note = this.notes.noteOfToken(token) ?? this.notes.noteByName(tokenName(token));
    const art = note ? this.notes.artOf(note) : null;
    if (art) return art;
    if (!token.imagePath) return null;
    const original = this.originals.pathFor({ path: token.imagePath, name: tokenName(token) });
    return isAtlasCopy(original) ? null : original;
  }
  /** The note's art for a portrait still showing Atlas's copy, else the original; the path it shows otherwise. */
  betterPicture(portrait) {
    if (!isAtlasCopy(portrait.path)) return portrait.path;
    const note = this.notes.note(portrait.notePath) ?? this.notes.noteByName(portrait.name);
    return (note ? this.notes.artOf(note) : null) ?? this.originals.pathFor({ path: portrait.path, name: portrait.name });
  }
  /** The character note of a portrait that has none yet, found by its name; null when none fits. */
  noteFor(portrait) {
    return portrait.notePath ? null : this.notes.noteByName(portrait.name)?.path ?? null;
  }
  /** What a portrait made from an Atlas token shows when nothing is remembered: its note's art, else the original found now. */
  freshPicture(portrait) {
    if (!portrait.source) return portrait.path;
    const note = this.notes.note(portrait.notePath) ?? this.notes.noteByName(portrait.name);
    return (note ? this.notes.artOf(note) : null) ?? this.originals.pathFor({ path: portrait.source, name: portrait.name });
  }
  /**
   * Ties a portrait to the character's note the GM picks: the portrait then finds its token by that note.
   * A note naming no art yet takes the portrait's (when it is not Atlas's small copy); a portrait showing
   * Atlas's copy takes the art the note names.
   */
  linkNote(portrait) {
    new NotePickerModal(this.app, (note) => {
      this.store.setNote(portrait.id, note.path);
      const art = this.notes.artOf(note);
      if (art && isAtlasCopy(portrait.path)) this.store.replaceImage(portrait.id, { path: art, name: portrait.name, source: portrait.source ?? portrait.path, notePath: note.path });
      if (isAtlasCopy(portrait.path)) return;
      void this.notes.remember(note, portrait.path).then((wrote) => {
        if (wrote) new import_obsidian15.Notice(t("note.remembered", { field: this.portraitField(), name: note.basename }));
      });
    }).open();
  }
  /** The GM picks the original of an Atlas token copy: shown now, and whenever the token's eye is pressed. */
  chooseOriginal(portrait) {
    const source = portrait.source ?? (isAtlasCopy(portrait.path) ? portrait.path : null);
    const found = source ? this.originals.find({ path: source, name: portrait.name }) : null;
    const modal = new ImagePickerModal(this.app, (file) => {
      if (source) this.options.rememberOriginal(source, file.path);
      this.store.replaceImage(portrait.id, { path: file.path, name: portrait.name, source, notePath: portrait.notePath });
    });
    modal.open();
    if (found) modal.inputEl.value = found.basename;
    modal.inputEl.dispatchEvent(new Event("input"));
  }
  unlinkNote(portrait) {
    this.store.setNote(portrait.id, null);
  }
  /** Opens the note in a new tab, never over the Atlas map. */
  openNote(path) {
    void this.app.workspace.openLinkText(path, "", "tab");
  }
};

// src/notes/characterNotes.ts
var import_obsidian16 = require("obsidian");
var STATBLOCK_IMAGE_FIELDS = ["image", "token", "token-image"];
var FULL_BODY = /full[\s_-]*body|cuerpo[\s_-]*entero|fullbody|full[\s_-]*length/i;
var NOT_FIGURE = /token|ficha|sheet|capas|layers|detras|fondo|background|\d{2,3}px|^\D*\d{2}$/i;
var CHARACTER_KIND = /protagonista|personaje|pnj|npc|character|criatura|monst|villan|aliad/i;
function linkText(value) {
  if (Array.isArray(value)) return linkText(value[0]);
  if (typeof value !== "string" || value.trim() === "") return null;
  const wiki = /^!?\[\[([^\]|#]+)/.exec(value.trim());
  return (wiki?.[1] ?? value).trim();
}
var CharacterNotes = class {
  constructor(app, portraitField) {
    this.app = app;
    this.portraitField = portraitField;
  }
  app;
  portraitField;
  /** The markdown note at `path`, if there is one. */
  note(path) {
    if (!path) return null;
    const file = this.app.vault.getAbstractFileByPath(path);
    return file instanceof import_obsidian16.TFile && file.extension === "md" ? file : null;
  }
  /** The note an Atlas token links: its note, else its statblock's. */
  noteOfToken(token) {
    return this.note(token.notePath) ?? this.note(token.statblockPath);
  }
  /**
   * The character note named like `name` ("Tabaxi Umbra 12" finds "Umbra"), by whole words, among notes
   * marked as characters (`tipo`, `type` or `atlas-type` in the frontmatter, or a folder like
   * "Protagonistas"). Null when none matches, or when two match equally well.
   */
  noteByName(name) {
    const wanted = nameWords(name);
    if (wanted.length === 0) return null;
    let best = null;
    let tied = false;
    for (const note of this.app.vault.getMarkdownFiles()) {
      const tier = matchTier(wanted, nameWords(note.basename));
      if (tier > 2 || best && tier > best.tier || !this.isCharacter(note)) continue;
      tied = best !== null && tier === best.tier;
      if (!tied) best = { note, tier };
    }
    return tied ? null : best?.note ?? null;
  }
  isCharacter(note) {
    const frontmatter = this.app.metadataCache.getFileCache(note)?.frontmatter ?? {};
    const kind = [frontmatter.tipo, frontmatter.type, frontmatter["atlas-type"]].filter((v) => typeof v === "string").join(" ");
    return CHARACTER_KIND.test(kind) || CHARACTER_KIND.test(note.parent?.path ?? "");
  }
  /**
   * The full-size art a note names for its character: the stage's field (`retrato` by default), else a
   * statblock image field that is not Atlas's token copy, else among the images the note embeds (its
   * character sheet's pictures) one named as the whole figure ("fullbody", "cuerpo entero"), else the
   * first that is not a token or a sheet. Null when it names none.
   */
  artOf(note) {
    const cache = this.app.metadataCache.getFileCache(note);
    const frontmatter = cache?.frontmatter ?? {};
    for (const field of [this.portraitField(), "portrait", ...STATBLOCK_IMAGE_FIELDS]) {
      const image = this.resolve(linkText(frontmatter[field]), note);
      if (image && !isAtlasCopy(image.path)) return image.path;
    }
    const pictures = (cache?.embeds ?? []).map((embed) => this.resolve(embed.link, note)).filter((image) => image !== null && !isAtlasCopy(image.path));
    const figure = pictures.find((image) => FULL_BODY.test(image.basename)) ?? pictures.find((image) => !NOT_FIGURE.test(image.basename)) ?? pictures[0];
    return figure?.path ?? null;
  }
  /**
   * Ties `note` to the art at `imagePath`: written into the note's field when the note names no art of its
   * own yet, never over art it names. Says whether it wrote.
   */
  async remember(note, imagePath) {
    const field = this.portraitField();
    const image = this.app.vault.getAbstractFileByPath(imagePath);
    if (!(image instanceof import_obsidian16.TFile) || linkText(this.app.metadataCache.getFileCache(note)?.frontmatter?.[field])) return false;
    const link = this.app.metadataCache.fileToLinktext(image, note.path, false);
    await this.app.fileManager.processFrontMatter(note, (frontmatter) => {
      if (!linkText(frontmatter[field])) frontmatter[field] = `[[${link}]]`;
    });
    return true;
  }
  resolve(link, from) {
    if (!link) return null;
    const file = this.app.metadataCache.getFirstLinkpathDest(link.split("|")[0] ?? link, from.path) ?? this.app.vault.getAbstractFileByPath(link);
    return isImageFile(file) ? file : null;
  }
};

// src/settings.ts
var import_obsidian18 = require("obsidian");

// src/sounds.ts
var import_obsidian17 = require("obsidian");
var AUDIO_EXTENSIONS = /* @__PURE__ */ new Set(["mp3", "ogg", "oga", "wav", "m4a", "flac", "webm", "opus"]);
var isAudioFile = (file) => file instanceof import_obsidian17.TFile && AUDIO_EXTENSIONS.has(file.extension.toLowerCase());
var StageSounds = class {
  constructor(app, store, settings) {
    this.app = app;
    this.settings = settings;
    this.previous = store.get();
    this.stops = [
      store.subscribe((state) => {
        this.heard(this.previous, state);
        this.previous = state;
      }),
      store.onPulse((pulse) => {
        if (pulse.kind !== "shake" || pulse.hold !== "end") this.play(soundOf(pulse));
      })
    ];
  }
  app;
  settings;
  previous;
  stops;
  destroy() {
    this.stops.forEach((stop) => stop());
  }
  play(event) {
    const settings = this.settings();
    const file = this.app.vault.getAbstractFileByPath(settings[event]);
    if (!isAudioFile(file)) return;
    const audio = new Audio(this.app.vault.getResourcePath(file));
    audio.volume = settings.volume / 100;
    void audio.play().catch(() => void 0);
  }
  /** One sound per change, the most telling one: an entrance before a spotlight before a condition. */
  heard(before, after) {
    const old = new Map(before.portraits.map((p) => [p.id, p]));
    const now = new Set(after.portraits.map((p) => p.id));
    if (after.portraits.some((p) => !old.has(p.id))) return this.play("enter");
    if (before.portraits.some((p) => !now.has(p.id))) return this.play("exit");
    if (after.portraits.some((p) => p.spotlight && !old.get(p.id)?.spotlight)) return this.play("spotlight");
    const gained = (p) => p.conditions.some((c) => !old.get(p.id)?.conditions.some((o) => o.id === c.id));
    if (after.portraits.some((p) => old.get(p.id)?.tokenId === p.tokenId && p.tokenId !== null && gained(p))) return this.play("condition");
    if (after.portraits.some((p) => p.tokenId === null && Object.keys(p.ownConditions).some((id) => old.get(p.id)?.ownConditions[id] === void 0))) return this.play("condition");
  }
};
function soundOf(pulse) {
  if (pulse.kind === "hit") return pulse.amount < 0 ? "damage" : "heal";
  return pulse.kind;
}
var AudioPickerModal = class extends import_obsidian17.FuzzySuggestModal {
  constructor(app, onPick) {
    super(app);
    this.onPick = onPick;
    this.setPlaceholder(t("suggest.audio"));
  }
  onPick;
  getItems() {
    return this.app.vault.getFiles().filter((file) => isAudioFile(file));
  }
  getItemText(file) {
    return file.path;
  }
  onChooseItem(file) {
    this.onPick(file);
  }
};

// src/settings.ts
var TEXT_DEFAULTS = {
  "data.protagonistTag": DEFAULT_PROTAGONIST_TAG,
  "data.portraitField": DEFAULT_PORTRAIT_FIELD
};
var StageSettingTab = class extends import_obsidian18.PluginSettingTab {
  constructor(app, host) {
    super(app, host);
    this.host = host;
  }
  host;
  getControlValue(key) {
    const data = this.host.data;
    const [scope, field] = key.split(".");
    if (scope === "look" && field) return data.look[field];
    if (scope === "data" && field) return data[field];
    if (key === "volume") return data.sounds.volume;
    return void 0;
  }
  setControlValue(key, value) {
    const data = this.host.data;
    const [scope, field] = key.split(".");
    const fallback = TEXT_DEFAULTS[key];
    const stored = fallback !== void 0 && typeof value === "string" ? value.trim() || fallback : value;
    if (scope === "look" && field) data.look[field] = stored;
    else if (scope === "data" && field) data[field] = stored;
    else if (key === "volume" && typeof value === "number") data.sounds.volume = value;
    this.host.settingsChanged();
  }
  getSettingDefinitions() {
    return [
      { type: "group", items: this.stageItems() },
      { type: "group", heading: t("settings.notes"), items: [this.text("data.portraitField", "settings.portraitField")] },
      { type: "group", heading: t("settings.fight"), items: this.fightItems() },
      { type: "group", heading: t("settings.sounds"), items: this.soundItems() },
      {
        name: t("settings.forgetImages"),
        desc: t("settings.forgetImages.desc"),
        action: () => this.host.forgetImages()
      },
      {
        name: t("settings.tour"),
        desc: t("settings.tour.desc"),
        action: () => this.host.showTutorial()
      }
    ];
  }
  stageItems() {
    return [
      this.choice("look.layout", "settings.layout", { sides: "settings.layout.sides", spread: "settings.layout.spread" }),
      this.slider("look.heightPct", "settings.height", 30, 120, 1),
      this.slider("look.bottomPct", "settings.bottom", -40, 40, 1),
      this.slider("look.edgePct", "settings.edge", 0, 30, 1),
      this.slider("look.spacingPct", "settings.spacing", 4, 25, 0.5),
      this.slider("look.dimPct", "settings.dim", 10, 100, 1),
      this.toggle("look.spotlightFront", "settings.spotlightFront"),
      this.choice("look.entrance", "settings.entrance", { slide: "settings.entrance.slide", fade: "settings.entrance.fade", rise: "settings.entrance.rise" }, false),
      this.slider("look.durationMs", "settings.duration", 100, 1500, 50),
      this.toggle("look.spotlightCinema", "settings.spotlightCinema"),
      this.slider("look.benchDropPct", "settings.benchDrop", 0, 30, 1),
      this.slider("look.vignettePct", "settings.vignette", 0, 90, 5),
      this.slider("look.blurPx", "settings.blur", 1, 20, 1),
      this.toggle("data.findOriginals", "settings.originals"),
      this.text("data.protagonistTag", "settings.protagonistTag"),
      this.toggle("data.eyeButton", "settings.eye")
    ];
  }
  fightItems() {
    return [
      this.toggle("data.initiativeLink", "settings.initiative"),
      this.toggle("data.fightArranges", "settings.fightArranges"),
      this.choice("look.hpMode", "settings.hpMode", { turn: "settings.hpMode.turn", always: "settings.hpMode.always", never: "settings.hpMode.never" }),
      this.choice("look.showcaseSide", "settings.showcaseSide", { left: "settings.side.left", right: "settings.side.right" }),
      this.slider("look.showcaseHeightPct", "settings.showcaseHeight", 40, 100, 5),
      this.choice("look.showcaseWho", "settings.showcaseWho", { all: "settings.showcaseWho.all", players: "settings.showcaseWho.players" })
    ];
  }
  soundItems() {
    const sounds = this.host.data.sounds;
    const rows = SOUND_EVENTS.map((event, index) => ({
      name: t(`sound.${event}`),
      // What the sounds are for, said once at the top of the group.
      desc: index === 0 ? t("settings.sounds.desc") : void 0,
      render: (setting) => {
        setting.addText(
          (text) => text.setPlaceholder(t("settings.sounds.none")).setValue(sounds[event]).onChange((value) => {
            sounds[event] = value.trim();
            this.host.settingsChanged();
          })
        ).addExtraButton(
          (button2) => button2.setIcon("folder-open").setTooltip(t("settings.sounds.pick")).onClick(
            () => new AudioPickerModal(this.app, (file) => {
              sounds[event] = file.path;
              this.host.settingsChanged();
              this.update();
            }).open()
          )
        ).addExtraButton((button2) => button2.setIcon("play").setTooltip(t("settings.sounds.test")).onClick(() => this.host.playSound(event)));
      }
    }));
    rows.push({ name: t("settings.sounds.volume"), control: { type: "slider", key: "volume", min: 0, max: 100, step: 5 } });
    return rows;
  }
  /** The description key of a setting is its name's, with `.desc`, when the translations have one. */
  named(name, described = true) {
    return described ? { name: t(name), desc: t(`${name}.desc`) } : { name: t(name) };
  }
  slider(key, name, min, max, step2) {
    return { ...this.named(name), control: { type: "slider", key, min, max, step: step2 } };
  }
  toggle(key, name) {
    return { ...this.named(name), control: { type: "toggle", key } };
  }
  text(key, name) {
    return { ...this.named(name), control: { type: "text", key, placeholder: TEXT_DEFAULTS[key] } };
  }
  choice(key, name, options, described = true) {
    const labels = Object.fromEntries(Object.entries(options).map(([value, label]) => [value, t(label)]));
    return { ...this.named(name, described), control: { type: "dropdown", key, options: labels } };
  }
};

// src/stage/sceneActions.ts
var import_obsidian19 = require("obsidian");
var SceneActions = class {
  constructor(app, store, scenes) {
    this.app = app;
    this.store = store;
    this.scenes = scenes;
  }
  app;
  store;
  scenes;
  save() {
    const save = () => new TextPromptModal(this.app, t("scenes.prompt"), "", (name) => {
      const result = this.scenes.save(name, this.store.scene(), this.store.get().places);
      new import_obsidian19.Notice(t(result === "created" ? "scenes.saved" : "scenes.replaced", { name }));
    }).open();
    if (this.store.get().portraits.length === 0) new ConfirmModal(this.app, t("scenes.confirmEmpty"), save).open();
    else save();
  }
  update(scene) {
    this.scenes.update(scene.id, this.store.scene(), this.store.get().places);
    new import_obsidian19.Notice(t("scenes.replaced", { name: scene.name }));
  }
  /** The stage as the scene arranges it; images deleted since it was saved are left out. */
  load(scene) {
    const present = scene.portraits.filter((p) => isImageFile(this.app.vault.getAbstractFileByPath(p.path)));
    const missing = scene.portraits.length - present.length;
    if (missing > 0) new import_obsidian19.Notice(t("scenes.missing", { n: missing }));
    this.store.applyScene(present, scene.places);
  }
};

// src/stage/SceneLibrary.ts
var SceneLibrary = class {
  constructor(initial, persist) {
    this.persist = persist;
    this.scenes = [...initial];
  }
  persist;
  scenes;
  listeners = /* @__PURE__ */ new Set();
  list() {
    return this.scenes;
  }
  get(id) {
    return this.scenes.find((scene) => scene.id === id);
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  /** Saves `portraits` as `name`; a scene of the same name is replaced. Says whether it replaced one. */
  save(name, portraits, places) {
    const trimmed = name.trim();
    const existing = this.scenes.find((scene) => scene.name.toLowerCase() === trimmed.toLowerCase());
    if (existing) {
      this.change(this.scenes.map((scene) => scene.id === existing.id ? { ...scene, name: trimmed, portraits: [...portraits], places } : scene));
      return "replaced";
    }
    this.change([...this.scenes, { id: crypto.randomUUID(), name: trimmed, portraits: [...portraits], places }]);
    return "created";
  }
  update(id, portraits, places) {
    this.change(this.scenes.map((scene) => scene.id === id ? { ...scene, portraits: [...portraits], places } : scene));
  }
  rename(id, name) {
    const trimmed = name.trim();
    if (trimmed === "") return;
    this.change(this.scenes.map((scene) => scene.id === id ? { ...scene, name: trimmed } : scene));
  }
  delete(id) {
    this.change(this.scenes.filter((scene) => scene.id !== id));
  }
  /** An image was renamed or moved: the scenes that show it follow. */
  renamePath(oldPath, newPath) {
    if (!this.scenes.some((scene) => scene.portraits.some((p) => p.path === oldPath || p.notePath === oldPath))) return;
    const renamed = (p) => p.path === oldPath ? { ...p, path: newPath } : p.notePath === oldPath ? { ...p, notePath: newPath } : p;
    this.change(this.scenes.map((scene) => ({ ...scene, portraits: scene.portraits.map(renamed) })));
  }
  /** Gives every portrait of every scene the picture `pathFor` says (Atlas's copies their originals); saves only on a change. */
  mapPaths(pathFor) {
    let changed = false;
    const scenes = this.scenes.map((scene) => ({
      ...scene,
      portraits: scene.portraits.map((p) => {
        const path = pathFor(p);
        if (path === p.path) return p;
        changed = true;
        return { ...p, path, source: p.source ?? p.path };
      })
    }));
    if (changed) this.change(scenes);
  }
  change(scenes) {
    this.scenes = scenes;
    this.persist();
    for (const listener of this.listeners) listener();
  }
};

// src/stage/StageStore.ts
var StageStore = class {
  constructor(initial, prefs, layout, persist) {
    this.layout = layout;
    this.persist = persist;
    this.state = initial ?? EMPTY_STAGE;
    this.prefs = new Map(Object.entries(prefs));
  }
  layout;
  persist;
  state;
  sceneWeather = null;
  prefs;
  listeners = /* @__PURE__ */ new Set();
  pulseListeners = /* @__PURE__ */ new Set();
  get() {
    return this.state;
  }
  /** The remembered size and direction of each image, for saving. */
  imagePrefs() {
    return Object.fromEntries(this.prefs);
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  /** Calls `listener` for every one-shot effect (a shake, a flash). */
  onPulse(listener) {
    this.pulseListeners.add(listener);
    return () => this.pulseListeners.delete(listener);
  }
  /** A shake or a flash, now, in every window that shows the stage. */
  pulse(pulse) {
    for (const listener of this.pulseListeners) listener(pulse);
  }
  /** Ties a portrait to its character's note (null unties it). */
  setNote(id, notePath) {
    this.set(setNote(this.state, id, notePath));
  }
  /** The turn portrait of the running fight, or none. */
  setShowcase(showcase) {
    this.set(setShowcase(this.state, showcase));
  }
  /** What the map tells now (health, the turn), by portrait id. */
  setLive(live) {
    this.set(setLive(this.state, live));
  }
  /** The turn of the fight passed to these portraits: they take the spotlight. */
  turnSpotlight(ids) {
    this.set(turnSpotlight(this.state, ids));
  }
  /** Gives the portrait itself a condition at `level`, or takes it off with null. */
  setOwnCondition(id, conditionId, level) {
    this.set(setOwnCondition(this.state, id, conditionId, level));
  }
  setShowHp(id, showHp) {
    this.set(setShowHp(this.state, id, showHp));
  }
  setEffect(effect, on) {
    this.set(setEffect(this.state, effect, on));
  }
  setWeather(weather) {
    this.set(setWeather(this.state, weather));
  }
  /** The weather of the scene players are shown, or none. Kept apart from the stage: the map's, not the GM's. */
  setSceneWeather(weather) {
    if (JSON.stringify(weather) === JSON.stringify(this.sceneWeather)) return;
    this.sceneWeather = weather;
    for (const listener of this.listeners) listener(this.state);
  }
  getSceneWeather() {
    return this.sceneWeather;
  }
  isShown(path) {
    return portraitOfPath(this.state, path) !== void 0;
  }
  add(image) {
    const { state, result } = addPortrait(this.state, image, this.prefs.get(image.path), this.layout(), () => crypto.randomUUID());
    if (result === "added") this.set({ ...state, visible: true });
    return result;
  }
  /** Shows the image, or takes it off the stage when it is on it: the eye button. */
  toggle(image) {
    const shown = portraitOfPath(this.state, image.path);
    if (shown) {
      this.remove(shown.id);
      return "removed";
    }
    return this.add(image);
  }
  /**
   * Brings a group on stage (the protagonists, a fight): who is missing enters on its side, the left unless
   * it says otherwise; who is out of the scene steps back in. Says how many did not fit.
   */
  bringIn(images) {
    let state = this.state;
    let added = 0;
    let left = 0;
    for (const image of images) {
      const shown = portraitOfPath(state, image.path);
      if (shown) {
        if (shown.benched) state = toggleBench(state, shown.id);
        continue;
      }
      const next2 = addPortrait(state, { ...image, side: image.side ?? "left" }, this.prefs.get(image.path), this.layout(), () => crypto.randomUUID());
      if (next2.result === "added") added++;
      else if (next2.result === "full") left++;
      state = next2.state;
    }
    if (images.length > 0) this.set({ ...state, visible: true });
    return { added, left };
  }
  /** Out of the scene (grey and lower), or back in. */
  toggleBench(id) {
    this.set(toggleBench(this.state, id));
  }
  /** These portraits out of the scene, or back in. */
  bench(ids, benched) {
    this.set(setBenched(this.state, ids, benched));
  }
  benchAll(benched) {
    this.set(benchAll(this.state, benched));
  }
  /** The current arrangement, for saving as a scene. */
  scene() {
    return sceneOf(this.state);
  }
  applyScene(scene, places) {
    this.set(applyScene(this.state, scene, () => crypto.randomUUID(), places));
  }
  remove(id) {
    this.set(removePortrait(this.state, id));
  }
  spotlight(id, additive) {
    this.set(toggleSpotlight(this.state, id, additive));
  }
  clearSpotlight() {
    this.set(clearSpotlight(this.state));
  }
  flip(id) {
    this.set(toggleFlip(this.state, id));
    this.remember(id);
  }
  resize(id, scale) {
    this.set(setScale(this.state, id, scale));
    this.remember(id);
  }
  /** Moves a portrait by hand from its place, percent of the width and height; 0 and 0 put it back. */
  setOffset(id, offset, raise) {
    this.set(setOffset(this.state, id, offset, raise));
  }
  setLit(id, lit) {
    this.set(setLit(this.state, id, lit));
  }
  /** Two more places. */
  grow() {
    this.set(grow(this.state, this.layout()));
  }
  /** Two places fewer, while everyone fits. */
  shrink() {
    this.set(shrink(this.state));
  }
  shift(id, direction) {
    this.set(shift(this.state, id, direction));
  }
  moveTo(id, slot) {
    this.set(moveTo(this.state, id, slot));
  }
  replaceImage(id, image) {
    this.set(replaceImage(this.state, id, image));
  }
  setVisible(visible) {
    this.set(setVisible(this.state, visible));
  }
  clear() {
    this.set(clearStage(this.state));
  }
  /** A file was renamed or moved: the stage and the remembered preferences follow it. */
  renamePath(oldPath, newPath) {
    const prefs = this.prefs.get(oldPath);
    if (prefs) {
      this.prefs.delete(oldPath);
      this.prefs.set(newPath, prefs);
    }
    const shown = portraitOfPath(this.state, oldPath);
    if (shown) this.set(replaceImage(this.state, shown.id, { path: newPath, name: shown.name }));
    else if (prefs) this.persist();
  }
  remember(id) {
    const portrait = this.state.portraits.find((p) => p.id === id);
    if (!portrait) return;
    this.prefs.set(portrait.path, { scale: portrait.scale, flipped: portrait.flipped });
    this.persist();
  }
  set(next2) {
    if (next2 === this.state) return;
    this.state = next2;
    this.persist();
    for (const listener of this.listeners) listener(next2);
  }
};

// src/ui/coachPlacement.ts
var GAP2 = 16;
var clamp = (value, low, high) => Math.min(Math.max(value, low), Math.max(low, high));
function placeCard(target, card, view) {
  const alongX = clamp(target.left, GAP2, view.width - card.width - GAP2);
  const alongY = clamp(target.top, GAP2, view.height - card.height - GAP2);
  if (target.bottom + GAP2 + card.height <= view.height - GAP2) return { left: alongX, top: target.bottom + GAP2 };
  if (target.top - GAP2 - card.height >= GAP2) return { left: alongX, top: target.top - GAP2 - card.height };
  if (target.right + GAP2 + card.width <= view.width - GAP2) return { left: target.right + GAP2, top: alongY };
  if (target.left - GAP2 - card.width >= GAP2) return { left: target.left - GAP2 - card.width, top: alongY };
  return { left: alongX, top: clamp(target.bottom + GAP2, GAP2, view.height - card.height - GAP2) };
}

// src/ui/CoachTour.ts
var CARD_WIDTH = 360;
var CoachTour = class {
  constructor(doc, steps, label, onEnd) {
    this.doc = doc;
    this.steps = steps;
    this.label = label;
    this.onEnd = onEnd;
    this.overlay = doc.body.createDiv({ cls: "aps-coach" });
    this.spotlight = this.overlay.createDiv({ cls: "aps-coach-spotlight is-none" });
    this.card = this.overlay.createDiv({ cls: "aps-coach-card", attr: { role: "dialog", "aria-modal": "true", tabindex: "-1" } });
    this.card.style.width = `${CARD_WIDTH}px`;
    this.overlay.addEventListener("keydown", (event) => {
      event.stopPropagation();
      if (event.key === "ArrowRight") void this.go(this.index + 1);
      else if (event.key === "ArrowLeft" && this.index > 0) void this.go(this.index - 1);
      else if (event.key === "Escape") this.end(false);
    });
    for (const type of ["pointerdown", "mousedown", "wheel", "contextmenu"]) this.overlay.addEventListener(type, (event) => event.stopPropagation());
  }
  doc;
  steps;
  label;
  onEnd;
  index = 0;
  frame = 0;
  last = "";
  overlay;
  spotlight;
  card;
  start() {
    void this.go(0);
    this.measure();
  }
  async go(index) {
    if (index >= this.steps.length) {
      this.end(true);
      return;
    }
    this.index = index;
    const step2 = this.steps[index];
    await step2?.before?.();
    if (step2?.selector) this.visible(step2.selector)?.scrollIntoView({ block: "nearest" });
    this.draw();
  }
  draw() {
    const step2 = this.steps[this.index];
    if (!step2) return;
    const last = this.index === this.steps.length - 1;
    const card = this.card;
    card.empty();
    const content = card.createDiv({ cls: "aps-coach-content" });
    const eyebrow = content.createDiv({ cls: "aps-coach-eyebrow" });
    eyebrow.createSpan({ text: this.label });
    const progress = eyebrow.createSpan({ cls: "aps-coach-progress", attr: { "aria-label": t("tour.progress", { n: this.index + 1, total: this.steps.length }) } });
    this.steps.forEach((_, i) => progress.createSpan({ cls: `aps-coach-dot${i === this.index ? " is-current" : i < this.index ? " is-done" : ""}` }));
    const text = content.createDiv({ cls: "aps-coach-step" });
    text.createEl("h3", { text: step2.title });
    text.createEl("p", { text: step2.body });
    if (step2.keys?.length) {
      const keys = text.createDiv({ cls: "aps-coach-keys" });
      for (const key of step2.keys) keys.createEl("kbd", { text: key });
    }
    const actions = card.createDiv({ cls: "aps-coach-actions" });
    if (!last) actions.createEl("button", { text: t("tour.skip") }).addEventListener("click", () => this.end(false));
    const end = actions.createDiv({ cls: "aps-coach-actions-end" });
    if (this.index > 0) end.createEl("button", { text: t("tour.back") }).addEventListener("click", () => void this.go(this.index - 1));
    const next2 = end.createEl("button", { cls: "mod-cta", text: last ? t("tour.gotIt") : t("tour.next") });
    next2.addEventListener("click", () => void this.go(this.index + 1));
    next2.focus();
    this.last = "";
  }
  /** Every frame: the spotlight follows panels that open, slide or redraw, and elements that arrive late. */
  measure = () => {
    const win = this.doc.defaultView ?? window;
    const selector = this.steps[this.index]?.selector;
    const target = selector ? this.visible(selector) : null;
    const rect = target?.getBoundingClientRect() ?? null;
    const key = rect ? `${rect.left},${rect.top},${rect.width},${rect.height}` : "none";
    if (key !== this.last) {
      this.last = key;
      this.place(rect, win);
    }
    this.frame = win.requestAnimationFrame(this.measure);
  };
  /** The first element matching `selector` that has a size on screen. */
  visible(selector) {
    for (const el of Array.from(this.doc.querySelectorAll(selector))) {
      const box = el.getBoundingClientRect();
      if (box.width > 0 && box.height > 0) return el;
    }
    return null;
  }
  place(rect, win) {
    const view = { width: win.innerWidth, height: win.innerHeight };
    const width = Math.min(CARD_WIDTH, view.width - 32);
    const height = this.card.offsetHeight || 220;
    this.card.style.width = `${width}px`;
    this.spotlight.toggleClass("is-none", rect === null);
    if (rect) {
      Object.assign(this.spotlight.style, { left: `${rect.left - 4}px`, top: `${rect.top - 4}px`, width: `${rect.width + 8}px`, height: `${rect.height + 8}px` });
      const at = placeCard(rect, { width, height }, view);
      Object.assign(this.card.style, { left: `${at.left}px`, top: `${at.top}px` });
    } else {
      Object.assign(this.spotlight.style, { left: `${view.width / 2}px`, top: `${view.height / 2}px`, width: "0px", height: "0px" });
      Object.assign(this.card.style, { left: `${(view.width - width) / 2}px`, top: `${Math.max(16, (view.height - height) / 2)}px` });
    }
  }
  end(finished) {
    (this.doc.defaultView ?? window).cancelAnimationFrame(this.frame);
    this.overlay.remove();
    this.onEnd(finished);
  }
};

// src/ui/tourSteps.ts
var TOUR_VERSION = "1.0.0";
var PANEL = ".aps-panel";
var step = (n, selector, extra = {}) => ({
  title: t(`tour.${n}.title`),
  body: t(`tour.${n}.body`),
  ...selector !== void 0 && { selector },
  ...extra
});
function tourSteps(openPanel, panelOpen) {
  const ensurePanel = async () => {
    if (!panelOpen()) await openPanel();
  };
  return [
    step(1, ".aps-toolbar-item"),
    step(2, `${PANEL} .aps-toolbar`, { before: ensurePanel }),
    step(7, `${PANEL} .aps-icon-row`, { before: ensurePanel }),
    step(8, `${PANEL} .aps-effects`, { before: ensurePanel }),
    step(3, `${PANEL} .aps-preview-wrap, ${PANEL} .aps-empty`, { before: ensurePanel }),
    step(4, `${PANEL} .aps-slots`, { before: ensurePanel, keys: [t("tour.key.shiftClick")] }),
    step(5, `${PANEL} .aps-slot .aps-actions`, { before: ensurePanel }),
    step(6, `${PANEL} .aps-slot`, { before: ensurePanel }),
    step(9, `${PANEL} .aps-combat`, { before: ensurePanel, keys: ["Enter", t("tour.key.shiftEnter")] }),
    step(10, ".aps-help", { before: ensurePanel })
  ];
}

// src/ui/panelInSight.ts
function panelInSight(app) {
  const doc = app.workspace.containerEl.ownerDocument;
  return Array.from(doc.querySelectorAll(".aps-panel")).some((el) => el.offsetParent !== null);
}

// src/ui/StageView.ts
var import_obsidian20 = require("obsidian");
var STAGE_VIEW_TYPE = "atlas-portrait-stage";
var StageView = class extends import_obsidian20.ItemView {
  constructor(leaf, host) {
    super(leaf);
    this.host = host;
    this.panel = new StagePanel(this.app, host);
  }
  host;
  panel;
  getViewType() {
    return STAGE_VIEW_TYPE;
  }
  getDisplayText() {
    return t("view.title");
  }
  getIcon() {
    return "drama";
  }
  async onOpen() {
    this.addAction("help-circle", t("tour.help"), () => this.host.showTutorial()).addClass("aps-help");
    this.contentEl.addClass("aps-scroll");
    this.panel.mount(this.contentEl.createDiv());
  }
  async onClose() {
    this.panel.destroy();
  }
};

// src/vaultFollowing.ts
var import_obsidian21 = require("obsidian");
function followVault(plugin, parts) {
  const { app } = plugin;
  const { store, scenes } = parts;
  const artMayChange = (0, import_obsidian21.debounce)(() => parts.artMayChange(), 1e3, true);
  const onFile = (file) => {
    if (!isImageFile(file)) return;
    parts.originals.invalidate();
    artMayChange();
  };
  plugin.registerEvent(app.vault.on("create", onFile));
  plugin.registerEvent(app.vault.on("delete", onFile));
  plugin.registerEvent(app.vault.on("rename", onFile));
  plugin.registerEvent(app.metadataCache.on("changed", () => artMayChange()));
  plugin.registerEvent(
    app.vault.on("modify", (file) => {
      if (file.path.startsWith("atlas-vtt/") && (file.name === "collection.json" || file.name === "campaign.json")) parts.catalog.invalidate();
    })
  );
  plugin.registerEvent(
    app.vault.on("rename", (file, oldPath) => {
      if (!(file instanceof import_obsidian21.TFile)) return;
      for (const p of store.get().portraits) if (p.notePath === oldPath) store.setNote(p.id, file.path);
      parts.noteMoved(oldPath, file.path);
      store.renamePath(oldPath, file.path);
      scenes.renamePath(oldPath, file.path);
      const chosen = parts.originalsChosen();
      for (const [copy, original] of Object.entries(chosen)) if (original === oldPath) chosen[copy] = file.path;
    })
  );
  plugin.registerEvent(
    app.vault.on("delete", (file) => {
      const portrait = store.get().portraits.find((p) => p.path === file.path);
      if (portrait) store.remove(portrait.id);
    })
  );
}

// src/workspaceWatch.ts
var ATLAS_ASSETS_CHANGED = "atlas-vtt:refresh-assets";
var ATLAS_SETTINGS_CHANGED = "atlas-vtt:collection-settings-changed";
function watchWorkspace(plugin, parts) {
  const { workspace } = plugin.app;
  const { bridge, eyes, toolbar, mapLink } = parts;
  workspace.onLayoutReady(() => {
    plugin.registerEvent(
      workspace.on("window-open", (_win, win) => {
        bridge.watch(win);
        eyes.observe(win.document);
      })
    );
    plugin.registerEvent(
      workspace.on("window-close", (_win, win) => {
        bridge.unwatch(win);
        eyes.forget(win.document);
      })
    );
    plugin.registerEvent(
      workspace.on("layout-change", () => {
        bridge.scan();
        toolbar.sync();
        mapLink.sync();
      })
    );
    plugin.registerEvent(
      workspace.on("active-leaf-change", () => {
        toolbar.sync();
        mapLink.sync();
      })
    );
    const custom = workspace;
    plugin.registerEvent(
      custom.on(ATLAS_ASSETS_CHANGED, () => {
        parts.resolver.forget();
        eyes.rescan();
      })
    );
    plugin.registerEvent(custom.on(ATLAS_SETTINGS_CHANGED, () => parts.catalog.invalidate()));
    eyes.observe(workspace.containerEl.ownerDocument);
    workspace.iterateAllLeaves((leaf) => {
      const win = leaf.view.containerEl.ownerDocument.defaultView;
      if (win && win !== window) {
        bridge.watch(win);
        eyes.observe(win.document);
      }
    });
    bridge.scan();
    toolbar.sync();
    mapLink.sync();
    parts.ready();
  });
}

// src/main.ts
var PortraitStagePlugin = class extends import_obsidian22.Plugin {
  data;
  store;
  scenes;
  bridge;
  eyes;
  resolver;
  toolbar;
  originals;
  sounds;
  catalog;
  characters;
  mapLink;
  health;
  sceneActions;
  lookListeners = /* @__PURE__ */ new Set();
  tour = null;
  requestSave = (0, import_obsidian22.debounce)(() => void this.persist(), 400, true);
  async onload() {
    this.data = readData(await this.loadData());
    knowFileSizes((path) => {
      const file = this.app.vault.getAbstractFileByPath(path);
      return file instanceof import_obsidian22.TFile ? file.stat.size : null;
    });
    this.store = new StageStore(readStage(this.data.stage), this.data.imagePrefs, () => this.data.look.layout, () => this.requestSave());
    this.scenes = new SceneLibrary(this.data.scenes, () => this.requestSave());
    this.sceneActions = new SceneActions(this.app, this.store, this.scenes);
    this.resolver = new AtlasAssetResolver(this.app);
    this.bridge = new PlayerWindowBridge(this.app, this.store, this.data.look, (path) => imageUrl(this.app, path));
    this.originals = new OriginalFinder(this.app, () => this.data.originals, () => this.data.findOriginals);
    const notes = new CharacterNotes(this.app, () => this.data.portraitField);
    this.characters = new CharacterLinks(this.app, this.store, notes, this.originals, {
      portraitField: () => this.data.portraitField,
      protagonistTag: () => this.data.protagonistTag,
      rememberOriginal: (copy, path) => {
        this.data.originals[copy] = path;
        this.requestSave();
      }
    });
    this.eyes = new AssetManagerEyes(this.store, this.resolver, () => this.data.eyeButton, (image) => this.characters.portraitOf(image));
    this.sounds = new StageSounds(this.app, this.store, () => this.data.sounds);
    this.register(() => this.sounds.destroy());
    this.catalog = new ConditionCatalog(this.app);
    this.health = new HealthBook(this.data.health, () => this.requestSave());
    this.mapLink = new AtlasMapLink(this.app, this.store, this.catalog, this.health, mapLinkOptions({
      data: this.data,
      characters: this.characters,
      notes,
      resolver: this.resolver,
      originals: this.originals,
      panelOpen: () => panelInSight(this.app),
      save: () => this.requestSave()
    }));
    this.register(this.resolver.onRead(() => this.mapLink.refresh()));
    for (const part of [this.mapLink, this.bridge, this.eyes]) this.register(() => part.destroy());
    this.toolbar = new AtlasToolbar(this.app, this);
    this.register(() => this.toolbar.stop());
    this.registerView(STAGE_VIEW_TYPE, (leaf) => new StageView(leaf, this));
    this.addRibbonIcon("drama", t("command.open"), () => void this.openPanel());
    this.addSettingTab(new StageSettingTab(this.app, this));
    registerCommands(this);
    watchWorkspace(this, {
      bridge: this.bridge,
      eyes: this.eyes,
      toolbar: this.toolbar,
      mapLink: this.mapLink,
      resolver: this.resolver,
      catalog: this.catalog,
      ready: () => {
        followVault(this, {
          store: this.store,
          scenes: this.scenes,
          originals: this.originals,
          catalog: this.catalog,
          noteMoved: (from, to) => this.health.rename(from, to),
          originalsChosen: () => this.data.originals,
          artMayChange: () => {
            upgradeCopies(this.store, this.scenes, this.characters);
            this.mapLink.refresh();
          }
        });
        upgradeCopies(this.store, this.scenes, this.characters);
        if (this.data.tutorialVersion !== TOUR_VERSION) this.showTutorial();
      }
    });
  }
  onunload() {
    void this.persist();
  }
  /**
   * Forgets the originals found or chosen for Atlas tokens and the panel's small copies, and gives every
   * portrait on stage made from a token the picture its note or the vault offers now. Saved scenes keep theirs.
   */
  forgetImages() {
    this.data.originals = {};
    this.originals.invalidate();
    forgetThumbnails();
    refreshPictures(this.store, this.characters);
    this.requestSave();
    new import_obsidian22.Notice(t("notice.imagesForgotten"));
  }
  playSound(event) {
    this.sounds.play(event);
  }
  combatants() {
    return this.mapLink.combatants();
  }
  changeHp(key, delta) {
    return this.mapLink.changeHp(key, delta);
  }
  setHealth(key, current, max) {
    return this.mapLink.setHealth(key, current, max);
  }
  narrativeOn() {
    return this.mapLink.narrativeOn();
  }
  setNarrative(on) {
    if (!this.mapLink.setNarrative(on)) new import_obsidian22.Notice(t("notice.noMap"));
  }
  onCombatChange(listener) {
    return this.mapLink.onChange(listener);
  }
  mapConditions() {
    return this.mapLink.mapConditions();
  }
  setCondition(tokenId, conditionId, on) {
    if (!this.mapLink.setCondition(tokenId, conditionId, on)) new import_obsidian22.Notice(t("notice.noMap"));
  }
  setConditionValue(tokenId, conditionId, value) {
    if (!this.mapLink.setConditionValue(tokenId, conditionId, value)) new import_obsidian22.Notice(t("notice.noMap"));
  }
  linkNote(portrait) {
    this.characters.linkNote(portrait);
  }
  unlinkNote(portrait) {
    this.characters.unlinkNote(portrait);
  }
  openNote(path) {
    this.characters.openNote(path);
  }
  toggleAssetManager() {
    return this.toolbar.toggleAssetManagerOfActive();
  }
  chooseOriginal(portrait) {
    this.characters.chooseOriginal(portrait);
  }
  look() {
    return this.data.look;
  }
  onLookChange(listener) {
    this.lookListeners.add(listener);
    return () => this.lookListeners.delete(listener);
  }
  playerAspect() {
    return this.bridge.aspect();
  }
  playerWindowShowing() {
    return this.bridge.showing;
  }
  onPlayerWindowChange(listener) {
    return this.bridge.onShowingChange(listener);
  }
  /** Puts a vault image on stage, at `slot` when one is given. */
  addImage(path, slot) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!isImageFile(file)) return;
    const result = this.store.add({ path: file.path, name: file.basename });
    if (result === "full") new import_obsidian22.Notice(t("notice.full", { max: MAX_PLACES }));
    if (slot === void 0 || result === "full") return;
    const portrait = this.store.get().portraits.find((p) => p.path === file.path);
    if (portrait) this.store.moveTo(portrait.id, slot);
  }
  /** Every Atlas token tagged as a protagonist on stage, on the left; who is out of the scene steps back in. */
  async bringProtagonists() {
    const tag = this.data.protagonistTag;
    const images = (await this.resolver.tagged(tag)).map((image) => this.characters.portraitOf(image));
    if (images.length === 0) {
      new import_obsidian22.Notice(t("notice.protagonists.none", { tag }));
      return;
    }
    const { left } = this.store.bringIn(images);
    if (left > 0) new import_obsidian22.Notice(t("notice.protagonists.full", { n: left }));
  }
  saveScene() {
    this.sceneActions.save();
  }
  updateScene(scene) {
    this.sceneActions.update(scene);
  }
  loadScene(scene) {
    this.sceneActions.load(scene);
  }
  /** The tour over Atlas's toolbar and the stage panel, as Atlas shows its own; seen once it ends, however. */
  showTutorial() {
    if (this.tour) return;
    const doc = this.app.workspace.containerEl.ownerDocument;
    this.tour = new CoachTour(doc, tourSteps(() => this.openPanel(), () => panelInSight(this.app)), t("tour.label"), () => {
      this.tour = null;
      if (this.data.tutorialVersion === TOUR_VERSION) return;
      this.data.tutorialVersion = TOUR_VERSION;
      this.requestSave();
    });
    this.tour.start();
  }
  settingsChanged() {
    this.bridge.setLook({ ...this.data.look });
    upgradeCopies(this.store, this.scenes, this.characters);
    this.eyes.rescan();
    for (const listener of this.lookListeners) listener();
    this.requestSave();
  }
  async persist() {
    this.data.stage = this.store.get();
    this.data.imagePrefs = this.store.imagePrefs();
    this.data.scenes = [...this.scenes.list()];
    await this.saveData(this.data);
  }
  /** The panel in the Atlas map last used; in the sidebar when no map is open. */
  async openPanel() {
    if (!this.toolbar.toggleActive()) await this.openSidebar();
  }
  async openSidebar() {
    const existing = this.app.workspace.getLeavesOfType(STAGE_VIEW_TYPE)[0];
    const leaf = existing ?? this.app.workspace.getRightLeaf(false);
    if (!leaf) return;
    if (!existing) await leaf.setViewState({ type: STAGE_VIEW_TYPE, active: true });
    await this.app.workspace.revealLeaf(leaf);
  }
};
