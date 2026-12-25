// Keyboard (two halves), gamepads and touch, all reduced to {x,y,atk,jmp,spc,call,start} per device.
'use strict';
const KEYS={
 kbA:{l:['ArrowLeft'],r:['ArrowRight'],u:['ArrowUp'],d:['ArrowDown'],atk:['KeyZ','KeyK','Numpad1'],jmp:['KeyX','KeyL','Numpad2','Space'],spc:['KeyC','Semicolon','Numpad3'],call:['KeyV','Quote','Numpad5'],start:['Enter']},
 kbB:{l:['KeyA'],r:['KeyD'],u:['KeyW'],d:['KeyS'],atk:['KeyF'],jmp:['KeyG'],spc:['KeyH'],call:['KeyT'],start:[]}};
const BTN=['atk','jmp','spc','call','start'],DIR=['l','r','u','d'];
const IN={down:new Set(),hit:new Set(),touch:{l:0,r:0,u:0,d:0,atk:0,jmp:0,spc:0,call:0,start:0},tapped:new Set(),dev:{},solo:false,usedTouch:false,padSeen:false};
const GAMEKEYS=new Set(Object.values(KEYS).flatMap(k=>Object.values(k).flat()).concat('Escape','KeyP','KeyM'));
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.target.tagName==='BUTTON'&&(e.code==='Enter'||e.code==='Space'))return;if(GAMEKEYS.has(e.code)){e.preventDefault()}if(!e.repeat){IN.down.add(e.code);IN.hit.add(e.code)}audioStart()});
addEventListener('keyup',e=>IN.down.delete(e.code));addEventListener('blur',()=>IN.down.clear());
function readPads(){const o=[];try{for(const p of navigator.getGamepads())if(p&&p.connected)o.push(p)}catch(e){}return o}
const NONE={l:0,r:0,u:0,d:0,atk:0,jmp:0,spc:0,call:0,start:0};
function pollInput(){ // once per game tick
 const raw={};for(const k in KEYS){const m=raw[k]={};for(const a in KEYS[k])m[a]=KEYS[k][a].some(c=>IN.down.has(c)||IN.hit.has(c))?1:0}
 for(const a in IN.touch)if(IN.touch[a]||IN.tapped.has(a))raw.kbA[a]=1;IN.tapped.clear();
 readPads().forEach(p=>{const b=i=>p.buttons[i]&&p.buttons[i].pressed?1:0,x=p.axes[0]||0,y=p.axes[1]||0;raw['pad'+p.index]={l:b(14)||+(x<-.45),r:b(15)||+(x>.45),u:b(12)||+(y<-.45),d:b(13)||+(y>.45),atk:b(2),jmp:b(0),spc:b(1),call:b(3),start:b(9)};IN.padSeen=true});
 IN.sys={pause:IN.hit.has('Escape')||IN.hit.has('KeyP'),mute:IN.hit.has('KeyM')};IN.hit.clear();
 if(IN.solo){for(const a in raw.kbA)raw.kbA[a]=raw.kbA[a]||raw.kbB[a];for(const k in raw.kbB)raw.kbB[k]=0}
 for(const k of new Set([...Object.keys(raw),...Object.keys(IN.dev)])){const n=raw[k]||NONE,o=IN.dev[k]||(IN.dev[k]={h:{...NONE},p:{}});for(const a in NONE){o.p[a]=n[a]&&!o.h[a];o.h[a]=n[a]}o.x=n.r-n.l;o.y=n.d-n.u}
}
const anyPress=a=>Object.keys(IN.dev).find(k=>[].concat(a).some(b=>IN.dev[k].p[b]));
const IDLE_DEV={h:NONE,p:NONE,x:0,y:0};
