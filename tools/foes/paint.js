// Creature painter: fuses blobs into one body, lights it, lays fur / cloth / feather texture in each limb's own
// coordinates (so texture travels with the limb), and outlines the silhouette in the creature's own dark colour.
'use strict';
function vn(x,y,s=0){const X=Math.floor(x),Y=Math.floor(y),a=x-X,b=y-Y,u=a*a*(3-2*a),v=b*b*(3-2*b),h=(i,j)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(s|0,1442695041)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};return lerp(lerp(h(X,Y),h(X+1,Y),u),lerp(h(X,Y+1),h(X+1,Y+1),u),v)}
const C=(x1,y1,r1,x2,y2,r2,m,o)=>({t:'c',x1,y1,r1,x2,y2,r2,m,...o});
const E=(x,y,rx,ry,m,a=0,o)=>({t:'e',x,y,rx,ry,a:a*Math.PI/180,m,...o});
const P=(q,m,o)=>({t:'p',q,m,r:0,bev:3,...o});
function field(b,x,y){ // -> [signed distance, nx, ny, u, v]
 if(b.t==='c'){const dx=b.x2-b.x1,dy=b.y2-b.y1,L=Math.hypot(dx,dy)||.001,ux=dx/L,uy=dy/L,px=x-b.x1,py=y-b.y1,u=px*ux+py*uy,s=clamp(u/L,0,1),R=lerp(b.r1,b.r2,s),cx=px-dx*s,cy=py-dy*s,d=Math.hypot(cx,cy);return[d-R,cx/R,cy/R,u,-px*uy+py*ux]}
 if(b.t==='e'){const c=Math.cos(b.a),s=Math.sin(b.a),px=x-b.x,py=y-b.y,u=px*c+py*s,v=-px*s+py*c,e=u/b.rx,f=v/b.ry,l=Math.hypot(e,f);return[(l-1)*Math.min(b.rx,b.ry)*(l>1?1:.9),e*c-f*s,e*s+f*c,u,v]}
 const q=b.q;let D=1e9,nx=0,ny=0,inn=false;for(let i=0,j=q.length-2;i<q.length;j=i,i+=2){const ax=q[j],ay=q[j+1],bx=q[i],by=q[i+1],ex=bx-ax,ey=by-ay,t=clamp(((x-ax)*ex+(y-ay)*ey)/(ex*ex+ey*ey||1),0,1),cx=ax+ex*t,cy=ay+ey*t,d=Math.hypot(x-cx,y-cy);if(d<D){D=d;nx=cx-x;ny=cy-y}if((by>y)!==(ay>y)&&x<(ax-bx)*(y-by)/(ay-by)+bx)inn=!inn}
 const d=(inn?-D:D)-b.r,k=inn?clamp(1-D/b.bev,0,1)/(D||1):1/(D||1);return[d,(inn?nx:-nx)*k,(inn?ny:-ny)*k,x-(b.ax??q[0]),y-(b.ay??q[1])]}
class Brush{
 constructor(w,h,ox,oy,line){this.w=w;this.h=h;this.ox=ox;this.oy=oy;this.line=line;this.d=new Uint32Array(w*h)}
 px(x,y,c){x=Math.round(x)+this.ox;y=Math.round(y)+this.oy;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c?col(c):0}
 rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.px(x+i,y+j,c)}
 hair(x0,y0,x1,y1,c){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0||1;for(let i=0;i<=n;i++)this.px(lerp(x0,x1,i/n),lerp(y0,y1,i/n),c)}
 stamp(x,y,rows,pal){rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.'&&pal[ch])this.px(Math.round(x)+i,Math.round(y)+j,pal[ch])}))}
 // o: k = how softly blobs melt together, dim = tone offset, sep = separator colour over older layers (soft: not on top edges), clip(x,y)
 layer(bl,o={}){const{w,h,ox,oy,d}=this,k=o.k??1.6,t=new Uint32Array(w*h);let X0=1e9,Y0=1e9,X1=-1e9,Y1=-1e9;
  for(const b of bl){let q;if(b.t==='c'){const m=Math.max(b.r1,b.r2)+3;q=[Math.min(b.x1,b.x2)-m,Math.min(b.y1,b.y2)-m,Math.max(b.x1,b.x2)+m,Math.max(b.y1,b.y2)+m]}else if(b.t==='e'){const m=Math.max(b.rx,b.ry)+3;q=[b.x-m,b.y-m,b.x+m,b.y+m]}else{q=[1e9,1e9,-1e9,-1e9];for(let i=0;i<b.q.length;i+=2){q[0]=Math.min(q[0],b.q[i]-2-b.r);q[2]=Math.max(q[2],b.q[i]+2+b.r);q[1]=Math.min(q[1],b.q[i+1]-2-b.r);q[3]=Math.max(q[3],b.q[i+1]+2+b.r)}}
   X0=Math.min(X0,q[0]);Y0=Math.min(Y0,q[1]);X1=Math.max(X1,q[2]);Y1=Math.max(Y1,q[3])}
  X0=clamp(Math.floor(X0)+ox,1,w-2);X1=clamp(Math.ceil(X1)+ox,1,w-2);Y0=clamp(Math.floor(Y0)+oy,1,h-2);Y1=clamp(Math.ceil(Y1)+oy,1,h-2);
  for(let Y=Y0;Y<=Y1;Y++)for(let X=X0;X<=X1;X++){const x=X-ox+.01,y=Y-oy+.01;if(o.clip&&!o.clip(x,y))continue;let S=0,nx=0,ny=0,best=0,bf=null,bb=null;
   for(const b of bl){const f=field(b,x,y);if(f[0]>6)continue;const e=Math.exp(-f[0]/k);S+=e;nx+=f[1]*e;ny+=f[2]*e;if(e>best){best=e;bf=f;bb=b}}
   if(!bb)continue;const D=-k*Math.log(S),m=bb.m,u=bf[3],v=bf[4],sd=(bb.s||0)+7;nx/=S;ny/=S;
   let edge=0;if(m.tuft){const a=vn(u*.62+(v>0?40:0),3,sd);edge=(a-.42)*m.tuft*1.7}
   if(D>edge)continue;const nn=nx*nx+ny*ny,nz=Math.sqrt(Math.max(0,1-nn)),l=-nx*.34-ny*.66+nz*.5;
   let T=2.7+(l-.5)*(m.con??3)+(o.dim||0)+(bb.dim||0);if(m.fur)T+=((vn(u*.2,v*.62,sd)*.6+vn(u*.46+9,v*1.15,sd+3)*.4)-.5)*m.fur*2;
   let R=m.ramp;if(m.mark){const q=m.mark({u,v,nx,ny,x,y,T,b:bb,l});if(q){if(q.ramp)R=q.ramp;if(q.t!==undefined)T=q.t;if(q.dt)T+=q.dt;if(q.c){t[Y*w+X]=col(q.c);continue}}}
   t[Y*w+X]=col(R[clamp(Math.round(T),0,R.length-1)])}
  const sep=o.sep===undefined?null:o.sep&&col(o.sep);
  if(sep)for(let Y=Y0-1;Y<=Y1+1;Y++)for(let X=X0-1;X<=X1+1;X++){const i=Y*w+X;if(t[i]||!d[i])continue;const up=t[i-w],dn=t[i+w],sx=t[i-1]||t[i+1];if(o.hard?(up||dn||sx):(up||(sx&&!dn)))d[i]=sep}
  for(let Y=Y0;Y<=Y1;Y++)for(let X=X0;X<=X1;X++){const i=Y*w+X;if(t[i])d[i]=t[i]}return this}
 outline(){const{w,h,d}=this,s=d.slice(),c=col(this.line);for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(!s[i]&&(s[i-1]||s[i+1]||s[i-w]||s[i+w]))d[i]=c}return this}
 canvas(){const[c,g]=mk(this.w,this.h);g.putImageData(new ImageData(new Uint8ClampedArray(this.d.buffer.slice(0)),this.w,this.h),0,0);return c}
}
const fur=(ramp,o)=>({ramp,tuft:1.1,fur:1.15,con:2.7,...o}),cloth=(ramp,o)=>({ramp,fur:.35,con:3.3,...o}),skin=(ramp,o)=>({ramp,fur:.3,con:3,...o}),hard=(ramp,o)=>({ramp,con:4,...o});
