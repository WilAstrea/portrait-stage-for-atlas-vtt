# Changelog

## 0.7.0

- Works with Atlas VTT 0.21 and with Combat+ for Atlas VTT: health is read from the collection's own hit point resource (Daggerheart's marks count the other way), damage spends temporary hit points first, and fights list combatants with no token on the map.
- Faster: the stage follows only the parts of the map that matter to it instead of every camera move, originals are looked up once, nothing is watched before Obsidian has finished loading, and the panel shows small copies of the pictures and draws itself once per frame.
- A large original from a slow drive no longer delays a portrait: it enters as Atlas's small copy and sharpens once the original has loaded.
- A cleaner panel: actions and effects are icons with their name on hover; under each portrait only flip, size and conditions, and everything else behind ⋯ or a right click.
- The stage is built inside the player window's own page, and the asset manager's eye buttons are found again whichever window had the focus at start.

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
