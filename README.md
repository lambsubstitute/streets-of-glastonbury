# Streets of Glastonbury

A pixel-art beat 'em up in the style of 1990s console brawlers. Mo, Mr Mews and Joe claw their way through the High Street, the Abbey ruins and the Tor. One to three players on keyboard, gamepad or touch.

- Play: https://lambsubstitute.github.io/streets-of-glastonbury/
- Preview: `python3 -m http.server 8824 -d streets-of-glastonbury` from the folder above, then http://localhost:8824/
- Tests: `npm test` (a bot plays each stage through the real game rules)
- Before every commit that goes live: `npm run stamp`. The version shows bottom left on the title screen.
- Music: there is none yet. Put audio files in `music/` and name them in `js/music.js`.

First built as a Claude artifact, then moved here on 25 Dec 2026.
