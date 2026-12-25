# Streets of Glastonbury: design

- **Pillars:** a short, funny, chunky brawler. Cat behaviour is the joke and the mechanics: cucumbers scare you, cardboard boxes heal you, catnip makes you stronger.
- **Heroes:** Mo (slow, strong, belly flop), Mr Mews (balanced, Purrnado), Joe (fast, 3am Zoomies).
- **Goal:** take the town back from a canine syndicate and its boss, Mr Rex.
- **Content:** three stages (High Street, Abbey Ruins, the Tor), six waves each, bosses Sir Sucksalot, the Abbot of Brocklebury and Mr Rex. Three difficulty levels.
- **Rules:** fixed 60 ticks a second, scenery drawn by code, cats from supplied art, enemies from Aseprite sheets, sound effects synthesised, no libraries and no build step (enemy sheets are exported by hand after editing, see the README).
- **Files:** `js/game.js` rules, foes and waves; `js/cats.js` and `js/cat_sprites.js` heroes; `js/foes_art.js`, `js/foes_data.js` and `img/foes/` enemies; `js/scenery.js`, `js/render.js` drawing; `js/audio.js` and `js/music.js` sound; `js/input.js` controls; `js/main.js` screens.
