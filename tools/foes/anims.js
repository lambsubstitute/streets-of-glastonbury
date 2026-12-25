// Poses: [ticks, numbers]. Shared by the sprite builder and the game's timing tables.
'use strict';
const legW=(i)=>{const s=Math.sin(i/6*6.283);return{l1:s*28,l2:-s*28,u1:Math.max(0,Math.cos(i/6*6.283))*4,u2:Math.max(0,-Math.cos(i/6*6.283))*4}};
const six=f=>[...Array(6)].map((_,i)=>[6,f(i,legW(i))]);
const FOE_ANIMS={
 rat:{idle:[[12,{tw:0}],[12,{tw:.8,hd:1}],[12,{tw:1.6,hd:1}],[12,{tw:.8}]],walk:six((i,l)=>({...l,tw:i*.8,a1:-l.l1*.5-5,b1:l.l1*.5+20,y:Math.abs(Math.sin(i/6*6.283))*1.5})),
  wind:[[99,{lean:-7,a1:-75,a2:-20,tw:1,open:1}]],hit:[[99,{lean:9,a1:78,a2:88,b1:-20,b2:20,l1:-20,l2:24,tw:2,open:1}]],throwW:[[99,{lean:-8,a1:-140,a2:-170,item:1,tw:1}]],
  hurt:[[8,{lean:-10,a1:40,a2:80,b1:50,b2:90,ko:1,open:1,hd:2}]],held:[[99,{lean:-4,a1:50,a2:100,b1:60,b2:110,ko:0,open:1,y:3}]],fly:[[99,{lean:-12,a1:100,a2:140,b1:90,b2:130,l1:60,l2:30,ko:1,open:1,tw:2,rot:-60}]],down:[[99,{a1:150,a2:170,b1:120,b2:120,l1:20,l2:-10,ko:1,rot:-90}]],rise:[[14,{lean:14,a1:30,a2:20,b1:30,b2:10,l1:-20,l2:30}]]},
 dog:{idle:[[10,{tw:0}],[10,{tw:1,hd:1}],[10,{tw:2,hd:1}],[10,{tw:3}]],walk:six((i)=>{const s=Math.sin(i/6*6.283),c=Math.cos(i/6*6.283);return{f1:s*24,f1b:s*10-Math.max(0,c)*25,f2:-s*24,f2b:-s*10-Math.max(0,-c)*25,h1:-s*20,h2:s*20,tw:i,y:Math.abs(s)}}),
  wind:[[5,{st:-6,hd:9,f1:22,f2:30,h1:-14,h2:-4,tail:-1.5,open:1,tw:0}],[5,{st:-7,hd:10,f1:22,f2:30,h1:-14,h2:-4,tail:-1.6,open:1,tw:2}]],
  hit:[[4,{st:8,f1:72,f2:62,h1:-70,h2:-58,y:7,open:1,tail:-.4,tw:0}],[4,{st:4,f1:20,f2:4,h1:-20,h2:-4,y:5,open:1,tail:0,tw:1}],[4,{st:-4,f1:-40,f1b:-10,f2:-28,f2b:0,h1:44,h2:34,y:2,open:1,tail:.5,tw:2}],[4,{st:2,f1:24,f2:40,h1:10,h2:-14,y:4,open:1,tail:0,tw:3}]],
  hurt:[[8,{hd:-6,st:-5,f1:20,f2:-6,ko:1,open:1,tail:3}]],held:[[99,{hd:-6,st:-4,f1:50,f2:30,ko:0,open:1}]],fly:[[99,{hd:-3,f1:60,f2:30,h1:-60,h2:-30,ko:1,open:1,rot:-40}]],down:[[99,{f1:30,f2:10,h1:-20,h2:10,ko:1,open:1,rot:180}]],rise:[[14,{hd:8,f1:20,h1:-20}]]},
 gull:{idle:[[6,{f:1}],[6,{f:.4}],[6,{f:-.5}],[6,{f:.2}]],walk:[[5,{f:1}],[5,{f:.4}],[5,{f:-.5}],[5,{f:.2}]],wind:[[4,{f:1.1,open:1,hd:-2}],[4,{f:.7,open:1,hd:-2}]],hit:[[99,{f:.9,hd:6,open:1}]],stand:[[16,{fold:1,stand:1}],[10,{fold:1,stand:1,hd:2}],[16,{fold:1,stand:1,open:1}]],
  hurt:[[8,{f:-.6,ko:1,open:1,hd:-2}]],held:[[99,{f:.3,ko:1}]],fly:[[99,{f:.8,ko:1,open:1,rot:-70}]],down:[[99,{f:-.2,ko:1,open:1,rot:180}]],rise:[[14,{fold:1,stand:1,hd:3}]]},
 hog:{idle:[[14,{}],[14,{y:1}]],walk:[[6,{w:1}],[6,{w:0,y:1}],[6,{w:-1}],[6,{w:0,y:1}]],wind:[[4,{roll:0}],[4,{roll:.4}]],hit:[0,1,2,3].map(i=>[3,{roll:i*1.57+.3}]),hurt:[[8,{ko:1,y:2}]],held:[[99,{ko:1,y:4}]],fly:[[99,{ko:1,rot:-60}]],down:[[99,{ko:1,rot:180}]],rise:[[14,{}]]},
 badger:{idle:[[16,{}],[16,{hd:1,a1:-4}]],walk:six((i,l)=>({...l,a1:-l.l1*.5-8,b1:l.l1*.5+15,y:Math.abs(Math.sin(i/6*6.283))})),
  wind:[[99,{lean:-8,a1:-130,a2:-160,b1:120,b2:140,open:1,staff:-60}]],hit:[[99,{lean:14,a1:70,a2:60,b1:60,b2:70,l1:-18,l2:22,open:1,staff:85}]],
  wind2:[[5,{lean:12,hd:4,a1:-40,a2:-20,l1:-20,l2:20,staff:40}],[5,{lean:13,hd:4,a1:-44,a2:-20,l1:-20,l2:20,staff:42}]],charge:six((i,l)=>({l1:l.l1*1.3,l2:l.l2*1.3,u1:l.u1,u2:l.u2,lean:18,hd:4,a1:60,a2:90,b1:70,b2:90,open:1,staff:80})).map(f=>[3,f[1]]),
  cast:[[8,{a1:150,a2:165,b1:140,b2:160,open:1,staff:0}],[8,{a1:155,a2:170,b1:145,b2:165,open:1,staff:0,y:1}]],
  hurt:[[8,{lean:-10,a1:30,a2:60,b1:50,b2:80,ko:1,open:1,staff:20}]],held:[[99,{lean:-5,a1:60,a2:90,b1:60,b2:90,open:1}]],fly:[[99,{lean:-10,a1:100,a2:140,b1:90,b2:130,l1:50,l2:30,ko:1,open:1,rot:-55}]],down:[[99,{a1:140,a2:170,b1:100,b2:120,l1:20,l2:-10,ko:1,rot:-90}]],rise:[[18,{lean:14,a1:30,a2:20,l1:-20,l2:30}]]},
 hoover:{idle:[[5,{k:0,tw:0}],[5,{k:1,puff:1,tw:.6}],[5,{k:0,puff:2,tw:1.2}],[5,{k:1,puff:1,tw:.6}]],walk:[[4,{k:0,tilt:6,tw:0}],[4,{k:1,tilt:8,tw:1}],[4,{k:0,tilt:10,tw:2}],[4,{k:1,tilt:8,tw:3}]],
  wind:[[4,{k:0,tilt:-14,b:5,puff:3,tw:0}],[4,{k:1,tilt:-16,b:6,puff:4,tw:2}]],hit:[[3,{k:0,tilt:20,b:2,open:5,tw:0}],[3,{k:1,tilt:18,b:2,open:6,tw:2}]],
  suck:[[3,{k:0,tilt:12,b:8,open:9,puff:3,tw:0}],[3,{k:1,tilt:13,b:9,open:10,puff:6,tw:1}]],puke:[[4,{k:0,tilt:-8,b:9,open:10,puff:-4,tw:0}],[4,{k:1,tilt:-4,b:9,open:10,puff:-3,tw:1}]],
  hurt:[[8,{k:0,tilt:-18,b:4,puff:-3}]],fly:[[99,{tilt:-30,b:8,open:6,puff:5}]],down:[[99,{tilt:-78,b:6,open:8,puff:-5}]],rise:[[18,{tilt:-30}]]},
 bunny:{idle:[[7,{k:0}],[7,{k:1,y:2}]],walk:[[6,{k:0}],[6,{k:1,y:5}],[6,{k:2,y:7}],[6,{k:3,y:3}]],wind:[[9,{k:1}]],hit:[[9,{k:2,y:4}]],hurt:[[8,{k:3}]],fly:[[9,{k:1}]],down:[[9,{k:2}]],rise:[[9,{}]],held:[[9,{}]]},
 rex:{idle:[[18,{}],[18,{hd:1,a1:-6}]],walk:six((i,l)=>({...l,a1:-l.l1*.5-8,b1:l.l1*.4+12,y:Math.abs(Math.sin(i/6*6.283))*1.5})),
  wind:[[99,{lean:-9,a1:-110,a2:-60,open:1}]],hit:[[99,{lean:14,a1:84,a2:90,b1:-20,l1:-20,l2:24,open:1}]],
  aim:[[8,{a1:55,a2:88,gun:1}],[8,{a1:56,a2:89,gun:1,hd:1}]],shoot:[[4,{a1:50,a2:92,gun:1,lean:-4,open:1}],[4,{a1:55,a2:88,gun:1}]],laser:[[10,{b1:70,b2:90,laser:1,open:1}],[10,{b1:72,b2:92,laser:1}]],
  wind2:[[5,{lean:12,hd:4,a1:-50,a2:-20,l1:-20,l2:20}],[5,{lean:13,hd:5,a1:-54,a2:-20,l1:-20,l2:20}]],charge:six((i,l)=>({l1:l.l1*1.3,l2:l.l2*1.3,u1:l.u1,u2:l.u2,lean:20,hd:4,a1:-50,a2:-20,b1:-40,b2:-10,open:1})).map(f=>[3,f[1]]),cast:[[8,{a1:150,a2:165,b1:140,b2:160,open:1}],[8,{a1:155,a2:172,b1:150,b2:165,open:1,hd:-2}]],
  hurt:[[8,{lean:-10,a1:30,a2:60,b1:50,b2:80,ko:1,open:1}]],fly:[[99,{lean:-10,a1:100,a2:140,b1:90,b2:130,l1:50,l2:30,ko:1,open:1,rot:-55}]],down:[[99,{a1:140,a2:170,b1:100,b2:120,l1:20,l2:-10,ko:1,open:1,rot:-90}]],rise:[[18,{lean:14,a1:30,a2:20,l1:-20,l2:30}]]}
};
