# Portrait Stage for Atlas VTT

*[Español](README.es.md)*

> [!NOTE]
> **Every line of this plugin was written with Claude** (Anthropic's AI), directed by someone who doesn't program. It works and is tested, but if you know how to code and can do it better, please do: open an issue, send a pull request or take the idea further in a plugin of your own.

Visual novel portraits for [Atlas VTT](https://community.obsidian.md/plugins/atlas-vtt). Full-body portraits, up to twelve, stand over the Atlas player view, with spotlight, transitions and saved scenes. The game system's conditions show on them with their own effects, and in a fight the turn holder steps forward with a health bar the GM can change.

Portrait Stage for Atlas VTT is a community extension. It is not made, endorsed or supported by Atlas VTT or Atlas Online.

![Three portraits over an Atlas map, one in the spotlight between film bars](https://raw.githubusercontent.com/WilAstrea/portrait-stage-for-atlas-vtt/main/docs/stage-spotlight.jpg)

## Install

1. Settings → Community plugins → Browse: install and enable **Atlas VTT**, then **Portrait Stage for Atlas VTT**.
2. By hand: download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/WilAstrea/portrait-stage-for-atlas-vtt/releases/latest) into `<vault>/.obsidian/plugins/atlas-portrait-stage/`, reload Obsidian and enable the plugin.

Requires Obsidian 1.13 or later, on desktop, with Atlas VTT enabled. The plugin makes no network requests. Everything happens inside Obsidian.

A short tour opens the first time. You can open it again with the **Show tutorial** command or from the plugin's settings. The interface is in English and Spanish, following Obsidian's language.

## Bring characters on stage

- **From Atlas:** in the asset manager, hover a token (Tokens or Characters tab) and press the eye in its top-right corner. Press it again to take the token off.
- **From Obsidian:** right-click any image and choose *Show on portrait stage*. Use *Change image* to give it to a portrait already on stage, for example another expression.
- **Protagonists:** tag the party's tokens `Protagonist` in the asset manager. You can change the tag name in the settings. The *Protagonists* button brings them all on at once, on the left.
- Use transparent PNGs for the best result. Portraits show only in the player window, never on the GM's map.

## The stage panel

Open the panel with the masks button on the Atlas map toolbar.

![The masks button in the Atlas map toolbar](https://raw.githubusercontent.com/WilAstrea/portrait-stage-for-atlas-vtt/main/docs/toolbar.png)

When no map is open, use the ribbon icon or the command to open it in the sidebar.

**Arranging the stage**
- A miniature of the player window sits at the top. Drag a portrait to place it by hand, up and down too. Pull its corner or use the wheel to resize it. Alt + click puts it back as it was.
- Below it are the positions, left to right as players see them: six, and up to twelve with **+**. Position 1 stands in front.

**Spotlight**
- Click a portrait to give it the spotlight. It steps forward, the others dim and film bars appear.
- Shift-click to share the spotlight with more than one portrait.
- Untick **In scene** to leave someone in black and white, a little lower, ready to come back.

**Under each portrait:** flip, smaller, bigger and conditions. Everything else (move, character note, change image, original picture, health bar, remove) is behind ⋯ or a right click on the portrait.

**Icons:** the panel's actions and effects are icons; rest the pointer on one to read what it does.

**Tutorial:** the first time, a short tour points at each part of the toolbar and the panel. The **?** in the panel's header shows it again.

<img src="https://raw.githubusercontent.com/WilAstrea/portrait-stage-for-atlas-vtt/main/docs/panel.png" alt="The stage panel inside Atlas" width="320">

**Scenes:** *Save scene* remembers who stands where and how. Load a scene with one click.

**Effects:**
- Cinema bars (over the picture, as on film: they never shrink anyone)
- Weather: the Atlas scene's own passes in front of the portraits, or choose rain, snow, sandstorm, embers, mist or cloud shadows for the stage alone
- Map light: the map's dynamic light falls on each portrait, by where its token stands. Leave one out from its ⋯
- Map blur
- Shake (hold it to keep shaking)
- Flashes (white, red, gold, fade to black)

The weather is the plugin's own drawing of Atlas's, not the same picture: Atlas paints map, light and weather into one image. For the same reason the light ignores walls, and a portrait with no token on the map takes only the scene's ambient light. Faces never go fully dark.

| Out of scene | Map blur | Rain |
| --- | --- | --- |
| ![Everyone out of the scene, in black and white](https://raw.githubusercontent.com/WilAstrea/portrait-stage-for-atlas-vtt/main/docs/stage-out-of-scene.jpg) | ![The map blurred behind the portraits](https://raw.githubusercontent.com/WilAstrea/portrait-stage-for-atlas-vtt/main/docs/stage-blur.jpg) | ![Light rain over the portraits](https://raw.githubusercontent.com/WilAstrea/portrait-stage-for-atlas-vtt/main/docs/stage-rain.jpg) |

## Conditions

The pulse button lists the conditions of the game system of the map's collection or campaign, as Atlas defines them, so they follow 5e, Daggerheart or any other system.

- **Ticking a condition** writes it on the token through Atlas's own action, so Atlas's undo takes it back. A condition set in Atlas reaches the portrait too.
- **Badges:** each condition shows as a badge over the head, with Atlas's colour and icon.
- **Effects on the picture:** every condition of 5e has its own, among them:
  - Petrified turns it to stone, with cracks.
  - Paralyzed holds it still under sparks.
  - Poisoned tints it green, with veins and bubbles.
  - Charmed sends up hearts.
  - Stunned spins stars around the head.
  - Unconscious makes it lean, with a trail of Zs.
  - Invisible makes it translucent.
  - Restrained wraps it in chains, and Frightened raises a shadow behind it.
- **Choosing the effect:** the plugin goes by Atlas's icon first, which is shared across systems, and then by the condition's name in English or Spanish. An unknown condition glows in its own colour.

A portrait with no token on the map players are shown can carry conditions too: they stay on the portrait, through restarts, until you untick them or take it off the stage. Atlas's undo does not reach those. Once its token is on the map, changes go to the token.

## Fights

- **Told on the stage:** start the initiative with the stage panel open and the fight plays with portraits: those already there are recognised, whoever is missing comes on, the turn holder takes the spotlight and everyone shows their health. *Tell it on the stage* switches it off, for a tactical fight that needs the player screen for the map. Fights by sides have no single turn holder in Atlas, so there the spotlight does not move.
- **Launching it:** *Roll initiative* in the panel puts everyone on stage in Atlas's tracker by the rules of your system. Enemies roll, with their statblocks' modifiers; for the players, type in what they rolled or press the die. Portraits on the left half with no token count as players. Then *Next turn* moves the fight on.
- **Statblocks:** *Link statblock…* behind a portrait's ⋯ gives it that creature's hit points and initiative modifier, with no token needed. If its token is on the map, the token is linked too. A portrait whose token already links a statblock in Atlas, or whose note is one, uses it without doing anything.
- **Turn portrait:** the turn holder stands large between the film bars, on the left or right, with a soft glow.
  - It uses the portrait's art, then the character note's art, then the token's original image.
  - Switch it on or off in the panel's fight section. Off, everyone is seen.
  - In the settings, you can limit it to the players' side.
- **Health bar:** a health bar sits under the portrait, with the token's hit points read live from Atlas. It reads the collection's own hit point resource, so health that fills with damage (Daggerheart's marks) shows what is left, and temporary hit points show beside it. A party character whose token is not on the map shows the health its campaign keeps (Atlas 0.21).
- **Fight section:** the panel lists the combatants in initiative order, those with no token on the map too. Type an amount and press *Damage* or *Heal*. Enter deals damage, and Shift+Enter heals. Damage spends temporary hit points first.
- **Combat+ for Atlas VTT:** damage, healing and conditions that Combat+ applies show on the portraits like any others, and the panel writes health the same way Combat+ does.
- **Blows and healing:** any change of hit points, from the panel or from Atlas, plays on the portrait.
  - Damage: a red flash on its silhouette, a jolt and the number.
  - Healing: a green glow with sparks.

## One sheet per character

The character's note in Obsidian ties the portrait, the token and its turn together.

- **Link a note:** each portrait's note button links it to a note. You can open or unlink the note from the same button.
- **Finding the token:** with a note linked, the portrait finds its token through the token's *Note* or *Statblock* field in Atlas, even when the picture or the name differ.
- **Choosing the art:** the note's `retrato` frontmatter field names the full-size art, for example `retrato: "[[Kaelen full body.png]]"`. You can rename this field in the settings.
  - Without it, the plugin uses `portrait`, `image`, `token` or `token-image`, and then an image embedded in the note: one named as the whole figure ("fullbody", "cuerpo entero") first, then the first that is not a token or a sheet.
  - A portrait whose token links no note takes the character note named like it ("Tabaxi Umbra 12" finds "Umbra"), among notes marked as characters by their `tipo` or their folder.
  - The stage, the asset manager's eye and the turn portrait all use this art.
- **Filling the field:** linking a note that has no `retrato` field fills it in with the portrait's art. This is the only time the plugin writes to your notes.

## Image quality

Atlas keeps tokens as 400 × 400 px copies, which look blurry at full height.

- **Original images:** without a linked note, the plugin looks in your vault, outside the `atlas-vtt` folder, for the largest image with the token's name.
- **Choosing by hand:** when it finds none, the portrait shows *Low resolution*. Press it to choose the image.

## Settings

| Area | What you can set |
| --- | --- |
| Layout | Sides or spread, height, margins, spacing |
| Spotlight | Dimming, whether it brings the portrait forward, cinema with spotlight |
| Look | Entrance style and duration, out-of-scene drop, vignette, blur |
| Linking | Protagonist tag, `retrato` field name, the eye button |
| Fights | Turn portrait side, height and who gets it; when the health bar shows |
| Sounds | One sound per event, with volume |

All settings appear in Obsidian's settings search.

## How it works with Atlas

Atlas has no public API for this, so the plugin:

- places the stage at the bottom of the overlay layer of Atlas's player window, above the map and below Atlas's own widgets;
- adds its button to each map's toolbar and the eye to the asset manager's token cards;
- reads tokens, conditions, hit points and initiative from the map view's state, and writes conditions and hit points through the same actions Atlas's own controls use;
- reads condition definitions from `collection.json` or `campaign.json`.

If an Atlas update renames those parts, the plugin stops finding them but breaks nothing.

**Atlas Online:** online players do not see the stage. Atlas Online's web client is not part of Atlas's open source code and has no way for other plugins to add content.

## Development

```bash
npm install
npm run build   # type-check and bundle into main.js
npm test        # vitest
npm run lint    # Obsidian's review rules (eslint-plugin-obsidianmd)
```

`tests/visual/` holds pages that imitate Atlas's player window and asset manager, so the stage can be checked in a browser without Obsidian.

To release a new version:

1. Raise `version` in `manifest.json` and `package.json`.
2. Add the version to `versions.json`.
3. Commit and push to `main`.
4. On GitHub, open Releases → *Draft a new release*, create a tag with the exact number (`0.6.2`, no "v") on `main`, and publish it.

The GitHub workflow then checks, builds and attaches `main.js`, `manifest.json` and `styles.css` to the release.

## License and credits

MIT, see [LICENSE](LICENSE).

The condition icons come from [game-icons.net](https://game-icons.net), the same set Atlas VTT uses, under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), by Lorc, Delapouite and contributors.
