// Rats, dogs, gulls, hedgehogs and dust bunnies. All face right, feet at y = 0.
'use strict';
const D2=Math.PI/180,FW=200,FH=156,FAX=100,FAY=138;
const joint=(x,y,l,a)=>[x+Math.sin(a*D2)*l,y+Math.cos(a*D2)*l];
const PINK=['#7d4650','#a5626a','#c98084','#e3a09c','#f3c0b4','#fbdccc'];
const LINE={};
const VAR={
 rat:[{line:'#33211f',f:['#4a3432','#614743','#7b5e56','#94766a','#ab8f7e','#c5ad97'],b:['#8a6d60','#a98d7a','#c6ad94','#dcc7ab','#ebdcc2','#f6ecd8'],c:['#4c1420','#741d2b','#9c2b34','#c03f3f','#d85e50','#ee8a6c'],kit:'track'},
  {line:'#1e2230',f:['#343748','#474b5e','#5d6276','#757b8f','#9197a8','#b0b6c2'],b:['#70758a','#8d93a4','#abb0bd','#c5c9d2','#dcdfe4','#eef0f2'],c:['#12343f','#1a4b58','#256674','#35828d','#539fa5','#86c2be'],kit:'hood'},
  {line:'#43301f',f:['#6f583f','#8b7153','#a98d69','#c3a981','#d9c39c','#ebdcba'],b:['#b39a78','#cdb793','#e2cfae','#efe1c5','#f8efda','#fffaec'],c:['#4b2470','#7a3292','#b8437f','#de6b57','#eea64c','#f7dc7a'],kit:'hippy'},
  {line:'#17141f',f:['#2a2531','#3a3442','#4c4555','#61596a','#7a7182','#978f9d'],b:['#5b5464','#756d7e','#918999','#aba4b1','#c4bec8','#dcd8de'],c:['#14141c','#1f202b','#2d2f3d','#3e4152','#565a6d','#777c90'],kit:'suit'}],
 dog:[{line:'#24222a',f:['#38363f','#4d4b55','#65636d','#7f7d86','#9b99a0','#bab8bc'],b:['#7c7a82','#96949b','#afadb2','#c6c4c7','#dad8d9','#ebeaea'],n:['#5a1822','#852430','#b0373c','#cf5049','#e67a60','#f4a883']},
  {line:'#38220f',f:['#56351d','#714a29','#8f6338','#ab7d4b','#c59a66','#deba89'],b:['#a37b52','#bd976b','#d4b288','#e6caa3','#f1ddbf','#f9eeda'],n:['#163f35','#225a49','#33775e','#4b9477','#74b395','#a7d3b6']}],
 gull:[{line:'#2d3344',b:['#7f8ba0','#a3aec0','#c6cedb','#e2e7ed','#f4f6f8','#ffffff'],w:['#4c5870','#606e88','#7886a0','#929fb6','#aeb9ca','#cbd3de'],leg:'#d98a86'},
  {line:'#33261f',b:['#7a6858','#97846f','#b39f88','#ccbaa2','#e0d2bd','#f1e8d8'],w:['#40332a','#574638','#705c49','#8b745d','#a68f76','#c3af96'],leg:'#c79a7a'}],
 hog:[{line:'#2e1f18',q:['#33231c','#54392a','#7f5a3e','#b48c60','#dcbf90','#f4e4c0'],f:['#6d4c36','#8f6847','#b0875e','#cba67a','#e2c69c','#f3e0c0'],n:['#5a1822','#852430','#b0373c','#cf5049','#e67a60','#f4a883']},
  {line:'#2f1020',q:['#35121f','#601f31','#97333d','#d0643f','#eea455','#fbdc90'],f:['#6d4c36','#8f6847','#b0875e','#cba67a','#e2c69c','#f3e0c0'],n:['#14141c','#1f202b','#2d2f3d','#3e4152','#565a6d','#777c90']}],
 bunny:[{line:'#3b3845',f:['#56525f','#6d6976','#86828e','#a09ca6','#bab7be','#d5d2d6']}]
};
const ringed=ramp=>skin(ramp,{mark:q=>((Math.floor(q.u*.9)%3)===0?{dt:-.8}:null)});
function paw(p,x,y,a,ramp,sep,s=1){ // small hand with three fingers pointing along angle a
 const f=[];for(const k of[-32,0,32]){const[ex,ey]=joint(x,y,3.6*s,a+k);f.push(C(x,y,1.5*s,ex,ey,1*s,skin(ramp)))}f.push(E(x,y,2.3*s,2.2*s,skin(ramp)));p.layer(f,{sep,k:.7});for(const k of[-16,16]){const[ex,ey]=joint(x,y,3.4*s,a+k),[ix,iy]=joint(x,y,2.2*s,a+k);p.px(ex,ey,ramp[0]);p.px(ix,iy,ramp[1])}}
const ART={};
ART.rat=(p,q,v)=>{const F=fur(v.f),up=-(q.y||0),L=q.lean||0,bx=L*.3,hx=7+L*.6,hy=-36+up+Math.abs(L)*.14+(q.hd||0),kit=v.kit,dk=v.f[0],T=PINK;
 const clo=cloth(v.c,{mark:({u,v:w,x,y,nx})=>{
  if(kit==='hippy'){const X=x-bx+1,Y=y-up+21,r=Math.hypot(X,Y),a=Math.atan2(Y,X),s=Math.floor((r*.55+a*1.7)%6+6)%6;return{t:s,dt:0}}
  if(kit==='suit'&&Math.abs(((x-bx)*1+40)%5)<.9)return{dt:.9};return null}});
 const sl=kit==='hippy'?F:clo,far={dim:-1.2};
 // tail with rings
 if(q.rot!==-90){let tx=-6,ty=-8+up;const t=[];for(let i=0;i<9;i++){const nx=tx-3.1,ny=Math.min(-1.5,ty+Math.sin(i*.75+(q.tw||0))*2.1+(i<4?1.3:-.9));t.push(C(tx,ty,2.3-i*.2,nx,ny,2.1-i*.2,ringed(T),{s:i}));tx=nx;ty=ny}p.layer(t,{dim:-.2})}
 // far limbs
 const farArm=()=>{const a=q.b1??20,b=q.b2??60,[kx,ky]=joint(bx+4,-27+up,8,a),[ex,ey]=joint(kx,ky,7,b);p.layer([C(bx+4,-27+up,3.2,kx,ky,2.7,sl),C(kx,ky,2.7,ex,ey,2.1,sl)],{...far,sep:v.line});paw(p,ex,ey,b,T,v.line)};farArm();
 const leg=(x,a,u,d)=>{const[kx,ky]=joint(x,-13+up,6,a*.7+22),[ex,ey]=joint(kx,ky,Math.max(3,8-u),a*.7-24),gy=Math.min(-1.6,ey+1);p.layer([C(x,-13+up,5.2,kx,ky,4,F),C(kx,ky,3.4,ex,gy-1,1.9,F)],{dim:d,sep:dk});
  p.layer([C(ex-1.5,gy,1.8,ex+5,gy+.2,1.5,skin(T)),C(ex+4,gy,1.2,ex+8,gy+.5,.8,skin(T)),C(ex+4,gy-.6,1.1,ex+7.4,gy-1,.8,skin(T))],{dim:d,sep:v.line,k:.8});p.px(ex+5,gy+.4,T[0]);p.px(ex+7,gy-.2,T[0]);p.px(ex+8,gy+1,'#f8ecdc')};
 leg(5,(q.l2||0)+7,q.u2||0,-1.3);
 // body: hunched pear with a pale belly
 const bodyM=fur(v.f,{mark:({nx,ny,y})=>nx>.28&&y-up>-29?{ramp:v.b,dt:-.2}:null});
 p.layer([E(bx-1,-15.5+up,9.4,10.4,bodyM),E(bx+.5,-25+up,8,8.4,bodyM),C(bx-1,-27+up,6.5,hx-3,hy+3,5.5,F)],{k:2.4});
 leg(-3.6,(q.l1||0)-5,q.u1||0,0);
 // clothes
 const hem=(x,y)=>y-up<-14+Math.sin(x*.9)*.6;
 if(kit==='track')p.layer([E(bx-1.3,-17+up,10.6,10,clo),E(bx,-25+up,9,8.6,clo)],{k:2,sep:v.c[0],clip:(x,y)=>hem(x,y)&&x<bx+3.2-(y-up+31)*.1&&y-up>-32}),p.hair(bx+1.5,-31+up,bx+1,-13+up,v.c[5]),p.hair(bx-9,-22+up,bx-10,-15+up,'#f3e6d0'),p.hair(bx-7,-22+up,bx-8,-14+up,'#f3e6d0');
 if(kit==='hood'){p.layer([E(bx-1,-17+up,10.8,10,clo),E(bx+.3,-25+up,9.2,8.6,clo),E(bx-5,-31+up,6,4.6,clo,-25)],{k:2,sep:v.c[0],clip:(x,y)=>hem(x,y)});p.hair(bx+5,-29+up,bx+5,-24+up,'#e8eef0');p.hair(bx+7,-29+up,bx+7,-25+up,'#e8eef0');p.layer([P([bx+1,-20+up,bx+8,-20+up,bx+9,-14+up,bx-1,-14+up],clo)],{sep:v.c[0],hard:1})}
 if(kit==='hippy'){p.layer([E(bx-1,-17+up,11,10.6,clo),E(bx+.3,-25+up,9.4,8.8,clo)],{k:2,sep:v.c[0],clip:(x,y)=>y-up<-12+Math.abs((x+60)%4-2)*.9});for(let i=0;i<6;i++)p.px(bx+i*1.6-1,-27+up+Math.sin(i/5*3.14)*5,i%2?'#fff4d0':'#5cc0a8')}
 if(kit==='suit'){p.layer([E(bx-1,-17+up,11,11,clo),E(bx+.3,-25.5+up,9.8,9,clo)],{k:2,sep:v.line,clip:(x,y)=>y-up<-12.5});p.layer([P([bx+2,-32+up,bx+9,-31+up,bx+8.5,-21+up],cloth(['#a9a4b0','#c4bfc9','#dcd8df','#eceaee','#f8f7f8','#fff']))],{});p.layer([P([bx+5.4,-30+up,bx+8,-30+up,bx+8.6,-23+up,bx+7,-20+up,bx+5.6,-23+up],cloth(['#4c1420','#741d2b','#9c2b34','#c03f3f','#d85e50','#ee8a6c']))],{sep:'#4c1420',hard:1});p.hair(bx+1,-31+up,bx+7,-20+up,v.c[5]);p.px(bx+7,-16+up,'#d9b45a')}
 // head
 const earM=fur(v.f,{tuft:.4}),inn=skin(T,{mark:({v:w,u})=>Math.abs(u+w*.4)<.8?{dt:-.8}:null});
 p.layer([E(hx+.5,hy-7.5,3.6,4.6,earM,20)],{dim:-1});
 const hm=fur(v.f,{mark:({nx,ny,x,y})=>y>hy+2.2+(x-hx)*.12&&x>hx-4?{ramp:v.b}:null});
 if(q.open){p.layer([C(hx+2,hy+6,2.6,hx+9,hy+8.4,1.4,fur(v.b,{tuft:.3}))],{dim:-.6});p.layer([P([hx+2,hy+3.5,hx+13,hy+4,hx+10,hy+7.6,hx+3,hy+7],hard(['#3b0f1c','#5a1828','#7a2638','#9c3a48','#c05a60','#d87a78']))],{});p.rect(hx+5,hy+6,4,1,'#e58a8a')}
 p.layer([E(hx-1,hy,7.6,7,hm),C(hx+3,hy+.8,5.6,hx+13.4,hy+3,2.3,hm),E(hx+2.5,hy+2.6,5.2,4.4,hm)],{k:2,sep:dk});
 p.layer([E(hx-6.5,hy-6.8,5.4,6,earM,-15)],{sep:dk});p.layer([E(hx-6,hy-6.2,3.7,4.3,inn,-15)],{k:1});p.px(hx-9,hy-11,0);p.px(hx-10,hy-10,0);p.px(hx-9,hy-10,v.line);
 // face
 const nx=Math.round(hx+15),ny=Math.round(hy+1);p.stamp(nx-1,ny-1,['.aab','aabb','.cb.'],{a:'#f3b8ae',b:'#d98c8c',c:'#a5626a'});
 p.stamp(hx+11,hy+(q.open?4:5),q.open?['ww.','ww.','.w.']:['w','s'],{w:'#fff8e2',s:'#d8c8a4'});
 if(!q.open)p.hair(hx+5,hy+6,hx+11,hy+5,v.f[0]);
 const sp=v.f[1];for(const[a,b]of[[7,3],[9,4],[8,5]])p.px(hx+a,hy+b,sp);
 if(kit==='hippy'&&!q.ko){p.stamp(hx+1,hy-4,['.ddd..','dplpd.','dpppdd','dqppd.','.ddd..'],{d:'#6b4a1e',p:'#c266b4',l:'#ffd6f0',q:'#8a3f8a'})}
 else if(kit==='suit'&&!q.ko)p.stamp(hx-2,hy-3,['kkkkkkkkk.','..kklkkkkk','..kkkkkkk.','...kkkkk..'],{k:'#0e0d14',l:'#7a86a8'});
 else if(q.ko)p.stamp(hx+1,hy-3,['k..k','.kk.','.kk.','k..k'],{k:v.line});
 else p.stamp(hx,hy-4,['kkk..','.kkkk','.yykw','.oykk','..oo.'],{k:v.line,y:'#ffe08a',o:'#d98a3a',w:'#fff'});
 // headgear
 if(kit==='track'){const h=cloth(['#8a5a18','#b17a22','#d49c34','#ecbd4e','#f8d878','#fff0b0']);p.layer([C(hx-6,hy-5,1.8,hx+5,hy-5.6,1.7,h)],{sep:'#6b4212'});p.layer([C(hx-6,hy-4.5,1.6,hx-12,hy-1.5,1,h),C(hx-6,hy-4.5,1.4,hx-10.5,hy+1.8,.9,h)],{sep:'#6b4212'})}
 if(kit==='hood'){const h=cloth(['#2c4e58','#3d6a74','#55868e','#76a4a8','#a0c4c4','#cfe2de'],{mark:({x})=>(Math.floor(x)&1)?{dt:-.7}:null});p.layer([E(hx-.5,hy-6.6,7,4.6,h)],{sep:'#1a323a',clip:(x,y)=>y<hy-3.6});p.layer([C(hx-7,hy-4.2,1.5,hx+6,hy-4.6,1.4,h)],{sep:'#1a323a',dim:.6})}
 if(kit==='hippy'){p.layer([C(hx-7,hy-4.6,1.4,hx+5.5,hy-5.8,1.3,cloth(['#1d5a4e','#2b7a68','#3f9a84','#5cb8a0','#86d2bc','#bcebd8']))],{sep:'#163f38'});p.stamp(hx-3,hy-9,['.w.w.','wwyww','.wyw.','wwyww','.w.w.'],{w:'#fff6ea',y:'#f2b632'})}
 // near arm
 const a1=q.a1??-5,a2=q.a2??50,[kx,ky]=joint(bx-3.5,-26+up,8.4,a1),[ex,ey]=joint(kx,ky,8,a2),wr=joint(kx,ky,5,a2);
 p.layer([C(bx-3.5,-26+up,4.2,kx,ky,3.2,sl),C(kx,ky,3.2,wr[0],wr[1],2.7,sl)],{sep:kit==='hippy'?dk:v.c[0]});if(kit!=='hippy')p.layer([C(wr[0],wr[1],2.1,ex,ey,1.8,F)],{sep:v.c[0]});paw(p,ex,ey,a2,T,v.line,1.15);
 if(q.item)crystal(p,ex+2,ey-4);
 p.outline();const wh='#e6ddd2';if(q.rot===undefined){for(const[a,b,c,d]of[[14,4,19,5],[13,5,18,8],[10,6,12,10]])p.hair(hx+a,hy+b,hx+c,hy+d,wh)}};
function crystal(p,x,y){const m=hard(['#4a2470','#6c3a9c','#9058c4','#b47ee0','#d8b0f4','#f6e6ff'],{mark:({u,x:X})=>({t:X-x<-1.4?4.6:X-x<1?3.2:1.6})});p.layer([P([x,y-8,x+4,y-3.5,x+3.4,y+4,x,y+6,x-3.4,y+4,x-4,y-3.5],m)],{sep:'#3a1c5c',hard:1});p.hair(x-1,y-6,x-1,y+3,'#f6e6ff')}

ART.dog=(p,q,v)=>{const S=q.st||0,up=-(q.y||0),hx=25+S*.5,hy=-38+up+(q.hd||0),dk=v.f[0];
 const F=fur(v.f,{tuft:2,fur:1.5}),short=fur(v.f,{tuft:.5,fur:1.1}),bodyM=fur(v.f,{tuft:2.2,fur:1.6,mark:({ny,nx,x,y})=>ny>.45&&x<12?{dt:-.6}:ny>.1&&x>8?{ramp:v.b,dt:-1}:null});
 const leg=(x,y,a,b,hind,d)=>{ // proper greyhound legs: thigh, shank, hock, paw
  if(hind){const[kx,ky]=joint(x,y,10,a+20),[hx2,hy2]=joint(kx,ky,10,b-34),[ex,ey]=joint(hx2,hy2,7.4,b*.6+8);p.layer([C(x,y,6,kx,ky,3,F),C(kx,ky,2.7,hx2,hy2,1.4,short),C(hx2,hy2,1.4,ex,ey,1.2,short),C(ex,ey+.5,1.5,ex+3.6,ey+1,1.2,short)],{dim:d,sep:dk,k:1.2});p.px(ex+4,ey+2,dk);p.px(ex+2,ey+2,dk)}
  else{const[kx,ky]=joint(x,y,11,a),[wx,wy]=joint(kx,ky,10,b),[ex,ey]=joint(wx,wy,4,b*.7+4);p.layer([C(x,y,4.6,kx,ky,2.1,F),C(kx,ky,1.9,wx,wy,1.3,short),C(wx,wy,1.3,ex,ey,1.2,short),C(ex,ey+.5,1.5,ex+3.6,ey+1,1.2,short)],{dim:d,sep:dk,k:1.2});p.px(ex+4,ey+2,dk);p.px(ex+2,ey+2,dk)}};
 const f1=q.f1||0,f2=q.f2||0,h1=q.h1||0,h2=q.h2||0;
 leg(16+S*.3,-24+up,f2+6,q.f2b??f2*.5+3,0,-1.5);leg(-11-S*.3,-24+up,h2+9,q.h2b??h2+6,1,-1.5);
 {let tx=-19-S*.3,ty=-29+up;const t=[];for(let i=0;i<7;i++){const nx=tx-3.1,ny=ty+(q.tail??1.8)+Math.sin(i*.9+(q.tw||0))*.9-(i>4?1.2:0);t.push(C(tx,ty,1.9-i*.12,nx,ny,1.8-i*.12,fur(v.f,{tuft:2,fur:1.4}),{s:i}));tx=nx;ty=ny}p.layer(t)}
 p.layer([E(10+S*.2,-28+up,11,9.6,bodyM,8),E(-1,-31+up,10,6.2,bodyM,-6),E(-13-S*.2,-29+up,9.4,7,bodyM,-10),C(13,-32+up,6.4,hx-3,hy+2.5,4.6,bodyM)],{k:2.6});
 for(let i=0;i<4;i++){p.hair(3+i*3,-28+up,2+i*3,-24+up,v.f[1])} // ribs
 leg(-15-S*.3,-26+up,h1-4,q.h1b??h1-4,1,0);leg(11+S*.3,-25+up,f1-4,q.f1b??f1*.5,0,0);
 // neckerchief
 const nm=cloth(v.n,{mark:({x,y})=>((Math.floor(x)+Math.floor(y)*2)%6===0?{c:'#f6e6c8'}:null)});p.layer([C(16,-37+up,3,23,-28.5+up,3,nm)],{sep:v.n[0]});p.layer([P([17,-29+up,25,-31+up,25,-19.5+up],nm)],{sep:v.n[0],hard:1});
 // head: long roman nose, folded ear, wire brows and beard
 p.layer([C(hx-3,hy-4,2.4,hx-7,hy-7,1.6,F)],{dim:-1});
 const hm=fur(v.f,{tuft:.9,fur:1.2,mark:({x,y})=>x>hx+4&&y>hy+1.6?{ramp:v.b,dt:-.6}:null}),o=q.open;
 if(o){p.layer([C(hx+2,hy+6.5,2.4,hx+11,hy+9,1.5,fur(v.b,{tuft:.6}))],{dim:-.8});p.layer([P([hx+2,hy+3,hx+15,hy+2.6,hx+12,hy+8,hx+3,hy+7],hard(['#3b0f1c','#5a1828','#7a2638','#9c3a48','#c05a60','#d87a78']))],{});p.layer([C(hx+5,hy+6.4,1.2,hx+11,hy+7.6,1.4,skin(PINK))],{});p.stamp(hx+5,hy+3,['w..w..w.w','w.....w.w'],{w:'#fffbe8'})}
 p.layer([E(hx-.5,hy,6.6,6,hm),C(hx+2,hy+.8,4.6,hx+14.5,hy+(o?0:2),2.5,hm)],{k:2,sep:dk});
 p.stamp(hx+14,hy+(o?-2:0),['.kkk','kklk','.kkk'],{k:'#1a1820',l:'#8a8894'});if(!o)p.hair(hx+5,hy+4.5,hx+14,hy+4.5,dk);
 p.layer([E(hx-6,hy-1,3.4,5.8,fur(v.f,{tuft:1,fur:1.3}),24)],{sep:dk,dim:-.7});
 if(q.ko)p.stamp(hx+1,hy-3,['k.k','.k.','k.k'],{k:v.line});else p.stamp(hx,hy-4,['kkkk.','.kyyk','..ok.'],{k:v.line,y:'#ffd76a',o:'#a8641e'});
 p.hair(hx+1,hy-5,hx+5,hy-6,v.f[5]);p.hair(hx+3,hy-4,hx+6,hy-4,v.f[4]);
 p.outline();if(!q.rot){let sx=15,sy=-32+up;for(let i=0;i<26;i++){const ny=Math.min(-1,sy+.5+i*.11+Math.sin(i*.6+(q.tw||0))*.5);for(let k=0;k<3;k++){const X=Math.round(sx-k),Y=Math.round(lerp(sy,ny,k/3)),I=(Y+p.oy)*p.w+X+p.ox;if(X+p.ox>=0&&!p.d[I])p.px(X,Y,(i*3+k)%4<2?'#e0b46a':'#8a6430')}sx-=3;sy=ny}}for(const[a,b]of[[4,6],[7,6],[10,5]])p.hair(hx+a,hy+b,hx+a-1,hy+b+3,v.b[3])};

ART.gull=(p,q,v)=>{const up=-(q.y||0),f=q.f??0,hx=13,hy=-21+up+(q.hd||0),B=fur(v.b,{tuft:.5,fur:.7,con:3.2});
 const scal=(rp)=>fur(rp,{tuft:.4,fur:.5,mark:({x,y})=>{const r=Math.floor((y+80)/3),c=(x+(r&1)*2.5+80)%5,e=(y+80)%3;return e>=2&&c>1?{dt:-1.1}:e<1&&c<1?{dt:.8}:null}});
 const wing=(o,dim)=>{const ex=-3+o,ey=-18+up-f*8,tx=-15-Math.abs(f)*3+o,ty=-15+up-f*24,m=scal(v.w),pr=[];
  const cx=(ex+tx)/2,cy=(ey+ty)/2,s=f>=0?1:-1;
  for(let i=0;i<7;i++){const t=i/6,X=lerp(tx,ex+1,t*.92),Y=lerp(ty,ey,t*.92),len=lerp(6,11,t),a=(f>=0?-28:-150)+t*(f>=0?26:-10);const wa=Math.atan2(tx-ex,ty-ey)/D2,ba=lerp(wa+(f>=0?8:-8),f>=0?-6:-150,Math.min(1,t*1.15)),[qx,qy]=joint(X,Y,lerp(11,13,t),ba);pr.push(C(X,Y,2,qx,qy,.9,hard(i<3?['#15161f','#1f212c','#2b2e3b','#3a3e4d','#515666','#6d7385']:v.w,{con:2.5})))}
  p.layer(pr,{dim:dim-.4,k:.8,sep:v.w[0]});
  p.layer([C(5+o,-15+up,5,ex,ey,4,m),C(ex,ey,3.8,tx,ty,1.8,m)],{dim,k:2,sep:v.w[0]});p.px(tx+1,ty+4*s,'#fff');p.px(tx+3,ty+4*s,'#fff')};
 if(!q.fold)wing(5,-1.4);
 if(q.stand)for(const x of[-2,4]){p.rect(x,-8+up,2,7,v.leg);p.hair(x,-1,x+5,-1,v.leg);p.px(x+2,-2,v.leg)}
 p.layer([P([-10,-17+up,-23,-14.5+up,-23,-11.5+up,-9,-10+up],fur(v.b,{tuft:.3}))],{});p.rect(-23,-14+up,3,2,'#1f212c');
 p.layer([E(-1,-13.5+up,13,7.2,B,-6),E(8,-16+up,6.6,6.6,B),E(hx-1,hy,5.8,5.6,B)],{k:2.4});
 // beak: hooked, red spot
 const o=q.open;if(o)p.layer([C(hx+4,hy+3.4,1.6,hx+10,hy+6,1,hard(['#8a5210','#b8761a','#dd9a28','#f2bb44','#fbd878','#fff0b8']))],{dim:-.8}),p.rect(hx+5,hy+2,4,1,'#8a2430');
 p.layer([C(hx+4,hy+.6,2.5,hx+12,hy+(o?-.6:1.2),1.7,hard(['#8a5210','#b8761a','#dd9a28','#f2bb44','#fbd878','#fff0b8']))],{sep:'#6b4210'});p.rect(hx+12,hy+(o?1:2),2,2,'#dd9a28');p.rect(hx+9,hy+(o?1:2),2,1,'#d23a2a');
 if(q.ko)p.stamp(hx,hy-3,['k.k','.k.','k.k'],{k:v.line});else p.stamp(hx-1,hy-4,['kkk..','.kkkk','.ryyk','.ryky','..rr.'],{k:v.line,y:'#ffe04a',r:'#c8452e'});
 if(q.fold){const m=scal(v.w);p.layer([P([-14,-13+up,-27,-9+up,-15,-9+up,-8,-9+up],hard(['#15161f','#1f212c','#2b2e3b','#3a3e4d','#515666','#6d7385']))],{sep:v.w[0]});p.layer([E(-4,-15+up,12,5.4,m,-12)],{sep:v.w[0]});p.px(-20,-11+up,'#fff');p.px(-17,-11+up,'#fff')}else wing(-1,0);
 p.outline()};

ART.hog=(p,q,v)=>{const up=-(q.y||0),Q=v.q,F=fur(v.f,{tuft:.9});
 const quill=(x,y,a,l,j)=>{const c=[Q[1],Q[4],Q[5],Q[3],Q[0]],h=j%3;for(let i=0;i<=l;i++){const[ex,ey]=joint(x,y,i,a),t=i/l;p.px(ex,ey,t<.25?Q[h?1:0]:t<.55?Q[3+(h===0)]:t<.75?Q[5-(h===2)]:Q[2-(h>0)]);if(t<.6)p.px(ex+1,ey,Q[h===1?2:1])}};
 if(q.roll!==undefined){const cy=-14+up;p.layer([E(0,cy,12,12,fur(Q,{tuft:1}))],{dim:-1.6});for(let r=0;r<5;r++){const n=[30,26,20,14,7][r],R=[11,9,6.5,4,1.5][r];for(let i=0;i<n;i++){const a=i/n*360+q.roll*57.3+r*9;const[x,y]=joint(0,cy,R,a);quill(x,y,a+34,[7,6,6,5,5][r],i+r)}}p.outline();return}
 for(const[x,k,d]of[[8,-3,-1.2],[-6,3,-1.2],[-9,-3,0],[5,3,0]]){const w=(q.w||0)*k;p.layer([C(x,-7+up,2.8,x+w*.6,-2.4+up,2,F),C(x+w*.6,-1.8+up,1.7,x+w*.6+3.4,-1.4+up,1.3,skin(PINK))],{dim:d,sep:v.f[0]})}
 p.layer([E(3,-9+up,11,6.8,F),E(10,-11+up,7.4,7,F),C(12,-9.6+up,5,20.5,-8+up,1.9,F)],{k:2.2});
 p.layer([E(-3,-14+up,13,11,fur(Q,{tuft:.6}))],{dim:-1.4,clip:(x,y)=>y<-11+up&&(x<2||y<-17+up)});
 for(let r=0;r<6;r++){const n=[17,16,14,12,9,6][r],k=[1,.86,.7,.54,.36,.18][r];for(let i=0;i<n;i++){const t=i/(n-1),a=lerp(284,122,t);const[x0,y0]=joint(-3,-13+up,1,a),x=-3+(x0+3)*13*k,y=-13+up+(y0+13-up)*11*k;if(x>7&&y>-15+up)continue;quill(x,y,a+24,[7,7,6,6,5,5][r]-(t>.85?2:0),i*2+r)}}
 p.layer([E(8.5,-16+up,2.8,3.1,F)],{sep:v.f[0]});p.layer([E(8.7,-15.6+up,1.5,1.8,skin(PINK))],{});
 p.stamp(20,-10+up,['.kk.','klkk','kkkk','.kk.'],{k:'#1d161a',l:'#8a7c84'});p.hair(14,-5.4+up,18,-6+up,v.f[0]);
 if(q.ko)p.stamp(12,-14+up,['k.k','.k.','k.k'],{k:v.line});else p.stamp(11,-15+up,['kkk.','.kkk','.kwk','.kkk'],{k:'#1d161a',w:'#fff'});
 const nm=cloth(v.n,{mark:({x,y})=>((Math.floor(x)+Math.floor(y)*2)%6===0?{c:'#f6e6c8'}:null)});p.layer([C(3,-24+up,1.7,12,-17.6+up,1.6,nm)],{sep:v.n[0]});p.layer([C(3,-24+up,1.4,-1,-27+up,.9,nm),C(3,-24+up,1.4,0,-22+up,.9,nm)],{sep:v.n[0]});
 p.outline();p.hair(17,-7+up,20,-4+up,'#efe2cc');p.hair(15,-7+up,17,-3+up,'#efe2cc')};

ART.bunny=(p,q,v)=>{const up=-(q.y||0),k=q.k||0,m={ramp:v.f,tuft:2.6,fur:2,con:2.8},em={...m,tuft:1.1,fur:1.4};
 p.layer([C(-3,-13+up,2.6,-7,-24+up,2,em,{s:k})],{dim:-.8});p.layer([E(0,-8.5+up,9,7.6,m,0,{s:k}),E(-7,-5.5+up,5,4.6,m,0,{s:k+2}),E(7.5,-6+up,4.6,4.6,m,0,{s:k+4})],{k:2});p.layer([C(3,-14+up,2.7,5,-25+up,2,em,{s:k+1})],{sep:v.f[1]});
 p.stamp(0,-13+up,['kk...kk','.kk.kk.','.ry.ry.','.rr.rr.'],{k:v.line,r:'#f04a34',y:'#ffd76a'});p.stamp(1,-7+up,['kkkkk','.w.w.'],{k:v.line,w:'#fff'});
 p.outline();for(let i=0;i<9;i++){const a=i*40+k*17,[x,y]=joint(0,-9+up,9,a),[ex,ey]=joint(x,y,3+(i%3),a+30);if(ey<-1)p.hair(x,y,ex,ey,v.f[i%2?4:2])}p.px(-12,-3,'#c04f5a');p.px(-5,-11+up,'#5a8ac0')};
