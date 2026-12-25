// Paints every enemy pose and hands it to Aseprite, which saves one tagged .aseprite file per enemy in art/foes/.
// Usage: node tools/foes/build.cjs [names...] [--force]      e.g. node tools/foes/build.cjs rat0 rex0 --force
// Files that already exist are left alone unless --force is given, so hand edits are never overwritten by accident.
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),zlib=require('zlib'),cp=require('child_process');
const root=path.resolve(__dirname,'../..'),out=path.join(root,'art/foes'),tmp=path.join(root,'art/.build');
const ase=process.env.ASEPRITE||'D:/SteamLibrary/steamapps/common/Aseprite/Aseprite.exe';
const src=['js/pix.js','tools/foes/paint.js','tools/foes/anims.js','tools/foes/creatures1.js','tools/foes/creatures2.js'].map(f=>fs.readFileSync(path.join(root,f),'utf8').replace(/^'use strict';/m,'')).join('\n');
const G=vm.runInNewContext(src+';({ART,VAR,FOE_ANIMS,Brush,epx,FW,FH,FAX,FAY})',{Math,console,document:{createElement:()=>({getContext:()=>({})})},WeakMap,Map});
const{ART,VAR,FOE_ANIMS,Brush,epx,FW,FH,FAX,FAY}=G;
function paint(kind,v,anim,q){const p=new Brush(FW,FH,FAX,FAY,v.line);ART[kind](p,q,v);if(!q.rot)return p.d;
 // topple the whole sprite, then sit it back on the floor
 const up=epx(epx(p.d,FW,FH),FW*2,FH*2),o=new Uint32Array(FW*FH),r=q.rot*Math.PI/180,ca=Math.cos(r),sa=Math.sin(r),cy=FAY-(kind==='badger'||kind==='rex'?34:20);let bot=0;
 for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const u=x+.5-FAX,w=y+.5-cy,X=Math.floor((FAX+u*ca+w*sa)*4),Y=Math.floor((cy-u*sa+w*ca)*4);if(X>=0&&Y>=0&&X<FW*4&&Y<FH*4){const e=up[Y*FW*4+X];if(e){o[y*FW+x]=e;bot=y}}}
 if(anim!=='down')return o;const n=new Uint32Array(FW*FH),dy=FAY-1-bot;for(let y=0;y<FH;y++){const Y=y-dy;if(Y>=0&&Y<FH)n.set(o.subarray(Y*FW,Y*FW+FW),y*FW)}return n}
const T=[...Array(256)].map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0}),crc=b=>{let c=~0;for(const x of b)c=T[(c^x)&255]^c>>>8;return~c>>>0};
function png(w,h,rgba){const ch=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),o=Buffer.alloc(d.length+12);o.writeUInt32BE(d.length);b.copy(o,4);o.writeUInt32BE(crc(b),d.length+8);return o},hd=Buffer.alloc(13);hd.writeUInt32BE(w);hd.writeUInt32BE(h,4);hd[8]=8;hd[9]=6;const raw=Buffer.alloc((w*4+1)*h);for(let y=0;y<h;y++)rgba.copy(raw,y*(w*4+1)+1,y*w*4,y*w*4+w*4);
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',hd),ch('IDAT',zlib.deflateSync(raw)),ch('IEND',Buffer.alloc(0))])}
const args=process.argv.slice(2),force=args.includes('--force'),only=args.filter(a=>a[0]!=='-');fs.mkdirSync(out,{recursive:true});fs.mkdirSync(tmp,{recursive:true});
let edge=0;const jobs=[];for(const kind in VAR)VAR[kind].forEach((v,vi)=>{const name=kind+vi,file=path.join(out,name+'.aseprite');if(only.length&&!only.includes(name))return;if(fs.existsSync(file)&&!force){console.log('kept    ',name,'(already exists, use --force to repaint)');return}
 const fr=[],tags=[];for(const a in FOE_ANIMS[kind]){const s=fr.length+1;for(const[t,q]of FOE_ANIMS[kind][a]){const d=paint(kind,v,a,q);for(let x=0;x<FW;x++)if(d[x]||d[(FH-1)*FW+x]){edge++;console.log('touches top/bottom edge:',name,a);break}for(let y=0;y<FH;y++)if(d[y*FW]||d[y*FW+FW-1]){edge++;console.log('touches side edge:',name,a);break}fr.push([t,d])}tags.push({name:a,from:s,to:fr.length})}
 const buf=Buffer.alloc(FW*FH*4*fr.length);fr.forEach(([,d],i)=>Buffer.from(d.buffer,d.byteOffset,d.byteLength).copy(buf,i*FW*FH*4));
 const strip=path.join(tmp,name+'.png'),meta=path.join(tmp,name+'.json');fs.writeFileSync(strip,png(FW,FH*fr.length,buf));fs.writeFileSync(meta,JSON.stringify({w:FW,h:FH,ax:FAX,ay:FAY,ticks:fr.map(f=>f[0]),tags}));
 jobs.push(()=>new Promise(done=>cp.execFile(ase,['-b','--script-param','strip='+strip,'--script-param','meta='+meta,'--script-param','out='+file,'--script',path.join(__dirname,'make.lua')],(e,so,se)=>{if(e)process.exitCode=1;console.log(e?'FAILED  ':'painted ',name,fr.length,'frames',(so+se).trim());done()})))});
// four Aseprite jobs at a time
const next=()=>jobs.length?jobs.shift()().then(next):0;Promise.all([next(),next(),next(),next()]).then(()=>fs.rmSync(tmp,{recursive:true,force:true}));
