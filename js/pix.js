// Small software pixel rasteriser, bitmap font and maths helpers.
'use strict';
const W=480,H=270;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, sgn=v=>v<0?-1:1;
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const pick=a=>a[Math.random()*a.length|0];
class RNG{constructor(s){this.s=s>>>0||1}
 n(){let t=this.s+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
 r(a,b){return a+this.n()*(b-a)} i(a,b){return a+Math.floor(this.n()*(b-a+1))} p(a){return a[Math.floor(this.n()*a.length)]}}
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;return[c,g]}
const _cc={};
function col(h){let v=_cc[h];if(v===undefined){let s=h.slice(1);if(s.length===3)s=[...s].map(c=>c+c).join('');const n=parseInt(s,16);v=_cc[h]=(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0}return v}
function mix(a,b,t){const f=h=>{let s=h.slice(1);if(s.length===3)s=[...s].map(c=>c+c).join('');const n=parseInt(s,16);return[n>>16,n>>8&255,n&255]};const x=f(a),y=f(b);return'#'+x.map((v,i)=>Math.round(lerp(v,y[i],t)).toString(16).padStart(2,'0')).join('')}

// ---- Pix: an indexed drawing surface whose shapes are shaded in three hard tones and get a 1px outline.
class Pix{
 constructor(w,h,ox,oy){this.w=w;this.h=h;this.ox=ox;this.oy=oy;this.d=new Uint32Array(w*h);this.t=new Uint32Array(w*h)}
 px(x,y,c){x=Math.round(x)+this.ox;y=Math.round(y)+this.oy;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c?col(c):0}
 rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.px(x+i,y+j,c)}
 line(x0,y0,x1,y1,c){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0||1;for(let i=0;i<=n;i++)this.px(lerp(x0,x1,i/n),lerp(y0,y1,i/n),c)}
 // prims: ['e',x,y,rx,ry,ramp,angle] ['c',x1,y1,r1,x2,y2,r2,ramp] ['p',[x,y,...],ramp]; one call = one outlined part
 part(prims,ol){
  const{w,h,ox,oy,t,d}=this;t.fill(0);let X0=w,Y0=h,X1=0,Y1=0;
  for(const p of prims){
   let x0,y0,x1,y1,f;const k=p[0];
   if(k==='e'){const[,cx,cy,rx,ry,r,a=0]=p,m=Math.max(rx,ry)+1,ca=Math.cos(a),sa=Math.sin(a);x0=cx-m;x1=cx+m;y0=cy-m;y1=cy+m;
    f=(x,y)=>{const u=x-cx,v=y-cy,e=(u*ca+v*sa)/rx,q=(-u*sa+v*ca)/ry;if(e*e+q*q>1)return 0;const nx=e*ca-q*sa,ny=e*sa+q*ca;return tone(r,nx,ny)}}
   else if(k==='c'){const[,ax,ay,r1,bx,by,r2,r]=p,m=Math.max(r1,r2)+1,dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;x0=Math.min(ax,bx)-m;x1=Math.max(ax,bx)+m;y0=Math.min(ay,by)-m;y1=Math.max(ay,by)+m;
    f=(x,y)=>{const s=clamp(((x-ax)*dx+(y-ay)*dy)/L,0,1),R=lerp(r1,r2,s),u=(x-ax-dx*s)/R,v=(y-ay-dy*s)/R;return u*u+v*v>1?0:tone(r,u,v)}}
   else{const q=p[1],r=p[2];x0=y0=1e9;x1=y1=-1e9;for(let i=0;i<q.length;i+=2){x0=Math.min(x0,q[i]);x1=Math.max(x1,q[i]);y0=Math.min(y0,q[i+1]);y1=Math.max(y1,q[i+1])}
    const hh=y1-y0||1,yy=y0;f=(x,y)=>{let c=false;for(let i=0,j=q.length-2;i<q.length;j=i,i+=2){if((q[i+1]>y)!==(q[j+1]>y)&&x<(q[j]-q[i])*(y-q[i+1])/(q[j+1]-q[i+1])+q[i])c=!c}
     return c?tone(r,0,((y-yy)/hh-.5)*1.4):0}}
   const a=clamp(Math.floor(x0)+ox,1,w-2),b=clamp(Math.ceil(x1)+ox,1,w-2),e=clamp(Math.floor(y0)+oy,1,h-2),g=clamp(Math.ceil(y1)+oy,1,h-2);
   for(let y=e;y<=g;y++)for(let x=a;x<=b;x++){const c=f(x-ox,y-oy);if(c)t[y*w+x]=c}
   X0=Math.min(X0,a);X1=Math.max(X1,b);Y0=Math.min(Y0,e);Y1=Math.max(Y1,g)}
  const o=col(ol||'#1d1a2b');
  for(let y=Math.max(0,Y0-1);y<=Math.min(h-1,Y1+1);y++)for(let x=Math.max(0,X0-1);x<=Math.min(w-1,X1+1);x++){const i=y*w+x;
   if(t[i])d[i]=t[i];else if((x&&t[i-1])||(x<w-1&&t[i+1])||(y&&t[i-w])||(y<h-1&&t[i+w]))d[i]=o}
  return this}
 canvas(){const[c,g]=mk(this.w,this.h);g.putImageData(new ImageData(new Uint8ClampedArray(this.d.buffer.slice(0)),this.w,this.h),0,0);return c}
}
function tone(r,nx,ny){if(typeof r==='string')return col(r);const v=-ny*.85-nx*.3;return col(r[v>.42?2:v>-.4?1:0])}

// ---- 5x7 font
const FONT=(()=>{const b='0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0000070000 001C224100 0041221C00 2A1C7F1C2A 08083E0808 0080603000 0008080808 0060600000 2010080402 3E5149453E 00427F4000 7249494946 2141494D33 1814127F10 2745454539 3C4A494931 4121110907 3649494936 464949291E 0036360000 0080360000 0814224100 1414141414 0041221408 0201590906 3E415D594E 7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E 7F09192946 2649494932 03017F0103 3F4040403F 1F2040201F 3F4038403F 6314081463 0304780403 6159494D43'.split(' ');
 const m={};b.forEach((s,i)=>{const c=[];for(let k=0;k<5;k++)c.push(parseInt(s.substr(k*2,2),16));let a=0,e=4;if(i){while(!c[a])a++;while(!c[e])e--}else e=2;m[String.fromCharCode(32+i)]=c.slice(a,e+1)});
 m['♥']=[14,31,62,31,14];m['►']=[127,62,28,8];m['◄']=[8,28,62,127];return m})();
function textW(s,k=1){let n=0;for(const c of s.toUpperCase())n+=((FONT[c]||FONT['?']).length+1)*k;return n-k}
function text(g,s,x,y,c='#fff',o={}){ // o: align, scale, shadow, outline
 const k=o.scale||1;s=String(s).toUpperCase();if(o.align)x-=o.align==='c'?textW(s,k)/2:textW(s,k);x=Math.round(x);y=Math.round(y);
 const run=(dx,dy,cc)=>{g.fillStyle=cc;let X=x+dx;for(const ch of s){const f=FONT[ch]||FONT['?'];for(let i=0;i<f.length;i++)for(let b=0;b<8;b++)if(f[i]>>b&1)g.fillRect(X+i*k,y+dy+b*k,k,k);X+=(f.length+1)*k}};
 if(o.outline)for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,1],[1,-1],[-1,-1]])run(a*(o.ow||1),b*(o.ow||1),o.outline);
 else if(o.shadow!==0)run(k,k,o.shadow||'#14101f');
 run(0,0,c);return textW(s,k)}
// Smooth chunky lettering for logos: scale2x the font three times, then shade by row
function epx(src,w,h){const d=new Uint32Array(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,p=src[i],a=y?src[i-w]:0,b=x<w-1?src[i+1]:0,c=x?src[i-1]:0,e=y<h-1?src[i+w]:0;let q=p,r=p,s=p,t=p;
  if(c===a&&c!==e&&a!==b)q=a;if(a===b&&a!==c&&b!==e)r=b;if(e===c&&e!==b&&c!==a)s=c;if(b===e&&b!==a&&e!==c)t=e;
  const j=y*2*w*2+x*2;d[j]=q;d[j+1]=r;d[j+w*2]=s;d[j+w*2+1]=t}return d}
function logo(s,cols,ol,skew=.18,times=2){ // returns canvas
 s=s.toUpperCase();let w=4;for(const c of s)w+=(FONT[c]||[0,0]).length+2;let h=11,a=new Uint32Array(w*h),X=2;
 for(const c of s){const f=FONT[c]||[0,0];for(let i=0;i<f.length;i++)for(let b=0;b<8;b++)if(f[i]>>b&1){a[(b+2)*w+X+i]=1;a[(b+2)*w+X+i+1]=1}X+=f.length+2}
 for(let i=0;i<times;i++){a=epx(a,w,h);w*=2;h*=2}
 const pad=Math.ceil(h*skew)+4,cw=w+pad*2,[cv,g]=mk(cw,h+6),P=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&a[y*w+x];
 for(const pass of[0,1,2])for(let y=0;y<h;y++){const off=Math.round((h-y)*skew)+4;for(let x=0;x<w;x++)if(P(x,y)){
  if(pass===0){g.fillStyle='#0c0814';g.fillRect(x+off-2,y-2,5,8)}else if(pass===1){g.fillStyle=ol;g.fillRect(x+off-1,y-1,3,3)}
  else{const t=(y-6)/(h-12);g.fillStyle=!P(x,y-1)?'#fffbe0':cols[clamp(Math.floor(t*cols.length+((x+y)&1)*.35),0,cols.length-1)];g.fillRect(x+off,y,1,1)}}}
 return cv}
const _tint=new Map();
function tinted(cv,c){let m=_tint.get(cv);if(!m)_tint.set(cv,m={});if(!m[c]){const[o,g]=mk(cv.width,cv.height);g.drawImage(cv,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=c;g.fillRect(0,0,o.width,o.height);m[c]=o}return m[c]}
