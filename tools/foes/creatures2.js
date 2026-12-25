// Badgers, the Abbot, Sir Sucksalot and Mr Rex.
'use strict';
const GOLD=['#5e3c10','#8c5f1a','#b98a28','#dfb242','#f5d56c','#fff3b4'],WOOD=['#38220f','#56371a','#775028','#996d3b','#bb8f58','#dab780'],MOUTH=['#3b0f1c','#5a1828','#7a2638','#9c3a48','#c05a60','#d87a78'],BONE=['#a89a84','#c4b69c','#dacdb4','#ece2cc','#f8f1e0','#ffffff'];
VAR.badger=[
 {line:'#201e27',f:['#34323c','#494751','#625f6a','#7e7b85','#9c99a1','#bebbc0'],c:['#3e2c16','#5a4222','#785b32','#957547','#b29263','#cfb388'],hat:1},
 {line:'#1c211f',f:['#322e30','#474143','#5f5759','#7b7173','#998e8e','#bab0ac'],c:['#1b2e22','#28432f','#385a3f','#4d7453','#6b906b','#93b08c'],hat:1},
 {line:'#1f1712',f:['#34323c','#494751','#625f6a','#7e7b85','#9c99a1','#bebbc0'],c:['#2b1c12','#40291a','#583a25','#735035','#8f6a4a','#ad8b68'],abbot:1}];
VAR.hoover=[{line:'#1e1128',p:['#2f1244','#481d66','#642c88','#8344a8','#a669c6','#d2a2e6'],g:['#23212b','#363340','#4d4a59','#6a6777','#8f8c9b','#c0becb'],bag:['#33203c','#4c2f58','#674274','#835a8f','#a279ac','#c3a0ca']}];
VAR.rex=[{line:'#1b1722',f:['#6b4529','#8d6039','#b07f50','#cd9f6c','#e4be8d','#f6deb6'],s:['#14172a','#1e233c','#2a3152','#39426a','#4e5986','#6f7ba8']}];
const DARKF=['#17151d','#24212b','#33303b','#45414e','#5c5865','#7a7683'],PALE=['#8f897f','#b4aea3','#d2ccc0','#e8e3d8','#f6f3ec','#ffffff'];
function claws(p,x,y,a,line){const F=fur(DARKF,{tuft:.4}),f=[];for(const k of[-38,-12,14,40]){const[ex,ey]=joint(x,y,4.6,a+k);f.push(C(x,y,2.4,ex,ey,1.5,F))}f.push(E(x,y,4.1,3.8,F));p.layer(f,{sep:line,k:.9});for(const k of[-38,-12,14,40]){const[ax,ay]=joint(x,y,5.6,a+k),[bx,by]=joint(x,y,9,a+k+8);p.hair(ax,ay,bx,by,'#f4ead2');p.px(ax,ay,'#bfae8e')}}
ART.badger=(p,q,v)=>{const up=-(q.y||0),L=q.lean||0,F=fur(v.f,{tuft:1.5,fur:2.1}),K=fur(DARKF,{tuft:.8,fur:1.2}),big=v.abbot,bx=L*.4,hx=11+L*.8,hy=-54+up+Math.abs(L)*.25+(q.hd||0),dk=v.f[0];
 const tweed=cloth(v.c,{fur:.5,mark:({x,y})=>big?null:{dt:((Math.floor(x)+Math.floor(y))%4===0?-.75:(Math.floor(x)-Math.floor(y)+80)%4===0?.6:0)}}),SL=big?cloth(v.c,{fur:.9}):K;
 const arm=(x,y,a,b,r,dim)=>{const[kx,ky]=joint(x,y,13,a),[ex,ey]=joint(kx,ky,12,b);p.layer(big?[C(x,y,r,kx,ky,r*.9,SL),C(kx,ky,r*.85,ex,ey,r*1.15,SL)]:[C(x,y,r,kx,ky,r*.82,F),C(kx,ky,r*.8,ex,ey,r*.66,K)],{dim,sep:big?v.c[0]:dk});if(big)p.layer([E(ex+Math.sin(b*D2)*1.5,ey+Math.cos(b*D2)*1.5,r*.8,r*.8,cloth(DARKF))],{dim:-1});return joint(ex,ey,big?3:1,b)};
 const b=arm(bx+9,-43+up,q.b1??15,q.b2??45,5.4,-1.3);claws(p,b[0],b[1],q.b2??45,v.line);
 const leg=(x,a,u,d)=>{const[kx,ky]=joint(x,-19+up,8,a*.6+10),[ex,ey]=joint(kx,ky,Math.max(3,8-u),a*.6-8),gy=Math.min(-2.4,ey+1);p.layer([C(x,-19+up,8,kx,ky,6.4,K),C(kx,ky,6,ex,gy-1,4.2,K)],{dim:d,sep:v.line});p.layer([C(ex-2,gy,2.8,ex+6,gy+.3,2.3,K)],{dim:d+.4,sep:v.line});for(let i=0;i<3;i++)p.hair(ex+6+i,gy-1+i,ex+9+i*.6,gy+.4+i*.7,'#f4ead2')};
 if(!big||q.ko){leg(7,(q.l2||0)+4,q.u2||0,-1);leg(-6.5,(q.l1||0)-4,q.u1||0,0)}
 // barrel body
 const body=fur(v.f,{tuft:1.7,fur:2.3,mark:({ny,nx,x,y})=>nx>.2&&y-up>-46&&x>bx+2?{ramp:DARKF,dt:.8}:null});
 p.layer([E(bx-1,-28+up,18,17,body),E(bx+1,-42+up,15.5,12.5,body),C(bx,-46+up,10,hx-3,hy+4,9,F)],{k:3});
 if(big){ // habit: heavy folds, cord, cross
  const hab=cloth(v.c,{fur:.6,mark:({x,y})=>{const f=Math.sin((x-bx)*.62+Math.sin((y-up)*.07)*2.2)*clamp((y-up+44)/34,0,1);return{dt:f*1.15}}});
  p.layer([P([bx-12,-54+up,bx+10,-54+up,bx+17,-36+up,bx+18,-20+up,bx+22,-2+up,bx+14,-1+up,bx+4,-2.4+up,bx-8,-1+up,bx-22,-2+up,bx-19,-20+up,bx-18,-38+up],hab,{bev:8,r:1})],{sep:v.c[0]});
  p.hair(bx-22,-3+up,bx+21,-3+up,v.c[0]);
  p.layer([C(bx-18,-25+up,1.9,bx,-22.4+up,1.9,cloth(WOOD.map((c,i)=>mix(c,'#f0dcae',.42)),{mark:({u})=>({dt:(Math.floor(u)%3)===0?-1.2:.3})})),C(bx,-22.4+up,1.9,bx+18.5,-25+up,1.9,cloth(WOOD.map(c=>mix(c,'#f0dcae',.42)),{mark:({u})=>({dt:(Math.floor(u)%3)===0?-1.2:.3})}))],{sep:v.c[0]});
  for(const[k,l]of[[9,13],[12,10]]){p.hair(bx+k,-22+up,bx+k+1,-22+l+up,'#d8c08c');p.rect(bx+k,-22+l+up,2,2,'#a98f5c')}
  p.hair(bx+4,-46+up,bx+9,-36+up,GOLD[2]);p.hair(bx+15,-47+up,bx+10,-36+up,GOLD[2]);p.layer([P([bx+8.4,-38+up,bx+10.8,-38+up,bx+10.8,-28+up,bx+8.4,-28+up],hard(GOLD)),P([bx+5.6,-35.6+up,bx+13.6,-35.6+up,bx+13.6,-33+up,bx+5.6,-33+up],hard(GOLD))],{sep:v.c[0],hard:1});p.px(bx+9.6,-34+up,'#d6443a')}
 else{ // tweed waistcoat with buttons and a pocket flap
  p.layer([E(bx-2,-28+up,18.6,16,tweed),E(bx,-42+up,16,12.4,tweed)],{k:3,sep:v.c[0],clip:(x,y)=>y-up<-15+Math.sin(x*.3)&&x<bx+5-(y-up+48)*.12&&y-up>-53});
  p.hair(bx+5,-50+up,bx+1,-16+up,v.c[5]);p.hair(bx-11,-27+up,bx-4,-27+up,v.c[0]);p.hair(bx-11,-28+up,bx-4,-28+up,v.c[4]);for(let i=0;i<4;i++){p.px(bx+2-i*.6,-42+i*7+up,'#f0dca8');p.px(bx+2-i*.6,-41+i*7+up,v.c[0])}
  p.hair(bx-2,-24+up,bx-9,-21+up,GOLD[3]);p.hair(bx-9,-21+up,bx-13,-25+up,GOLD[3])}
 // head
 const W=fur(PALE,{tuft:.8,fur:.8}),stripe=({x,y})=>{const X=x-hx,Y=y-hy,c=-3.4+X*.17+Math.max(0,X-6)*.25,w=2.9-Math.max(0,X)*.09;if(Math.abs(Y-c)<w&&X>-9&&X<17)return{ramp:DARKF,dt:-.3};if(Y<c-w-2.4&&X<6)return{ramp:DARKF,dt:.2};if(X<-6)return{ramp:v.f};return null};
 const HM={...W,mark:stripe};
 if(big)p.layer([E(hx-6,hy-1,14.5,14.5,cloth(v.c,{fur:.9,mark:({x,y})=>({dt:Math.sin((x-hx)*.5+(y-hy)*.35)*.7})})),E(hx-8,hy+10,13,6,cloth(v.c,{fur:.8}))],{sep:v.c[0],k:2.5});
 if(!big||q.ko){p.layer([E(hx-7.5,hy-7.6,3.8,3.8,K)],{sep:v.line});p.layer([E(hx-7,hy-7.4,2,2.2,W)],{})}
 if(q.open){p.layer([C(hx+3,hy+8,4.4,hx+13,hy+12,2.6,W)],{dim:-1.3,sep:v.line});p.layer([P([hx+3,hy+6,hx+18,hy+6,hx+14,hy+11.6,hx+4,hy+11],hard(MOUTH))],{});p.layer([C(hx+7,hy+10,1.4,hx+12,hy+10.6,1.4,skin(PINK))],{});p.stamp(hx+13,hy+7,['w.w','w..'],{w:'#fffbe8'});p.stamp(hx+6,hy+8,['w'],{w:'#fffbe8'})}
 p.layer([E(hx,hy,10.6,9.6,HM),C(hx+4,hy+2.4,7.2,hx+17,hy+5.4,3.5,HM)],{k:2.6,sep:big?v.c[0]:dk});
 p.stamp(hx+17,hy+2,['.kkk.','kklkk','kkkkk','.kkk.'],{k:'#17151d',l:'#8d8996'});if(!q.open){p.hair(hx+7,hy+9,hx+17,hy+8,'#4b4650');p.px(hx+6,hy+8,'#4b4650')}
 const ex=hx+3,ey=hy-4;if(q.ko)p.stamp(ex,ey,['w.w','.w.','w.w'],{w:'#fff'});else p.stamp(ex-1,ey,['kkkk.','.kyyr','.koyr','..oo.'],{k:'#0c0b10',y:'#ffd76a',r:'#e2482e',o:'#a83a22'});
 if(v.hat){const T=cloth(v.c,{fur:.4,mark:({x,y})=>({dt:((Math.floor(x)+Math.floor(y))%4===0?-.8:(Math.floor(x)-Math.floor(y)+80)%4===0?.6:0)})});p.layer([E(hx-2,hy-9.4,10.4,5,T,-6)],{sep:v.c[0],clip:(x,y)=>y<hy-6.4+(x-hx)*.03});p.layer([C(hx+4,hy-7.6,1.9,hx+13,hy-6.2,1.4,T)],{sep:v.c[0]});p.px(hx-2,hy-14,v.c[5])}
 if(big&&!q.ko){for(let i=0;i<5;i++)p.hair(hx-8+i*2,hy-13+Math.abs(i-2)*.6,hx-6+i*2,hy-9,v.c[i%2?1:4])}
 // near arm and crozier
 const a1=q.a1??-8,a2=q.a2??30,sh=[bx-9,-44+up];
 if(big&&!q.ko){const[kx,ky]=joint(...sh,13,a1),[ex2,ey2]=joint(kx,ky,15,a2),s=q.staff??0,dx=Math.sin(s*D2),dy=-Math.cos(s*D2),cx=ex2+2,cy=ey2,X=cx+dx*38,Y=cy+dy*38,low=Math.min(28,dy<-.1?(-1-cy)/-dy:28),R=(a,r)=>[X+dx*9-dy*2+Math.cos(a+s*D2)*r,Y+dy*9+dx*2+Math.sin(a+s*D2)*r];
  p.layer([C(cx-dx*low,cy-dy*low,1.7,X,Y,1.6,hard(WOOD,{mark:({u})=>Math.floor(u)%9===0?{dt:-1}:null}))],{sep:v.line,hard:1});
  const cr=[];let P0=[X,Y];for(let i=0;i<=11;i++){const a=2.7+i*.56,r=8.2-i*.52,P1=R(a,r);cr.push(C(...P0,1.7-i*.05,...P1,1.6-i*.05,hard(GOLD)));P0=P1}p.layer(cr,{sep:'#4a2e0a',hard:1,k:.6});p.layer([E(X,Y,2.7,2.7,hard(GOLD))],{sep:'#4a2e0a',hard:1});const g=R(0,0);p.layer([E(g[0],g[1],1.9,1.9,hard(['#1c5a52','#2b7f74','#44a898','#6ccdba','#a4ecd8','#e8fff6']))],{})}
 const a=arm(...sh,a1,a2,6.4,0);claws(p,a[0],a[1],a2,v.line);
 p.outline()};

ART.hoover=(p,q,v)=>{const up=-(q.y||0),t=(q.tilt||0)*D2,puff=q.puff||0,by=-(q.b||0),c=Math.cos(t),s=Math.sin(t),G=hard(v.g),X=(u,w)=>[u*c-w*s-5,u*s+w*c-14+up],pol=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push(...X(a[i],a[i+1]));return o};
 const pl=hard(v.p,{fur:.25,con:4.4});
 // flex and plug
 {let sx=-22,sy=-7;const cs=[];for(let i=0;i<13;i++){const nx=sx-2.9,ny=Math.min(-1.4,sy+Math.sin(i*.8+(q.tw||0))*2+.5);cs.push(C(sx,sy,1.1,nx,ny,1.1,hard(v.g)));sx=nx;sy=ny}p.layer(cs,{k:.5});p.layer([P([sx-7,sy-3.6,sx,sy-3,sx,sy+2,sx-7,sy+2],hard(BONE),{bev:2})],{});p.hair(sx-10,sy-2,sx-8,sy-2,GOLD[3]);p.hair(sx-10,sy+1,sx-8,sy+1,GOLD[3])}
 // handle, grip and cable hooks
 const h0=X(-3,-50),h1=X(-1,-92),h2=X(9,-96);p.layer([C(...h0,2.6,...h1,2.2,G),C(...h1,2.4,...h2,2.6,G)],{k:1});p.layer([C(...X(1,-93.4),2.9,...X(9,-96),2.9,cloth(v.p))],{sep:v.line,hard:1});const hk=X(-6,-72);p.layer([C(...hk,1.4,...X(-6,-78),1.2,G)],{sep:v.line});p.rect(...X(1,-84),2,2,'#e2482e');
 // cloth dust bag: quilted, patched, breathing
 const o=X(-7,-38),bag=cloth(v.bag,{fur:.8,con:3.6,mark:({u,v:w})=>{const f=Math.sin(u*.62+Math.sin(w*.13)*1.4);return{dt:f*.7+(Math.abs(w)%13<1?-.8:0)}}});
 p.layer([E(...o,14.5+puff,25+puff*.6,bag,q.tilt||0),C(...X(-5,-60),5,...X(-4,-66),3,bag)],{k:3,sep:v.line});
 const z0=X(-7,-61),z1=X(-7,-16);for(let i=0;i<=22;i++){const x=lerp(z0[0],z1[0],i/22)+6+puff*.4*Math.sin(i/22*3.14),y=lerp(z0[1],z1[1],i/22);p.px(x,y,i%2?v.bag[0]:'#d8c08c')}
 const l=X(-11,-44);p.layer([E(...l,7.4,6.6,cloth(GOLD),0)],{sep:v.bag[0],hard:1});p.stamp(l[0]-3,l[1]-3,['.sss.','s....','.ss..','...s.','sss..'].map(r=>r+'.'),{s:'#6e1c24'});for(let a=0;a<8;a++)p.px(l[0]+Math.cos(a*.785)*6,l[1]+Math.sin(a*.785)*5.2,'#8c5f1a');
 const pc=X(-1,-26);p.layer([P([pc[0]-3,pc[1]-3,pc[0]+4,pc[1]-4,pc[0]+4,pc[1]+3,pc[0]-3,pc[1]+3],cloth(['#1c4a50','#2a666c','#3d868a','#5aa5a5','#86c4bf','#bfe4dc']),{bev:1})],{sep:v.bag[0],hard:1});
 p.layer([P(pol([-9,-20,11,-20,15,-6,-13,-6]),G,{bev:4,r:1})],{sep:v.line});for(let i=0;i<4;i++){const[a,b]=X(-6+i*4,-16),[e,f]=X(-6+i*4,-10);p.hair(a,b,e,f,v.g[0]);p.hair(a+1,b,e+1,f,v.g[4])}
 // motor head
 const m=q.open||0,body=hard(v.p,{fur:.3,con:4,mark:({x,y})=>{if(Math.abs((x+12)*.5+(y-up)+20)<.5&&x<6)return{dt:-1.3};return null}});
 p.layer([P([-22,-20+up,-14,-25+up,10,-29+up+by*.3,24,-22+up+by*.8,33,-13+up+by,35,-7+up+by*.6,26,-4+up,-24,-4+up],body,{bev:7,r:1.4})],{sep:v.line});
 p.layer([P([-24,-8+up,28,-8+up,28,-4.6+up,-24,-4.6+up],G,{bev:2})],{sep:v.p[0]});for(let i=0;i<5;i++){p.hair(-18+i*3,-20+up,-20+i*3,-13+up,v.p[0]);p.hair(-17+i*3,-20+up,-19+i*3,-13+up,v.p[4])}p.rect(-22,-22+up,3,2,'#e2482e');p.px(-22,-22+up,'#ffb09a');
 for(const[x,r]of[[-15,5.6],[3,3.6]]){p.layer([E(x,-r-.4+up,r,r,hard(['#0f0e14','#1a1820','#26232d','#35323e','#4a4654','#65616f']))],{sep:v.line,hard:1});p.layer([E(x,-r-.4+up,r*.48,r*.48,hard(v.g))],{});p.px(x,-r+up-.4,v.line)}
 // jaw
 p.layer([P([7,-12+up,36,-12+up+by-m,40,-1+up,5,-1+up],hard(['#12050f','#1d0918','#2c1024','#401a33','#5a2844','#783a58']),{bev:5})],{sep:v.line});if(m>4)p.layer([C(12,-3.4+up,2.6,27+m*.4,-4.4+up,2.8,cloth(['#6e1c30','#96303f','#bc4a52','#d76d6a','#ec9788','#ffc4b0']))],{});
 for(let i=0;i<8;i++){const x=8+i*3.7,y=-12.5+up+by*.55-m*(i/8),n=[5,7,4.4,6,7.4,5,6.4,4.6][i];p.layer([P([x-1.6,y-.5,x+1.8,y-.5,x+.3,y+n],hard(BONE),{bev:1.4})],{sep:'#5a2844'})}
 for(let i=0;i<9;i++){const x=7+i*3.6+((i+(q.k||0))%2);p.layer([C(x,-1.6+up,1.2,x+.4,-4.4+up,.9,cloth(i%2?['#6e1c24','#97282c','#c03f38','#de5c48','#f28a68','#ffc0a0']:GOLD))],{k:.6})}
 // furious headlamp eye
 const ex=14,ey=-20+up+by*.4;p.layer([E(ex,ey,8.4,7.4,hard(v.g))],{sep:v.line,hard:1});p.layer([E(ex+.4,ey,6.8,5.9,hard(['#8a6a1c','#c09a34','#e6c656','#fae484','#fff6c0','#ffffff'],{con:2.6}))],{});const lk=q.look||0;p.layer([E(ex+2+lk,ey+.6,3,3.6,hard(['#4c0a12','#741420','#a4222c','#cf3a38','#ee6a54','#ffa488']))],{});p.layer([E(ex+2.4+lk,ey+.8,1,2.6,hard(['#0c0408','#0c0408','#0c0408','#0c0408','#0c0408','#0c0408']))],{});p.rect(ex-2,ey-4,2,2,'#fff');for(const[a,b]of[[-5,2],[-4,3],[-5,0]])p.px(ex+a,ey+b,'#c8452e');
 p.layer([P([ex-9,ey-8,ex+9,ey-3.6,ex+9,ey-1.6,ex-8,ey-4.6],hard(v.p),{bev:2})],{sep:v.line});
 p.outline();for(const[x,y]of[[-26,-3],[-29,-5],[40,-2],[-19,-27]])p.px(x,y+up,'#a09ca6')};

ART.rex=(p,q,v)=>{const up=-(q.y||0),L=q.lean||0,F=fur(v.f,{tuft:.5,fur:.9}),bx=L*.35,hx=13+L*.7,hy=-63+up+Math.abs(L)*.2+(q.hd||0),dk=v.f[0],sk=v.s[0];
 const pin=(ax,k=5)=>({x,y,u,v:w,b})=>{const f=b.t==='c'?w:x-ax-Math.sin((y-up)*.05)*2;return Math.abs((f+100)%k)<.95?{dt:1.25}:null};
 const suit=cloth(v.s,{fur:.5,con:3.6,mark:pin(bx)}),trou=cloth(v.s,{fur:.5,con:3.4,mark:pin(bx,4)});
 const mitt=(x,y,a,d)=>{const f=[];for(const k of[-34,0,34]){const[ex,ey]=joint(x,y,4.4,a+k);f.push(C(x,y,3,ex,ey,2.5,F))}f.push(E(x,y,4.8,4.4,F));p.layer(f,{sep:dk,k:1,dim:d});for(const k of[-17,17]){const[ex,ey]=joint(x,y,6,a+k),[ix,iy]=joint(x,y,3.6,a+k);p.hair(ix,iy,ex,ey,dk)}const[rx,ry]=joint(x,y,3,a-34);p.px(rx,ry,GOLD[4]);p.px(rx+1,ry,GOLD[3])};
 const arm=(x,y,a,b,r,d)=>{const[kx,ky]=joint(x,y,13,a),[ex,ey]=joint(kx,ky,11,b),[cx,cy]=joint(kx,ky,13,b),[hx2,hy2]=joint(kx,ky,16,b);p.layer([C(x,y,r,kx,ky,r*.85,suit),C(kx,ky,r*.85,ex,ey,r*.76,suit)],{dim:d,sep:sk,k:2});p.layer([C(ex,ey,r*.72,cx,cy,r*.72,cloth(BONE))],{dim:d,sep:sk});p.px(cx+2,cy,GOLD[4]);mitt(hx2,hy2,b,d);return[hx2,hy2]};
 const b=arm(bx+12,-50+up,q.b1??10,q.b2??50,6.2,-1.1);
 if(q.laser){p.layer([C(b[0]+3,b[1]-3,1.5,b[0]+12,b[1]-4,1.4,hard(['#4a4654','#6a6777','#8f8c9b','#b4b2be','#d8d6de','#fff']))],{sep:v.line,hard:1});p.rect(b[0]+13,b[1]-5,2,2,'#ff2a3a');p.px(b[0]+13,b[1]-5,'#ffc0b0');p.px(b[0]+7,b[1]-5,'#d6443a')}
 const leg=(x,a,u,d)=>{const[kx,ky]=joint(x,-20+up,9,a*.6+5),[ex,ey]=joint(kx,ky,Math.max(3,9-u),a*.6-5),gy=Math.min(-2.6,ey+1.4);p.layer([C(x,-20+up,8,kx,ky,6.4,trou),C(kx,ky,6.2,ex,gy-1.6,5,trou)],{dim:d,sep:sk});const sh=hard(['#0d0b12','#17141d','#25212c','#383340','#5a5464','#9a94a6'],{con:5});p.layer([C(ex-1.6,gy,2.9,ex+7,gy+.3,2.5,sh),E(ex+8,gy+.2,3.4,2.6,sh)],{dim:d*.5,sep:v.line,k:1.2});p.hair(ex-3,gy+2,ex+10,gy+2,'#6b4a2a')};
 leg(9,(q.l2||0)+4,q.u2||0,-1);leg(-7,(q.l1||0)-4,q.u1||0,0);
 p.layer([E(bx+1,-37+up,20.5,19,suit),E(bx,-48+up,19.5,12.5,suit)],{k:3.4,sep:v.line});
 // shirt, tie, lapels
 p.layer([P([bx+4,-58+up,bx+20,-56+up,bx+21,-40+up,bx+14,-27+up],cloth(BONE,{fur:.3}),{bev:5})],{sep:sk});
 const tie=cloth(['#4c1018','#741a22','#9e2a2c','#c4433a','#dd6850','#f29a76'],{mark:({x,y})=>((Math.floor(x+y)+60)%5===0?{c:'#f0cf70'}:null)});p.layer([P([bx+13,-54+up,bx+18,-54+up,bx+19.6,-38+up,bx+16.4,-32+up,bx+12.6,-38+up],tie,{bev:2.4})],{sep:'#4c1018',hard:1});p.layer([E(bx+15.4,-55+up,2.8,2.2,tie)],{sep:'#4c1018',hard:1});p.hair(bx+12,-42+up,bx+19,-42+up,GOLD[4]);
 const lap=cloth(v.s,{con:3,fur:.3});p.layer([P([bx-1,-60+up,bx+7,-59+up,bx+15,-28+up,bx+5,-41+up,bx+6.5,-45+up,bx+1,-46+up],lap,{bev:3})],{sep:sk,hard:1});p.hair(bx+7,-58+up,bx+15,-29+up,v.s[5]);
 p.layer([P([bx-9,-46+up,bx-6,-51+up,bx-3.6,-47+up,bx-1.6,-50+up,bx,-45+up],tie,{bev:2})],{sep:sk});p.hair(bx-10,-45+up,bx,-44+up,sk);
 p.hair(bx+14,-28+up,bx+13,-20+up,sk);p.px(bx+11,-26+up,GOLD[4]);p.px(bx+11,-22+up,GOLD[4]);for(let i=0;i<8;i++)p.px(bx+9-i*1.6,-25+up+Math.sin(i/7*3.14)*3.5,i%2?GOLD[4]:GOLD[2]);p.hair(bx-12,-29+up,bx-4,-28+up,sk);p.hair(bx-12,-30+up,bx-4,-29+up,v.s[4]);
 // neck rolls and collar
 p.layer([E(hx-5,hy+10,13,7.4,F),E(hx-10,hy+5,8,8,F)],{k:2.4,sep:dk});p.hair(hx-16,hy+7,hx-11,hy+10,v.f[1]);p.hair(hx-15,hy+3,hx-10,hy+5,v.f[1]);
 const col1=cloth(['#4c1018','#741a22','#9e2a2c','#c4433a','#dd6850','#f29a76']);p.layer([C(hx-13,hy+12,2.5,hx-2,hy+16,2.5,col1),C(hx-2,hy+16,2.5,hx+10,hy+14.4,2.5,col1)],{sep:'#4c1018',k:1});for(let i=0;i<5;i++){const x=hx-12+i*5,y=hy+12.4+Math.sin(i/4*3.14)*3.4;p.px(x,y,GOLD[5]);p.px(x+1,y+1,GOLD[2])}p.layer([E(hx+3,hy+20,3.2,3.2,hard(GOLD))],{sep:'#4a2e0a',hard:1});p.px(hx+3,hy+20,'#6e4a10');
 // head: broad skull, folded ears, heavy jowls, underbite
 const o=q.open?4:0,brin=fur(v.f,{tuft:.4,fur:1,mark:({x,y})=>{const X=x-hx,Y=y-hy;if((X-1)**2+(Y+3)**2*1.2<30&&X<5)return{dt:-1.4};if(X>5&&X<9&&Y<2)return{ramp:BONE,dt:-.4};return null}}),muz=fur(['#8f7256','#b3957a','#d0b598','#e6d0b4','#f5e6d0','#fffaf0'],{tuft:.3,fur:.7});
 p.layer([E(hx+9,hy-9.4,4.6,4,F,30)],{dim:-1,sep:dk});
 p.layer([E(hx-1,hy-1,13.4,11.6,brin),E(hx+5,hy-5,8.6,6.4,brin)],{k:2.6,sep:dk});
 p.layer([C(hx+1,hy+10+o,4.6,hx+13,hy+10+o,4,muz)],{dim:-.9,sep:dk});if(o)p.layer([P([hx+1,hy+5,hx+17,hy+5,hx+16,hy+11,hx+2,hy+11],hard(MOUTH),{bev:3})],{}),p.layer([C(hx+6,hy+10,2,hx+13,hy+10.4,2.2,skin(PINK))],{});
 for(const x of[3,14])p.layer([P([hx+x-1.4,hy+8+o,hx+x+1.6,hy+8+o,hx+x+.2,hy+2.4+o],hard(BONE),{bev:1.4})],{sep:'#8f7256'});
 p.layer([E(hx+4,hy+4,7,5.6,muz,12),E(hx+14,hy+4,4.8,5.2,muz,-8)],{k:.8,sep:v.f[1]});for(const[a,b]of[[2,5],[4,7],[6,5],[14,6],[16,5]])p.px(hx+a,hy+b,'#8f7256');p.hair(hx+10,hy+2,hx+10,hy+7,'#8f7256');
 p.stamp(hx+6,hy-4,['.kkkkkk.','kkllkkkk','kkkkkkkk','.kk.kkk.','..kkkk..'],{k:'#17131a',l:'#8a8290'});
 p.hair(hx+2,hy-8,hx+9,hy-7,v.f[1]);p.hair(hx+3,hy-10,hx+8,hy-10,v.f[1]);p.hair(hx-8,hy+3,hx-4,hy+7,v.f[1]);p.hair(hx-10,hy,hx-7,hy+5,v.f[1]);
 if(q.ko)p.stamp(hx-2,hy-5,['k...k','.k.k.','..k..','.k.k.','k...k'],{k:v.line});else{p.stamp(hx-3,hy-6,['kkk....','.kkkkk.','.wwrkk.','.wwrk..','..oo...'],{k:v.line,w:'#fff4e0',r:'#b8242c',o:'#8d6039'});p.stamp(hx+13,hy-5,['..kk','kkk.','rw..'],{k:v.line,w:'#fff4e0',r:'#b8242c'})}
 p.layer([P([hx-14,hy-7,hx-8,hy-14,hx-1,hy-12,hx-4,hy-6,hx-9,hy-1],F,{bev:3.4,r:.6})],{sep:dk,dim:-.7});
 if(!q.open){const B=hard(BONE);p.layer([C(hx+13,hy+8.6,1.7,hx+23,hy+6.6,1.7,B),E(hx+24.4,hy+4.6,2.3,2.2,B),E(hx+24.8,hy+8.2,2.3,2.2,B)],{sep:v.line,k:.8,hard:1})}
 const a1=q.a1??-10,a2=q.a2??25;
 if(q.gun){const[kx,ky]=joint(bx-12,-50+up,13,a1),[gx,gy]=joint(kx,ky,16,a2),N=hard(['#123a22','#1c5a32','#2c7d44','#48a05a','#7cc47c','#c4eeb0'],{mark:({u})=>Math.floor(u)%8===0?{dt:-1.2}:null});p.layer([E(gx+4,gy-9,6.6,6.6,hard(['#3f5a6a','#5b7c8c','#7fa2ae','#a8c8ce','#d2e8e8','#fff']))],{sep:v.line,hard:1});for(const[a,c]of[[1,-10],[6,-8],[4,-12]])p.layer([E(gx+a,gy+c,2.2,2.2,cloth(['#6a7a1a','#92a626','#bcd038','#dcee58','#f0fa90','#fff']))],{sep:'#6a7a1a'});p.layer([C(gx-6,gy-1,4.4,gx+20,gy-3,3.8,N)],{sep:v.line,hard:1});p.layer([E(gx+23,gy-3.2,2.6,4.8,N)],{sep:v.line,hard:1});p.layer([E(gx+24,gy-3.2,1.2,3,hard(['#0b0a10','#0b0a10','#0b0a10','#15131d','#15131d','#15131d']))],{})}
 arm(bx-12,-50+up,a1,a2,7.2,0);p.outline()};
