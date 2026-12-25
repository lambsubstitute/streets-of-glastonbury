// The brawler itself: heroes, foes, waves, items. Runs at a fixed 60 ticks a second.
'use strict';
const ZMIN=182,ZMAX=262,GRAV=.3;
const DIFFS=[{name:'KITTEN',lives:9,dmg:.55,hp:.85,tok:1,cd:1.5,note:'NINE LIVES. THE FULL SET.'},{name:'TOMCAT',lives:5,dmg:.9,hp:1,tok:2,cd:1,note:'FIVE LIVES. A FAIR FIGHT.'},{name:'FERAL',lives:3,dmg:1.35,hp:1.2,tok:3,cd:.6,note:'THREE LIVES. NO TREATS. NO MERCY.'}];
const FOES={
 rat:{hw:10,ht:42,r:9,v:[{n:'NIBBLES',hp:32,sp:.8,pts:100},{n:'WHIFFY',hp:42,sp:1.05,pts:150},{n:'PATCHOULI',hp:36,sp:.85,pts:200},{n:'THE HEAVY MOB',hp:56,sp:1.15,pts:300}]},
 dog:{hw:22,ht:36,r:18,v:[{n:'LURCH (ON A STRING)',hp:38,sp:1,pts:250},{n:'MUDDY PAWS (ON A STRING)',hp:50,sp:1.2,pts:300}]},
 gull:{hw:13,ht:18,r:9,v:[{n:'STEVEN THE SEAGULL',hp:20,sp:1.2,pts:200},{n:'STEVEN\'S BROTHER',hp:28,sp:1.5,pts:250}]},
 hog:{hw:14,ht:24,r:11,v:[{n:'PRICKLES',hp:34,sp:.6,pts:200},{n:'SPICY PRICKLES',hp:46,sp:.75,pts:250}]},
 badger:{hw:18,ht:64,r:16,v:[{n:'BROCK',hp:95,sp:.6,pts:500},{n:'BIG BILL',hp:115,sp:.7,pts:600},{n:'THE ABBOT OF BROCKLEBURY',hp:480,sp:.8,pts:5000,boss:1}]},
 hoover:{hw:28,ht:70,r:24,v:[{n:'SIR SUCKSALOT',hp:440,sp:.8,pts:4000,boss:1}]},
 bunny:{hw:9,ht:22,r:7,v:[{n:'DUST BUNNY',hp:4,sp:1,pts:50}]},
 rex:{hw:20,ht:72,r:18,v:[{n:'MR REX',hp:600,sp:.9,pts:10000,boss:1}]}
};
// waves: x = where the camera stops; each inner list is a group [kind, variant, side(+1 right, -1 left)]
const R=1,Lf=-1;
const STAGES=[
 {name:'THE HIGH STREET',sub:'TEATIME',music:'stage1',boss:'boss',waves:[
  {x:150,g:[[['rat',0,R],['rat',0,R]],[['rat',0,Lf]]]},
  {x:520,g:[[['rat',0,R],['rat',1,R],['rat',0,Lf]],[['gull',0,R]]]},
  {x:900,g:[[['dog',0,R],['rat',0,R]],[['rat',2,R],['rat',1,Lf]]]},
  {x:1290,g:[[['rat',1,R],['rat',2,R],['gull',0,Lf]],[['dog',0,Lf],['rat',0,R]]]},
  {x:1600,g:[[['rat',1,R],['rat',1,Lf],['dog',0,R]],[['rat',2,R],['gull',0,R]]]},
  {x:1810,boss:1,g:[[['hoover',0,R]]]}],
  props:[[230,190,'bin','fish'],[330,256,'cuke'],[430,184,'pot','bell'],[470,188,'bin','yarn'],[640,186,'pot','bell'],[760,250,'box'],[820,190,'crate','kipper'],[980,186,'bin','tuna'],[1040,240,'cuke'],[1180,188,'pot','bell'],[1230,186,'crate','crystal'],[1340,186,'bin','fish'],[1370,258,'cuke'],[1500,190,'crate','catnip'],[1640,186,'bin','kipper'],[1730,250,'box'],[1770,186,'pot','tuna'],[1900,186,'crate','fish'],[2200,186,'bin','fish'],[2240,256,'cuke']]},
 {name:'THE ABBEY RUINS',sub:'PAST BEDTIME',music:'stage2',boss:'boss',waves:[
  {x:170,g:[[['rat',2,R],['hog',0,R]],[['rat',1,Lf],['rat',2,R]]]},
  {x:520,g:[[['hog',0,R],['hog',0,Lf]],[['dog',1,R],['rat',1,Lf]]]},
  {x:940,g:[[['badger',0,R],['rat',1,Lf]],[['rat',2,R],['rat',2,Lf]]]},
  {x:1300,g:[[['gull',1,R],['gull',0,Lf],['hog',0,R]],[['dog',1,Lf],['rat',1,R]]]},
  {x:1590,g:[[['badger',0,R],['hog',1,Lf]],[['badger',1,R],['rat',2,Lf]]]},
  {x:1815,boss:1,g:[[['badger',2,R]]]}],
  props:[[180,190,'gnome','bell'],[330,186,'crate','fish'],[400,252,'cuke'],[560,240,'cuke'],[620,190,'pot','crystal'],[700,186,'bin','tuna'],[860,190,'crate','kipper'],[930,254,'box'],[1080,250,'cuke'],[1130,190,'gnome','catnip'],[1220,188,'bin','fish'],[1400,186,'crate','yarn'],[1520,186,'gnome','bell'],[1560,250,'cuke'],[1700,188,'bin','tuna'],[1760,250,'box'],[1890,186,'crate','kipper'],[2210,188,'crate','fish'],[2100,186,'gnome','milk']]},
 {name:'THE TOR',sub:'THREE IN THE MORNING',music:'stage3',boss:'finalboss',waves:[
  {x:140,g:[[['hog',1,R],['rat',2,R],['rat',1,Lf]],[['gull',1,R],['gull',1,Lf]]]},
  {x:480,g:[[['dog',1,R],['dog',0,Lf]],[['badger',1,R],['rat',1,Lf]]]},
  {x:850,g:[[['rat',3,R],['rat',3,Lf],['hog',1,R]],[['rat',2,R],['rat',2,Lf],['gull',1,R]]]},
  {x:1230,g:[[['badger',1,R],['dog',1,Lf]],[['badger',0,Lf],['hog',1,R]]]},
  {x:1640,g:[[['rat',3,R],['rat',3,R],['rat',3,Lf]],[['badger',1,R],['dog',1,Lf],['gull',1,R]]]},
  {x:2015,boss:1,g:[[['rex',0,R]]]}],
  props:[[200,190,'gnome','fish'],[280,250,'cuke'],[500,190,'pot','crystal'],[590,188,'gnome','tuna'],[680,252,'cuke'],[790,240,'box'],[900,190,'crate','kipper'],[1000,188,'crate','bell'],[1100,256,'cuke'],[1190,190,'crate','fish'],[1300,186,'gnome','catnip'],[1420,190,'crate','yarn'],[1500,248,'cuke'],[1600,188,'crate','tuna'],[1700,246,'box'],[1850,190,'gnome','collar'],[1940,188,'crate','fish'],[2060,188,'crate','kipper'],[2420,188,'crate','tuna'],[2440,256,'cuke']]}
];
let Gm=null;
const FIN={x:0,y:0};
function newGame(sel,diff,stage=0){Gm={diff:DIFFS[diff],di:diff,players:[],stageI:stage,t:0,continues:0};sel.forEach((s,i)=>Gm.players.push(newPlayer(s.cat,s.dev,i)));loadStage(stage)}
function newPlayer(cat,dev,i){const C=CATS[cat];return{isP:1,cat,C,dev,i,hp:C.hp,lives:Gm.diff.lives,score:0,x:60,y:0,z:210+i*22,vx:0,vy:0,face:1,st:'idle',t:0,inv:0,combo:0,comboT:0,rage:0,calls:1,wep:null,hw:cat==='mews'?17:21,ht:40,ko:0,kos:0,bells:0,tapD:0,tapT:99,flash:0,food:0,next:3000*10}}
function loadStage(i){const S=STAGES[i];Gm.stageI=i;Gm.S=S;for(const k of [0,1,2])if(k!==i)delete loadStage.c[k];Gm.W=loadStage.c[i]||(loadStage.c[i]=BUILD[i]());Object.assign(Gm,{cam:0,lock:null,wave:0,grp:0,foes:[],items:[],shots:[],fx:[],props:[],hs:0,shake:0,go:0,float:null,won:0,laser:null,last:null,boss:null,banner:0,allOut:0,st:0,pend:{},slow:0});
 S.props.forEach(([x,z,k,c])=>Gm.props.push({x,z,y:0,k,c,hp:1,wob:0,use:0}));
 Gm.players.forEach((p,n)=>{if(p.lives>0||p.st==='gone'){if(p.lives<=0)return}Object.assign(p,{x:-30-n*24,y:0,z:206+n*22,st:'walkin',t:0,face:1,hp:p.C.hp,calls:Math.max(1,p.calls),wep:null,grab:null,rage:0,inv:0,run:0})})}
loadStage.c={};
const alive=()=>Gm.players.filter(p=>p.lives>0&&p.st!=='gone');
const boxed=p=>['fly','down','rise','dead','gone','respawn'].includes(p.st);
// ---- effects
const fx=(k,x,y,z,o={})=>{Gm.fx.push({k,x,y,z,t:0,life:20,...o});if(Gm.fx.length>260)Gm.fx.shift()};
function puff(x,y,z,n=8,c=['#fff6e6','#d8cbd8','#a898b0']){for(let i=0;i<n;i++)fx('puff',x+rnd(-8,8),y+rnd(0,12),z,{vx:rnd(-1.2,1.2),vy:rnd(.2,1.4),r:rnd(3,7),c:pick(c),life:rnd(16,30)})}
function bits(x,y,z,n,cs){for(let i=0;i<n;i++)fx('bit',x,y,z,{vx:rnd(-2.6,2.6),vy:rnd(1,4.4),c:pick(cs),s:rnd()<.4?3:2,life:rnd(24,44)})}
const WORDS=['SWAT!','THWAP!','BOP!','FLUMP!','MROW!','PAF!'];
function spark(x,y,z,big){fx('spark',x,y,z,{life:big?13:9,r:big?17:11});if(big&&rnd()<.55)fx('word',x,y+14,z,{s:pick(WORDS),life:34,c:pick(['#ffe14a','#ff9a4a','#fff'])})}
function shake(n){Gm.shake=Math.max(Gm.shake,n)}
// ---- items & scenery that can be smacked
const ITEMS={fish:{n:'FISH',heal:35},tuna:{n:'TIN OF TUNA',heal:999},bell:{n:'GOLD BELL'},catnip:{n:'CATNIP'},milk:{n:'GOLD TOP'},collar:{n:'SPARE LIFE'},kipper:{n:'KIPPER',wep:1,uses:8},yarn:{n:'YARN BALL',wep:1,uses:1,thr:1},crystal:{n:'HEALING CRYSTAL',wep:1,uses:1,thr:1}};
function drop(k,x,z,y=10){Gm.items.push({k,x,z,y,vy:3,vx:rnd(-.6,.6),t:0})}
function smash(o,dir){o.dead=1;const C={bin:['#3c6e4a','#5a9050','#2a2833','#cfc6bc'],pot:['#c96a4a','#8a4426','#3f7a45','#f28ab0'],crate:['#a8743c','#d9a458','#6b4a26'],gnome:['#d6443a','#3a6aa0','#f2c39a','#fff']}[o.k]||['#fff'];bits(o.x,16,o.z,16,C);puff(o.x,4,o.z,5);sfx('smash');shake(2);if(o.c)drop(o.c,o.x,o.z)}
// ---- shared physics for knocked-about creatures
function launch(e,vx,vy){e.st='fly';e.t=0;e.vx=vx;e.vy=vy;e.y=Math.max(e.y,1);e.bnc=0}
function hitFoe(e,d,dir,o={}){ // o: kd, vx, vy, by, hs
 const F=e.F,p=o.by;if(p&&p.rage>0)d*=1.6;if(e.ko||e.st==='down'||e.st==='dead'||(e.st==='rise'&&!o.force)||e.st==='intro')return false;
 if(e.kind==='hog'&&e.st==='act'&&!o.kd&&p&&!o.wep){sfx('ding');spark(e.x,14,e.z);if(p.inv<=0){p.hp=Math.max(1,p.hp-2);p.flash=6}fx('word',e.x,34,e.z,{s:'OW!',life:26,c:'#fff'});return true}
 e.hp-=d;e.flash=6;e.stun=(e.stun||0)+1;Gm.last={e,t:150};Gm.hs=Math.max(Gm.hs,o.kd?6:3);if(p){p.score+=Math.round(d)*2;e.lastBy=p}
 const hy=e.y+Math.min(e.ht*.6,34);spark(e.x-dir*e.hw*.5,hy,e.z+1,o.kd);sfx(o.kd?'big':'hit');
 if(e.V.boss){e.poise=(e.poise||0)+d*(o.kd?1.3:1);if(e.hp<=0){bossDown(e,dir);return true}
  if(e.poise>78&&!e.armor){e.poise=0;relax(e);launch(e,dir*2.6,3.2);cry(e)}else if(!['wind','act'].includes(e.st)&&!e.armor&&e.poise%26<d){e.st='hurt';e.t=0;e.vx=dir*.8}return true}
 cry(e);if(e.hp<=0){e.ko=1;Gm.hs=Math.max(Gm.hs,5);if(p){p.score+=e.V.pts;p.kos++}relax(e);launch(e,dir*(o.vx||3.4),o.vy||3.8);return true}
 const heavy=e.kind==='badger'&&e.st==='act'&&!o.kd;if(heavy)return true;
 relax(e);if(o.kd||e.y>4)launch(e,dir*(o.vx||3),o.vy||3.6);else{e.st='hurt';e.t=0;e.vx=dir*1.1}return true}
function cry(e){sfx({rat:'squeak',dog:'yelp',gull:'squawk',hog:'squeak',badger:'growl',hoover:'ding',rex:'bark',bunny:'pop'}[e.kind])}
function relax(e){if(e.held){e.held.grab=null;if(e.held.st==='grab'||e.held.st==='bunny'){e.held.st='idle';e.held.t=0}e.held=null}e.atk=null}
function bossDown(e,dir){e.ko=1;e.hp=0;launch(e,dir*2.4,4.6);Gm.hs=26;shake(9);sfx('roar');sfx('big');for(const o of Gm.foes)if(o!==e&&!o.ko&&o.st!=='dead'){o.hp=0;o.ko=1;launch(o,sgn(o.x-e.x)*3,4)}Gm.shots=Gm.shots.filter(s=>s.team!=='foe');Gm.laser=null;if(e.lastBy)e.lastBy.score+=e.V.pts;Gm.slow=70}
function hurtP(p,d,dir,o={}){if(p.inv>0||boxed(p)||Gm.won||p.st==='walkin')return false;d=Math.max(1,Math.round(d*Gm.diff.dmg));p.hp-=d;p.flash=6;if(p.sitBox){p.sitBox.used=null;p.sitBox=null}if(p.grab){const e=p.grab;relax(e);e.st='idle';e.t=0;e.cd=30}
 Gm.hs=Math.max(Gm.hs,o.kd?6:3);spark(p.x-dir*8,p.y+26,p.z+1,o.kd);sfx(o.kd?'big':'hit');p.run=0;p.combo=0;
 if(p.hp<=0){p.hp=0;sfx('yowl',p.cat);launch(p,dir*3.2,4.4);dropWep(p);return true}
 if(o.kd||p.y>2){sfx('yowl',p.cat);launch(p,dir*(o.vx||3),o.vy||3.6);if(rnd()<.6)dropWep(p)}else{p.st='hurt';p.t=0;p.vx=dir*1;if(rnd()<.5)sfx('chirp',p.cat)}return true}
function dropWep(p){if(p.wep&&p.wep.k==='kipper'&&p.wep.uses>1){drop('kipper',p.x,p.z,20);Gm.items[Gm.items.length-1].uses=p.wep.uses}p.wep=null}
// does an attack box [a,b] in front of `s` touch `o`?
function touches(s,o,a,b,y0,y1,dz=11){if(Math.abs(s.z-o.z)>dz)return false;const l=s.face>0?s.x+a:s.x-b,r=s.face>0?s.x+b:s.x-a;return o.x+o.hw>=l&&o.x-o.hw<=r&&o.y<=s.y+y1&&o.y+o.ht>=s.y+y0}
const REACH={mo:46,mews:38,joe:45};
const HIT={atk1:[4,11,6,0,7,{}],atk2:[4,11,6,0,8,{}],atk3:[6,14,4,2,11,{}],atk4:[8,18,-4,8,17,{kd:1,vx:3.8,vy:3.8}],swing:[5,13,0,14,15,{wep:1}],dash:[0,99,0,-4,15,{kd:1}],pounce:[0,99,-6,-4,12,{kd:1}]};
function swat(p,name,back){const h=HIT[name],n=REACH[p.cat]+h[3];let any=false;const a=back?-n:h[2],b=back?6:n;
 for(const e of Gm.foes){if(p.done.has(e)||e===p.grab||!touches(p,e,a,b,name==='pounce'?-14:0,name==='pounce'?34:44))continue;p.done.add(e);const o={...h[5],by:p};if(name==='swing'&&p.wep&&p.wep.uses%4===1)o.kd=1;if(back)o.kd=1;if(hitFoe(e,h[4]*p.C.pow,back?-p.face:p.face,o)){any=true;if(name==='swing'&&p.wep){if(--p.wep.uses<=0){p.wep=null;bits(p.x+p.face*36,26,p.z,8,['#b8c4d4','#6d7a90','#fff']);sfx('smash')}}}}
 for(const o of Gm.props){if(o.dead||p.done.has(o)||o.k==='box')continue;const q={x:o.x,y:0,z:o.z,hw:9,ht:24};if(touches(p,q,a,b,0,44,13)){p.done.add(o);any=true;if(o.k==='cuke'){o.dead=1;sfx('pop');Gm.shots.push({k:'cuke',x:o.x,y:12,z:o.z,vx:p.face*5.4,vy:2,vz:0,d:14,team:'cat',by:p,life:90,hit:new Set})}else smash(o,p.face)}}
 if(any)p.linked=1}
// ---- heroes
function stepPlayer(p){const D=IN.dev[p.dev]||IDLE_DEV,h=D.h,pr=D.p,C=p.C;p.t++;if(p.flash)p.flash--;if(p.inv>0)p.inv--;if(p.comboT>0)p.comboT--;else p.combo=0;p.tapT++;
 if(p.rage>0){p.rage--;if(p.rage%5===0)fx('puff',p.x+rnd(-20,20),p.y+rnd(4,36),p.z-1,{vx:0,vy:.7,r:2.5,c:pick(['#7ad06a','#c0f090']),life:18})}
 if(p.score>=p.next){p.next+=50000;p.lives++;sfx('power');fx('word',p.x,p.y+60,p.z,{s:'EXTRA LIFE!',life:70,c:'#ffe14a'})}
 let mx=D.x,mz=D.y;const L=Gm.laser;
 if(L&&L.t>20&&!boxed(p)&&['idle','walk'].includes(p.st)&&L.tgt===p){const dx=L.x-p.x,dz=L.z-p.z;if(Math.abs(dx)>6||Math.abs(dz)>4){mx=clamp(mx*.55+Math.sign(dx)*.7,-1,1);mz=clamp(mz*.55+Math.sign(dz)*.7,-1,1)}if(L.t%40===0)sfx('chirp',p.cat)}
 const sp=C.spd*(p.rage>0?1.25:1),go=(k)=>{p.st=k;p.t=0},free=()=>go('idle');
 const lim=()=>{const m=Gm.cam+20;p.x=clamp(p.x,m,Gm.cam+W-20);p.z=clamp(p.z,ZMIN,ZMAX)};
 const attack=()=>{p.done=new Set;p.linked=0;p.buf=0;sfx('swipe');
  if(h.jmp&&!p.wep){go('back');return}
  if(p.wep){sfx('swing');go('swing');p.threw=0;return}
  p.combo=p.comboT>0?p.combo+1:1;if(p.combo>4)p.combo=1;go('atk'+p.combo)};
 const leap=()=>{p.vy=C.jump;p.vx=mx*sp*(p.run?1.9:1.15);p.y=.1;go('air');p.run=0;p.st='air';sfx('jump')};
 const special=()=>{if(p.hp<=10){sfx('no');return}p.hp-=8;p.inv=60;p.done=new Set;sfx('meow',p.cat);fx('word',p.x,p.y+58,p.z,{s:C.special+'!',life:46,c:C.col});if(p.cat==='mo'){p.vy=6.4;p.y=.1;p.vx=(mx||0)*1.6;go('flop')}else go(p.cat==='mews'?'spin':'zoom')};
 const callFloat=()=>{if(p.calls>0&&!Gm.float){p.calls--;Gm.float={x:Gm.cam-150,t:0,by:p};sfx('horn');sfx('yowl',p.cat);for(const q of Gm.players)q.inv=Math.max(q.inv,170)}else sfx('no')};
 switch(p.st){
 case'walkin':p.x+=C.spd*1.1;if(p.x>50+p.i*-10+20){free()}break;
 case'idle':case'walk':{
  p.moving=!!(mx||mz);
  if(pr.l||pr.r){const d=pr.r?1:-1;if(p.tapD===d&&p.tapT<16){p.run=d;sfx('jump')}p.tapD=d;p.tapT=0}
  if(p.run&&(mx!==p.run))p.run=0;
  if(mx)p.face=sgn(mx);p.vx=mx*sp*(p.run?1.95:1);p.x+=p.vx;p.z+=mz*sp*.62;lim();const ns=p.moving?'walk':'idle';if(ns!==p.st)go(ns);
  // in the box
  if(p.st==='idle'&&p.t>24){const b=Gm.props.find(o=>o.k==='box'&&!o.dead&&!o.used&&Math.abs(o.x-p.x)<16&&Math.abs(o.z-p.z)<10);if(b){go('sit');p.sitBox=b;b.used=p;p.x=b.x-6;p.z=b.z;sfx('chirp',p.cat);break}}
  if(pr.call)callFloat();
  else if(pr.spc)special();
  else if(pr.atk){const it=Gm.items.find(i=>i.y<=0&&Math.abs(i.x-p.x)<30&&Math.abs(i.z-p.z)<12&&ITEMS[i.k].wep);if(it&&!p.wep){p.wep={k:it.k,uses:it.uses||ITEMS[it.k].uses};it.dead=1;sfx('ok');break}
   if(p.run){p.done=new Set;p.vy=2.6;p.vx=p.face*sp*2.5;p.y=.1;p.run=0;go('dash');sfx('chirp',p.cat)}else attack()}
  else if(pr.jmp){if(h.atk)attack();else leap()}
  else if(p.moving&&!p.wep){for(const e of Gm.foes)if(['idle','walk','hurt'].includes(e.st)&&!e.V.boss&&!e.held&&e.kind!=='gull'&&e.kind!=='bunny'&&e.y<=0&&Math.abs(e.z-p.z)<6&&(e.x-p.x)*p.face>6&&(e.x-p.x)*p.face<REACH[p.cat]-6&&mx===p.face){p.grab=e;e.held=p;e.st='held';e.t=0;e.atk=null;p.gk=0;go('grab');sfx('chirp',p.cat);break}}
  break}
 case'atk1':case'atk2':case'atk3':case'atk4':case'back':case'swing':{const n=animLen(CAT_ANIMS[p.st]),k=p.st==='back'?'atk4':p.st,w=HIT[k];if(pr.jmp&&p.t<=6&&p.st!=='back'&&!p.wep){p.done=new Set;p.linked=0;p.buf=0;go('back');break}if(pr.atk)p.buf=1;
  if(p.st==='swing'&&p.wep&&ITEMS[p.wep.k].thr){if(p.t===8){Gm.shots.push({k:p.wep.k,x:p.x+p.face*30,y:28,z:p.z,vx:p.face*6,vy:1.2,vz:0,d:22*C.pow,kd:1,team:'cat',by:p,life:100,hit:new Set});p.wep=null;sfx('swing')}}
  else if(p.t>=(p.st==='back'?3:w[0])&&p.t<=(p.st==='back'?13:w[1]))swat(p,k,p.st==='back');
  if(k!=='atk4'&&p.t<9&&k!=='swing')p.x+=p.face*.5;lim();
  if(p.t>=n-(p.buf&&p.st!=='atk4'&&p.st!=='back'?5:0)){const l=p.linked,c=p.combo;p.comboT=l?16:0;if(!l)p.combo=0;const b=p.buf;free();if(b&&p.combo<4){if(mx)p.face=sgn(mx);if(!l){p.combo=c===1?1:0;p.comboT=p.combo?2:0}attack()}if(c>=4)p.combo=0}break}
 case'air':case'pounce':case'dash':p.x+=p.vx;p.z+=mz*.7;p.vy-=GRAV*(p.st==='dash'?.8:1);p.y+=p.vy;if(p.st==='air'){p.vx=clamp(p.vx+mx*.06,-4,4);if(pr.atk&&p.t<=5&&!p.wep){p.y=0;p.vy=0;p.done=new Set;p.linked=0;p.buf=0;go('back');break}if(pr.atk){go('pounce');p.done=new Set;sfx('swipe');if(mx)p.face=sgn(mx)}else if(pr.spc){if(p.hp>10&&p.cat!=='mo')p.y=0;special();if(p.st!=='air')break}}else swat(p,p.st);lim();
  if(p.y<=0){p.y=0;p.vy=0;sfx('land');puff(p.x,0,p.z,3);free()}break;
 case'grab':{const e=p.grab;if(!e||e.st!=='held'){free();p.grab=null;break}e.x=p.x+p.face*(REACH[p.cat]-4);e.z=p.z-.5;e.face=-p.face;
  if(pr.jmp||(pr.atk&&mx===-p.face)){go('toss')}else if(pr.atk){go('bunny');p.gk++}else if(pr.spc){relax(e);e.st='idle';special()}else if(p.t>100){relax(e);e.st='idle';e.t=0;e.cd=10;free()}break}
 case'bunny':{const e=p.grab;if(!e){free();break}e.x=p.x+p.face*(REACH[p.cat]-4);if(p.t===5){const last=p.gk>=3;const q=e.st;sfx('swipe');if(last||e.hp<=8*C.pow){p.grab=null;e.held=null;e.st='hurt';hitFoe(e,14*C.pow,p.face,{kd:1,by:p})}else{e.held=null;hitFoe(e,8*C.pow,p.face,{by:p});if(!e.ko&&e.st!=='fly'){e.st='held';e.held=p}else p.grab=null}}if(p.t>=11){if(p.grab)go('grab');else free()}break}
 case'toss':{const e=p.grab;if(e&&p.t<7){e.x=p.x+p.face*lerp(REACH[p.cat]-4,10,p.t/7);e.y=p.t*5}if(p.t===7&&e){e.held=null;p.grab=null;launch(e,-p.face*4.6,3.6);e.y=34;e.thrown=p;e.tset=new Set;sfx('swing');cry(e)}if(p.t>=18){p.face=-p.face;free()}break}
 case'flop':p.x+=p.vx;p.vy-=GRAV*(p.vy<0?1.7:1);p.y+=p.vy;lim();if(p.y<=0&&p.t>3){p.y=0;shake(7);sfx('thud');sfx('big');fx('ring',p.x,0,p.z,{life:18});puff(p.x-30,0,p.z,7);puff(p.x+30,0,p.z,7);for(const e of Gm.foes)if(Math.abs(e.x-p.x)<86+e.hw&&Math.abs(e.z-p.z)<34&&e.y<40)hitFoe(e,24,sgn(e.x-p.x),{kd:1,by:p,vy:4.4});for(const o of Gm.props)if(!o.dead&&o.k!=='box'&&Math.abs(o.x-p.x)<70&&Math.abs(o.z-p.z)<30)smash(o,1);p.inv=30;go('rise')}break;
 case'spin':p.x+=mx*1.7;p.z+=mz*1.1;lim();if(p.t%4===0){sfx('swipe');fx('wind',p.x,rnd(4,36),p.z+1,{life:9,f:pick([1,-1])})}if(p.t%11===1)p.done=new Set;for(const e of Gm.foes)if(!p.done.has(e)&&Math.abs(e.x-p.x)<50+e.hw&&Math.abs(e.z-p.z)<18&&e.y<44){p.done.add(e);hitFoe(e,9,sgn(e.x-p.x),{by:p,kd:p.t>33,vy:4.2})}if(p.t>46){p.inv=20;free()}break;
 case'zoom':if(p.t===1)p.zv=p.face;p.x+=p.zv*7;p.z+=mz*1.6;if(p.x<Gm.cam+22||p.x>Gm.cam+W-22){p.zv*=-1;p.done=new Set}p.face=p.zv;lim();if(p.t%2===0)fx('ghost',p.x,p.y,p.z-.2,{fr:catFrame(p.cat,'run',(p.t>>2)%5),face:p.face,life:12,c:'#9ad0ff'});for(const e of Gm.foes)if(!p.done.has(e)&&Math.abs(e.x-p.x)<26+e.hw&&Math.abs(e.z-p.z)<16&&e.y<44){p.done.add(e);hitFoe(e,15,p.face,{by:p,kd:1})}if(p.t>50){p.inv=20;free()}break;
 case'sit':{const b=p.sitBox;if(!b){free();break}if(mx||mz||pr.atk||pr.jmp||pr.spc){b.used=null;p.sitBox=null;free();break}if(p.t%9===0&&p.hp<C.hp){p.hp++;b.use++;if(b.use%4===0)fx('word',p.x+rnd(-12,12),52,p.z+1,{s:'♥',life:30,c:'#ff8aa8'})}if(p.t%70===30&&p.hp<C.hp)sfx('chirp',p.cat);if(b.use>=35){b.dead=1;p.sitBox=null;bits(p.x,14,p.z,10,['#c39a62','#e0bd86','#8f6a3c']);sfx('smash');free()}break}
 case'scared':p.x+=p.vx;p.vy-=GRAV;p.y+=p.vy;lim();if(p.y<=0){p.y=0;sfx('land');free()}break;
 case'hurt':p.x+=p.vx;p.vx*=.86;lim();if(p.t>=16)free();break;
 case'fly':p.x+=p.vx;p.vy-=GRAV;p.y+=p.vy;lim();if(p.y<=0){p.y=0;sfx('thud');puff(p.x,0,p.z,5);if(!p.bnc&&p.vy<-2){p.bnc=1;p.vy=1.9;p.y=.1;p.vx*=.5}else go('down')}break;
 case'down':if(p.hp<=0){if(p.t===40)puff(p.x,6,p.z,14);if(p.t>70){p.lives--;if(p.lives>0){Object.assign(p,{st:'respawn',t:0,hp:C.hp,calls:Math.max(1,p.calls),y:190,vy:0,x:clamp(p.x,Gm.cam+60,Gm.cam+W-60)})}else{p.st='gone';p.wep=null}}}else if(p.t>30)go('rise');break;
 case'rise':if(p.t>=16){p.inv=Math.max(p.inv,50);free()}break;
 case'respawn':p.vy-=GRAV;p.y+=p.vy;if(p.y<=0){p.y=0;shake(5);sfx('thud');sfx('meow',p.cat);fx('ring',p.x,0,p.z,{life:18});puff(p.x,0,p.z,10);for(const e of Gm.foes)if(Math.abs(e.x-p.x)<90)hitFoe(e,4,sgn(e.x-p.x),{kd:1});p.inv=150;free()}break;
 case'win':break;
 }
 // cucumbers: every cat's nemesis
 if(p.y<=0&&['idle','walk','atk1','atk2','atk3'].includes(p.st)&&p.inv<=0)for(const o of Gm.props)if(o.k==='cuke'&&!o.dead&&Math.abs(o.x-p.x)<26&&Math.abs(o.z-p.z)<9&&!(p.st[0]==='a')){o.dead=1;go('scared');p.vy=6.6;p.vx=-sgn(o.x-p.x||p.face)*1.7;p.y=.1;p.run=0;p.inv=70;p.hp=Math.max(1,p.hp-3);sfx('yowl',p.cat);sfx('boing');dropWep(p);fx('word',p.x,62,p.z,{s:'CUCUMBER!!',life:60,c:'#8fdc6a'});Gm.shots.push({k:'cuke',x:o.x,y:4,z:o.z,vx:sgn(o.x-p.x||p.face)*1.4,vy:4,vz:0,d:0,team:'none',life:60,hit:new Set});break}
 // pick-ups
 if(p.y<24&&!boxed(p))for(const i of Gm.items){const I=ITEMS[i.k];if(I.wep||i.dead||i.y>6||i.t<14||Math.abs(i.x-p.x)>24||Math.abs(i.z-p.z)>11)continue;i.dead=1;let s=I.n;if(I.heal){p.hp=Math.min(C.hp,p.hp+I.heal);sfx('eat');p.score+=200;s='YUM!'}else if(i.k==='bell'){p.score+=1000;p.bells++;sfx('bell');s='+1000'}else if(i.k==='catnip'){p.rage=720;sfx('power');sfx('meow',p.cat);s='CATNIP RAGE!'}else if(i.k==='milk'){p.calls++;sfx('power');s='+1 MILK FLOAT'}else{p.lives++;sfx('power');s='+1 LIFE'}fx('word',p.x,p.y+56,p.z,{s,life:50,c:'#fff6b0'})}
}
// ---- foes
function spawn(k,v,side,o={}){const F=FOES[k],V=F.v[v],n=Gm.players.filter(p=>p.lives>0).length,hp=V.hp*Gm.diff.hp*(1+(n-1)*.4);const e={kind:k,vi:v,F,V,hw:F.hw,ht:F.ht,hp,max:hp,x:side>0?Gm.cam+W+30+rnd(40):Gm.cam-30-rnd(40),y:0,z:rnd(ZMIN+6,ZMAX-4),face:-side,vx:0,vy:0,st:'walk',t:0,cd:rnd(20,70),an:rnd(60)|0,flash:0,seed:rnd(100),slot:rnd()<.5?1:-1,atk:null,...o};if(k==='gull'){e.y=56;e.hov=rnd(50,62)}if(V.boss){Gm.boss=e;e.st='intro';e.z=220;e.cd=90;Gm.banner=170;music(Gm.S.boss);sfx(k==='hoover'?'rev':'roar')}Gm.foes.push(e);return e}
const say=(e,s,c='#fff')=>fx('word',e.x,e.y+e.ht+16,e.z,{s,life:50,c});
function act(e,atk){e.atk=atk;e.st='wind';e.t=0;e.done=new Set}
const A={ // name:{wind, act, hit window, box, dmg}
 punch:{w:24,a:14,h:[2,9],b:[4,30],d:8},fast:{w:17,a:13,h:[2,9],b:[4,30],d:7},throwC:{w:34,a:12,an:'throwW',an2:'hit'},charge:{w:38,a:52,h:[0,52],b:[-6,26],d:12,kd:1},
 swoop:{w:22,a:60},roll:{w:34,a:96,h:[0,96],b:[-13,13],d:9,kd:1},slam:{w:30,a:18,h:[2,10],b:[0,38],d:17,kd:1},rush:{w:34,a:44,h:[0,44],b:[0,32],d:14,kd:1,an:'wind2',an2:'charge'},
 staff:{w:28,a:18,h:[2,10],b:[0,58],d:17,kd:1},masonry:{w:26,a:120,an:'cast',an2:'cast'},summon:{w:24,a:36,an:'cast',an2:'cast'},
 ram:{w:46,a:90,h:[0,90],b:[-20,34],d:16,kd:1},suck:{w:26,a:140,an2:'suck'},puke:{w:20,a:50,an:'puke',an2:'puke'},nip:{w:16,a:14,h:[2,10],b:[6,36],d:12,kd:1},
 combo:{w:22,a:16,h:[2,10],b:[0,34],d:13},barrage:{w:36,a:120,an:'aim',an2:'shoot'},laser:{w:24,a:170,an:'laser',an2:'laser'},bun:{w:14,a:20,h:[0,20],b:[-6,8],d:5}
};
function nearestP(e){let b=null,d=1e9;for(const p of Gm.players){if(p.lives<=0||['down','gone','respawn','fly','walkin'].includes(p.st))continue;const q=Math.abs(p.x-e.x)+Math.abs(p.z-e.z)*2+(p.inv>60?200:0);if(q<d){d=q;b=p}}return b}
const busy=()=>Gm.foes.filter(e=>!e.V.boss&&e.kind!=='bunny'&&(e.st==='wind'||e.st==='act')).length;
function stepFoe(e){e.t++;e.an++;if(e.flash)e.flash--;if(e.cd>0)e.cd--;const K=e.kind,V=e.V,D=Gm.diff,fl=K==='gull';if(e.poise>0&&e.an%3===0)e.poise-=.6;
 const idle=(cd)=>{e.st='idle';e.t=0;e.atk=null;e.armor=0;e.cd=cd*D.cd};
 switch(e.st){
 case'held':return;
 case'intro':e.x+=e.face*1.5;if(Math.abs(e.x-(Gm.cam+W/2))<W/2-90){idle(40);if(K==='rex')say(e,'BAD KITTIES.','#ffe14a')}return;
 case'hurt':e.x+=e.vx;e.vx*=.85;if(fl&&e.y>0)e.y=Math.max(0,e.y-.6);if(e.t>=(K==='hoover'?16:23)){idle(rnd(14,40));if(e.stun>3&&!V.boss){e.stun=0;e.cd=0}}return;
 case'stun':if(e.t>90)idle(20);return;
 case'fly':e.x+=e.vx;e.vy-=GRAV;e.y+=e.vy;if(e.thrown)for(const o of Gm.foes)if(o!==e&&!e.tset.has(o)&&Math.abs(o.x-e.x)<24&&Math.abs(o.z-e.z)<16&&o.y<40&&o.st!=='held'){e.tset.add(o);hitFoe(o,14,sgn(e.vx),{kd:1,by:e.thrown})}
  if(!V.boss||1){const a=Gm.cam-20,b=Gm.cam+W+20;if(e.x<a||e.x>b){e.x=clamp(e.x,a,b);e.vx*=-.4}}
  if(e.y<=0){e.y=0;sfx('thud');puff(e.x,0,e.z,5);if(V.boss)shake(5);if(e.thrown){const p=e.thrown;e.thrown=null;e.hp-=14*p.C.pow;p.score+=30;Gm.last={e,t:150};if(e.hp<=0&&!e.ko){e.ko=1;p.score+=V.pts;p.kos++}}
   if(!e.bnc&&e.vy<-2.2){e.bnc=1;e.vy=1.8;e.y=.1;e.vx*=.45}else{e.st='down';e.t=0}}return;
 case'down':if(e.ko){if(e.t>(V.boss?120:26)){e.st='dead';puff(e.x,4,e.z,V.boss?40:12);sfx('pop');if(V.boss){for(let i=0;i<8;i++)drop('bell',e.x+rnd(-40,40),clamp(e.z+rnd(-20,20),ZMIN,ZMAX),30)}else if(K!=='bunny'){const r=rnd();if(r<.07)drop('fish',e.x,e.z);else if(r<.16)drop('bell',e.x,e.z)}}}else if(e.t>(V.boss?34:44)){e.st='rise';e.t=0}return;
 case'rise':if(e.t>16)idle(V.boss?10:rnd(10,40));return;
 case'dead':return}
 if(V.boss)e.x=clamp(e.x,Gm.cam+36,Gm.cam+W-36);
 const T=nearestP(e);if(!T){e.st='idle';if(fl&&e.y<e.hov)e.y+=.5;return}
 const dx=T.x-e.x,dz=T.z-e.z,ax=Math.abs(dx),az=Math.abs(dz),S=A[e.atk],on=e.x>Gm.cam+14&&e.x<Gm.cam+W-14;
 if(e.st==='wind'){ // telegraph
  if(e.t===1&&(K==='dog'||K==='badger'))sfx('growl');if(e.t===1&&K==='gull')sfx('squawk');if(e.atk==='ram'&&e.t===1){sfx('rev');fx('warn',e.x+e.face*30,e.ht,e.z,{life:40})}
  if(['charge','rush','ram'].includes(e.atk)&&e.t<S.w-12)e.z+=clamp(dz,-.5,.5);
  if(e.t>=S.w){e.st='act';e.t=0;e.hits=0;if(e.atk==='swoop'){e.sx=e.x;e.sy=e.y;e.sz=e.z;e.tx=T.x+dx*.25;e.tz=T.z}if(e.atk==='charge')sfx('bark');if(['slam','staff','punch','fast','combo','nip'].includes(e.atk))sfx('swing');if(K==='rex'&&e.atk==='rush')sfx('bark')}
  return}
 if(e.st==='act'){const n=e.t;
  if(S.h&&n>=S.h[0]&&n<=S.h[1])for(const p of Gm.players)if(!e.done.has(p)&&p.lives>0&&touches(e,p,S.b[0],S.b[1],0,e.ht,K==='rex'||V.boss?13:10)){if(hurtP(p,S.d,['charge','rush','ram','roll'].includes(e.atk)?sgn(p.x-e.x||e.face):e.face,{kd:S.kd})){e.done.add(p);if(K==='bunny'){e.hp=0;e.ko=1;puff(e.x,8,e.z,10,['#97929f','#c4c0c8']);e.st='dead';return}}}
  switch(e.atk){
  case'punch':case'fast':if(n<5)e.x+=e.face*1.2;break;
  case'throwC':if(n===2){Gm.shots.push({k:'crystal',x:e.x+e.face*16,y:34,z:e.z,vx:e.face*3.6,vy:1.1,vz:clamp(dz/40,-.8,.8),d:8,team:'foe',life:110,g:.05,hit:new Set});sfx('swing')}break;
  case'charge':e.x+=e.face*4.3;if(n%6===0)puff(e.x-e.face*20,0,e.z,1);if((e.face>0?e.x>Gm.cam+W-10:e.x<Gm.cam+10)&&n>12){idle(60);return}break;
  case'swoop':{const t=n/S.a,q=t<.5?t*2:2-t*2;e.x=lerp(e.sx,e.tx+(e.tx-e.sx)*.9,t);e.z=lerp(e.sz,e.tz,Math.min(1,t*2.2));e.y=lerp(e.hov,10,Math.sin(t*Math.PI));if(t>.3&&t<.7)for(const p of Gm.players)if(!e.done.has(p)&&p.lives>0&&Math.abs(p.x-e.x)<28&&Math.abs(p.z-e.z)<10&&p.y<e.y+18&&hurtP(p,9,e.face))e.done.add(p);
   for(const i of Gm.items)if(ITEMS[i.k].heal&&!i.dead&&Math.abs(i.x-e.x)<18&&Math.abs(i.z-e.z)<12&&e.y<20){i.dead=1;sfx('eat');sfx('squawk');say(e,'MINE!','#ffe14a');e.hp=Math.min(e.max,e.hp+10)}break}
  case'roll':e.x+=e.face*3.3;e.z+=clamp(dz,-.35,.35);if(e.face>0?e.x>Gm.cam+W-12:e.x<Gm.cam+12){e.face*=-1;e.done=new Set;sfx('pop')}break;
  case'rush':e.x+=e.face*(K==='rex'?4.6:3.7);if(n%7===0){puff(e.x,0,e.z,2);sfx('land')}if((e.face>0?e.x>Gm.cam+W-22:e.x<Gm.cam+22)&&n>8){shake(4);sfx('thud');idle(30);return}break;
  case'ram':e.x+=e.face*Math.min(6,n*.35);if(n%5===0){puff(e.x-e.face*26,2,e.z,2,['#97929f','#c4c0c8']);sfx('vac')}for(const o of Gm.props)if(!o.dead&&Math.abs(o.x-e.x)<26&&Math.abs(o.z-e.z)<14)smash(o,1);if((e.face>0?e.x>Gm.cam+W-34:e.x<Gm.cam+34)&&n>10){shake(8);sfx('big');say(e,'CLONK!','#ffe14a');e.st='stun';e.t=0;e.atk=null;return}break;
  case'suck':{if(n%12===0)sfx('vac');e.z+=clamp(dz,-.3,.3);const m=e.x+e.face*34;if(n%2===0)fx('suck',m+e.face*rnd(60,210),rnd(4,46),e.z+rnd(-14,14),{tx:m,ty:10,life:22});
   for(const p of Gm.players){if(p.lives<=0||boxed(p)||p.y>30)continue;const d=(p.x-e.x)*e.face;if(d>10&&d<240&&Math.abs(p.z-e.z)<30){p.x-=e.face*(1.05+(240-d)*.0042);p.z+=clamp(e.z-p.z,-.5,.5);if(d<50&&Math.abs(p.z-e.z)<14&&p.inv<=0){if(hurtP(p,17,e.face,{kd:1,vx:5,vy:5})){say(e,'PTOOEY!','#d09af0');e.poise=0;idle(50);return}}}}
   for(const i of Gm.items)if((i.x-e.x)*e.face>0){i.x-=e.face*2;if(Math.abs(i.x-m)<10&&!i.dead){i.dead=1;sfx('pop')}}break}
  case'puke':if(n===12||n===24||n===36){const b=spawn('bunny',0,1,{x:e.x+e.face*40,y:18,z:clamp(e.z+rnd(-24,24),ZMIN,ZMAX),face:e.face,cd:30});b.st='idle';b.vy=2;puff(b.x,14,b.z,5,['#97929f','#c4c0c8']);sfx('pop')}break;
  case'masonry':if(n===1){sfx('bell');say(e,'MIND YOUR HEADS','#d0fff0')}if(n%16===4&&n<100){const p=pick(alive().length?alive():Gm.players),f=rnd()<.6;Gm.shots.push({k:'block',x:f?p.x+rnd(-14,14):Gm.cam+rnd(40,W-40),y:230,z:f?p.z:rnd(ZMIN,ZMAX),vx:0,vy:0,vz:0,g:.12,d:14,kd:1,team:'foe',life:200,hit:new Set})}break;
  case'summon':if(n===4){sfx(K==='rex'?'bark':'bell');say(e,K==='rex'?'BOYS! WALKIES!':'BROTHERS!','#ffe14a');const v=K==='rex'?3:2;spawn('rat',v,1);spawn('rat',v,-1);if(e.hp<e.max*.35)spawn(K==='rex'?'dog':'hog',1,1)}break;
  case'barrage':e.z+=clamp(dz,-.9,.9);e.face=sgn(dx);if(n%(e.hp<e.max*.4?11:15)===6){sfx('shot');Gm.shots.push({k:'tennis',x:e.x+e.face*30,y:40,z:e.z,vx:e.face*rnd(4,5),vy:.6,vz:rnd(-.35,.35),d:8,team:'foe',life:130,g:.16,b:.78,hit:new Set})}break;
  case'laser':if(n===1){Gm.laser={x:T.x+rnd(-20,20),z:T.z,t:0,tgt:T,e};say(e,'WHO\'S A GOOD KITTY?','#ff6a6a')}if(Gm.laser){const L=Gm.laser;L.tgt=T;if(n>30){const gx=e.x+e.face*46;L.x+=clamp(gx-L.x,-1.5,1.5);L.z+=clamp(e.z-L.z,-1,1)+Math.sin(n*.2)*.8}if((n>70&&ax<58&&az<12)||n>=S.a-2){Gm.laser=null;e.st='wind';e.atk='combo';e.t=6;e.done=new Set;e.face=sgn(dx);return}}break}
  if(n>=S.a){if(e.atk==='swoop'){if(rnd()<.65&&on){e.st='land';e.t=0;e.y=10}else idle(rnd(50,110))}
   else if(e.atk==='combo'&&!e.c2&&ax<60&&az<14){e.c2=1;act(e,'slam');e.t=14;e.face=sgn(dx)}else{e.c2=0;idle(e.atk==='masonry'||e.atk==='barrage'?50:rnd(40,95))}}
  return}
 if(e.st==='land'){e.y=Math.max(0,e.y-1);if(e.t>95){idle(60)}return}
 // --- thinking and shuffling about
 if(fl&&e.y<e.hov)e.y=Math.min(e.hov,e.y+.9);if(e.y>0&&!fl){e.vy-=GRAV;e.y=Math.max(0,e.y+e.vy)}
 if(ax>4)e.face=sgn(dx);let mvx=0,mvz=0;const can=e.cd<=0&&on&&(V.boss||K==='bunny'||busy()<D.tok+(Gm.players.length>1?1:0));
 const seek=(rx,ok)=>{const gx=T.x-sgn(dx)*rx;if(Math.abs(gx-e.x)>3)mvx=Math.sign(gx-e.x);if(az>3)mvz=Math.sign(dz);return az<7&&ax<rx+9&&ok};
 if(!on&&!V.boss&&K!=='bunny'){mvx=e.x<Gm.cam+W/2?1:-1;mvz=clamp(dz,-.4,.4)}
 else if(can){
  if(K==='rat'){if(e.vi===2&&ax>90&&az<14&&rnd()<.05)act(e,'throwC');else if(e.vi===2&&ax>70&&e.seed>40){if(az>8)mvz=Math.sign(dz);else if(rnd()<.02)act(e,'throwC')}else if(seek(42,1))act(e,e.vi===3||e.vi===1?'fast':'punch')}
  else if(K==='dog'){if(ax<90){mvx=-Math.sign(dx);if(e.x<Gm.cam+40||e.x>Gm.cam+W-40){mvx=0;if(az<8)act(e,'charge')}}if(az>5)mvz=Math.sign(dz);else if(ax>=88)act(e,'charge')}
  else if(K==='gull'){const food=Gm.items.find(i=>ITEMS[i.k].heal&&i.y<=0&&i.x>Gm.cam&&i.x<Gm.cam+W);if(food&&rnd()<.05){act(e,'swoop');e.t=20;e.st='act';e.t=0;e.hits=0;e.sx=e.x;e.sz=e.z;e.tx=food.x;e.tz=food.z}else if(ax>60&&ax<200){if(az<50)act(e,'swoop')}else mvx=ax<=60?-Math.sign(dx):Math.sign(dx)}
  else if(K==='hog'){if(az>10)mvz=Math.sign(dz);if(ax>190)mvx=Math.sign(dx);else if(az<=14)act(e,'roll')}
  else if(K==='bunny'){if(ax>16)mvx=Math.sign(dx);if(az>4)mvz=Math.sign(dz);if(ax<34&&az<7)act(e,'bun')}
  else if(K==='badger'&&!V.boss){if(ax>120&&az<10&&rnd()<.02)act(e,'rush');else if(seek(48,1))act(e,'slam')}
  else if(K==='badger'){const low=e.hp<e.max*.5;if(!e.sum1&&low){e.sum1=1;act(e,'summon');e.armor=1}else if(ax>130&&rnd()<.04)act(e,rnd()<.5?'masonry':'rush');else if(low&&rnd()<.006)act(e,'masonry');else if(seek(62,1))act(e,'staff')}
  else if(K==='hoover'){const r=e.pat=(e.pat||0),nb=Gm.foes.filter(f=>f.kind==='bunny').length;if(ax<62&&az<9&&rnd()<.12)act(e,'nip');else if(r%3===0){if(az<16||e.t>90){act(e,'ram');e.armor=1;e.pat++}else mvz=Math.sign(dz)}else if(r%3===1){if(ax>70||e.t>80){act(e,'suck');e.armor=1;e.pat++}else mvx=-Math.sign(dx)}else{if(nb<3)act(e,'puke');e.pat++}}
  else if(K==='rex'){const q=e.hp/e.max;if((q<.68&&!e.s1)||(q<.35&&!e.s2)){if(!e.s1)e.s1=1;else e.s2=1;act(e,'summon');e.armor=1}else if(ax>110&&rnd()<.05){const m=pick(q<.7?['barrage','rush','laser','laser']:['barrage','rush','barrage','laser']);act(e,m);if(m==='rush')e.armor=1}else if(seek(50,1))act(e,'combo');else if(ax<130&&rnd()<.004)act(e,'laser')}
 }else{ // circle at a polite distance
  const want=K==='gull'?110:K==='dog'?130:V.boss?90:72+e.seed*.4;if(ax<want-12)mvx=-Math.sign(dx)*.7;else if(ax>want+16)mvx=Math.sign(dx);mvz=Math.sin((e.an+e.seed*9)*.02)*.7;if(e.x<Gm.cam+20)mvx=Math.max(0,mvx);if(e.x>Gm.cam+W-20)mvx=Math.min(0,mvx)}
 for(const o of Gm.foes)if(o!==e&&!o.V.boss&&Math.abs(o.x-e.x)<20&&Math.abs(o.z-e.z)<9&&o.st!=='held')mvz+=(e.z>=o.z?.5:-.5);
 if(e.st==='idle'||e.st==='walk'){const m=mvx||Math.abs(mvz)>.15;e.x+=mvx*V.sp;e.z=clamp(e.z+clamp(mvz,-1,1)*V.sp*.65,ZMIN,ZMAX);const s=m?'walk':'idle';if(s!==e.st){e.st=s}}
}
function stepShot(s){s.life--;s.vy-=s.g??.06;s.x+=s.vx;s.y+=s.vy;s.z+=s.vz;s.rot=(s.rot||0)+.3;
 if(s.y<=0){if(s.k==='block'){s.dead=1;bits(s.x,4,s.z,12,['#857590','#b8a2a4','#e8cfb4']);puff(s.x,0,s.z,6);sfx('thud');shake(3)}else if(s.k==='crystal'||s.k==='bottle'){s.dead=1;bits(s.x,4,s.z,10,s.k==='bottle'?['#fff','#dfe6f4','#9ad0ff']:['#b678e6','#f0ccff','#7a3fae']);sfx('glass')}else{s.y=0;s.vy=Math.abs(s.vy)*(s.b||.55);if(s.k==='tennis'&&s.vy>1)sfx('pop')}}
 if(s.team==='foe'){const big=s.k==='block';if(!big||s.y<36)for(const p of Gm.players)if(!s.dead&&p.lives>0&&!s.hit.has(p)&&Math.abs(p.x-s.x)<(big?24:20)&&Math.abs(p.z-s.z)<(big?13:9)&&s.y>=p.y-4&&s.y<p.y+42){
   if(!big&&/^(atk|swing|back|pounce)/.test(p.st)&&(s.x-p.x)*p.face>0){s.team='cat';s.by=p;s.vx=-s.vx*1.25;s.vy=1;s.d*=1.6;s.kd=1;s.hit=new Set;s.life=80;sfx('ding');spark(s.x,s.y,s.z);fx('word',s.x,s.y+16,s.z,{s:'RETURNED!',life:30,c:'#fff'});break}
   s.hit.add(p);if(hurtP(p,s.d,sgn(s.vx||p.x-s.x||1),{kd:s.kd})&&!big){if(s.k==='crystal'){s.dead=1;sfx('glass');bits(s.x,s.y,s.z,8,['#b678e6','#f0ccff'])}else s.vx*=-.3}}}
 else if(s.team==='cat')for(const e of Gm.foes)if(!s.dead&&!s.hit.has(e)&&Math.abs(e.x-s.x)<e.hw+8&&Math.abs(e.z-s.z)<13&&s.y>=e.y-6&&s.y<e.y+e.ht){s.hit.add(e);hitFoe(e,s.d,sgn(s.vx||1),{kd:s.kd,by:s.by,wep:1});if(s.k==='crystal'){s.dead=1;sfx('glass');bits(s.x,s.y,s.z,10,['#b678e6','#f0ccff'])}else if(s.k!=='yarn')s.vx*=-.4}
 if(s.life<=0||s.x<Gm.cam-60||s.x>Gm.cam+W+60)s.dead=1}
// ---- the cavalry: a milk float
function stepFloat(){const f=Gm.float;if(!f)return;f.t++;f.x+=f.t<40?6:3.1;if(f.t%26===0)sfx('horn');if(f.t%9===0&&f.x<Gm.cam+W+40){const L=Gm.foes.filter(e=>!e.ko&&e.st!=='dead'&&e.x>Gm.cam-10&&e.x<Gm.cam+W+10),e=L.length?L[(f.t/9|0)%L.length]:null,tx=e?e.x:Gm.cam+rnd(40,W-40),tz=e?e.z:rnd(ZMIN,ZMAX);fx('lob',f.x+20,40,ZMAX+8,{x0:f.x+20,z0:ZMAX+8,tx,tz,e,by:f.by,life:26})}if(f.x>Gm.cam+W+170)Gm.float=null}
function stepFx(f){f.t++;if(f.k==='puff'||f.k==='bit'){f.x+=f.vx;f.y+=f.vy;if(f.k==='bit'){f.vy-=.22;if(f.y<0){f.y=0;f.vy*=-.4;f.vx*=.7}}else f.vx*=.95}else if(f.k==='word')f.y+=f.t<12?.8:.12;else if(f.k==='suck'){f.x+=(f.tx-f.x)*.14;f.y+=(f.ty-f.y)*.1}
 else if(f.k==='lob'){const t=f.t/f.life;f.x=lerp(f.x0,f.e&&!f.e.ko?f.e.x:f.tx,t);f.z=lerp(f.z0,f.e&&!f.e.ko?f.e.z:f.tz,t);f.y=40+Math.sin(t*Math.PI)*70-40*t;if(f.t>=f.life-1){sfx('glass');bits(f.x,10,f.z,10,['#fff','#dfe6f4','#9ad0ff']);for(const e of Gm.foes)if(Math.abs(e.x-f.x)<34&&Math.abs(e.z-f.z)<18)hitFoe(e,e.V.boss?14:26,sgn(e.x-f.x||1),{kd:!e.V.boss,by:f.by,vy:4})}}
 return f.t<f.life}
// ---- one tick of the world
const PEND=['atk','jmp','spc','call','l','r'];
function keepPresses(){for(const k in IN.dev)for(const a of PEND)if(IN.dev[k].p[a])(Gm.pend[k]||(Gm.pend[k]={}))[a]=1}
function stepGame(){const g=Gm;g.t++;if(g.shake>0)g.shake*=.86;if(g.shake<.3)g.shake=0;if(g.slow>0){g.slow--;if(g.slow%3){keepPresses();return}}if(g.hs>0){g.hs--;keepPresses();return}
 for(const k in g.pend)if(IN.dev[k])for(const a in g.pend[k])IN.dev[k].p[a]=1;g.pend={};
 g.st++;if(g.banner>0)g.banner--;if(g.last&&--g.last.t<=0)g.last=null;
 for(const p of g.players)if(p.lives>0||p.st!=='gone')stepPlayer(p);for(const e of [...g.foes])stepFoe(e);
 for(const s of [...g.shots])stepShot(s);stepFloat();if(g.laser){g.laser.t++;if(g.laser.e.st!=='act')g.laser=null}
 for(const i of g.items){i.t++;if(i.y>0||i.vy>0){i.vy-=.2;i.y+=i.vy;i.x+=i.vx;if(i.y<=0){i.y=0;i.vy=i.vy<-1.4?-i.vy*.4:0;i.vx*=.5}}i.x=clamp(i.x,8,g.W.len-8)}
 g.fx=g.fx.filter(stepFx);g.shots=g.shots.filter(s=>!s.dead);g.items=g.items.filter(i=>!i.dead);g.foes=g.foes.filter(e=>e.st!=='dead');g.props=g.props.filter(o=>!o.dead);
 // waves
 const WV=g.S.waves[g.wave];
 if(WV&&!g.lock){if(g.cam>=WV.x-1){g.lock=WV;g.grp=0;g.go=0;g.cam=WV.x;g.ws=0}}
 if(g.lock){g.ws++;const n=g.foes.filter(e=>!e.ko&&e.kind!=='bunny').length;if(g.grp<g.lock.g.length&&(g.grp===0?g.ws>15:n<=1)){const extra=g.players.filter(p=>p.lives>0).length>2&&!g.lock.boss;g.lock.g[g.grp].forEach(a=>spawn(...a));if(extra)spawn('rat',1,R);g.grp++}
  else if(g.grp>=g.lock.g.length&&!g.foes.length){const b=g.lock.boss;g.lock=null;g.wave++;if(b){g.won=1;g.boss=null;for(const p of alive()){if(!boxed(p)){p.st='win';p.y=0}p.t=0;p.grab=null;p.inv=999;sfx('meow',p.cat)}music('clear',true)}else{g.go=1;g.goT=0;sfx('go')}}}
 if(g.won){g.won++;for(const p of alive())if(p.st==='idle'||p.st==='walk'){p.st='win';p.t=0}}
 // camera
 const P=alive().filter(p=>p.st!=='respawn'&&p.st!=='walkin');if(!g.lock&&!g.won&&P.length){const lead=Math.max(...P.map(p=>p.x)),act=P.filter(p=>!(p.st==='idle'&&p.t>150)),back=Math.min(...(act.length?act:P).map(p=>p.x));let t=clamp(lead-W*.5,g.cam,back-20);const lim=WV?WV.x:g.W.len-W;t=clamp(t,0,lim);if(t>g.cam)g.cam=Math.min(t,g.cam+3.2);for(const p of P)if(['idle','walk'].includes(p.st))p.x=Math.max(p.x,g.cam+20);if(g.go&&++g.goT%60===0&&g.goT<400)sfx('go')}
 if(!alive().length&&!g.won&&!(g.boss&&g.boss.ko))g.allOut++;
}
