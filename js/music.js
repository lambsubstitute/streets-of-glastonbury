// MUSIC SLOTS. Drop audio files (mp3 / ogg / wav) into the music/ folder and put their names here.
// Leave a slot as null for silence. Tracks loop, and duck when the game is paused.
'use strict';
const MUSIC={
 title:null,    // e.g. 'music/title.mp3'
 select:null,
 stage1:null,   // High Street
 stage2:null,   // The Abbey
 stage3:null,   // Chalice Well and the Tor
 boss:null,     // Sir Sucksalot and the Abbot
 finalboss:null,// Mr Rex
 clear:null,    // stage clear (plays once)
 gameover:null, // plays once
 ending:null
};
const MUSIC_VOLUME=.55;
