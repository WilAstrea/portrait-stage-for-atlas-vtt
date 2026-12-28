# Changelog

## 1.0.0

- Fights told on the stage: start Atlas's initiative with the stage panel open and the portraits already there are recognised, whoever fights and is missing comes on, the turn moves the spotlight and everyone shows their health. *Tell it on the stage* in the panel switches it off for a tactical fight, when the player screen is the map. A character with no token gets their hit points typed in the panel once.
- *Roll initiative* in the panel: everyone on stage goes into Atlas's tracker, the enemies roll with their statblocks' modifiers, you type in (or roll) the players' numbers, and the fight starts. Next turn, previous turn and the end of the fight are at hand there too, and as commands.
- Link a statblock to any portrait, as Atlas links tokens (⋯ → *Link statblock…*): it gives the portrait its hit points and its initiative modifier, with or without a token on the map.
- *Turn portrait* sits beside it: on, only the turn holder shows, large; off, everyone is seen.
- Up to twelve portraits: six places as before, and − / + to add or take away more. They close up to fit.
- Move and resize from the miniature: drag a portrait anywhere, up and down too, pull its corner or use the wheel. Alt + click puts it back.
- The Atlas scene's weather passes in front of the portraits (rain, snow, sandstorm, embers, mist, cloud shadows), or choose another for the stage alone. It takes the place of the old rain, and sets in and clears little by little.
- The map's dynamic light can fall on the portraits, by where their token stands. Any portrait can be left out.
- Every D&D 5e condition has its own effect, redrawn: stone that cracks, chains, frost, veins of poison, blinding smoke, a looming shadow for fear, and more.
- Lighter: moving tokens on a crowded map costs a small part of what it did, a fight no longer rewrites the plugin's data at every blow, and the weather draws nothing with nobody under it.
- Hold the shake button and it shakes until you let go.
- The panel's top row is ordered by use: who comes on and whether players see it, then spotlight and effects, and what empties the stage behind ⋯.

## 0.9.0

- Conditions work without a token: a portrait whose token is not on the map players are shown can be given conditions from its menu, with the same badges and effects. They stay on the portrait until unticked or until it leaves the stage; once its token is on the map, changes go to the token.

## 0.8.0

- The panel shows each character's health at all times, not only in a fight. The bar on the stage still shows only in a fight, as set.
- A party character whose token is not on the map shows the health its campaign keeps even when its portrait was not made from a library token: it is found by the character's note.
- Temporary hit points show under the portrait too.

## 0.7.1

- Fixed: a picture named only after a kind of character ("mediano.jpeg", "hobbit.png") was taken as the original of every token that begins with that word ("Mediano Juan", "Mediano Esmeralda"…), so the eye button showed the same portrait for all of them. A lone word at the start of a longer name no longer counts as a match; "Aiden.png" still finds "Aiden Fullbody".

## 0.7.0

- Works with Atlas VTT 0.21 and with Combat+ for Atlas VTT: health is read from the collection's own hit point resource (Daggerheart's marks count the other way), damage spends temporary hit points first, and fights list combatants with no token on the map.
- Faster: the stage follows only the parts of the map that matter to it instead of every camera move, originals are looked up once, nothing is watched before Obsidian has finished loading, and the panel shows small copies of the pictures and draws itself once per frame.
- A large original from a slow drive no longer delays a portrait: it enters as Atlas's small copy and sharpens once the original has loaded.
- A cleaner panel: actions and effects are icons with their name on hover; under each portrait only flip, size and conditions, and everything else behind ⋯ or a right click.
- The stage is built inside the player window's own page, and the asset manager's eye buttons are found again whichever window had the focus at start.
- The film bars cover the figures as on film instead of shrinking them; health shows just above the lower bar, and conditions stay under the upper one.
- A new tutorial over the real interface, as Atlas shows its own: a spotlight on each part of the toolbar and the panel, with a card beside it. A "?" in the panel's header brings it back.
- Exhaustion and other conditions with a level can be raised and lowered from the conditions menu.
- A party character whose token is not on the map shows the health its Atlas 0.21 campaign keeps.
- Portraits find their character's note by name when the token links none, and take the note's full-body picture ("fullbody", "cuerpo entero") over the first one it embeds.
- Art kept whole in a collection's token folder counts as art, not as one of Atlas's small copies.
- Originals are matched by whole words: "Umbra" no longer finds "Penumbra", nor "Kaelen" a map of "Kaelenor".
- A picture swapped twice in a row from a slow drive no longer leaves the first one behind the last.
- New command and setting: Clear the image cache, for a portrait stuck with a wrong picture.

## 0.6.2

- The stage's styles now ship in `styles.css` instead of being injected into the player window.
- Interface elements are built with Obsidian's own DOM helpers.
- The panel no longer uses the CSS `:has` selector.
- Releases carry notes from this changelog and GitHub build attestations.

## 0.6.1

First release in the Obsidian community directory.

- Conditions of the map's game system, with Atlas's badges and an effect for each, replace emotions.
- Turn portrait: whoever holds the turn stands large between the film bars.
- Health bar under portraits; damage and healing from the panel, with blow and healing effects.
- Portraits, tokens and turns tied to the character's note, whose `retrato` field names the art.
- Settings in Obsidian's settings search; requires Obsidian 1.13.
