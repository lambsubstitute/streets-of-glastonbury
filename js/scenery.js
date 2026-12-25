// Glastonbury, painted by code: High Street, the Abbey ruins, Chalice Well and the Tor.
'use strict';
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
const FLOOR=172; // where buildings meet the ground
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function dith(g,x,y,w,h,cols){for(let j=0;j<h;j++){const v=j/h*(cols.length-1),k=Math.floor(v),f=v-k;for(let i=0;i<4;i++){const c=f>BAYER[(j&3)*4+i]?cols[Math.min(k+1,cols.length-1)]:cols[k];g.fillStyle=c;for(let X=x+i;X<x+w;X+=4)g.fillRect(X,y+j,1,1)}}}
function hsh(x,y,s=0){let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s,2147483647)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function disc(g,cx,cy,r,c,ry=r){g.fillStyle=c;for(let y=-ry;y<=ry;y++){const w=Math.floor(r*Math.sqrt(1-(y/ry)**2)+.4);g.fillRect(Math.round(cx-w),Math.round(cy+y),w*2+1,1)}}
function poly(g,q,c){let a=1e9,b=-1e9;for(let i=1;i<q.length;i+=2){a=Math.min(a,q[i]);b=Math.max(b,q[i])}g.fillStyle=c;for(let y=Math.floor(a);y<=b;y++){const xs=[];for(let i=0,j=q.length-2;i<q.length;j=i,i+=2)if((q[i+1]>y+.5)!==(q[j+1]>y+.5))xs.push((q[j]-q[i])*(y+.5-q[i+1])/(q[j+1]-q[i+1])+q[i]);xs.sort((m,n)=>m-n);for(let i=0;i+1<xs.length;i+=2)g.fillRect(Math.round(xs[i]),y,Math.round(xs[i+1])-Math.round(xs[i]),1)}}
// --- hole shapes for walls. type p = pointed arch, r = round arch, b = box
function inHole(o,x,y,m=0){const w=o.w+m*2,X=x-(o.x-m),Y=y-(o.y-m);if(X<0||X>=w||Y<0||y>=o.y+o.h+(o.sill?m:0))return false;if(o.t==='b')return true;const c=w/2,dx=Math.abs(X+.5-c);
 if(o.t==='r')return Y>=c?true:dx*dx+(c-Y)**2<=c*c;const R=w*.95,ah=Math.sqrt(R*R-(R-c)**2);if(Y>=ah)return true;return(dx+R-c)**2+(ah-Y)**2<=R*R}
function stone(g,x,y,w,h,ramp,o={}){ // ramp dark->light(4); o.holes, o.broken, o.seed, o.top(x)->y offset
 const s=o.seed||1,bh=o.course||6;for(let i=0;i<w;i++){let top=o.top?o.top(i):0;if(o.broken)top+=Math.floor(hsh(i/5|0,1,s)*o.broken)+Math.floor(hsh(i/13|0,2,s)*o.broken);
  for(let j=Math.max(0,top|0);j<h;j++){const X=x+i,Y=y+j;let c=null,skip=false;
   for(const k of o.holes||[]){if(inHole(k,i,j)){skip=true;if(k.fill){c=typeof k.fill==='function'?k.fill(i-k.x,j-k.y,k):k.fill;skip=!c}break}if(inHole(k,i,j,k.trim??2)){c=ramp[inHole(k,i,j,1)?1:3];break}}
   if(skip)continue;if(!c){const r=j/bh|0,off=(r&1)*5+hsh(r,3,s)*4|0,bw=9+(hsh(r,5,s)*5|0),cx=(i+off)/bw|0,joint=j%bh===0||(i+off)%bw===0,v=hsh(cx,r,s);c=joint?ramp[1]:ramp[v>.82?3:v<.12?1:2];if(!joint&&hsh(X,Y,s)>.95)c=ramp[1]}
   if(j===Math.max(0,top|0))c=ramp[3];if(i===0)c=ramp[3];if(i>=w-2)c=ramp[0];g.fillStyle=c;g.fillRect(X,Y,1,1)}}}
function tree(g,x,y,r,cols,seed=1,trunk='#3c2b28'){const q=new RNG(seed);box(g,x-2,y-r*1.2,5,r*1.2,trunk);box(g,x+1,y-r*1.2,2,r*1.2,mix(trunk,'#000000',.3));const b=[];for(let i=0;i<11;i++){const a=q.r(0,6.28),d=q.r(0,r*.75);b.push([x+Math.cos(a)*d*1.1,y-r*1.7+Math.sin(a)*d*.8,q.r(r*.35,r*.6)])}
 b.forEach(k=>disc(g,k[0],k[1]+3,k[2],cols[0]));b.forEach(k=>disc(g,k[0],k[1],k[2],cols[1]));b.forEach(k=>disc(g,k[0]-k[2]*.25,k[1]-k[2]*.35,k[2]*.55,cols[2]));for(let i=0;i<r*5;i++){const a=q.r(0,6.28),d=q.r(0,r*1.15);box(g,x+Math.cos(a)*d,y-r*1.7+Math.sin(a)*d*.85,q.i(1,2),1,q.p(cols))}}
function tor(g,x,base,w,h,c,hi,line,towerH=16){ // the Tor: long whaleback ridge, terraces, roofless tower
 const f=t=>{const a=t<.62?Math.pow(Math.sin(t/.62*Math.PI/2),1.5):Math.pow(Math.cos((t-.62)/.38*Math.PI/2),.85);return a*h};
 for(let i=0;i<w;i++){const k=f(i/w),t=Math.round(base-k);box(g,x+i,t,1,base-t,c);box(g,x+i,t,1,1,hi);for(let n=1;n<7;n++){const yy=Math.round(base-k*(n/7)-Math.sin(i/w*9+n)*1.5);if(hsh(i>>2,n,3)>.2)box(g,x+i,yy,1,1,line)}}
 const tx=Math.round(x+w*.62),ty=Math.round(base-h)+1,tw=Math.max(4,Math.round(towerH*.42));box(g,tx-tw/2,ty-towerH,tw,towerH,c);box(g,tx-tw/2,ty-towerH,1,towerH,hi);box(g,tx-tw/2,ty-towerH-1,1,1,c);box(g,tx+tw/2-1,ty-towerH-1,1,1,c);return[tx,ty,tw]}
// ---- High Street buildings
const GLOW=(a,b)=>(i,j,k)=>{const mx=k.w>>1;return(i===mx||j%9===4)?'#4a3a34':j<k.h*.45?a:b};
function sash(g,x,y,w,h,lit,frame='#efe6d2'){box(g,x-2,y-2,w+4,h+4,'#54463f');box(g,x-1,y-1,w+2,h+2,frame);box(g,x,y,w,h,lit?'#ffcf6e':'#4a5a7c');if(lit){box(g,x,y,w,h*.4,'#ffe7a0');box(g,x+w-3,y,3,h,'#d9744e')}else{box(g,x+1,y+1,w*.35,h*.5,'#8fa6c6')}box(g,x+(w>>1),y,1,h,frame);box(g,x,y+(h>>1),w,1,frame);box(g,x-3,y+h+1,w+6,2,mix(frame,'#54463f',.35))}
function slate(g,x,y,w,h,c,inset=0){for(let j=0;j<h;j++){const k=Math.round(inset*(1-j/h));for(let i=k;i<w-k;i++){const r=j>>2,o=(i+(r&1)*4)>>3;box(g,x+i,y+j,1,1,j%4===3?c[0]:hsh(o,r,x)>.7?c[2]:c[1])}}box(g,x+inset,y-1,w-inset*2,2,c[2]);box(g,x-2,y+h,w+4,2,'#efe6d2');box(g,x-2,y+h+2,w+4,2,'#54463f')}
function chimney(g,x,y){box(g,x,y,13,18,'#8f4a3c');box(g,x+9,y,4,18,'#6b3430');for(let j=2;j<18;j+=4)box(g,x,y+j,13,1,'#6b3430');box(g,x-1,y,15,2,'#c97a5a');box(g,x+2,y-5,3,5,'#d98a60');box(g,x+8,y-5,3,5,'#b86a4a')}
const GOODS={crystal:(g,x,y,q)=>{const c=q.p(['#b678e6','#62d0be','#f28ab0','#9ad0ff']),h=q.i(6,13);poly(g,[x,y,x-1,y-h+3,x+2,y-h,x+5,y-h+3,x+4,y],c);box(g,x+1,y-h+3,1,h-4,'#ffffff')},
 hat:(g,x,y,q)=>{poly(g,[x-1,y-2,x+4,y-14,x+8,y-2],'#3a2a54');box(g,x-4,y-2,16,2,'#2a1c40');box(g,x+1,y-5,6,2,q.p(['#f0c545','#e25b8a','#62d0be']))},
 candle:(g,x,y,q)=>{const h=q.i(4,10);box(g,x,y-h,4,h,q.p(['#f4e6c8','#e2584e','#7ac0a0']));box(g,x+1,y-h-3,2,3,'#ffd866')},
 pot:(g,x,y,q)=>{const c=q.p(['#c96a4a','#4a7a9c','#d9a24a']);disc(g,x+3,y-4,4,c);box(g,x+1,y-10,5,3,c);box(g,x+1,y-6,2,2,'#fff0d0')},
 gnome:(g,x,y)=>{poly(g,[x,y-7,x+3,y-14,x+7,y-7],'#d6443a');box(g,x+1,y-7,5,3,'#f2c39a');box(g,x+1,y-5,5,3,'#fff');box(g,x,y-3,7,3,'#3a6aa0')},
 cake:(g,x,y,q)=>{box(g,x,y-4,8,4,'#a8683a');box(g,x,y-6,8,2,q.p(['#fff0d0','#f28ab0']));box(g,x+3,y-8,2,2,'#d6443a')},
 kebab:(g,x,y)=>{box(g,x+3,y-18,1,18,'#777');poly(g,[x-1,y-16,x+8,y-16,x+6,y-4,x+1,y-4],'#b8683a');box(g,x,y-13,8,1,'#8a4426');box(g,x+1,y-9,6,1,'#8a4426')},
 paper:(g,x,y,q)=>{box(g,x,y-10,7,10,'#efe6d2');box(g,x+1,y-9,5,2,'#333');box(g,x+1,y-6,5,3,q.p(['#d6443a','#3a6aa0','#7ac0a0']))}};
function shop(g,x,w,o){const q=new RNG(x+77),h=o.h,top=FLOOR-h,wc=o.wall;
 if(o.brick)stone(g,x,top,w,h,wc,{seed:x,course:4});else{box(g,x,top,w,h,wc[2]);for(let i=0;i<w*h/26;i++)box(g,x+q.i(0,w-2),top+q.i(0,h-2),2,1,q.p([wc[1],wc[3]]));box(g,x+w-3,top,3,h,wc[1]);box(g,x,top,2,h,wc[3]);
  if(o.timber){const t='#3f2c28';for(let i=0;i<=w;i+=Math.floor(w/5))box(g,Math.min(x+i,x+w-3),top,3,h-50,t);for(let j=0;j<h-50;j+=26)box(g,x,top+j,w,3,t);for(let i=0;i<20;i++){box(g,x+4+i,top+22-i,3,1,t);box(g,x+w-6-i,top+22-i,3,1,t)}}}
 if(o.gable){for(let i=0;i<w/2;i++){const hh=Math.round(i*.62);box(g,x+i,top-hh,1,hh,wc[2]);box(g,x+w-1-i,top-hh,1,hh,wc[1]);box(g,x+i-2,top-hh-3,3,4,o.roof[1]);box(g,x+w-1-i,top-hh-3,3,4,o.roof[0])}sash(g,x+(w>>1)-6,top-16,12,14,o.lit&1)}
 else{chimney(g,x+(q.n()<.5?10:w-26),top-36);slate(g,x-2,top-26,w+4,24,o.roof,8);if(o.dormer){const d=x+(w>>1)-11;poly(g,[d-3,top-14,d+11,top-32,d+25,top-14],o.roof[0]);box(g,d,top-16,22,16,wc[2]);sash(g,d+6,top-12,10,9,1)}}
 const n=o.win||3,ww=14,rows=Math.max(1,Math.floor((h-58)/32));for(let r=0;r<rows;r++)for(let i=0;i<n;i++)sash(g,x+(w/n)*(i+.5)-ww/2,top+9+r*32,ww,20,o.lit>>(r*n+i)&1);
 // shopfront
 const fy=FLOOR-52,p=o.paint;box(g,x+3,fy,w-6,52,p[1]);box(g,x+3,fy,w-6,14,p[0]);box(g,x+3,fy,w-6,1,p[2]);box(g,x+3,fy+13,w-6,1,p[2]);
 const tw=textW(o.sign);text(g,o.sign,x+w/2,fy+4,o.ink||'#ffe9a0',{align:'c',shadow:mix(p[0],'#000000',.5)});
 if(tw>w-8)console.warn('sign too wide',o.sign,tw,w);
 const dw=22,dx=o.doorL?x+8:x+w-30,wx=o.doorL?x+36:x+9,wwd=w-48;
 box(g,wx-2,fy+17,wwd+4,28,p[2]);box(g,wx,fy+19,wwd,24,'#ffd98a');dith(g,wx,fy+19,wwd,24,['#fff0b8','#ffcf6e','#d98a50']);
 for(let i=5;i<wwd-10;i+=q.i(11,15))GOODS[q.p(o.goods)](g,wx+i,fy+43,q);for(let i=0;i<9;i++){box(g,wx+wwd-16+i,fy+20+i,1,8,'rgba(255,255,255,.35)')}
 for(let i=wwd/3|0;i<wwd-4;i+=wwd/3|0)box(g,wx+i,fy+19,2,24,p[2]);box(g,wx-2,fy+45,wwd+4,7,p[0]);
 box(g,dx-2,fy+16,dw+4,36,p[2]);box(g,dx,fy+18,dw,34,p[0]);box(g,dx+3,fy+21,dw-6,15,'#ffcf6e');box(g,dx+(dw>>1),fy+21,1,15,p[0]);box(g,dx+dw-5,fy+38,2,3,'#f0c545');
 if(o.awning){for(let i=0;i<w-10;i++){const c=(i>>3)&1?o.awning[0]:o.awning[1];box(g,x+5+i,fy+14,1,8,c);box(g,x+5+i,fy+22,1,((i&7)<2||(i&7)>5)?1:2,mix(c,'#000000',.25))}}
 if(o.hang){box(g,x+w-4,fy-20,16,2,'#2a2230');box(g,x+w+1,fy-17,12,13,'#2a2230');box(g,x+w+2,fy-16,10,11,p[0]);GOODS[o.goods[0]](g,x+w+4,fy-6,new RNG(9))}
}
function inn(g,x){const r=['#6d5a45','#9c845f','#c4aa7c','#e6d2a2'],hol=[];const W2=150,h=146;
 for(let f=0;f<2;f++)for(let i=0;i<6;i++)hol.push({x:12+i*22+(i>2?6:0),y:18+f*42,w:14,h:28,t:'p',sill:1,fill:GLOW('#ffe7a0','#ffb95a')});
 hol.push({x:62,y:102,w:26,h:44,t:'p',fill:(i,j)=>j<8?'#ffcf6e':i%6===0?'#3c2824':'#6a3f30'},{x:12,y:106,w:32,h:24,t:'b',sill:1,fill:GLOW('#ffe7a0','#ffb95a')},{x:104,y:106,w:32,h:24,t:'b',sill:1,fill:GLOW('#ffe7a0','#ffb95a')});
 stone(g,x,FLOOR-h,W2,h,r,{holes:hol,seed:5,top:i=>(i%12)<7?0:6});for(const k of[0,52,94,144])box(g,x+k,FLOOR-h-4,5,h+4,r[1]),box(g,x+k,FLOOR-h-4,2,h+4,r[3]);for(const j of[46,90])box(g,x,FLOOR-h+j,W2,3,r[3]),box(g,x,FLOOR-h+j+3,W2,1,r[0]);
 box(g,x+20,FLOOR-55,112,12,'#1f3a34');box(g,x+20,FLOOR-55,112,1,'#d9b36a');box(g,x+20,FLOOR-44,112,1,'#d9b36a');text(g,'THE GEORGE & MOGGY',x+76,FLOOR-53,'#f4dca0',{align:'c'});
 box(g,x+W2,FLOOR-96,24,2,'#2a2230');box(g,x+W2+4,FLOOR-93,19,24,'#d9b36a');box(g,x+W2+5,FLOOR-92,17,22,'#7c2230');disc(g,x+W2+13,FLOOR-80,5,'#efb878');poly(g,[x+W2+8,FLOOR-82,x+W2+9,FLOOR-89,x+W2+13,FLOOR-84],'#efb878');poly(g,[x+W2+14,FLOOR-84,x+W2+18,FLOOR-89,x+W2+19,FLOOR-82],'#efb878');box(g,x+W2+11,FLOOR-81,1,2,'#222');box(g,x+W2+15,FLOOR-81,1,2,'#222')}
function pinnacle(g,x,y,h,r){for(let j=0;j<h;j++){const w=Math.max(1,Math.round(j/h*5));box(g,x-(w>>1),y+j,w,1,r[2]);box(g,x+(w>>1),y+j,1,1,r[0])}box(g,x-3,y+h,7,2,r[3]);box(g,x-1,y-3,2,3,r[3])}
function church(g,x){const r=['#5d5568','#857a83','#aca092','#d9cba8'];
 stone(g,x+84,FLOOR-74,150,74,r,{seed:8,holes:[0,1,2,3].map(i=>({x:12+i*36,y:16,w:18,h:38,t:'p',sill:1,fill:(a,b)=>a===9||b%10===6?'#4a4050':hsh(a>>2,b>>2,i)>.5?'#e6794a':hsh(a>>2,b>>2,7)>.5?'#5a86c0':'#f0c545'})),top:i=>i%14<8?0:5});
 stone(g,x,18,84,FLOOR-18,r,{seed:4,holes:[{x:14,y:18,w:22,h:40,t:'p',sill:1,fill:(a,b)=>b%5===0?'#3b3445':'#5d5568'},{x:48,y:18,w:22,h:40,t:'p',sill:1,fill:(a,b)=>b%5===0?'#3b3445':'#5d5568'},{x:29,y:72,w:26,h:34,t:'p',sill:1,fill:GLOW('#ffcf6e','#e6794a')},{x:28,y:118,w:28,h:36,t:'p',fill:(a,b)=>a%5===0?'#33221f':'#5d3a2c'}],top:i=>i%10<6?0:5});
 for(const k of[-4,80])box(g,x+k,22,8,FLOOR-22,r[1]),box(g,x+k,22,2,FLOOR-22,r[3]),pinnacle(g,x+k+4,1,20,r);for(const k of[26,54])pinnacle(g,x+k,8,12,r);box(g,x-4,82,92,3,r[3]);box(g,x-4,126,92,3,r[3])}
function marketCross(g,x){const r=['#6d5a55','#9a8573','#c7b18c','#eedfb4'],b=FLOOR+4;for(let i=0;i<5;i++)box(g,x-26+i*3,b-4-i*4,52-i*6,4,r[2]),box(g,x-26+i*3,b-4-i*4,52-i*6,1,r[3]),box(g,x+20-i*3,b-4-i*4,6,4,r[0]);
 stone(g,x-11,b-66,22,46,r,{seed:2,holes:[{x:6,y:8,w:10,h:32,t:'p',fill:r[0]}]});for(const k of[-13,11])box(g,x+k,b-74,3,54,r[1]),pinnacle(g,x+k+1,b-90,14,r);
 stone(g,x-7,b-104,14,38,r,{seed:3,holes:[{x:4,y:6,w:6,h:26,t:'p',fill:r[0]}]});for(const k of[-8,7])pinnacle(g,x+k,b-118,12,r);for(let j=0;j<46;j++){const w=Math.max(1,Math.round(j/46*10));box(g,x-(w>>1),b-150+j,w,1,j%6===0?r[3]:r[2]);box(g,x+(w>>1)-1,b-150+j,1,1,r[0])}box(g,x-1,b-158,2,9,r[3]);box(g,x-4,b-155,8,2,r[3])}
function lampPost(g,x,y,lit='#ffe7a0'){box(g,x-1,y-78,3,78,'#25303a');box(g,x-3,y-8,7,8,'#25303a');box(g,x-3,y-60,7,2,'#3c4c58');poly(g,[x-5,y-90,x+6,y-90,x+4,y-79,x-3,y-79],lit);box(g,x-5,y-92,11,2,'#25303a');box(g,x-1,y-96,3,4,'#25303a');
 for(const s of[-9,9]){box(g,Math.min(x,x+s),y-62,9,1,'#25303a');disc(g,x+s,y-55,5,'#3f7a45',4);for(let i=0;i<9;i++)box(g,x+s-5+(i*5)%10,y-59+(i*3)%8,2,2,['#e2584e','#f28ab0','#fff0d0'][i%3])}}
function bunting(g,x0,x1,y,sag){const n=Math.floor((x1-x0)/12);for(let i=0;i<=(x1-x0);i++){const t=i/(x1-x0);box(g,x0+i,y+Math.sin(t*Math.PI)*sag,1,1,'#efe6d2')}for(let i=0;i<n;i++){const t=(i+.5)/n,X=x0+t*(x1-x0),Y=y+Math.sin(t*Math.PI)*sag+1;poly(g,[X-4,Y,X+4,Y,X,Y+8],['#e2584e','#f0c545','#62b0a0','#b678e6','#f28ab0'][i%5])}}
function phoneBox(g,x,y){box(g,x,y-58,26,58,'#8a1f24');box(g,x+1,y-56,22,56,'#cc3a34');box(g,x-1,y-60,28,3,'#e2584e');box(g,x+3,y-54,18,5,'#fff0d0');for(let r=0;r<6;r++)for(let c=0;c<3;c++)box(g,x+4+c*6,y-46+r*6,5,5,r<2?'#ffe7a0':'#b9d0d8')}
function postBox(g,x,y){box(g,x,y-28,14,28,'#cc3a34');box(g,x+10,y-28,4,28,'#8a1f24');disc(g,x+7,y-29,7,'#e2584e',3);box(g,x+3,y-22,8,2,'#2a1518');box(g,x+3,y-18,7,5,'#fff0d0');box(g,x-1,y-4,16,4,'#2a1518')}
function bench(g,x,y,c=['#5b3a28','#8a5a38','#b98352']){for(let i=0;i<3;i++)box(g,x,y-20+i*4,44,3,c[2-(i>1)]);box(g,x-1,y-9,46,3,c[2]);box(g,x+2,y-20,3,20,c[0]);box(g,x+39,y-20,3,20,c[0])}
function streetGround(g,L){ // pavement, kerb, double yellows, tarmac
 box(g,0,FLOOR,L,14,'#b7a48c');for(let x=0;x<L;x++){const r=x>>4;box(g,x,FLOOR,1,1,'#6d5f5c');if(x%16===0)box(g,x,FLOOR,1,14,'#8f7f70');else if(hsh(r,1,4)>.6)box(g,x,FLOOR+1,1,6,'#c7b59a');if(hsh(x,9,4)>.9)box(g,x,FLOOR+(hsh(x,2)*13|0),2,1,'#8f7f70')}box(g,0,FLOOR+7,L,1,'#8f7f70');
 box(g,0,186,L,2,'#e0cfae');box(g,0,188,L,4,'#8f7f76');for(let x=0;x<L;x+=22)box(g,x,186,1,6,'#6d5f5c');box(g,0,192,L,78,'#5a5160');dith(g,0,192,L,78,['#4a4252','#5a5162','#675d6c']);
 for(let i=0;i<L*3;i++){const x=hsh(i,1,6)*L|0,y=193+(hsh(i,2,6)*77|0),v=hsh(i,3,6);box(g,x,y,v>.5?2:1,1,v>.6?'#776c7a':'#443c4c')}
 for(const y of[195,199])for(let x=0;x<L;x++)if(hsh(x>>1,y,5)>.06)box(g,x,y,1,2,'#e0b23e');
 for(let x=60;x<L;x+=430){disc(g,x+90,236,13,'#3f3848',4);disc(g,x+90,235,11,'#6d6474',3);for(let i=-8;i<9;i+=4)box(g,x+90+i,233,2,4,'#4a4252')}for(let x=30;x<L;x+=90)box(g,x,262,44,3,'#cfc6bc')}
function build1(){const L=2300,[c,g]=mk(L,H);streetGround(g,L);
 const lime=['#8f7a66','#c9b48e','#e8d6ae','#fff0cc'],pink=['#8f5a5a','#cf8d84','#eaaea0','#ffd0bf'],blue=['#4a5f80','#7f9dbb','#a6c2d6','#cfe3ea'],mint=['#4f7a6a','#82b49a','#aed3b6','#d6eecf'],lilac=['#6a5488','#a489c0','#c5aedb','#e6d6f0'],brick=['#5a2e30','#8a4840','#b06650','#cf8866'],sl=['#4a4660','#66627e','#8a86a2'],rd=['#7a3c36','#a4574a','#c97a62'];
 let x=6;const S=(w,o)=>{shop(g,x,w,o);x+=w+2};
 S(124,{h:128,wall:lilac,roof:sl,sign:'CRYSTAL BALLS',goods:['crystal'],paint:['#3d2456','#6b4590','#c39ae6'],lit:21,win:3,dormer:1,hang:1});
 S(108,{h:112,wall:lime,roof:rd,sign:'ABRA KEBABRA',goods:['kebab','pot'],paint:['#7c2230','#b8433c','#f0a070'],lit:2,win:3,awning:['#d6443a','#fff0d0'],doorL:1});
 S(130,{h:104,wall:lime,roof:rd,timber:1,gable:1,sign:'HEX IN THE CITY',goods:['hat','candle'],paint:['#241a38','#43305f','#8a6ab0'],lit:5,win:3,hang:1});
 S(116,{h:130,wall:brick,brick:1,roof:sl,sign:'THE MEWSAGENT',goods:['paper','cake'],paint:['#1f4a5a','#2f7483','#8fd0c8'],lit:18,win:3,awning:['#2f7483','#fff0d0']});
 x+=14;const chx=x;box(g,x-12,FLOOR-20,262,20,'#8f7a66');church(g,x);tree(g,x+250,FLOOR,22,['#3a4a3c','#5c7a48','#92a858'],6);
 for(let i=-12;i<256;i+=8){if(i>18&&i<66)continue;box(g,x+i,FLOOR-22,2,20,'#2f2c3a');box(g,x+i,FLOOR-24,2,2,'#d9b36a')}box(g,x-12,FLOOR-18,32,1,'#2f2c3a');box(g,x+66,FLOOR-18,190,1,'#2f2c3a');box(g,x-12,FLOOR-6,32,6,'#a08c74');box(g,x+66,FLOOR-6,190,6,'#a08c74');x+=282;
 S(112,{h:118,wall:mint,roof:sl,sign:'HAIRY POTTERY',goods:['pot'],paint:['#23493f','#3c7a66','#a4d8b8'],lit:4,win:3,doorL:1,dormer:1});
 inn(g,x);x+=180;
 S(126,{h:124,wall:pink,roof:rd,sign:'CHAKRA KHAN YOGA',goods:['candle','crystal'],paint:['#6b2350','#a83d78','#f0a0c0'],lit:35,win:3,hang:1});
 S(136,{h:104,wall:blue,roof:sl,sign:'GNOME SWEET GNOME',goods:['gnome'],paint:['#1f3a34','#3c6e4a','#a4d88a'],lit:2,win:4,gable:1});
 S(104,{h:128,wall:brick,brick:1,roof:rd,sign:'TOR-TILLAS',goods:['cake','kebab'],paint:['#9c5a1e','#d9893a','#ffd98a'],lit:9,win:3,awning:['#4fa454','#fff0d0']});
 x+=66;const cross=x;x+=62;
 S(122,{h:116,wall:lime,roof:sl,sign:'WITCH WAY TRAVEL',goods:['hat','paper'],paint:['#241a38','#5a2d6b','#e0a0e6'],lit:6,win:3,timber:1});
 S(112,{h:130,wall:lilac,roof:rd,sign:'PURRFECT PASTY',goods:['cake'],paint:['#7a4a1e','#b8783a','#ffe0a0'],lit:12,win:3,awning:['#e0a03a','#fff0d0'],doorL:1});
 S(124,{h:120,wall:mint,roof:sl,sign:'FELINE GROOVY',goods:['pot','crystal'],paint:['#8a2f5a','#d0588a','#ffc0da'],lit:33,win:3,dormer:1});
 while(x<L)S(120,{h:122,wall:brick,brick:1,roof:sl,sign:x<2040?'VACUUMS R US':x<2160?'MOUSE OF CARDS':'ALL MEWS BAR',goods:['pot','candle'],paint:x<2150?['#4a1f63','#7b3a9c','#d09af0']:['#1f3a34','#3c6e4a','#a4d88a'],lit:x&63,win:3});
 for(let i=0;i<9;i++)bunting(g,60+i*250,60+i*250+230,56+(i%2)*8,16);
 for(const k of[131,373,494,896,1067,1209,1462,1706,1946,2196])lampPost(g,k,FLOOR+12);phoneBox(g,1484,FLOOR+10);postBox(g,1076,FLOOR+10);bench(g,chx+130,FLOOR+9);bench(g,cross+34,FLOOR+9);marketCross(g,cross);
 // skyline
 const[f,h]=mk(900,H);tor(h,50,152,440,112,'#a06a7c','#e8a884','#8f5a70',17);for(let i=0;i<900;i++){const y=146-Math.sin(i*.01)*6-hsh(i>>3,2)*5;box(h,i,y,1,140,'#8a5a70')}
 const[m,n]=mk(1300,H);for(let i=0,X=0;X<1300;i++){const w=40+hsh(i,1,9)*50|0,hh=26+hsh(i,2,9)*26|0;box(n,X,FLOOR-60-hh,w,hh+80,'#6d4a66');poly(n,[X-3,FLOOR-60-hh,X+w/2,FLOOR-80-hh,X+w+3,FLOOR-60-hh],'#5a3c5a');box(n,X+8,FLOOR-86-hh,6,14,'#5a3c5a');for(let k=6;k<w-8;k+=12)if(hsh(k,i,4)>.4)box(n,X+k,FLOOR-50-hh,5,7,'#ffcf6e');X+=w+6}
 const[s,t]=mk(W,H);dith(t,0,0,W,176,['#4f4a86','#8a5a94','#d9788a','#f6a878','#ffd890']);disc(t,352,118,17,'#fff3c4');disc(t,352,118,14,'#fffbe6');for(const[a,b,w]of[[40,44,90],[70,50,60],[200,30,80],[230,34,50],[340,58,100],[300,64,60],[110,86,70],[400,92,60]]){box(t,a,b,w,3,'#f2a08e');box(t,a+8,b-2,w*.6,2,'#ffc6a0')}
 return{len:L,near:c,layers:[[s,0],[f,.12],[m,.4]]}}
// ---- Abbey
const LAWN=(g,L,cols,path)=>{dith(g,0,FLOOR-4,L,H-FLOOR+4,cols);for(let i=0;i<L*5;i++){const x=hsh(i,1,8)*L|0,y=FLOOR-3+(hsh(i,2,8)*100|0),v=hsh(i,3,8);box(g,x,y,1,v>.7?3:2,v>.5?mix(cols[1],'#ffffff',.14):cols[2])}
 if(path){for(let x=0;x<L;x++){const a=212+Math.sin(x*.012)*5+Math.sin(x*.05)*1.5,b=a+34+Math.sin(x*.02)*4;for(let y=a|0;y<b;y++){const v=hsh(x>>1,y,3);box(g,x,y,1,1,y-a<1.5||b-y<2?path[0]:v>.88?path[2]:v<.12?path[0]:path[1])}}}
 for(let i=0;i<L/7;i++){const x=hsh(i,5,8)*L|0,y=FLOOR+2+(hsh(i,6,8)*94|0);if(path&&y>205&&y<255)continue;box(g,x,y,2,2,['#fff6dc','#ffe14a','#d8a0f0'][i%3]);}};
function pier(g,x,h,w,r,side,seed){stone(g,x,FLOOR-h,w,h,r,{seed,broken:5,holes:[{x:w/2-5,y:24,w:10,h:44,t:'p',fill:r[0]},{x:w/2-6,y:92,w:12,h:40,t:'p',fill:r[0]}]});for(const k of[0,6,w-8])box(g,x+k,FLOOR-h+8,3,h-8,r[3]),box(g,x+k+3,FLOOR-h+8,1,h-8,r[0]);for(const j of[84,h-10])box(g,x-3,FLOOR-h+j,w+6,3,r[3]),box(g,x-3,FLOOR-h+j+3,w+6,1,r[0]);
 // springing of the lost crossing arch
 for(let i=0;i<54;i++){const a=i/54*1.05,X=side>0?x+w+Math.sin(a)*48*(1)-(1-Math.cos(a))*0:x-Math.sin(a)*48,Y=FLOOR-h+58-(1-Math.cos(a))*0-Math.sin(a)*46-i*.25;const t=Math.max(9,30-i*.4+hsh(i>>2,3,seed)*5)|0;for(let k=0;k<t;k++)box(g,X,Y+k,2,1,k===0?r[3]:k>t-3?r[0]:hsh(X|0,k,seed)>.3?r[2]:r[1])}}
function ivy(g,x,y,w,h,s){const q=new RNG(s);for(let i=0;i<w*h/12;i++){const X=q.r(0,w),Y=q.r(0,h)*(1-Math.abs(X/w-.5));disc(g,x+X,y+Y,q.i(1,2),q.p(['#2c5040','#3c6e4a','#5a9050']))}}
function build2(){const L=2300,[c,g]=mk(L,H),r=['#5a4a68','#857590','#b8a2a4','#e8cfb4'];LAWN(g,L,['#4a7a58','#3c6650','#2c4c48'],['#8a7280','#b59a94','#d6bca8']);
 const T=['#26384a','#3a5a50','#5f8a58'],night=(i,j)=>null;
 // gatehouse
 stone(g,-4,FLOOR-104,120,104,r,{seed:11,holes:[{x:40,y:38,w:44,h:66,t:'p'},{x:12,y:22,w:12,h:24,t:'p',sill:1,fill:'#ffcf6e'},{x:98,y:22,w:12,h:24,t:'p',sill:1,fill:'#ffcf6e'}],top:i=>i%12<7?0:6});box(g,18,FLOOR-88,84,11,'#2c4c48');text(g,'GLASTONBURY ABBEY',60,FLOOR-86,'#f4dca0',{align:'c'});box(g,0,0,0,0,'#000');
 tree(g,158,FLOOR,30,T,3);
 // Lady Chapel: round Norman arches
 stone(g,204,FLOOR-112,262,112,r,{seed:21,broken:6,holes:[0,1,2,3].map(i=>({x:22+i*62,y:26,w:26,h:48,t:'r',sill:1,trim:4})).concat([{x:100,y:70,w:40,h:42,t:'r',trim:6}])});for(let i=0;i<9;i++){box(g,204+i*31,FLOOR-40,1,40,r[0])}for(const k of[0,254])box(g,204+k,FLOOR-126,10,126,r[1]),box(g,204+k,FLOOR-126,3,126,r[3]),pinnacle(g,204+k+5,FLOOR-146,18,r);box(g,204,FLOOR-30,98,2,r[3]);box(g,346,FLOOR-30,118,2,r[3]);ivy(g,420,FLOOR-104,46,70,4);
 // Holy Thorn
 const tx=540;for(const[a,b,m,n,w]of[[0,0,6,-34,8],[6,-34,-18,-62,5],[6,-34,28,-58,5],[2,-22,-26,-40,4],[28,-58,44,-70,3],[-18,-62,-32,-72,3]])for(let i=0;i<=40;i++){const t=i/40;box(g,tx+lerp(a,m,t)-w/2+Math.sin(t*9)*1.5,FLOOR+2+lerp(b,n,t),w*(1-t*.3),2,i%5?'#4a3440':'#6d5058')}
 const q=new RNG(7);for(let i=0;i<34;i++){const a=q.r(0,6.28),d=q.r(6,44);disc(g,tx+4+Math.cos(a)*d*1.15,FLOOR-70+Math.sin(a)*d*.55,q.i(4,9),q.p(T))}for(let i=0;i<120;i++){const a=q.r(0,6.28),d=q.r(0,50);box(g,tx+4+Math.cos(a)*d*1.1,FLOOR-72+Math.sin(a)*d*.55,2,2,q.p(['#fff0f4','#ffd0dc','#ffffff']))}
 box(g,tx+42,FLOOR-14,3,16,'#4a3440');box(g,tx+13,FLOOR-26,68,14,'#5a3c30');box(g,tx+14,FLOOR-25,66,12,'#f0dcb4');text(g,'HOLY THORN',tx+47,FLOOR-22,'#4a2a30',{align:'c',shadow:0});
 // nave wall
 stone(g,640,FLOOR-76,330,76,r,{seed:31,broken:9,holes:[0,1,2,3,4,5].map(i=>({x:20+i*52,y:20,w:22,h:42,t:'p',sill:1,trim:3})),top:i=>i>250?(i-250)*.5:0});ivy(g,650,FLOOR-70,40,60,9);ivy(g,840,FLOOR-66,34,50,5);
 // crossing piers, the postcard view
 tor(g,1090,FLOOR-3,0,0,'#000','#000','#000',0);pier(g,1040,164,46,r,1,41);pier(g,1236,160,46,r,-1,43);ivy(g,1040,FLOOR-60,40,56,2);
 box(g,1130,FLOOR+3,62,9,'#4a7a58');box(g,1132,FLOOR+1,58,2,r[3]);box(g,1132,FLOOR+3,58,7,r[1]);box(g,1160,FLOOR-12,3,14,'#4a3440');box(g,1122,FLOOR-29,80,18,'#5a3c30');box(g,1123,FLOOR-28,78,16,'#f0dcb4');text(g,'KING ARTHUR',1162,FLOOR-26,'#4a2a30',{align:'c',shadow:0});text(g,'(PROBABLY)',1162,FLOOR-18,'#8a5a50',{align:'c',shadow:0});
 tree(g,1350,FLOOR,26,T,12);tree(g,1392,FLOOR,34,T,13);
 // choir: tall lancets
 stone(g,1440,FLOOR-124,210,124,r,{seed:51,broken:7,holes:[0,1,2,3].map(i=>({x:20+i*47,y:18,w:24,h:62,t:'p',sill:1,trim:4})).concat([0,1,2,3].map(i=>({x:16+i*47,y:92,w:32,h:32,t:'p',fill:r[0]}))),top:i=>i<40?(40-i)*.9:0});
 // Abbot's Kitchen
 const kx=1720;stone(g,kx,FLOOR-66,136,66,r,{seed:61,holes:[{x:54,y:18,w:28,h:48,t:'p',fill:(a,b)=>b<12?'#ffb95a':a%6===0?'#33221f':'#5d3a2c'},{x:14,y:20,w:18,h:26,t:'p',sill:1,fill:'#ffcf6e'},{x:104,y:20,w:18,h:26,t:'p',sill:1,fill:'#ffcf6e'}],top:i=>i%14<8?0:4});for(const k of[-6,130])box(g,kx+k,FLOOR-70,12,70,r[1]),box(g,kx+k,FLOOR-70,3,70,r[3]);
 poly(g,[kx-4,FLOOR-66,kx+46,FLOOR-118,kx+90,FLOOR-118,kx+140,FLOOR-66],'#857590');poly(g,[kx-4,FLOOR-66,kx+46,FLOOR-118,kx+54,FLOOR-118,kx+40,FLOOR-66],'#b8a2a4');poly(g,[kx+96,FLOOR-66,kx+82,FLOOR-118,kx+90,FLOOR-118,kx+140,FLOOR-66],'#5a4a68');for(let j=0;j<52;j+=5)box(g,kx+44-j*.95+2,FLOOR-118+j,48+j*1.9-4,1,'rgba(60,40,70,.35)');
 stone(g,kx+48,FLOOR-140,40,22,r,{seed:62,holes:[0,1,2].map(i=>({x:5+i*11,y:4,w:7,h:16,t:'p',fill:'#ffcf6e'}))});poly(g,[kx+44,FLOOR-140,kx+62,FLOOR-160,kx+74,FLOOR-160,kx+92,FLOOR-140],'#857590');stone(g,kx+61,FLOOR-168,14,10,r,{seed:63});
 text(g,"ABBOT'S KITCHEN",kx+68,FLOOR-60,'#f4dca0',{align:'c'});
 tree(g,1920,FLOOR,28,T,17);stone(g,1990,FLOOR-130,330,130,r,{seed:71,broken:8,holes:[{x:112,y:20,w:70,h:110,t:'p',trim:6},{x:30,y:40,w:26,h:56,t:'p',sill:1,trim:4},{x:226,y:40,w:26,h:56,t:'p',sill:1,trim:4}]});ivy(g,2000,FLOOR-120,60,90,14);
 for(const k of[490,1000,1690,1880])bench(g,k,FLOOR+9);for(const k of[634,1424,1690])lampPost(g,k,FLOOR+10);
 const[f,h]=mk(1000,H);tor(h,360,152,460,92,'#4a4a82','#c08aa8','#3f3e74',19);for(let i=0;i<1000;i++)box(h,i,150-Math.sin(i*.012)*5-hsh(i>>2,3)*4,1,140,'#3c3f70');
 const[m,n]=mk(1300,H);for(let i=0;i<34;i++){const X=i*40+hsh(i,1)*20,R=14+hsh(i,2)*13;disc(n,X,FLOOR-14-R*.7,R,'#2e3a60');disc(n,X-3,FLOOR-18-R*.8,R*.6|0,'#3a4a6c');box(n,X-22,FLOOR-18,46,60,'#2e3a60')}
 const[s,t]=mk(W,H);dith(t,0,0,W,180,['#1c1b48','#3c2f72','#7a4a90','#d0709a','#f6a88e']);for(let i=0;i<60;i++)box(t,hsh(i,1,2)*W,hsh(i,2,2)*80,1,1,hsh(i,3,2)>.5?'#fff':'#b0a8e0');for(const[a,b,w]of[[30,96,120],[60,102,60],[250,84,110],[330,112,130],[150,122,90]]){box(t,a,b,w,2,'#f08aa4');box(t,a+10,b-2,w*.5,2,'#ffb4b0')}
 return{len:L,near:c,layers:[[s,0],[f,.1],[m,.45]]}}
// ---- Chalice Well and the Tor by moonlight
function sheep(g,x,y,f=1){disc(g,x,y-6,8,'#8f9cc0',5);disc(g,x-1,y-7,7,'#dfe6f4',4);for(const k of[-5,-2,3,5])box(g,x+k,y-2,1,3,'#2a2744');disc(g,x+8*f,y-8,3,'#2a2744');box(g,x+8*f+f,y-9,1,1,'#fff')}
function build3(){const L=2500,[c,g]=mk(L,H),r=['#343a64','#56608c','#8490b4','#c4d0e4'],T=['#141c38','#223850','#3a5a64'];
 // hill behind the path climbs as you go right
 const hill=x=>x<640?0:x<1900?Math.min(118,(x-640)*.16+Math.sin(x*.008)*10*Math.min(1,(x-640)/200)):x<2000?lerp(118+Math.sin(15.2)*10,16,(x-1900)/100):16;
 for(let x=640;x<L;x++){const h=Math.max(0,hill(x)),t=Math.round(FLOOR-h);for(let y=t;y<FLOOR;y++){const d=y-t,band=(y+Math.round(Math.sin(x*.01)*8-x*.05)%18+900)%18;box(g,x,y,1,1,d===0?'#8fb0b8':band<2?'#5a8088':band<5?'#22384e':'#2e4c5c')}if(hsh(x,4,9)>.75)box(g,x,t-1,1,2,'#5a8088')}
 LAWN(g,L,['#345864','#2a4858','#1c3046'],['#5a5a7c','#8088a4','#a8b2c8']);
 // garden
 stone(g,-2,FLOOR-54,650,54,r,{seed:3,broken:3});for(let i=0;i<26;i++){disc(g,i*25+hsh(i,2)*9,FLOOR-54-hsh(i,1)*6,9+hsh(i,3)*7,T[i%3?1:0])}
 for(const[a,b,s]of[[40,34,3],[300,38,5],[600,34,8]])tree(g,a,FLOOR,b,T,s,'#251c30');
 box(g,86,FLOOR-88,104,14,'#3a2840');box(g,87,FLOOR-87,102,12,'#c4a878');box(g,96,FLOOR-74,3,74,'#3a2840');box(g,178,FLOOR-74,3,74,'#3a2840');text(g,'CHALICE WELL',138,FLOOR-84,'#3a2030',{align:'c',shadow:0});
 // well head with the interlocked-circles lid
 const wx=232;disc(g,wx,FLOOR-4,34,r[1],10);disc(g,wx,FLOOR-7,34,r[2],10);disc(g,wx,FLOOR-8,27,'#1a1430',7);disc(g,wx-4,FLOOR-44,25,'#5a3c30');disc(g,wx-4,FLOOR-44,23,'#8a6040');for(let a=0;a<6.28;a+=.03){for(const k of[-6,6]){box(g,wx-4+k+Math.cos(a)*13,FLOOR-44+Math.sin(a)*13,2,2,'#f0c545')}box(g,wx-4+Math.cos(a)*22,FLOOR-44+Math.sin(a)*22,2,2,'#f0c545')}for(let k=-21;k<21;k++)box(g,wx-4+k,FLOOR-44+Math.sin(k*.25)*1.5,1,1,'#ffe7a0');
 // lion's head and the red spring
 stone(g,384,FLOOR-70,64,70,r,{seed:7,holes:[{x:12,y:12,w:40,h:58,t:'r',fill:'#262a50'}]});disc(g,416,FLOOR-42,11,'#a8743c');disc(g,416,FLOOR-41,8,'#d9a458');box(g,412,FLOOR-44,2,2,'#2a1518');box(g,419,FLOOR-44,2,2,'#2a1518');box(g,414,FLOOR-40,5,3,'#8a5028');box(g,415,FLOOR-36,3,28,'#e2806a');box(g,416,FLOOR-36,1,28,'#ffd0c0');disc(g,416,FLOOR-5,24,r[2],6);disc(g,416,FLOOR-6,20,'#b84a4a',4);disc(g,414,FLOOR-7,10,'#e2806a',2);
 for(let x=440;x<560;x++){const y=FLOOR+4+Math.sin(x*.06)*3;box(g,x,y,1,6,x%9?'#b04848':'#e2806a');box(g,x,y-1,1,1,r[2]);box(g,x,y+6,1,1,r[0])}
 for(let i=0;i<90;i++){const x=hsh(i,1,5)*620,y=FLOOR-3-hsh(i,2,5)*12;box(g,x,y,1,FLOOR-y+2,'#3a6a5a');box(g,x-1,y-2,3,3,['#e27ab0','#b48af0','#f0e6a0','#ff9a7a'][i%4])}
 // the way up
 box(g,652,FLOOR-32,5,36,'#4a3a48');box(g,700,FLOOR-32,5,36,'#4a3a48');for(let i=0;i<4;i++)box(g,655,FLOOR-28+i*8,47,3,'#8a7078');box(g,714,FLOOR-22,3,24,'#4a3a48');box(g,708,FLOOR-34,58,13,'#4a3a48');box(g,709,FLOOR-33,56,11,'#c4a878');text(g,'TO THE TOR',737,FLOOR-30,'#3a2030',{align:'c',shadow:0});
 for(const[x,k]of[[820,.4],[980,.5],[1040,.7],[1270,.35],[1420,.6],[1475,.45],[1660,.7]])sheep(g,x,FLOOR-hill(x)*k,x%3?1:-1);for(const x of[900,1180,1560])tree(g,x,FLOOR-hill(x)*.15,17,T,x,'#251c30');bench(g,1340,FLOOR+9,['#2a2744','#4a4a70','#7078a0']);
 for(const x of[790,1110,1510,1820]){box(g,x,FLOOR-14,12,20,r[2]);box(g,x+9,FLOOR-14,3,20,r[0]);box(g,x,FLOOR-15,12,2,r[3])}
 // St Michael's Tower
 const tx=2230;stone(g,tx,14,92,FLOOR-10,r,{seed:77,course:7,holes:[{x:28,y:104,w:36,h:58,t:'p',trim:5},{x:18,y:26,w:18,h:36,t:'p',sill:1,trim:3,fill:(a,b)=>b%6===0?'#343a64':'#1a1c40'},{x:56,y:26,w:18,h:36,t:'p',sill:1,trim:3,fill:(a,b)=>b%6===0?'#343a64':'#1a1c40'},{x:40,y:76,w:12,h:18,t:'p',sill:1,fill:'#262a50'}],top:i=>i%13<8?0:6});
 for(const k of[-7,85])box(g,tx+k,40,14,FLOOR-36,r[1]),box(g,tx+k,40,4,FLOOR-36,r[3]),box(g,tx+k+11,40,3,FLOOR-36,r[0]),box(g,tx+k+2,16,10,26,r[2]),box(g,tx+k+9,16,3,26,r[0]);for(const j of[82,112])box(g,tx-7,j,106,3,r[3]),box(g,tx-7,j+3,106,1,r[0]);
 // far: the Levels
 const[f,h]=mk(1000,H);for(let i=0;i<1000;i++){const y=128-Math.sin(i*.009)*9-Math.sin(i*.031)*3;box(h,i,y,1,160,'#24305c');box(h,i,y,1,1,'#4a5a90')}for(let j=0;j<5;j++)for(let i=0;i<1000;i+=1)if(hsh(i>>4,j,3)>.25)box(h,i,140+j*8,1,2,j%2?'#3a4a7c':'#4a5c90');for(let i=0;i<130;i++){const x=hsh(i>>3,1,6)*960+hsh(i,2,6)*44;box(h,x,136+hsh(i,3,6)*30,1,1,hsh(i,4,6)>.3?'#ffcf6e':'#ff9a7a')}
 const[s,t]=mk(W,H);dith(t,0,0,W,190,['#0c0f30','#161a48','#262c68','#3f4a8a','#6a78b0']);for(let i=0;i<150;i++){const x=hsh(i,1,2)*W,y=hsh(i,2,2)*130;box(t,x,y,1,1,['#fff','#8fa0e0','#c0c8f0'][i%3]);if(i%19===0){box(t,x-1,y,3,1,'#dfe6ff');box(t,x,y-1,1,3,'#dfe6ff')}}disc(t,372,52,27,'#3a4488');disc(t,372,52,23,'#e8ecd8');disc(t,370,50,21,'#fffdf0');for(const[a,b,k]of[[364,44,4],[378,56,5],[367,60,3],[381,42,2]])disc(t,a,b,k,'#dcdcc4');
 return{len:L,near:c,layers:[[s,0],[f,.1,k=>k*46]]}}
const BUILD=[build1,build2,build3];
