// Enemy sprites: drawn from shaded shapes, one function per creature, posed by numbers. All face right.
'use strict';
const OL='#1d1a2b';
const FW=170,FH=130,FAX=85,FAY=112;
const an=(x,y,l,a)=>[x+Math.sin(a*D2R)*l,y+Math.cos(a*D2R)*l]; // angle 0 = straight down, 90 = forward
function limb(p,x,y,a1,l1,a2,l2,r,ramp,ol){const[kx,ky]=an(x,y,l1,a1),[ex,ey]=an(kx,ky,l2,a2);p.part([['c',x,y,r,kx,ky,r*.85,ramp],['c',kx,ky,r*.85,ex,ey,r*.75,ramp]],ol);return[ex,ey]}
const legW=(i)=>{const s=Math.sin(i/6*6.283);return{l1:s*28,l2:-s*28,u1:Math.max(0,Math.cos(i/6*6.283))*4,u2:Math.max(0,-Math.cos(i/6*6.283))*4}};
const VAR={
 rat:[{f:['#5b4c4a','#85726b','#ab978b'],b:'#cbb9a5',v:['#7c2230','#b8323c','#e2584e'],s:'#e6c14a'},   // Nibbles
      {f:['#3a3b4a','#575a6c','#7d8194'],b:'#a4a8b8',v:['#1f4a5a','#2f7483','#56a8a6'],s:'#d9d4c8'},   // Whiffy
      {f:['#7a6a55','#ab9878','#d6c7a2'],b:'#efe5c8',v:['#6b3f8f','#c04f8a','#f0a13a'],s:'#5fc0a0',hip:1}, // Patchouli
      {f:['#2b2630','#443c4a','#665a6b'],b:'#8a7d8c',v:['#23232b','#3a3a44','#5a5a66'],s:'#d23a3a'}],  // bodyguard
 dog:[{f:['#4e4c50','#77757a','#a5a3a6'],n:['#a5333b','#d6544a','#f0836a']},{f:['#6b4a30','#96693f','#c39461'],n:['#2d6a57','#46977a','#83c9a0']}],
 gull:[{b:['#a9b4c4','#e6ebf0','#ffffff'],w:['#6c7a8e','#93a2b5','#b9c6d4']},{b:['#6f665f','#a89a8c','#cfc3b3'],w:['#51473f','#756859','#97866f']}],
 hog:[{q:['#3d2f2a','#6a5140','#a08058'],f:['#a57f58','#d2aa7a','#ecd0a0']},{q:['#4a2036','#7b3350','#c06a72'],f:['#a57f58','#d2aa7a','#ecd0a0']}],
 badger:[{c:['#4b3a22','#7a5f36','#a4854e'],hat:1},{c:['#26402f','#3c6345','#5d8c60'],hat:1}]
};
const ART={
 rat(p,q,v){const F=v.f,V=v.v,y=-(q.y||0),L=q.lean||0,hx=7+L*.55,hy=-37+y+Math.abs(L)*.12+(q.hd||0),bx=L*.3,pink=['#b06a70','#d98f8c','#f2b7a8'];
  // tail
  let tx=-7,ty=-10+y;const tp=[];for(let i=0;i<7;i++){const nx=tx-3.4,ny=ty+Math.sin(i*.9+(q.tw||0))*2.4+(i<3?1.2:-.6);tp.push(['c',tx,ty,1.9-i*.17,nx,ny,1.8-i*.17,pink]);tx=nx;ty=ny}if(q.rot!==-90)p.part(tp,OL);
  const a=limb(p,bx+3,-28+y,q.b1??20,8,q.b2??60,8,2.6,[F[0],F[0],F[1]],OL);p.part([['e',a[0],a[1],2.6,2.6,pink]],OL);
  const leg=(x,ang,u)=>{const[ex,ey]=limb(p,x,-12+y,ang*.6+10,5,ang*.8-10,6-u,3,F,OL);p.part([['c',ex-1,ey+1,1.6,ex+6,ey+1.4,1.6,pink]],OL)};
  leg(3,q.l2||0,q.u2||0);leg(-3,q.l1||0,q.u1||0);
  p.part([['e',bx,-19+y,9,11,F],['e',bx+3,-16+y,6.5,8.5,v.b]],OL);
  if(v.hip){p.part([['p',[bx-9,-30+y,bx+8,-30+y,bx+10,-13+y,bx+4,-9+y,bx-10,-12+y],V[1]]],OL);[[-6,-26,0],[-1,-22,2],[4,-26,0],[6,-18,2],[-5,-17,2],[0,-14,0],[2,-28,2],[-7,-21,1],[5,-13,2]].forEach(([x,yy,c])=>p.rect(bx+x,yy+y,3,2,V[c]))}
  else p.part([['p',[bx-9,-29+y,bx-1,-30+y,bx+1,-20+y,bx-2,-11+y,bx-9,-13+y],V]],OL);
  // head
  p.part([['e',hx-8,hy-7,5,5.5,F],['e',hx-7.5,hy-6.5,3,3.6,pink]],OL);
  p.part([['e',hx,hy,8,7,F],['c',hx+3,hy+1,5.5,hx+13,hy+3,2.6,F]],OL);
  p.part([['e',hx+16,hy+1.6,1.7,1.6,pink]],OL);
  if(q.open){p.part([['p',[hx+4,hy+5,hx+13,hy+5.5,hx+9,hy+10,hx+4,hy+8],'#7a2338']],OL)}
  p.rect(hx+11,hy+6,2,q.open?3:2,'#fff7e0');
  p.rect(hx-1,hy+7,1,1,F[0]);p.line(hx+10,hy+4,hx+17,hy+7,'#d8cfc4');
  if(q.ko){p.line(hx+3,hy-3,hx+6,hy,OL);p.line(hx+6,hy-3,hx+3,hy,OL)}else{p.rect(hx+3,hy-2,3,3,'#fff2b0');p.rect(hx+5,hy-1,1,2,'#c01f2e');p.line(hx+1,hy-4,hx+6,hy-2,OL)}
  p.part([['p',[hx-7,hy-6,hx+1,hy-9,hx+7,hy-5,hx+7,hy-3,hx-7,hy-3],v.s]],OL);if(v.hip)p.rect(hx-2,hy-6,2,2,'#e25b8a');else p.part([['p',[hx-7,hy-5,hx-13,hy-3,hx-12,hy,hx-7,hy-3],v.s]],OL);
  const e=limb(p,bx-4,-27+y,q.a1??-5,8,q.a2??50,9,3,F,OL);p.part([['e',e[0],e[1],2.9,2.9,pink]],OL);if(q.item){const[ix,iy]=[e[0]+2,e[1]-3];gem(p,ix,iy)}},
 dog(p,q,v){const F=v.f,y=-(q.y||0),S=q.st||0,D=[F[0],F[0],F[1]],hy=-37+y+(q.hd||0),hx=24+S*.5;
  const leg=(x,a,b,rp,by)=>{const[ex,ey]=limb(p,x,-22+y+by,a,11,b,11,2.4,rp,OL);p.part([['c',ex,ey,1.8,ex+3,ey+.4,1.7,rp]],OL)};
  let tx=-19-S*.3,ty=-27+y;const T=[];for(let i=0;i<6;i++){const nx=tx-3.2,ny=ty+(q.tail??1.6)+Math.sin(i+(q.tw||0));T.push(['c',tx,ty,2-i*.15,nx,ny,1.9-i*.15,F]);tx=nx;ty=ny}p.part(T,OL);
  // the string
  let sx=16,sy=-33+y;for(let i=0;i<22;i++){const ny=sy+Math.min(2.2,i*.16)+Math.sin(i*.7+(q.tw||0))*.8;p.line(sx,sy,sx-2.4,Math.min(ny,-1),i%2?'#d9b36a':'#a87d3c');sx-=2.4;sy=Math.min(ny,-1)}
  leg(15+S*.3,q.f2||0,q.f2b??(q.f2||0)*.5,D,-1);leg(-13-S*.3,(q.h2||0)+18,(q.h2b??q.h2??0)-16,D,-1);
  p.part([['e',11+S*.2,-28+y,11,9,F],['e',-12-S*.2,-27+y,9,7,F],['c',10,-30+y,6,-10,-29+y,5,F]],OL);
  for(let i=0;i<7;i++)p.line(-16+i*5,-34+y+(i%2),-18+i*5,-37+y+(i%3),F[2]); // scruffy back
  leg(11+S*.3,q.f1||0,q.f1b??(q.f1||0)*.5,F,0);leg(-15-S*.3,(q.h1||0)+18,(q.h1b??q.h1??0)-16,F,0);
  p.part([['c',15,-31+y,6,hx-2,hy+2,5,F]],OL);
  p.part([['c',17,-36+y,3.4,23,-27+y,3.4,v.n]],OL);p.part([['p',[18,-27+y,25,-29+y,24,-20+y],v.n]],OL);
  p.part([['e',hx-1,hy,6,5.5,F],['c',hx+2,hy+1,4.2,hx+14,hy+(q.open?0:2),2.4,F]],OL);
  if(q.open)p.part([['c',hx+3,hy+6,2,hx+11,hy+8,1.5,F]],OL),p.rect(hx+4,hy+4,8,2,'#a02a3c'),p.rect(hx+6,hy+3,1,2,'#fff'),p.rect(hx+10,hy+3,1,2,'#fff');
  p.part([['e',hx+16,hy+(q.open?-1:1),1.8,1.6,'#25202c']],OL);
  p.part([['p',[hx-6,hy-4,hx-1,hy-6,hx-6,hy+6,hx-10,hy+3],D]],OL);
  p.rect(hx+2,hy-2,2,2,q.ko?F[0]:'#ffe9a0');if(!q.ko)p.px(hx+3,hy-1,OL);p.line(hx,hy-4,hx+4,hy-3,F[2]);p.line(hx+5,hy+5,hx+3,hy+8,F[2])},
 gull(p,q,v){const y=-(q.y||0),B=v.b,Wg=v.w,f=q.f??0,a=(q.a||0)*D2R,hx=12,hy=-20+y+(q.hd||0);
  const wing=(o,rp)=>{const tipx=-10-Math.abs(f)*4,tipy=-14+y-f*20;p.part([['p',[4+o,-18+y,-6+o,-19+y,tipx+o-4,tipy,tipx+o+3,tipy+3,-1+o,-10+y+f*2,7+o,-12+y],rp]],OL);p.part([['p',[tipx+o-4,tipy,tipx+o+3,tipy+3,tipx+o+2,tipy+(f>0?6:0),tipx+o-4,tipy+(f>0?4:-2)],'#2b2a38']],OL)};
  if(!q.fold)wing(5,[Wg[0],Wg[0],Wg[0]]);
  if(q.stand){p.line(-1,-7+y,-1,-1+y,'#d98a7a');p.line(3,-7+y,3,-1+y,'#d98a7a');p.rect(-1,-1+y,4,1,'#d98a7a');p.rect(3,-1+y,4,1,'#d98a7a')}
  p.part([['p',[-10,-16+y,-22,-15+y,-21,-10+y,-9,-9+y],Wg]],OL);
  p.part([['e',0,-13+y,12,7,B],['e',9,-17+y,5.5,6,B]],OL);
  p.part([['e',hx,hy,5.6,5.2,B]],OL);
  p.part([['c',hx+5,hy+.5,2.4,hx+13,hy+(q.open?-1:1),1.6,['#c98a1e','#f2b632','#ffd866']]],OL);if(q.open)p.part([['c',hx+5,hy+4,1.5,hx+11,hy+6,1.2,'#e0a02a']],OL);p.rect(hx+11,hy+2,2,1,'#d23a2a');
  p.rect(hx+1,hy-2,3,2,q.ko?B[0]:'#ffe14a');if(!q.ko)p.px(hx+3,hy-1,OL);p.line(hx,hy-4,hx+4,hy-3,OL);
  if(q.fold){p.part([['p',[4,-19+y,-14,-15+y,-20,-11+y,-4,-9+y,6,-12+y],Wg]],OL)}else wing(0,Wg)},
 hog(p,q,v){const Q=v.q,F=v.f,y=-(q.y||0);
  if(q.roll!==undefined){const S=[];for(let i=0;i<14;i++){const a=i/14*6.283+q.roll;S.push(['p',[Math.cos(a-.2)*10,-13+y+Math.sin(a-.2)*10,Math.cos(a)*16,-13+y+Math.sin(a)*16,Math.cos(a+.2)*10,-13+y+Math.sin(a+.2)*10],Q[i%2+1]])}S.push(['e',0,-13+y,11.5,11.5,Q]);p.part(S,OL);for(let i=0;i<9;i++){const a=i*.7+q.roll;p.line(Math.cos(a)*4,-13+y+Math.sin(a)*4,Math.cos(a)*9,-13+y+Math.sin(a)*9,Q[2])}return}
  for(const x of[-7,-1,6])p.part([['c',x,-6+y,2.2,x+((q.w||0)*(x===-1?-3:3)),-2+y,2,F]],OL);
  p.part([['e',9,-10+y,8,7,F],['c',12,-9+y,4.5,20,-8+y,1.6,F]],OL);p.part([['e',21,-8.5+y,1.9,1.8,'#2a2230']],OL);
  const S=[['e',-2,-13+y,13,11.5,Q]];for(let i=0;i<12;i++){const a=2.7+i*.31;S.push(['p',[-2+Math.cos(a-.16)*12,-13+y+Math.sin(a-.16)*11,-2+Math.cos(a-.12)*18,-13+y+Math.sin(a-.12)*16,-2+Math.cos(a+.16)*12,-13+y+Math.sin(a+.16)*11],Q[1+i%2]])}p.part(S,OL);
  for(let i=0;i<12;i++)p.line(-12+(i*7)%20,-20+(i*5)%14+y,-14+(i*7)%20,-23+(i*5)%14+y,Q[i%2?2:0]);
  p.rect(12,-12+y,2,2,q.ko?F[0]:'#1d1a2b');p.line(10,-15+y,15,-13+y,OL);p.part([['e',6,-15+y,2.6,2.8,F]],OL);
  p.part([['c',5,-24+y,2,10,-20+y,2,['#a5333b','#d6544a','#f0836a']]],OL)},
 badger(p,q,v){const y=-(q.y||0),L=q.lean||0,G=['#4a4a55','#73737f','#a0a0aa'],K='#24222c',big=v.abbot,C=v.c,bx=L*.4,hx=10+L*.8,hy=-56+y+Math.abs(L)*.25+(q.hd||0);
  const claw=(x,y0)=>{p.part([['e',x,y0,5,4.6,['#24222c','#383541','#55515f']]],OL);p.rect(x+3,y0+2,3,1,'#f2e8d0');p.rect(x+4,y0,3,1,'#f2e8d0');p.rect(x+3,y0-2,3,1,'#f2e8d0')};
  const b=limb(p,bx+8,-44+y,q.b1??15,13,q.b2??45,12,5.4,big?C:G,OL);claw(b[0],b[1]);
  const leg=(x,a,u)=>{const[ex,ey]=limb(p,x,-17+y,a*.6,8,a*.5-4,7-u,6,G,OL);p.part([['c',ex,ey+1,2.6,ex+7,ey+1.4,2.4,['#24222c','#383541','#55515f']]],OL)};
  if(!big||q.ko){leg(6,q.l2||0,q.u2||0);leg(-6,q.l1||0,q.u1||0)}
  p.part([['e',bx,-31+y,18,20,G]],OL);
  if(big){p.part([['p',[bx-14,-52+y,bx+12,-52+y,bx+19,-24+y,bx+21,-2+y,bx-22,-2+y,bx-18,-26+y],C]],OL);p.line(bx+3,-46+y,bx+7,-4+y,C[0]);p.line(bx-8,-42+y,bx-12,-4+y,C[0]);p.line(bx+13,-30+y,bx+15,-4+y,C[2]);p.part([['c',bx-18,-24+y,1.6,bx+18,-23+y,1.6,['#a87d3c','#d9b36a','#f4dca0']]],OL);p.line(bx+10,-22+y,bx+12,-10+y,'#d9b36a')}
  else{p.part([['p',[bx-17,-44+y,bx-3,-50+y,bx+1,-30+y,bx-3,-15+y,bx-17,-17+y],C]],OL);p.part([['e',bx+8,-28+y,9,13,['#73737f','#a0a0aa','#c9c9d0']]],OL);p.rect(bx-9,-25+y,6,1,C[0]);p.rect(bx-9,-36+y,1,20,C[0])}
  // striped head
  if(big)p.part([['e',hx-6,hy-2,14,14,C]],OL);
  p.part([['e',hx-8,hy-8,3.4,3.4,K],['e',hx-7.5,hy-8,1.6,1.8,'#f2efe6']],OL);
  p.part([['e',hx,hy,11,10,['#c8c4bc','#f2efe6','#ffffff']],['c',hx+4,hy+3,7.5,hx+16,hy+6,3.6,['#c8c4bc','#f2efe6','#ffffff']]],OL);
  for(let i=0;i<20;i++){const t=i/19;p.rect(hx-9+t*22,hy-6+t*t*7,2,5-t*2,K)}
  p.part([['e',hx+19,hy+5,2.6,2.2,K]],OL);p.rect(hx+3,hy-2,3,2,q.ko?'#73737f':'#ff6a4a');if(!q.ko)p.px(hx+5,hy-1,'#fff');
  if(q.open){p.part([['p',[hx+4,hy+9,hx+16,hy+9,hx+12,hy+15,hx+5,hy+14],'#7a2338']],OL);p.rect(hx+14,hy+9,2,2,'#fff');p.rect(hx+7,hy+9,2,2,'#fff')}else p.line(hx+6,hy+10,hx+15,hy+9,K);
  if(v.hat){p.part([['p',[hx-10,hy-7,hx-6,hy-13,hx+5,hy-13,hx+9,hy-8],C],['c',hx+4,hy-8,1.4,hx+14,hy-7,1.2,C]],OL)}
  const a=limb(p,bx-9,-44+y,q.a1??-8,13,q.a2??30,12,6,big?C:G,OL);
  if(big&&!q.ko){const s=q.staff??0,cx=a[0]+4,cy=a[1],dx=Math.sin(s*D2R),dy=-Math.cos(s*D2R);const x2=cx+dx*42,y2=cy+dy*42;p.part([['c',cx-dx*26,cy-dy*26,1.5,x2,y2,1.5,['#6b4a26','#96693f','#c39461']]],OL);p.part([['e',x2+dy*-5,y2-3,7,7,['#b9892c','#f0c545','#fff0a0']]],OL);p.part([['e',x2+dy*-5,y2-3,3,3,['#3a8f86','#62d0be','#d0fff0']]],OL)}
  claw(a[0],a[1])},
 hoover(p,q){const y=-(q.y||0),P=['#4a1f63','#7b3a9c','#b06ad0'],G=['#3a3844','#5e5b6a','#8d8a9a'],t=q.tilt||0,puff=q.puff||0,by=-(q.b||0);
  // cable
  let sx=-20,sy=-8;for(let i=0;i<16;i++){const nx=sx-2.6,ny=Math.min(-1,sy+Math.sin(i*.8+(q.tw||0))*2.2+.5);p.line(sx,sy,nx,ny,OL);p.line(sx,sy+1,nx,ny+1,'#6e6a7a');sx=nx;sy=ny}p.part([['p',[sx-6,sy-3,sx,sy-3,sx,sy+3,sx-6,sy+3],'#eae4d4']],OL);p.rect(sx-9,sy-2,2,1,'#e0b050');p.rect(sx-9,sy+1,2,1,'#e0b050');
  const X=(u,v)=>[u*Math.cos(t*D2R)-v*Math.sin(t*D2R)-4,u*Math.sin(t*D2R)+v*Math.cos(t*D2R)-12+y];
  const poly=(a,r)=>{const o=[];for(let i=0;i<a.length;i+=2)o.push(...X(a[i],a[i+1]));p.part([['p',o,r]],OL)};
  poly([-5,-60,-1,-60,2,-92,-4,-92],G);poly([-6,-90,8,-94,9,-89,-5,-85],['#2a2833','#403d4b','#5e5b6a']); // handle
  const c=X(-7,-36);p.part([['e',c[0],c[1],14+puff,25+puff*.6,P,t*D2R]],OL); // bag
  for(const k of[-14,-4,6]){const a=X(-18-puff,-36+k),b=X(4+puff,-38+k);p.line(a[0]+3,a[1],b[0]-3,b[1],P[0])}
  const l=X(-8,-42);p.part([['e',l[0],l[1],8,6.5,['#c9a23a','#f0c545','#fff0a0']]],OL);p.rect(l[0]-3,l[1]-3,6,1,'#7a2338');p.rect(l[0]-3,l[1]-3,1,3,'#7a2338');p.rect(l[0]-3,l[1],6,1,'#7a2338');p.rect(l[0]+2,l[1],1,3,'#7a2338');p.rect(l[0]-3,l[1]+3,6,1,'#7a2338');
  poly([-8,-20,12,-20,16,-4,-12,-4],G);
  // motor head with the face
  p.part([['p',[-20,-24+y,14,-28+y+by*.3,30,-16+y+by,33,-4+y+by*.4,-24,-4+y],P]],OL);
  p.part([['e',-15,-5+y,5,5,G],['e',-15,-5+y,2,2,'#c9c6d4']],OL);
  p.part([['e',13,-20+y,7,6,['#d8c25a','#ffe98a','#fffbe0']]],OL);p.part([['e',15+(q.look||0),-19+y,2.6,3,'#c01f2e']],OL);p.line(6,-27+y,20,-24+y,OL);p.line(6,-26+y,20,-23+y,OL);
  const m=q.open||0;p.part([['p',[8,-12+y,34,-12+y+by-m,37,-1+y,6,-1+y],'#2a1230']],OL);
  for(let i=0;i<6;i++){p.part([['p',[9+i*4.4,-12+y+by*.5-m*(i/6),13+i*4.4,-12+y+by*.5-m*((i+1)/6),11+i*4.4,-7+y-m*.5],'#fff7e0']],OL)}
  for(let i=0;i<7;i++)p.rect(8+i*4,-3+y+((i+(q.k||0))%2),2,3,i%2?'#e2584e':'#f0c545')},
 bunny(p,q){const y=-(q.y||0),D=['#6d6976','#97929f','#c4c0c8'];p.part([['e',0,-8+y,9,8,D],['e',-7,-5+y,5,5,D],['e',7,-6+y,5,5,D],['c',-2,-14+y,2.4,-5,-23+y,2,D],['c',3,-14+y,2.4,4,-24+y,2,D]],OL);for(let i=0;i<9;i++)p.px(-10+(i*7+(q.k||0)*3)%20,-14+(i*5)%13+y,D[i%2?2:0]);p.rect(2,-10+y,2,3,'#ff5a4a');p.rect(6,-10+y,2,3,'#ff5a4a');p.rect(3,-5+y,4,1,OL)},
 rex(p,q){const y=-(q.y||0),L=q.lean||0,F=['#a97f58','#dcb487','#f6dcb2'],S=['#1f2236','#343a58','#4d5680'],bx=L*.35,hx=12+L*.7,hy=-64+y+Math.abs(L)*.2+(q.hd||0),Wt=['#cfc7bd','#f4efe6','#ffffff'];
  const paw=(e)=>{p.part([['e',e[0],e[1],5.4,5,F]],OL);p.rect(e[0]+3,e[1]-1,3,1,F[0]);p.rect(e[0]+3,e[1]+2,2,1,F[0])};
  const b=limb(p,bx+11,-52+y,q.b1??10,13,q.b2??50,13,6.4,S,OL);paw(b);
  if(q.laser){p.part([['c',b[0]+4,b[1]-2,1.6,b[0]+12,b[1]-3,1.6,['#8f8b9c','#c9c6d4','#fff']]],OL);p.rect(b[0]+13,b[1]-4,2,2,'#ff2a3a')}
  const leg=(x,a,u)=>{const[ex,ey]=limb(p,x,-20+y,a*.6,9,a*.5-3,9-u,6.6,S,OL);p.part([['c',ex-1,ey+1,2.8,ex+8,ey+1.4,2.6,['#15131d','#2a2733','#6a6678']]],OL)};
  leg(8,q.l2||0,q.u2||0);leg(-7,q.l1||0,q.u1||0);
  p.part([['e',bx+1,-39+y,21,22,S],['e',bx+1,-49+y,20,14,S]],OL);
  for(let k=-16;k<=8;k+=5)p.line(bx+k-1,-56+y+Math.abs(k)*.4,bx+k-(k<0?2:0),-22+y,S[2]); // pinstripes
  p.part([['p',[bx+5,-60+y,bx+20,-56+y,bx+19,-36+y,bx+12,-30+y],Wt]],OL);p.part([['p',[bx+13,-54+y,bx+17,-54+y,bx+18,-38+y,bx+14,-33+y,bx+11,-39+y],['#7c2230','#b8323c','#e2584e']]],OL);
  p.part([['p',[bx+2,-62+y,bx+8,-59+y,bx+13,-30+y,bx+3,-42+y],S]],OL);p.rect(bx+6,-24+y,2,2,'#f0c545');
  p.part([['c',hx-9,hy+12,3,hx+9,hy+14,3,['#b9892c','#f0c545','#fff0a0']]],OL);p.part([['e',hx+7,hy+17,3,3,['#b9892c','#f0c545','#fff0a0']]],OL);
  // bulldog head: jowls, underbite
  p.part([['e',hx-2,hy,14,12,F]],OL);p.part([['p',[hx-13,hy-7,hx-6,hy-13,hx-5,hy-3,hx-12,hy+1],[F[0],F[0],F[1]]]],OL);p.part([['p',[hx+3,hy-11,hx+10,hy-11,hx+11,hy-4,hx+6,hy-5],[F[0],F[0],F[1]]]],OL);
  p.part([['c',hx,hy+9+(q.open?4:0),4.6,hx+13,hy+9+(q.open?4:0),4,F]],OL);if(q.open)p.rect(hx,hy+6,14,5,'#7a2338');
  p.rect(hx+2,hy+4+(q.open?3:0),2,4,'#fffbe8');p.rect(hx+13,hy+4+(q.open?3:0),2,4,'#fffbe8');
  p.part([['e',hx+3,hy+4,6,5,F],['e',hx+13,hy+4,4.6,5,F]],OL);p.part([['e',hx+10,hy-1,3.6,2.6,'#25202c']],OL);p.px(hx+9,hy-2,'#8d8a9a');
  for(let i=0;i<3;i++)p.line(hx+1,hy-6+i*2,hx+8,hy-7+i*2,F[0]);
  if(q.ko){p.line(hx-2,hy-4,hx+2,hy,OL);p.line(hx+2,hy-4,hx-2,hy,OL)}else{p.rect(hx-2,hy-3,4,3,'#fff');p.rect(hx,hy-3,2,2,'#c01f2e');p.line(hx-4,hy-6,hx+3,hy-3,OL);p.rect(hx+13,hy-4,2,2,'#fff');p.px(hx+14,hy-4,'#c01f2e')}
  if(!q.open)p.part([['c',hx+14,hy+8,1.7,hx+23,hy+7,1.7,Wt],['e',hx+24,hy+5.4,2,2,Wt],['e',hx+24,hy+8.4,2,2,Wt]],OL); // bone instead of a cigar
  const a=limb(p,bx-12,-52+y,q.a1??-10,13,q.a2??25,13,7.2,S,OL);
  if(q.gun){p.part([['c',a[0]-4,a[1]-1,4.6,a[0]+22,a[1]-3,4,['#2f6d3a','#4fa454','#8fdc7a']],['c',a[0]+2,a[1]+2,2.4,a[0]+1,a[1]+9,2.4,['#2a2733','#403d4b','#6a6678']]],OL);p.part([['e',a[0]+3,a[1]-9,6,6,['#8f8b9c','#c9c6d4','#fff']]],OL);p.rect(a[0]+1,a[1]-11,4,4,'#d6f04a');p.part([['e',a[0]+25,a[1]-3.4,2,3.6,'#15131d']],OL)}
  paw(a)}
};
function gem(p,x,y){p.part([['p',[x,y-7,x+4,y-3,x+4,y+3,x,y+6,x-4,y+3,x-4,y-3],['#7a3fae','#b678e6','#f0ccff']]],OL);p.line(x-1,y-5,x-1,y+3,'#f0ccff')}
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
VAR.badger.push({c:['#3d2a1c','#6a4a30','#8f6a46'],abbot:1});VAR.hoover=VAR.bunny=VAR.rex=[{}];
const _ff={};
function foeFrame(kind,vi,anim,i){const k=kind+vi+anim+i;let c=_ff[k];if(c)return c;
 const q=FOE_ANIMS[kind][anim][i][1],p=new Pix(FW,FH,FAX,FAY);ART[kind](p,q,VAR[kind][vi]);c=p.canvas();
 if(q.rot){ // topple the whole sprite, then sit it back on the floor
  const s=c.getContext('2d').getImageData(0,0,FW,FH),a=new Uint32Array(s.data.buffer),up=epx(epx(a,FW,FH),FW*2,FH*2),o=new Uint32Array(FW*FH),r=q.rot*D2R,ca=Math.cos(r),sa=Math.sin(r),cy=FAY-(kind==='badger'||kind==='rex'?34:20);let bot=0;
  for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const u=x+.5-FAX,v=y+.5-cy,X=Math.floor((FAX+u*ca+v*sa)*4),Y=Math.floor((cy-u*sa+v*ca)*4);if(X>=0&&Y>=0&&X<FW*4&&Y<FH*4){const e=up[Y*FW*4+X];if(e){o[y*FW+x]=e;bot=y}}}
  const[d,g]=mk(FW,FH),n=new Uint32Array(FW*FH),dy=anim==='down'?FAY-1-bot:0;for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const Y=y-dy;if(Y>=0&&Y<FH)n[y*FW+x]=o[Y*FW+x]}
  g.putImageData(new ImageData(new Uint8ClampedArray(n.buffer),FW,FH),0,0);c=d}
 return _ff[k]=c}
