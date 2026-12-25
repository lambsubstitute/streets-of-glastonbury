// Drawing: small item sprites, the world, and the heads-up display.
'use strict';
const SPR={};
function sprite(k,w,h,f){const p=new Pix(w,h,w>>1,h-3);f(p);SPR[k]={c:p.canvas(),ox:w>>1,oy:h-3}}
function bakeSprites(){const wood=['#6b4a26','#a8743c','#d9a458'],grn=['#2f5a3e','#4a8a56','#7cc07a'];
 sprite('fish',30,18,p=>{p.part([['p',[-12,-10,-6,-6,-12,-1],['#3f7a9c','#6ab0c8','#bfe6ee']],['e',1,-6,9,5,['#3f7a9c','#6ab0c8','#bfe6ee']]]);p.rect(5,-8,2,2,'#fff');p.px(6,-7,'#111');p.line(1,-9,1,-3,'#3f7a9c')});
 sprite('tuna',26,18,p=>{p.part([['p',[-9,-10,9,-10,9,-1,-9,-1],['#3a6aa0','#5a94cc','#9accf0']],['e',0,-10,9,3,['#9aa4b4','#d0d8e4','#fff']]]);p.rect(-5,-7,10,4,'#fff0d0');p.rect(-3,-6,5,2,'#e2584e');p.rect(3,-6,1,2,'#e2584e')});
 sprite('bell',18,20,p=>{p.part([['e',0,-9,5,6,['#b9892c','#f0c545','#fff0a0']],['p',[-7,-6,7,-6,8,-2,-8,-2],['#b9892c','#f0c545','#fff0a0']]]);p.rect(-1,-2,2,2,'#6b4a26');p.rect(-1,-17,2,2,'#e2584e')});
 sprite('catnip',24,24,p=>{p.part([['p',[-8,-10,8,-10,6,-1,-6,-1],['#8a5a38','#c98a5a','#e8b888']]]);for(const[x,y]of[[-5,-13],[0,-17],[5,-13],[-2,-12],[3,-11]])p.part([['e',x,y,4,3,grn]]);p.rect(-1,-20,3,3,'#b48af0')});
 sprite('milk',16,26,p=>{p.part([['p',[-5,-14,-2,-19,3,-19,5,-14,5,-1,-5,-1],['#c4d0e0','#f4f8ff','#ffffff']]]);p.part([['p',[-3,-21,4,-21,4,-18,-3,-18],['#b9892c','#f0c545','#fff0a0']]]);p.rect(-3,-10,6,4,'#6ab0e0')});
 sprite('collar',24,18,p=>{p.part([['e',0,-9,9,6,['#7c2230','#d6443a','#f0836a']]]);p.part([['e',0,-10,6,3,'#2a2230']]);p.part([['e',0,-3,3,3,['#b9892c','#f0c545','#fff0a0']]])});
 sprite('kipper',36,16,p=>{p.part([['p',[-16,-11,-9,-7,-16,-2],['#8a4a26','#c87a3a','#f0b868']],['e',0,-6,11,4.6,['#8a4a26','#c87a3a','#f0b868']],['e',9,-6,6,4,['#8a4a26','#c87a3a','#f0b868']]]);p.rect(11,-8,2,2,'#fff');for(let i=-6;i<7;i+=3)p.line(i,-9,i-1,-4,'#8a4a26')});
 sprite('yarn',22,20,p=>{const c=['#8a2f5a','#d0588a','#ffa0c4'];p.part([['e',0,-8,8,8,c]]);for(let i=-6;i<7;i+=3){p.line(i,-14,i+4,-3,c[0]);p.line(-6,-8+i*.7,6,-10+i*.8,c[2])}p.line(7,-2,10,-1,c[1])});
 sprite('crystal',18,22,p=>gem(p,0,-9));
 sprite('bin',32,46,p=>{p.part([['p',[-11,-34,11,-34,9,-3,-9,-3],grn]]);p.part([['p',[-13,-40,11,-40,13,-34,-13,-34],grn]]);p.part([['e',-7,-3,3,3,'#2a2833'],['e',7,-3,3,3,'#2a2833']]);p.rect(-6,-26,12,10,'#fff0d0');p.rect(-4,-24,8,1,'#2f5a3e');p.rect(-4,-22,6,1,'#2f5a3e');p.rect(-4,-20,8,1,'#2f5a3e');p.rect(8,-38,4,1,'#cfe8c0')});
 sprite('pot',32,42,p=>{for(const[x,y]of[[-6,-22],[6,-22],[0,-28],[-9,-17],[9,-18],[0,-20]])p.part([['e',x,y,6,5,grn]]);for(const[x,y,c]of[[-7,-25,'#f28ab0'],[3,-31,'#ffe14a'],[8,-21,'#f28ab0'],[-2,-22,'#fff'],[-11,-17,'#ffe14a'],[1,-26,'#f28ab0']])p.part([['e',x,y,2.2,2.2,c]]);p.part([['p',[-9,-14,9,-14,7,-1,-7,-1],['#8a4426','#c96a4a','#eaa070']]]);p.part([['p',[-11,-17,11,-17,11,-13,-11,-13],['#8a4426','#c96a4a','#eaa070']]])});
 sprite('crate',36,34,p=>{p.part([['p',[-14,-26,14,-26,14,-1,-14,-1],wood]]);for(let i=0;i<4;i++)p.line(-14,-20+i*6,13,-20+i*6,'#4a3018');p.rect(-14,-26,3,25,wood[2]);p.rect(11,-26,3,25,wood[0]);p.rect(-7,-19,14,10,'#f0dcb4');text2(p,-5,-17)});
 sprite('gnome',24,42,p=>{p.part([['p',[-7,-13,7,-13,8,-1,-8,-1],['#274a78','#3a6aa0','#6a9ccc']]]);p.part([['e',0,-19,7,6,['#c99a78','#f2c39a','#ffe0c0']]]);p.part([['p',[-7,-18,7,-18,3,-7,0,-4,-3,-7],['#c8c4bc','#f4f0e8','#fff']]]);p.part([['p',[-8,-21,8,-21,2,-38,-1,-38],['#8a1f24','#d6443a','#f0836a']]]);p.rect(-3,-20,1,2,'#222');p.rect(3,-20,1,2,'#222');p.rect(0,-19,2,2,'#e09070')});
 sprite('box',56,34,p=>{const c=['#8f6a3c','#c39a62','#e0bd86'];p.part([['p',[-20,-22,20,-22,20,-2,-20,-2],c]]);p.rect(-3,-22,6,20,'#d8b27a');p.rect(-20,-22,40,3,'#6b4a2a');text2(p,-15,-14);p.part([['p',[-20,-22,-27,-16,-25,-14,-19,-18],c]]);p.part([['p',[20,-22,27,-16,25,-14,19,-18],c]])});
 sprite('boxback',56,34,p=>{p.part([['p',[-20,-25,20,-25,20,-10,-20,-10],['#5a4024','#6b4a2a','#8f6a3c']]])});
 sprite('cuke',36,14,p=>{p.part([['c',-11,-5,3.6,11,-5,4,['#1f4a2c','#3c8a44','#8fdc6a']]]);for(let i=-9;i<11;i+=4)p.px(i,-6,'#d0f0a0');p.rect(-16,-6,2,2,'#e0c04a')});
 sprite('tennis',14,14,p=>{p.part([['e',0,-5,4.4,4.4,['#8aa82a','#d6f04a','#f6ffb0']]]);p.line(-3,-7,0,-4,'#fff');p.line(0,-4,-2,-2,'#fff')});
 sprite('bottle',14,20,p=>{p.part([['p',[-3,-9,-1,-14,2,-14,3,-9,3,-1,-3,-1],['#c4d0e0','#f4f8ff','#fff']]])});
 sprite('block',34,30,p=>{const r=['#5a4a68','#a08c9c','#e8cfb4'];p.part([['p',[-13,-22,9,-24,14,-14,12,-2,-10,-1,-14,-10],r]]);p.line(-12,-12,12,-13,r[0]);p.line(-2,-22,-1,-13,r[0]);p.line(4,-13,3,-2,r[0])});
 sprite('float',150,78,p=>{const w=['#b8c4d4','#eef2f6','#fff'],b=['#2a5a8c','#4a8ac4','#8ac0ea'];p.part([['p',[-68,-14,66,-14,66,-6,-68,-6],['#3a3844','#5e5b6a','#8d8a9a']]]);p.part([['p',[30,-58,56,-58,66,-34,67,-10,30,-10],b]]);p.part([['p',[40,-53,54,-53,61,-36,40,-36],['#6a86a8','#a8d0ea','#e6f6ff']]]);p.part([['p',[-70,-66,34,-66,34,-60,-70,-60],w]]);for(const x of[-68,-34,0,30])p.rect(x,-60,2,46,'#8f9cb0');
  for(let r=0;r<2;r++)for(let i=0;i<9;i++){p.part([['p',[-64+i*10,-30+r*16,-63+i*10,-36+r*16,-59+i*10,-36+r*16,-58+i*10,-30+r*16,-58+i*10,-19+r*16,-64+i*10,-19+r*16],w]]);p.rect(-63+i*10,-37+r*16,4,2,i%3?'#d6443a':'#f0c545')}p.part([['p',[-69,-30,30,-30,30,-26,-69,-26],b]]);p.part([['p',[-69,-14,30,-14,30,-8,-69,-8],b]]);
  for(const x of[-48,46]){p.part([['e',x,-6,8,8,'#25232e']]);p.part([['e',x,-6,3.4,3.4,'#c9c6d4']])}p.rect(64,-24,4,5,'#ffe7a0');
  p.part([['e',47,-46,6,6,['#8d8c96','#c8c8d0','#fff']]]);p.part([['p',[42,-49,43,-56,47,-51],'#8d8c96']]);p.part([['p',[48,-51,52,-56,53,-49],'#8d8c96']]);p.rect(45,-47,2,2,'#222');p.rect(50,-47,2,2,'#222')});
 function text2(p,x,y){const s=['1010111','1110100','1010111'];s.forEach((r,j)=>[...r].forEach((c,i)=>c==='1'&&p.rect(x+i,y+j*2,1,2,'#8a5a38')))}
}
const PORT={};
function portraits(){for(const k in CATS){const C=CATS[k],[c,g]=mk(26,24),f=catFrame(k,'idle',0),B={mo:[57,-1],mews:[36,-2],joe:[49,-1]}[k];g.drawImage(f,CAX-C.ax+B[0]-1,CAY-C.h+B[1],26,24,0,0,26,24);PORT[k]=c}}
const MOUTH={mo:[30,41],mews:[23,32],joe:[25,35]};
function drawFlip(g,c,x,y,ax,ay,f){if(f<0){g.save();g.translate(Math.round(x),0);g.scale(-1,1);g.drawImage(c,-ax,Math.round(y)-ay);g.restore()}else g.drawImage(c,Math.round(x)-ax,Math.round(y)-ay)}
function shadow(g,x,z,r,y=0){const k=clamp(1-y/140,.35,1),w=Math.round(r*k);g.fillStyle='rgba(18,10,34,.36)';for(let j=-3;j<=3;j++){const n=Math.floor(w*Math.sqrt(1-(j/3.6)**2));g.fillRect(Math.round(x-n),Math.round(z+j*.8),n*2,1)}}
function drawPlayer(g,p,cam){const x=p.x-cam,st=p.st;if(st==='gone')return;if(p.inv>0&&!['spin','zoom','flop','scared','win'].includes(st)&&(p.inv>>2)&1)return;
 let an=st,i=0;const t=p.t,A=CAT_ANIMS;
 if(st==='idle')i=animAt(A.idle,p.t+p.i*40);else if(st==='walk'||st==='walkin'){an=p.run?'run':'walk';i=animAt(A[an],Math.floor(p.t*(p.run?1.2:p.C.spd*.8)))}
 else if(st==='air')an=p.vy>0?'jumpUp':'jumpDn';else if(st==='dash')an='pounce';else if(st==='zoom'){an='run';i=(t>>2)%5}else if(st==='spin')i=animAt(A.spin,t);
 else if(st==='respawn')an='jumpDn';else if(st==='flop')an=p.vy>1?'jumpUp':'flop';else if(st==='win')i=animAt(A.win,t);else if(st==='sit')i=animAt(A.sit,t);else if(['atk1','atk2','atk3','atk4','back','swing','bunny','toss','hurt','rise'].includes(st))i=animAt(A[st],t,false);
 if(st==='down'&&p.hp<=0&&t>40)return;
 let f=catFrame(p.cat,an,i);if(p.flash&3)f=tinted(f,'#ffffff');else if(p.rage>0&&(p.rage>>3)&1)f=tinted(f,'rgba(140,255,90,.28)');const flip=A[an][i][1].flip?-1:1;
 if(st==='sit'){const b=SPR.boxback;g.drawImage(b.c,Math.round(x)+6-b.ox,Math.round(p.z)-b.oy);drawFlip(g,f,x+4,p.z-p.y-3,CAX,CAY,p.face);const c=SPR.box;g.drawImage(c.c,Math.round(x)+6-c.ox,Math.round(p.z)+3-c.oy);return}
 shadow(g,x,p.z,p.hw+3,p.y);drawFlip(g,f,x,p.z-p.y,CAX,CAY,p.face*flip);
 if(p.wep&&!boxed(p)){const W=SPR[p.wep.k],m=MOUTH[p.cat];let wx=m[0],wy=m[1]-6,r=0;if(st==='swing'){[wx,wy,r]=i===0?[14,66,-1.2]:i===1?[44,44,0]:[50,22,.7]}g.save();g.translate(Math.round(x+p.face*wx),Math.round(p.z-p.y-wy));g.scale(p.face,1);if(r)g.rotate(r);g.drawImage(W.c,-W.ox,-(W.c.height>>1));g.restore()}}
function drawFoe(g,e,cam){const x=e.x-cam;if(x<-90||x>W+90)return;const A=FOE_ANIMS[e.kind];let an=e.st,i=0,face=e.face;const S=e.atk&&A_(e.atk);
 if(e.st==='wind'){an=(S&&S.an)||'wind';if(!A[an])an='wind'}else if(e.st==='act'){an=(S&&S.an2)||'hit';if(e.atk==='throwC')an='hit';if(e.atk==='slam'&&e.kind==='rex')an='hit';if(!A[an])an='hit'}else if(e.st==='stun')an='hurt';else if(e.st==='land')an=e.y>2?'idle':'stand';else if(e.st==='down'&&!A.down)an='hurt';
 if(e.st==='intro')an='walk';if(!A[an])an='idle';const once=['hurt','rise','fly','down','held'].includes(an);i=once?0:animAt(A[an],['wind','act'].includes(e.st)?e.t:e.an);
 if(e.st==='fly')face=-sgn(e.vx||-e.face);if(e.ko&&e.st==='down'&&(e.t>>2)&1)return;
 let f=foeFrame(e.kind,e.vi,an,i);let ox=0;if(e.st==='wind'&&e.t%4<2&&e.t>8)ox=1;if(e.st==='stun')ox=(e.t>>2)&1;
 if(e.flash&2)f=tinted(f,'#ffffff');else if(e.st==='wind'&&e.t>4&&(e.t>>2)%3===0)f=tinted(f,'rgba(255,90,60,.38)');
 shadow(g,x,e.z,e.F.hw+5,e.y);drawFlip(g,f,x+ox,e.z-e.y,FAX,FAY,face);
 if(e.st==='stun')for(let k=0;k<3;k++){const a=e.t*.12+k*2.09;text(g,'*',x+Math.cos(a)*22,e.z-e.ht-14+Math.sin(a)*5,'#ffe14a')}
 if(e.kind==='rex'&&e.st==='act'&&e.atk==='laser'&&Gm.laser){const L=Gm.laser;g.strokeStyle='rgba(255,60,70,.45)';g.beginPath();g.moveTo(Math.round(x+e.face*44)+.5,Math.round(e.z-44)+.5);g.lineTo(Math.round(L.x-cam)+.5,Math.round(L.z)+.5);g.stroke()}}
const A_=k=>A[k];
function drawFx(g,f,cam){const x=f.x-cam,y=f.z-f.y,k=f.t/f.life;g.globalAlpha=1;
 if(f.k==='puff'){const r=f.r*(1-k*.6);disc(g,x,y,Math.max(1,r|0),f.c)}else if(f.k==='bit'){if(k<.7||f.t&2)box(g,x,y,f.s,f.s,f.c)}
 else if(f.k==='spark'){const r=f.r*(.5+k*.8);g.fillStyle=k<.3?'#fff':f.r>12?'#ffe14a':'#fff0a0';for(let i=0;i<8;i++){const a=i*.785+(f.x%3),L=r*(i%2?.6:1);for(let d=r*k*.9;d<L;d++)g.fillRect(Math.round(x+Math.cos(a)*d),Math.round(y+Math.sin(a)*d),d<L*.6?2:1,d<L*.6?2:1)}if(k<.35)disc(g,x,y,(r*.4)|0||1,'#fff')}
 else if(f.k==='word'){if(k>.75&&f.t&2)return;const w=textW(f.s);text(g,f.s,clamp(x,w/2+4,W-w/2-4),y,f.c,{align:'c',outline:'#1a1026'})}
 else if(f.k==='ghost'){g.globalAlpha=.55*(1-k);drawFlip(g,tinted(f.fr,f.c),x,y,CAX,CAY,f.face);g.globalAlpha=1}
 else if(f.k==='ring'){g.fillStyle='#fff6d0';const r=14+k*78;for(let a=0;a<6.28;a+=.045)if((a*20|0)%3)g.fillRect(Math.round(x+Math.cos(a)*r),Math.round(f.z+Math.sin(a)*r*.32),2,2)}
 else if(f.k==='wind'){g.fillStyle='#e8f4ff';for(let i=0;i<26;i++){const a=(i/26*3+k*3)*f.f;g.fillRect(Math.round(x+Math.cos(a)*42),Math.round(y+Math.sin(a)*8),2,1)}}
 else if(f.k==='suck'){box(g,x,y,Math.max(2,8*(1-k)),1,'#d8c8ea')}else if(f.k==='warn'){if(f.t&4)text(g,'!',x,y,'#ff4a3a',{scale:3,align:'c',outline:'#1a1026'})}
 else if(f.k==='lob'){const b=SPR.bottle;g.save();g.translate(Math.round(x),Math.round(y));g.rotate(f.t*.5);g.drawImage(b.c,-7,-10);g.restore()}}
function drawWorld(g){const G=Gm,w=G.W,sh=G.shake?Math.round(rnd(-G.shake,G.shake)):0,cam=Math.round(G.cam),kk=cam/(w.len-W);
 w.layers.forEach(([c,f,dy])=>g.drawImage(c,-Math.round(cam*f),dy?Math.round(dy(kk)):0));g.save();g.translate(0,sh);g.drawImage(w.near,cam,0,W,H,0,0,W,H);
 const L=[];for(const o of G.props)if(!(o.used))L.push([o.z,()=>{const s=SPR[o.k],x=o.x-cam;if(x<-40||x>W+40)return;shadow(g,x,o.z,o.k==='box'?24:o.k==='cuke'?14:13);g.drawImage(s.c,Math.round(x)-s.ox,Math.round(o.z)-s.oy)}]);
 for(const i of G.items)L.push([i.z,()=>{const s=SPR[i.k],x=i.x-cam;shadow(g,x,i.z,9,i.y);const b=i.y<=0?Math.round(Math.abs(Math.sin(i.t*.07))*2):0;g.drawImage(s.c,Math.round(x)-s.ox,Math.round(i.z-i.y)-s.oy-b);if((i.t>>3)%6===0)box(g,x+4,i.z-i.y-15,2,2,'#fff')}]);
 for(const e of G.foes)L.push([e.z,()=>drawFoe(g,e,cam)]);for(const p of G.players)L.push([p.z+.1,()=>drawPlayer(g,p,cam)]);
 for(const s of G.shots)L.push([s.z,()=>{const q=SPR[s.k],x=s.x-cam;shadow(g,x,s.z,s.k==='block'?6+clamp((230-s.y)/16,0,14):7,s.k==='block'?0:s.y);if(s.k==='block')g.drawImage(q.c,Math.round(x)-q.ox,Math.round(s.z-s.y)-q.oy);else{g.save();g.translate(Math.round(x),Math.round(s.z-s.y-6));g.rotate(Math.round(s.rot*2)/2);g.drawImage(q.c,-q.ox,-(q.c.height>>1));g.restore()}}]);
 for(const f of G.fx)L.push([f.k==='word'||f.k==='warn'?999:f.z+.2,()=>drawFx(g,f,cam)]);
 if(G.laser){const l=G.laser;L.push([ZMIN-1,()=>{const r=2+(l.t>>3&1);disc(g,l.x-cam,l.z,r+2,'#7a1424',2);disc(g,l.x-cam,l.z,r,'#ff3040',1);box(g,l.x-cam,l.z,1,1,'#fff')}])}
 L.sort((a,b)=>a[0]-b[0]);for(const l of L)l[1]();
 if(G.float){const s=SPR.float,x=G.float.x-cam;shadow(g,x,ZMAX+6,66);g.drawImage(s.c,Math.round(x)-s.ox,ZMAX+8-s.oy-(G.float.t>>2&1))}
 g.restore()}
function bar(g,x,y,w,h,v,c1,c2,rev){box(g,x-1,y-1,w+2,h+2,'#14101f');box(g,x,y,w,h,'#5a1f2e');const n=Math.ceil(w*clamp(v,0,1));box(g,rev?x+w-n:x,y,n,h,c1);box(g,rev?x+w-n:x,y,n,2,c2)}
function drawHUD(g){const G=Gm,n=G.players.length;const slot=n<3?[6,W-150]:[6,168,W-150];
 dith(g,0,0,0,0,['#000','#000']);g.fillStyle='rgba(14,9,28,.55)';g.fillRect(0,0,W,33);g.fillStyle='rgba(14,9,28,.28)';g.fillRect(0,33,W,2);
 G.players.forEach((p,i)=>{const x=slot[i];box(g,x,3,28,27,p.C.dark);box(g,x+1,4,26,25,mix(p.C.col,'#1a1026',.45));g.globalAlpha=p.lives>0?1:.35;g.drawImage(PORT[p.cat],x+1,5);g.globalAlpha=1;
  text(g,p.C.name,x+32,4,'#fff');text(g,String(p.score).padStart(6,'0'),x+144,4,'#ffe14a',{align:'r'});bar(g,x+33,14,110,6,p.hp/p.C.hp,p.hp<p.C.hp*.28?(G.t&8?'#e2584e':'#ffb0a0'):'#f0b03a','#ffe9a0');
  text(g,'♥X'+Math.max(0,p.lives),x+32,23,'#ff9ab0');const m=SPR.milk;for(let k=0;k<Math.min(p.calls,4);k++)g.drawImage(m.c,2,4,12,22,x+60+k*8,20,7,12);
  if(p.wep)text(g,ITEMS[p.wep.k].n+(p.wep.uses>1?' '+p.wep.uses:''),x+144,23,'#d0c8e0',{align:'r'});else if(p.rage>0)bar(g,x+103,24,40,4,p.rage/720,'#7ad06a','#d0ffb0');if(p.lives<=0)text(g,'NAPPING',x+88,23,'#d0c8e0',{align:'c'})});
 if(G.boss&&!G.won){const e=G.boss,x=100,w=W-200;text(g,e.V.n,W/2,H-22,'#fff',{align:'c',outline:'#1a1026'});bar(g,x,H-11,w,6,e.hp/e.max,'#d6443a','#ff9a7a')}
 else if(G.last&&n<3){const e=G.last.e,x=n===1?W/2-52:W/2-60;text(g,e.V.n,W/2+(n===1?22:0),4,'#ffd0c0',{align:'c'});bar(g,(n===1?W/2-30:W/2-55),14,n===1?104:110,5,e.hp/e.max,'#d6443a','#ff9a7a')}
 if(G.go&&G.goT<400&&(G.goT>>4)%3<2){const x=W-66;text(g,'GO',x,H/2-46,'#ffe14a',{scale:3,outline:'#1a1026',ow:2});g.fillStyle='#1a1026';poly(g,[x+38,H/2-52,x+58,H/2-36,x+38,H/2-20],'#1a1026');poly(g,[x+40,H/2-47,x+54,H/2-36,x+40,H/2-25],'#ff8a3a')}
 if(G.banner>0&&G.boss){const t=170-G.banner,s=G.boss.V.n,k=clamp(t/14,0,1)*clamp(G.banner/14,0,1),hh=Math.round(30*k);box(g,0,H/2-20-hh/2,W,hh,'#7c1626');box(g,0,H/2-20-hh/2,W,1,'#ffb03a');box(g,0,H/2-20+hh/2,W,1,'#ffb03a');if(k>=1)text(g,s,W/2+(1-k)*200,H/2-27,'#fff',{align:'c',scale:2,outline:'#3a0814'})}}
