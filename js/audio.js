// Sound effects are synthesised; music comes only from the files named in music.js.
'use strict';
const AU={ctx:null,mute:false,el:null,slot:null,last:{}};
try{AU.mute=localStorage.getItem('sor-mute')==='1'}catch(e){}
function audioStart(){if(!AU.ctx){try{AU.ctx=new(window.AudioContext||window.webkitAudioContext)();AU.out=AU.ctx.createGain();AU.out.gain.value=AU.mute?0:.5;const c=AU.ctx.createDynamicsCompressor();AU.out.connect(c);c.connect(AU.ctx.destination);
  const n=AU.ctx.sampleRate,b=AU.noise=AU.ctx.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}catch(e){AU.ctx=null}}
 if(AU.ctx&&AU.ctx.state==='suspended')AU.ctx.resume();if(AU.el&&AU.el.paused&&!AU.el.ended&&AU.want)AU.el.play().catch(()=>{})}
function setMute(m){AU.mute=m;if(AU.out)AU.out.gain.value=m?0:.5;if(AU.el)AU.el.muted=m;try{localStorage.setItem('sor-mute',m?'1':'0')}catch(e){}}
function music(slot,once){if(AU.slot===slot)return;AU.slot=slot;if(AU.el){AU.el.pause();AU.el=null}const f=MUSIC[slot];AU.want=!!f;if(!f)return;const a=AU.el=new Audio(f);a.loop=!once;a.volume=MUSIC_VOLUME;a.muted=AU.mute;a.play().catch(()=>{})}
function duck(on){if(AU.el)AU.el.volume=MUSIC_VOLUME*(on?.3:1)}
function tn(type,f0,f1,t,v,o={}){const c=AU.ctx,w=c.currentTime+(o.at||0),s=c.createOscillator(),g=c.createGain();s.type=type;s.frequency.setValueAtTime(f0,w);if(o.mid)s.frequency.linearRampToValueAtTime(o.mid,w+t*.35);s.frequency.exponentialRampToValueAtTime(Math.max(20,f1),w+t);g.gain.setValueAtTime(0,w);g.gain.linearRampToValueAtTime(v,w+(o.att||.005));g.gain.exponentialRampToValueAtTime(.001,w+t);let n=s;if(o.f){const q=c.createBiquadFilter();q.type=o.ft||'bandpass';q.Q.value=o.q||3;q.frequency.setValueAtTime(o.f[0],w);q.frequency.linearRampToValueAtTime(o.f[1],w+t*.4);q.frequency.linearRampToValueAtTime(o.f[2]??o.f[0],w+t);s.connect(q);n=q}n.connect(g);g.connect(AU.out);s.start(w);s.stop(w+t+.02);if(o.vib){const l=c.createOscillator(),k=c.createGain();l.frequency.value=o.vib[0];k.gain.value=o.vib[1];l.connect(k);k.connect(s.frequency);l.start(w);l.stop(w+t)}}
function ns(f0,f1,t,v,o={}){const c=AU.ctx,w=c.currentTime+(o.at||0),s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();s.buffer=AU.noise;s.loop=true;q.type=o.ft||'bandpass';q.Q.value=o.q||1;q.frequency.setValueAtTime(f0,w);q.frequency.exponentialRampToValueAtTime(f1,w+t);g.gain.setValueAtTime(0,w);g.gain.linearRampToValueAtTime(v,w+(o.att||.004));g.gain.exponentialRampToValueAtTime(.001,w+t);s.connect(q);q.connect(g);g.connect(AU.out);s.start(w,Math.random());s.stop(w+t+.02)}
const VO={mo:.72,mews:1,joe:1.22};
const SFX={
 swipe:()=>ns(1800,5200,.09,.22),swing:()=>ns(700,3000,.14,.3),
 hit:()=>{ns(1400,260,.09,.6);tn('square',220,70,.08,.22)},big:()=>{ns(900,120,.2,.8,{ft:'lowpass'});tn('square',160,40,.2,.35)},
 thud:()=>{ns(260,60,.16,.8,{ft:'lowpass'});tn('sine',110,38,.16,.5)},ding:()=>{tn('triangle',1900,1700,.18,.3);tn('triangle',2850,2600,.12,.15)},
 smash:()=>{ns(3000,700,.22,.5);for(let i=0;i<4;i++)tn('triangle',rnd(1500,3600),rnd(800,1500),.12,.12,{at:i*.025})},
 jump:()=>tn('triangle',280,620,.12,.22),land:()=>ns(300,90,.07,.3,{ft:'lowpass'}),
 meow:p=>{const k=VO[p]||1;tn('sawtooth',430*k,330*k,.42,.5,{mid:700*k,f:[700,1900,900],q:4,att:.05,vib:[7,9]})},
 yowl:p=>{const k=VO[p]||1;tn('sawtooth',620*k,280*k,.6,.6,{mid:980*k,f:[900,2300,700],q:3,att:.03,vib:[13,40]})},
 hiss:()=>ns(5200,3400,.38,.4,{att:.04,q:.8}),chirp:p=>{const k=VO[p]||1;tn('sawtooth',480*k,860*k,.13,.35,{f:[900,2100,1500],q:4})},
 squeak:()=>tn('square',rnd(1500,1900),rnd(700,1000),.13,.13),bark:()=>{tn('sawtooth',300,130,.13,.45,{f:[600,1000,400],q:2});ns(900,300,.1,.25)},yelp:()=>tn('sawtooth',500,900,.16,.3,{mid:1200,f:[900,1900,1200],q:3}),
 growl:()=>tn('sawtooth',80,60,.5,.45,{f:[300,460,260],q:2,vib:[27,22],att:.05}),squawk:()=>{for(let i=0;i<3;i++)tn('sawtooth',900,520,.13,.25,{at:i*.13,mid:1250,f:[1400,2200,1300],q:4})},
 roar:()=>{tn('sawtooth',120,50,.7,.6,{mid:170,f:[400,900,250],q:1.6,vib:[31,26],att:.06});ns(500,160,.6,.3)},vac:()=>{tn('sawtooth',90,190,.35,.2,{f:[500,900,900],q:2,att:.08});ns(600,1500,.35,.28,{att:.1})},rev:()=>{tn('sawtooth',70,240,.7,.35,{f:[400,1300,1300],q:2,att:.1});ns(500,2600,.7,.3,{att:.2})},
 eat:()=>{for(let i=0;i<4;i++)ns(1600,500,.05,.35,{at:i*.09})},bell:()=>{tn('sine',1760,1740,.5,.28);tn('sine',2640,2620,.35,.16);tn('sine',2217,2200,.4,.12,{at:.07})},
 power:()=>[0,4,7,12,16].forEach((n,i)=>tn('square',330*2**(n/12),330*2**(n/12),.12,.15,{at:i*.06})),blip:()=>tn('square',660,660,.05,.13),ok:()=>{tn('square',660,660,.06,.15);tn('square',990,990,.12,.15,{at:.06})},no:()=>tn('square',160,120,.14,.18),
 pop:()=>tn('sine',300,900,.07,.4),shot:()=>{tn('square',420,110,.12,.3);ns(1200,300,.1,.4)},glass:()=>{ns(6000,3000,.25,.35);for(let i=0;i<5;i++)tn('sine',rnd(2200,5200),rnd(1800,3800),.2,.09,{at:i*.03})},
 horn:()=>{for(const a of[0,.22])tn('square',392,390,.17,.2,{at:a}),tn('square',494,492,.17,.16,{at:a})},boing:()=>tn('sine',190,680,.28,.45,{mid:900,vib:[24,70]}),go:()=>{tn('square',880,880,.07,.14);tn('square',1175,1175,.1,.14,{at:.09})}
};
function sfx(n,...a){if(!AU.ctx||AU.mute||AU.ctx.state!=='running')return;const t=AU.ctx.currentTime;if(t-(AU.last[n]||-1)<.035)return;AU.last[n]=t;try{SFX[n](...a)}catch(e){console.warn(n,e.message)}}
