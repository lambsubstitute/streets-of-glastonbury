# Streets of Glastonbury

A pixel-art beat 'em up in the style of 1990s console brawlers. Mo, Mr Mews and Joe claw their way through the High Street, the Abbey ruins and the Tor. One to three players on keyboard, gamepad or touch.

- Play: https://lambsubstitute.github.io/streets-of-glastonbury/
- Preview: `python3 -m http.server 8824 -d streets-of-glastonbury` from the folder above, then http://localhost:8824/
- Tests: `npm test` (a bot plays each stage through the real game rules)
- Before every commit that goes live: `npm run stamp`. The version shows bottom left on the title screen.
- Music: there is none yet. Put audio files in `music/` and name them in `js/music.js`.

First built as a Claude artifact, then moved here on 25 Dec 2026.

## Editing the enemies in Aseprite

1. Open a file from `art/foes/`: `rat0` Nibbles, `rat1` Whiffy, `rat2` Patchouli, `rat3` the Heavy Mob, `dog0`-`dog1`, `gull0`-`gull1`, `hog0`-`hog1`, `badger0`-`badger1`, `badger2` the Abbot, `hoover0` Sir Sucksalot, `bunny0` his dust bunnies, `rex0` Mr Rex.
2. Paint. Each tag is one animation and frame durations set its speed. Keep the tag names, and keep the feet where they are.
3. Save, then double-click `export-sprites.bat` and reload the game.

`node tools/foes/build.cjs rat0 --force` repaints a file from scratch and **replaces any hand edits**. Without `--force` it leaves existing files alone.
