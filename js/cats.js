// The three heroes. Your artwork is cut into head / tail / body / four legs and posed like a paper puppet,
// then baked to pixel frames (4x scale2x upsample + nearest sampling keeps rotated limbs crisp).
'use strict';
const CATS={
 mo:{name:'MO',title:'THE MARMALADE MAULER',col:'#efb878',dark:'#7a4f43',fur:['#c17d55','#d99a63','#efbb80'],hip:[28,38],ax:46,
  stats:{POWER:5,SPEED:2,JUMP:3,NAPPING:5},pow:1.3,spd:1.32,hp:120,jump:5.0,special:'BELLY FLOP',bio:'HAS NEVER BEEN IN A HURRY. HAS NEVER LOST A FIGHT.',
  eyes:[[67,13,4,2,'#d99a63'],[76,13,3,2,'#d99a63']],
  p:{tail:{v:[20,29],t:(x,y)=>x<=19&&y>=27&&y<=51&&!(y>=44&&x>=18)},
   head:{v:[64,20],poly:[57,-1,85,-1,85,25,69.9,25,69,22.5,62,20,56.9,18]},
   fn:{v:[55,38],cut:43,t:(x,y)=>y>=45?(x>=50&&x<=(y>=56?61:60)):y>=35&&x>=51&&x<=59},
   ff:{v:[65,42],cut:0,t:(x,y)=>x>=(y>=56?62:61)&&y>43.5-(x-61)*.6&&y>=39},
   hn:{v:[26,42],cut:45,t:(x,y)=>x>=19&&y>=38&&x<=(y<=44?32:y===45?32:y===46?31:y===47?30:29)},
   hf:{v:[35,44],cut:44,t:(x,y)=>y>=44&&x>(y<=44?33:y===45?32:y===46?31:y===47?30:29)&&x<=44}}},
 mews:{name:'MR MEWS',title:'THE TABBY TACTICIAN',col:'#a08a68',dark:'#1d1f24',fur:['#383638','#665748','#8c7c62'],hip:[13,30],ax:29,
  stats:{POWER:3,SPEED:3,JUMP:4,NAPPING:3},pow:1.0,spd:1.6,hp:100,jump:5.5,special:'PURRNADO',bio:'A GENTLEMAN. KNOWS KUNG FU. MOSTLY FROM PIGEONS.',
  eyes:[[44,11,5,3,'#b69a74'],[53,11,3,3,'#b69a74']],
  p:{tail:{v:[8,19],t:(x,y)=>y<=14?x<=11:y<=21&&x<=(y<=16?9:7)},
   head:{v:[43,18],poly:[35,-1,61,-1,61,22,52,22,47,21,38,19.9,35.5,15]},
   fn:{v:[36,31],cut:35,t:(x,y)=>y>=36?(x>=30&&x<=(y>=44?42:40)):y>=29&&x>=32&&x<=38},
   ff:{v:[45,35],cut:0,t:(x,y)=>x>=(y>=44?43:41)&&y>36.5-(x-42)*.6&&y>=32},
   hn:{v:[11,34],cut:37,t:(x,y)=>x>=4&&y>=31&&x<=(y<=36?17:y===37?17:15)},
   hf:{v:[20,36],cut:0,t:(x,y)=>y>=37&&x>(y===37?17:15)&&x<=28}}},
 joe:{name:'JOE',title:'THE GREY GHOST',col:'#8d8c96',dark:'#25222f',fur:['#3b3842','#535057','#74737b'],hip:[26,33],ax:39,
  stats:{POWER:2,SPEED:5,JUMP:5,NAPPING:1},pow:.85,spd:1.95,hp:90,jump:5.9,special:'3AM ZOOMIES',bio:'STARES AT NOTHING. THE NOTHING LOOKS AWAY FIRST.',
  eyes:[[58,11,5,3,'#535057'],[66,11,3,3,'#535057']],
  p:{tail:{v:[18,25],t:(x,y)=>x<=17&&y>=23&&y<=44&&!(y>=38&&x>=16)},
   head:{v:[58,19],poly:[49,-1,75,-1,75,22.5,66,22,60,21,54,19.5,49.5,14.5]},
   fn:{v:[47,32],cut:36,t:(x,y)=>y>=37?(x>=(y>=48?45:43)&&x<=(y>=48?53:51)):y>=30&&x>=44&&x<=50},
   ff:{v:[57,37],cut:0,t:(x,y)=>x>=(y>=48?54:52)&&y>37.5-(x-53)*.5&&y>=33},
   hn:{v:[25,36],cut:39,t:(x,y)=>x>=17&&y>=33&&x<=(y<=36?30:y===37?29:y<=39?28:y===40?27:26)},
   hf:{v:[33,38],cut:38,t:(x,y)=>y>=38&&x>(y===38?28:y===39?28:y===40?27:26)&&x<=37}}}
};
const CFW=150,CFH=124,CAX=70,CAY=106; // frame size and foot anchor

function inPoly(q,x,y){let c=false;for(let i=0,j=q.length-2;i<q.length;j=i,i+=2)if((q[i+1]>y)!==(q[j+1]>y)&&x<(q[j]-q[i])*(y-q[i+1])/(q[j+1]-q[i+1])+q[i])c=!c;return c}
function buildCat(id){
 const C=CATS[id],S=CAT_SPRITES[id],{w,h}=S,pal=S.pal.map(col);C.w=w;C.h=h;
 const src=new Uint32Array(w*h),shut=new Uint32Array(w*h);
 S.rows.forEach((r,y)=>{for(let x=0;x<w;x++){const c=r.charCodeAt(x);if(c!==46)src[y*w+x]=pal[c>=97?c-71:c>=65?c-65:c+4]}});
 shut.set(src);for(const[x,y,a,b,c]of C.eyes)for(let j=0;j<b;j++)for(let i=0;i<a;i++)shut[(y+j)*w+x+i]=j===b-1?col(C.dark):col(c);
 const P=C.p;P.head.t=(x,y)=>inPoly(P.head.poly,x+.5,y+.5);
 const legs=['fn','ff','hn','hf'],layer=(f,base=src)=>{const a=new Uint32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(base[y*w+x]&&f(x,y))a[y*w+x]=base[y*w+x];return a};
 const L={};for(const k of['tail',...legs])L[k]=layer((x,y)=>P[k].t(x,y)&&!(k!=='tail'&&P.tail.t(x,y))&&!(k==='fn'&&y>=45&&P.ff.t(x,y)));
 L.head=layer(P.head.t);L.shut=layer(P.head.t,shut);
 L.body=layer((x,y)=>!P.head.t(x,y)&&!P.tail.t(x,y)&&legs.every(k=>!P[k].t(x,y)||y<=P[k].cut));
 // plugs: fur behind the neck and rump so a moving head or tail never opens a hole
 const plug=(a,cx,cy,r)=>{for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(x>=0&&y>=0&&x<w&&y<h&&(x-cx)**2+(y-cy)**2<=r*r&&!a[y*w+x])a[y*w+x]=col(C.fur[1])};
 plug(L.body,P.head.v[0],P.head.v[1]+1,6);plug(L.body,P.tail.v[0]+3,P.tail.v[1]+3,3);
 plug(L.ff,P.ff.v[0]-1,P.ff.v[1],3);
 C.L={};for(const k in L)C.L[k]=epx(epx(L[k],w,h),w*2,h*2);
 C.frames={};
}
const D2R=Math.PI/180;
function bakeCat(id,q){
 const C=CATS[id],{w,h,p:P,hip}=C,d=new Uint32Array(CFW*CFH),own=new Uint8Array(CFW*CFH);
 const ba=(q.b||0)*D2R,cb=Math.cos(ba),sb=Math.sin(ba),bx=(q.x||0),by=(q.y||0),k4=w*4;
 const put=(v)=>{const dx=v[0]-hip[0],dy=v[1]-hip[1];return[hip[0]+dx*cb-dy*sb+bx,hip[1]+dx*sb+dy*cb+by]};
 let pn=0;
 const draw=(buf,v,ang,s=0,l=0,ring=0,len=20)=>{
  pn++;const[tx,ty]=put(v),a=ang*D2R,ca=Math.cos(a),sa=Math.sin(a),flat=Math.abs(ang)<.5;
  const TX=flat?Math.round(tx-v[0])+v[0]:tx,TY=flat?Math.round(ty-v[1])+v[1]:ty,hit=[];
  for(let Y=0;Y<CFH;Y++)for(let X=0;X<CFW;X++){
   const ux=X-CAX+C.ax+.5-TX,uy=Y-CAY+h+.5-TY;let u=ux*ca+uy*sa,t=-ux*sa+uy*ca;
   if(t>0&&(l||s)){t=t*len/(len-l);const f=clamp(t/len,0,1);u-=Math.round(s*f*f*(3-2*f)*.5+s*f*.5)}
   const sx=Math.floor((v[0]+u)*4),sy=Math.floor((v[1]+t)*4);if(sx<0||sy<0||sx>=k4||sy>=h*4)continue;
   const c=buf[sy*k4+sx];if(c){const i=Y*CFW+X;d[i]=c;own[i]=pn;if(ring)hit.push(X,Y,i)}}
  if(ring){const o=col(C.dark),r2=ring*ring;const cx=TX+CAX-C.ax,cy=TY+CAY-h;for(let n=0;n<hit.length;n+=3){const X=hit[n],Y=hit[n+1],i=hit[n+2];if((X-cx)**2+(Y-cy)**2<r2)continue;
   for(const j of[i-1,i+1,i-CFW,i+CFW])if(own[j]!==pn&&d[j])d[j]=o}}};
 const leg=(k)=>{const g=q[k]||{},len=h-P[k].v[1],hind=k[0]==='h';const r=(g.r||0)+(g.r===undefined&&!hind?(q.b||0)*.35:0);
  draw(C.L[k],P[k].v,r,g.s||0,(g.l||0)+(g.r===undefined?Math.max(0,by):0),Math.abs(r)>25?7:0,len)};
 const tail=()=>draw(C.L.tail,P.tail.v,(q.t||0)+(q.b||0)*.6);
 tail();leg('ff');leg('hf');draw(C.L.body,hip,q.b||0);leg('hn');
 if(!q.fnTop)leg('fn');
 draw(q.shut?C.L.shut:C.L.head,P.head.v,(q.h||0)+(q.b||0)*.3,0,0,0);
 if(q.fnTop)leg('fn');
 let o=d;
 if(q.arch){o=new Uint32Array(CFW*CFH);const x0=CAX-C.ax+hip[0]-6,x1=CAX-C.ax+P.head.v[0]-4;for(let X=0;X<CFW;X++){const t=clamp((X-x0)/(x1-x0),0,1),k=Math.sin(t*Math.PI)*q.arch;for(let Y=0;Y<CFH;Y++){const f=clamp((CAY-Y)/(h*.5),0,1),yy=Math.round(Y+k*f);if(yy<CFH)o[Y*CFW+X]=d[yy*CFW+X]}}}
 if(q.vflip){const n=new Uint32Array(CFW*CFH);let top=CFH;for(let i=0;i<o.length;i++)if(o[i]){top=i/CFW|0;break}for(let Y=top;Y<CFH;Y++){const yy=CAY-1-(Y-top);if(yy>=0)for(let X=0;X<CFW;X++)n[yy*CFW+X]=o[Y*CFW+X]}o=n}
 // close the silhouette with the artist's own outline colour
 const out=o.slice(),dk=col(C.dark),light=new Set(CAT_SPRITES[id].pal.map(col));
 for(let y=1;y<CFH-1;y++)for(let x=1;x<CFW-1;x++){const i=y*CFW+x;if(o[i])continue;let n=0;for(const j of[i-1,i+1,i-CFW,i+CFW])if(o[j]&&o[j]!==dk&&!whisk(o,j))n++;if(n)out[i]=dk}
 const[c,g]=mk(CFW,CFH);g.putImageData(new ImageData(new Uint8ClampedArray(out.buffer),CFW,CFH),0,0);
 return c;
 function whisk(a,j){let n=0;for(const k of[j-1,j+1,j-CFW,j+CFW])if(a[k])n++;return n<=2&&bright(a[j])}
 function bright(c){return(c&255)>140&&(c>>16&255)>120}
}
// ---- animation table. [ticks, pose]; loop unless hold:true. flip mirrors the frame.
const G4=(a,b,c,e)=>({fn:a,ff:b,hn:c,hf:e});
const walkPose=(i,n=8)=>{const f=k=>{const p=((i/n+k)%1),st=p<.6;return st?{s:Math.round(lerp(6,-6,p/.6)),l:0}:{s:Math.round(lerp(-6,6,(p-.6)/.4)),l:Math.round(Math.sin((p-.6)/.4*Math.PI)*5)}};
 return{fn:f(0),hf:f(.12),ff:f(.5),hn:f(.62),t:Math.sin(i/n*6.283)*6,h:Math.sin(i/n*12.566)*2}};
const runP=[{b:-8,y:-3,fn:{r:-48},ff:{r:-36},hn:{r:38},hf:{r:28},t:22,h:4},{b:0,y:-4,fn:{r:-22},ff:{r:-40},hn:{r:14},hf:{r:26},t:16},{b:6,y:-1,fn:{r:26},ff:{r:12},hn:{r:-26},hf:{r:-14},t:4,h:-4},{b:4,y:0,fn:{r:34},ff:{r:28},hn:{r:-34},hf:{r:-26},t:2,h:-5},{b:-3,y:-1,fn:{r:8},ff:{r:20},hn:{r:-12},hf:{r:-24},t:10}];
const spinPose={b:-12,y:-6,fn:{r:-70},ff:{r:-50},hn:{r:46},hf:{r:20},t:40,h:4};
const CAT_ANIMS={
 idle:[[14,{t:0}],[14,{t:4,h:1,y:1}],[14,{t:8,h:1,y:1}],[14,{t:3}],[14,{t:-3}],[14,{t:-6,h:1,y:1}],[6,{t:-4,shut:1,h:1,y:1}],[14,{t:-2}]],
 walk:[...Array(8)].map((_,i)=>[5,walkPose(i)]),
 run:runP.map(p=>[4,p]),
 crouch:[[5,{y:6,b:3,h:4,t:-6}]],
 jumpUp:[[99,{b:-20,y:-2,fn:{r:-52},ff:{r:-34},hn:{r:30},hf:{r:42},t:20,h:4}]],
 jumpDn:[[99,{b:10,y:-3,fn:{r:-34},ff:{r:-20},hn:{r:24},hf:{r:10},t:-22,h:-4}]],
 pounce:[[99,{b:6,y:-2,fn:{r:-98},ff:{r:-84},hn:{r:66},hf:{r:78},t:24,h:-4,fnTop:1}]],
 atk1:[[4,{b:-10,h:3,fn:{r:30},t:-8}],[3,{b:-16,x:3,h:-2,fn:{r:-104},fnTop:1,t:8}],[6,{b:-14,x:4,h:-2,fn:{r:-84},fnTop:1,t:10}],[4,{b:-6,fn:{r:-34}}]],
 atk2:[[4,{b:-12,h:3,ff:{r:26},fn:{r:-14},t:8}],[3,{b:-18,x:4,ff:{r:-108},fn:{r:14},t:-8}],[6,{b:-15,x:5,ff:{r:-86},fn:{r:16},t:-10}],[4,{b:-6,ff:{r:-30}}]],
 atk3:[[6,{b:-46,x:1,h:16,fn:{r:-150},ff:{r:-120},fnTop:1,t:10}],[3,{b:-34,x:6,h:6,fn:{r:-104},ff:{r:-92},fnTop:1,t:-10}],[8,{b:-14,x:8,h:-6,fn:{r:-62},ff:{r:-54},fnTop:1,t:-16}],[5,{b:-4,x:4,fn:{r:-20}}]],
 atk4:[[5,{b:8,y:2,t:-10,h:4}],[4,{b:18,y:-4,x:4,hn:{r:62},hf:{r:40},t:46,h:-10,flip:1}],[9,{b:24,y:-5,x:-4,hn:{r:92},hf:{r:80},t:60,h:-14,flip:1}],[6,{b:8,y:0,hn:{r:24},t:20,flip:1}]],
 back:[[3,{b:6,y:0,t:6}],[10,{b:24,y:-5,hn:{r:92},hf:{r:78},t:60,h:-14}],[5,{b:8,hn:{r:24},t:20}]],
 grab:[[99,{b:-34,x:2,h:12,fn:{r:-98},ff:{r:-88},fnTop:1,t:6}]],
 bunny:[[4,{b:-44,x:1,h:16,fn:{r:-100},ff:{r:-88},fnTop:1,hn:{r:18},t:6}],[7,{b:-48,x:3,y:-4,h:18,fn:{r:-100},ff:{r:-88},fnTop:1,hn:{r:-74},t:10}]],
 toss:[[6,{b:-46,h:16,fn:{r:-130},ff:{r:-120},fnTop:1}],[12,{b:-8,h:-6,fn:{r:-70},ff:{r:-60},fnTop:1,flip:1,t:20}]],
 spin:[[3,spinPose],[3,{...spinPose,flip:1}]],
 flop:[[99,{b:0,y:2,fn:{r:-80},ff:{r:-70},hn:{r:74},hf:{r:66},t:10,shut:1}]],
 hurt:[[8,{b:-14,x:-3,h:-18,shut:1,fn:{r:-24},t:-30}],[8,{b:-6,x:-2,h:-10,shut:1,t:-20}]],
 fly:[[99,{b:-52,x:-2,h:-24,shut:1,fn:{r:-120},ff:{r:-70},hn:{r:-30},t:-20,fnTop:1}]],
 down:[[99,{fn:{l:9,s:4},ff:{l:8,s:7},hn:{l:7,s:3},hf:{l:4,s:-4},shut:1,h:-6,t:8,vflip:1}]],
 rise:[[8,{y:9,b:4,h:6,t:-10,shut:1}],[8,{y:4,h:2,t:-4}]],
 scared:[[99,{arch:8,y:-1,h:-10,fn:{s:4},ff:{s:7},hn:{s:-4},hf:{s:-7},t:-34}]],
 sit:[[30,{b:-26,y:2,h:8,t:0}],[30,{b:-26,y:3,h:10,t:0,shut:1}]],
 win:[[9,{b:-52,h:20,fn:{r:-150},ff:{r:-96},fnTop:1,t:8}],[9,{b:-54,h:16,fn:{r:-104},ff:{r:-148},fnTop:1,t:-8}]],
 swing:[[5,{b:-44,h:16,fn:{r:-160},ff:{r:-120},fnTop:1}],[3,{b:-24,x:4,fn:{r:-110},ff:{r:-92},fnTop:1}],[8,{b:-12,x:7,h:-6,fn:{r:-66},ff:{r:-58},fnTop:1}],[4,{b:-4,fn:{r:-20}}]]
};
function catFrame(id,anim,i){const C=CATS[id],k=anim+i;return C.frames[k]||(C.frames[k]=bakeCat(id,CAT_ANIMS[anim][i][1]))}
// where the lead paw / mouth is for a held weapon, in frame space relative to the foot anchor
const animLen=a=>a.reduce((s,f)=>s+f[0],0);
function animAt(a,t,loop=true){const n=animLen(a);if(loop)t%=n;let i=0;while(i<a.length-1&&t>=a[i][0]){t-=a[i][0];i++}return i}
